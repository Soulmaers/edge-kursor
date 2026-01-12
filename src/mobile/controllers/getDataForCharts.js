const axios = require('axios');
const { ProcessDB } = require('../modules/historyEvents/ProcessDB')
const Helpers = require('../modules/Helpers')
const { GetParams } = require('../modules/getParams/GetParams')

const { get_mileage_telemetry, get_fuel_telemetry, get_condition_telemetry, get_oil_info_telemetry, get_skdsh_telemetry } = require('../../coreApi/charts')

exports.getFuelData = async (req, res) => {
    const { objectId, start, end } = req.body
    const fuel_telemetry = await get_fuel_telemetry(objectId, start, end)
    res.json(fuel_telemetry)
}

exports.getDetalisationData = async (req, res) => {
    const { objectId, start, end } = req.body
    const condition_telemetry = await get_condition_telemetry(objectId, start, end)
    res.json(condition_telemetry)
}

exports.getMileageData = async (req, res) => {
    try {
        const { objectId, start, end } = req.body;
        const dates = Helpers.getDateIntervals(start, end).filter(e => e.startUnix !== e.endUnix);
        const out = [];

        for (const d of dates) {
            const mileage = await get_mileage_telemetry(objectId, d.startUnix, d.endUnix)
            const mileage_start = mileage.start_mileage.mileage ? parseInt(mileage.start_mileage.mileage) : null;
            const mileage_end = mileage.end_mileage.mileage ? parseInt(mileage.end_mileage.mileage) : null;

            out.push({
                date: d.date,
                startUnix: d.startUnix,
                endUnix: d.endUnix,
                mileage_delta:
                    (mileage_start != null && mileage_end != null)
                        ? (mileage_end - mileage_start)
                        : null,
            });
        }

        res.json(out);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'internal_error' });
    }
}

exports.getOilInfoData = async (req, res) => {
    const { objectId, start, end } = req.body
    const oilinfo_telemetry = await get_oil_info_telemetry(objectId, start, end)
    res.json(oilinfo_telemetry)
}


exports.getSKDSHData = async (req, res) => {
    const { objectId, start, end } = req.body;
    const skdsh_telemetry = await get_skdsh_telemetry(objectId, start, end)
    res.json(skdsh_telemetry)
}


