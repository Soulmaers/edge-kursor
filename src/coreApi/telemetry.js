
/*
запросы к core по телеметрии

*/
const { core } = require("./http");

async function getLatsMessages(id_object) {
    const res = await core.get(`/telemetry/${id_object}/latest`);
    return res.data;
}


async function getData(id_object, time1, time2) {

    const res = await core.get(`/telemetry/${id_object}/interval`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}


module.exports = { getLatsMessages, getData }