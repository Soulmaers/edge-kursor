

/*
запросы к core по отчетам

*/

const { core } = require("./http");


// получение отчета
/*async function get_report(id_object, time1, time2) {
    const res = await core.get(`/reports/${id_object}/report`, {
        params: {
            time1: time1,
            time2: time2,
        },
    });
    return res.data;
}*/

// получение отчета
async function get_pdf(object) {


    const res = await core.get(`/reports/pdf_report`, {
        params: {
            objects: JSON.stringify(object),
        },
    });
    return res.data;
}

module.exports = { get_pdf }