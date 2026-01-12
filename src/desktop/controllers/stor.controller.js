const { VEHICLE_TYPE_IDS, VEHICLE_TYPE_NAMES } = require('../services/stor')

exports.get_type_tehniks = async (req, res) => {

    const vehicleTypes = Object.keys(VEHICLE_TYPE_IDS).map(key => ({
        id: VEHICLE_TYPE_IDS[key],
        name: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS[key]]
    }));
    res.json(vehicleTypes)
}