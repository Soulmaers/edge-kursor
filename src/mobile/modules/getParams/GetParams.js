const { createDbPool, sql } = require('../../../services/db/db')
const { lastStore } = require('../../../internal/lastStoreSingleton');
const axios = require('axios')



const executeQuery = async (query) => {
    try {
        this.db = await createDbPool();
        const result = await this.db.query(query);
        return result.recordset || [];
    } catch (error) {
        console.error('Ошибка выполнения запроса:', error);
        return []; // Возвращаем пустой массив в случае ошибки
    }
};

async function getLastPacket(idw) {
    return await lastStore.getOrFetch(idw);
}


class GetParams {






    static getModels = async (id) => {
        const model = await executeQuery(`SELECT osi, trailer, tyres FROM model WHERE idw='${id}'`)
        return model

    }
    static getTyres = async (id) => {
        const tyres = await executeQuery(`SELECT tyresdiv, pressure, temp, osNumber FROM tyres WHERE idw='${id}'`)
        return tyres

    }
    static getSensors = async (id) => {
        const sensors = await executeQuery(`SELECT * FROM sens_stor_meta WHERE idw='${id}'`)
        return sensors

    }
    static getIfbar = async (id) => {
        const ifbar = await executeQuery(`SELECT * FROM ifBar WHERE idw='${id}'`)
        return ifbar

    }


    static loadParamsViewList = async (car, el, object, kursor) => {
        const idw = el;
        const data = await getLastPacket(idw)
        if (!data || !data.config) {
            return null;
        }
        // Параллельные запросы
        const [modelData, tyreData, metaData, osiData] = await Promise.all([
            executeQuery(`SELECT osi, trailer, tyres FROM model WHERE idw='${idw}'`),
            executeQuery(`SELECT tyresdiv, pressure, temp, osNumber FROM tyres WHERE idw='${idw}'`),
            executeQuery(`SELECT * FROM sens_stor_meta WHERE idw='${idw}'`),
            executeQuery(`SELECT * FROM ifBar WHERE idw='${idw}'`)
        ]);
        // Обработка модели
        const model = {
            result: modelData,
            message: car,
            imei: kursor ? (await databaseService.objects(String(el))).map(e => e.imei)[0] : (object ? object.imei : null),
            phone: object ? object.phone : null
        };

        // Сортировка модели
        model.result.sort((a, b) => a.osi - b.osi); // Используйте простую арифметику для сортировки

        // Проверка на наличие данных в metaData
        const params = metaData.length !== 0 ? 'true' : 'false';
        const lon = metaData.find(e => e.meta === 'lon')
        const lat = metaData.find(e => e.meta === 'lat')

        if (lon && lat) {
            try {
                const reverse = await GetParams.geocoding([lat.value, lon.value]);

                // Добавим объект в metaData
                metaData.push({
                    meta: 'geoReverse',
                    value: reverse,
                    params: 'geoReverse', // если нужно указать id объекта
                });
            } catch (e) {
                console.error('Ошибка реверс-геокодинга:', e);
            }

        }
        // Формируем ответ
        return [model, { result: tyreData, message: car }, { result: metaData, message: car }, { result: osiData, message: car }, el, params, object, { result: data, message: car }];
    }


    static getTemplatesProperty = async (arrayID, prop) => {
        const arr = arrayID.map(e => e.idResourse)
        const resourseIDArray = arr.join(',');
        try {
            this.db = await createDbPool();

            // Подготавливаем SQL-запрос с параметрами
            const postModel = `
            SELECT *
            FROM resourseAndTemplates
            WHERE nameProperty = @nameProperty
              AND uniqResourseID IN (${resourseIDArray})
        `;

            // Выполняем запрос с параметрами
            const results = await this.db.request()
                .input('nameProperty', sql.VarChar, prop)  // Устанавливаем значение параметра nameProperty
                .query(postModel);

            return results.recordset;

        } catch (e) {
            console.log(e);
            throw e;  // Выбрасываем ошибку для обработки выше
        }
    }

    static async geocoding(geo) {
        if (!geo) return null

        // Таймаут через AbortController
        const controller = new AbortController();
        //  const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s
        //   console.log(geo)
        try {
            const url = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/geolocate/address";
            const token = "3ed1919220ea8516c7d2120e16ab58c61343b1be";
            const query = { lat: Number(geo[0]), lon: Number(geo[1]), count: 1 };

            const options = {
                method: "POST",
                mode: "cors",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": "Token " + token
                },
                body: JSON.stringify(query)
            }
            const response = await fetch(url, options)
            const adress = await response.json()
            // console.log(adress)
            return adress?.suggestions?.[0]?.value ?? `${geo[0]}, ${geo[1]}`
        } catch (e) {

            return `${geo[0]}, ${geo[1]}`
        }
    }

}


module.exports = { GetParams } 