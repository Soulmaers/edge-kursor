

// src/factories/eventsFactory.js
const { DEFAULT_EVENTS } = require("../data/defaultEvents");
const { clone } = require("../utils/clone");

function createEvents() {
    return clone(DEFAULT_EVENTS);
}

module.exports = { createEvents };
