

/*
запросы к core по конфигам

*/

const { core } = require("./http");

async function getConfig(id_object) {
    const res = await core.get(`/configs/${id_object}/latestCfg`);
    return res.data;
}

async function saveConfig(id_object, payload) {
    const res = await core.post(`/configs/${id_object}`, { payload: payload });
    return res.data;
}



module.exports = { getConfig, saveConfig }