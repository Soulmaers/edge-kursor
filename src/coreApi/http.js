
/*
метод запроса

*/
const axios = require("axios");

const core = axios.create({
    baseURL: process.CORE_URL || "http://127.0.0.1:3338",
    timeout: 5000,
});

core.interceptors.request.use((cfg) => {
    cfg.headers = {
        ...cfg.headers,
        "X-Edge-Token": 'dev-core', // сервисный токен
    };
    return cfg;
});



module.exports = { core }