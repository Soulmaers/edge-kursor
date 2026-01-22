const { getLatsMessages } = require('../coreApi/telemetry')
const { getConfig } = require('../coreApi/configs')


/*
класс хранения данных в буффере плюс запросы к core

*/
class LastStore {
    constructor() {
        this.map = new Map();
        this.coreUrl = "http://127.0.0.1:3338" //(CORE внутренний)
        this.coreToken = null;    // общий секрет
        this.fetchTimeoutMs = 5000;
    }

    configureCore({ coreUrl, coreToken, fetchTimeoutMs }) {
        this.coreUrl = coreUrl;
        this.coreToken = coreToken;
        if (fetchTimeoutMs) this.fetchTimeoutMs = fetchTimeoutMs;
    }

    upsert(id, packet, cfg) {
        this.map.set(String(id), { data: packet, config: cfg });
        return true;
    }

    get(id) {
        return this.map.get(String(id)) || null;
    }

    getMany(ids = []) {
        const out = {};
        for (const id of ids) out[String(id)] = this.get(id);
        return out;
    }

    async getOrFetch(id) {
        const key = String(id);
        const inRam = this.map.get(key) || null
        if (inRam) return inRam;
        const fetched = await this._fetchFromCore([key]);
        if (fetched && fetched[key]) {
            this.upsert(key, fetched[key].data, fetched[key].config);
            return fetched[key];
        }
        return null;
    }

    replaceConfig(id, cfg) {
        console.log(id)
        //   const k = normKey(id);
        const prev = this.map.get(id) || {};
        const next = {
            ...prev,
            config: cfg
        };
        this.map.set(id, next);
        return next;
    }

    async getOrFetchMany(ids = []) {
        const need = [];
        const result = {};

        for (const id of ids) {
            const key = String(id);
            const v = this.get(key);
            if (v) result[key] = v; else need.push(key);
        }

        if (!need.length) return result;

        const fetched = await this._fetchFromCore(need);
        if (fetched) {
            for (const key of need) {
                const pkt = fetched[key] || null;
                if (pkt) {
                    this.upsert(key, pkt);
                    result[key] = pkt;
                } else {
                    result[key] = null;
                }
            }
        }
        return result;
    }

    async _fetchFromCore(ids) {
        const lasMessages = await getLatsMessages(ids)
        const cfg = await getConfig(ids)
        // if (!lasMessages || !cfg) return null
        const config = cfg ? JSON.parse(cfg[0].config_json) : null
        return { [ids]: { data: lasMessages, config: config } }
    }
}
module.exports = { LastStore };
