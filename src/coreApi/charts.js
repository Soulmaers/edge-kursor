/*
запросы к core по графикам

*/

const { core } = require("./http");


async function get_mileage_telemetry(id_object, time1, time2) {
    const res = await core.get(`/charts/${id_object}/interval`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}

async function get_fuel_telemetry(id_object, time1, time2) {
    const res = await core.get(`/charts/${id_object}/fuel`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}

async function get_condition_telemetry(id_object, time1, time2) {
    const res = await core.get(`/charts/${id_object}/condition`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}

async function get_oil_info_telemetry(id_object, time1, time2) {
    const res = await core.get(`/charts/${id_object}/oilinfo`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}


async function get_skdsh_telemetry(id_object, time1, time2) {
    const res = await core.get(`/charts/${id_object}/skdsh`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}



module.exports = { get_mileage_telemetry, get_fuel_telemetry, get_condition_telemetry, get_oil_info_telemetry, get_skdsh_telemetry }