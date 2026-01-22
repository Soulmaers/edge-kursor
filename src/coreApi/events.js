
/*
запросы к core по событиям

*/

const { core } = require("./http");


// получение событий
async function get_events(id_object, time1, time2) {
    const res = await core.get(`/events/${id_object}/interval`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}





module.exports = { get_events }