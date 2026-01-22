const express = require('express');



/*

api запросов на core

*/
class InternalAPI {

    constructor({ buckets, lastStore, token }) {
        this.buckets = buckets;   // Map<object_id, Set<ws>>
        this.lastStore = lastStore;
        this.token = token;

        this.router = express.Router();
        this.router.use(express.json({ limit: '1mb' }));
        this._mountRoutes();
    }

    _mountRoutes() {
        // CORE -> EDGE push
        this.router.post('/push', (req, res) => {
            const token = req.headers['x-edge-token'];
            if (token !== this.token) {
                return res.status(401).json({ ok: false, error: 'unauthorized' });
            }

            const { data, config, ts = Date.now() } = req.body || {};
            const objectId = data?.object_id ?? data?.id_object;
            if (!objectId || !data) {
                return res.status(400).json({ ok: false, error: 'object_id & data required' });
            }

            // нормализуем и штамп времени приёма
            data.time_received = data.time_received || new Date(ts).toISOString();

            // 1) в кеш
            this.lastStore.upsert(String(objectId), data, config);

            // 2) fan-out подписчикам
            let delivered = 0;
            const set = this.buckets?.get(String(objectId));
            if (set && set.size) {
                const msg = JSON.stringify({ type: 'telemetry', object_id: String(objectId), data });
                for (const ws of set) if (ws.readyState === 1) { ws.send(msg); delivered++; }
            }

            return res.json({ ok: true, delivered });
        });


        this.router.post('/cfg', (req, res) => {
            const token = req.headers['x-edge-token'];
            if (token !== this.token) {
                return res.status(401).json({ ok: false, error: 'unauthorized' });
            }

            const { id_object, config } = req.body || {};

            if (!id_object) {
                return res.status(400).json({ ok: false, error: 'object_id & data required' });
            }


            // 1) в кеш
            this.lastStore.replaceConfig(id_object, config);
            // 2) fan-out подписчикам
            let delivered = 0;
            const set = this.buckets?.get(String(id_object));
            if (set && set.size) {
                const msg = JSON.stringify({ type: 'config', id_object: String(id_object), config });
                //   console.log(msg)
                for (const ws of set) if (ws.readyState === 1) { ws.send(msg); delivered++; }
            }

            return res.json({ ok: true, delivered });
        });

    }
}

module.exports = { InternalAPI };
