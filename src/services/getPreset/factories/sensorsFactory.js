

// src/factories/sensorsFactory.js
const { BASE_SENSORS } = require("../data/baseSensors");
const { clone } = require("../utils/clone");

function createSensors(overrides = {}) {
    const base = clone(BASE_SENSORS);

    return {
        base_sensors: Array.isArray(overrides.base_sensors) ? clone(overrides.base_sensors) : base,
        custom_sensors: Array.isArray(overrides.custom_sensors) ? clone(overrides.custom_sensors) : [],
        pressure: Array.isArray(overrides.pressure) ? clone(overrides.pressure) : [],
    };
}

module.exports = { createSensors };
