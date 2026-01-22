

// src/factories/propertyFactory.js
const { PROPERTY_TEMPLATE } = require("../data/propertyTemplate");
const { clone } = require("../utils/clone");

function createProperty() {
    // всегда новая ссылка
    return clone(PROPERTY_TEMPLATE);
}

module.exports = { createProperty };
