

// src/data/defaultEvents.js
const DEFAULT_EVENTS = {
    refill: {
        enabled: true,
        uses: { pwr: "oil" },
        rules: { oil: { minV: 50, minTime: 300 } },
    },
    drain: {
        enabled: true,
        uses: { pwr: "oil" },
        rules: { oil: { minV: 50, minTime: 300 } },
    },
    trips: {
        enabled: true,
        uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: "mileage" },
        rules: {
            pwr: { greaterThan: 27 },
            speed: { greaterThan: 10 },
            sats: { greaterThan: 7 },
            mileage: { greaterThan: 500 },
        },
    },
    stops: {
        enabled: true,
        uses: { pwr: "pwr", speed: "speed", sats: "sats" },
        rules: {
            pwr: { greaterThan: 27 },
            speed: { greaterThan: 10 },
            sats: { greaterThan: 7 },
        },
    },
    parkings: {
        enabled: true,
        uses: { pwr: "pwr" },
        rules: { pwr: { greaterThan: 27 } },
    },
    idle: {
        enabled: true,
        uses: { pwr: "pwr", speed: "speed" },
        rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } },
    },
    speed: {
        enabled: true,
        uses: { speed: "speed", sats: "sats" },
        rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } },
    },
    moto: {
        enabled: true,
        uses: { pwr: "pwr" },
        rules: { pwr: { greaterThan: 27 }, time: { time: 300 } },
    },
    pressure: {},
    temp: {},
    geo: {},
};

module.exports = { DEFAULT_EVENTS };
