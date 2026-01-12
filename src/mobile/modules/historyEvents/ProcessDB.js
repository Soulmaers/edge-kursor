
const axios = require('axios')
const { createDbPool, sql } = require('../../../services/db/db')


class ProcessDB {
    constructor() {

    }



    async init(time1, time2, idw, dopcolumns) {
        try {
            const pool = await createDbPool()
            const arrayColumns = [...['dut', 'last_valid_time', 'lift',
                'liftBoolean', 'speed', 'lat', 'lon', 'engineOn',
                'pwr', 'oil', 'summatorOil', 'mileage',
                'sats', 'engine'], ...dopcolumns]
            const postModel = `SELECT ${arrayColumns} FROM globalStor WHERE idw=@idw AND last_valid_time >= @time1 AND last_valid_time <= @time2 `
            const result = await pool.request()
                .input('idw', idw)
                .input('time2', String(time2))
                .input('time1', String(time1))
                .query(postModel)

            if (result.recordset.length === 0) {
                return []
            }
            else {
                return result.recordset.sort((a, b) => {
                    return new Date(a.last_valid_time) - new Date(b.last_valid_time);
                });
            }
        }
        catch (e) {
            console.log(e)
        }

    }

    getSettingsToBase = async (idw) => {
        // console.log(idw)
        const sqls = `SELECT * FROM setReports WHERE idw=@idw`;
        const pool = await createDbPool();
        try {
            const res = await pool.request()
                .input('idw', String(idw))
                .query(sqls);
            return JSON.parse(res.recordset[0].jsonsetAttribute) || []
        }
        catch (error) {
            console.log(error);
            return error
        }
    };
    async getConfigs(idw) {
        try {
            const pool = await createDbPool()
            const selectBase = `SELECT * FROM config_params WHERE idw=@idw AND param=@param`
            const result = await pool.request()
                .input('idw', idw)
                .input('param', 'oil')
                .query(selectBase);
            return result.recordset ? result.recordset[0] : null
        }
        catch (e) {
            console.log(e)
        }
    }



    async getNearest(idw, ts) {
        const nearestSql = `
    SELECT TOP (1) mileage, last_valid_time
    FROM globalstor
    WHERE idw = @idw
      AND mileage IS NOT NULL
      AND TRY_CONVERT(BIGINT, last_valid_time) IS NOT NULL
    ORDER BY ABS(TRY_CONVERT(BIGINT, last_valid_time) - @ts) ASC,
             TRY_CONVERT(BIGINT, last_valid_time) DESC;
  `;

        try {
            const pool = await createDbPool(); // твой pool
            const res = await pool.request()
                .input('idw', sql.VarChar, String(idw))
                .input('ts', sql.BigInt, Number(ts)) // ВАЖНО: BIGINT, а не строка
                .query(nearestSql);

            res.timeout = 60000
            return res.recordset[0] ?? null;
        } catch (e) {
            console.error(e);
            return null
        }
    }
}

module.exports = {
    ProcessDB
}


