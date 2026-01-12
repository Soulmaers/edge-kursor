
const { lastStore } = require('../internal/lastStoreSingleton');
const WebSocket = require('ws');

function createWsHub({ lastStore }) {
    const wss = new WebSocket.Server({ noServer: true });

    // object_id -> Set(ws)
    const buckets = new Map();
    // ws -> Set<object_id>
    const wsSubs = new WeakMap();

    function addSub(ws, objectId) {
        const key = String(objectId);
        if (!buckets.has(key)) buckets.set(key, new Set());
        buckets.get(key).add(ws);
        if (!wsSubs.has(ws)) wsSubs.set(ws, new Set());
        wsSubs.get(ws).add(key);
    }
    function delSub(ws, objectId) {
        const key = String(objectId);
        const b = buckets.get(key); if (b) { b.delete(ws); if (!b.size) buckets.delete(key); }
        const s = wsSubs.get(ws); if (s) s.delete(key);
    }
    function delAll(ws) {
        const s = wsSubs.get(ws); if (!s) return;
        for (const id of s) delSub(ws, id);
    }

    wss.on('connection', (ws) => {
        ws.isAlive = true;
        ws.on('pong', () => (ws.isAlive = true));

        ws.on('message', (raw) => {
            let msg; try { msg = JSON.parse(raw); } catch { return; }

            const arr =
                Array.isArray(msg?.objects) ? msg.objects :
                    Array.isArray(msg?.imeis) ? msg.imeis : null;

            if (msg.type === 'subscribe' && Array.isArray(arr)) {
                const ids = arr.map(String);
                for (const id of ids) addSub(ws, id);
                ws.send(JSON.stringify({ type: 'subscribed', count: wsSubs.get(ws)?.size || 0 }));
                return; // 👈 больше НИЧЕГО не отправляем
            }

            if (msg.type === 'unsubscribe' && Array.isArray(arr)) {
                for (const id of arr.map(String)) delSub(ws, id);
                ws.send(JSON.stringify({ type: 'unsubscribed', count: wsSubs.get(ws)?.size || 0 }));
                return;
            }

            if (msg.type === 'ping') {
                ws.send(JSON.stringify({ type: 'pong' }));
                return;
            }
        });

        ws.on('close', () => delAll(ws));
    });

    setInterval(() => {
        for (const ws of wss.clients) {
            if (!ws.isAlive) { ws.terminate(); continue; }
            ws.isAlive = false;
            ws.ping();
        }
    }, 30000);

    return { wss, buckets };
}

module.exports = { createWsHub };
