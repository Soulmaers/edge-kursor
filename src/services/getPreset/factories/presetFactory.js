
// src/factories/presetFactory.js
const { createProperty } = require("./propertyFactory");
const { createEvents } = require("./eventsFactory");
const { createUi } = require("./uiFactory");
const { createSensors } = require("./sensorsFactory");
const { clone } = require("../utils/clone");

/**
 * Собирает полный пресет (без options), без мутаций ссылок.
 * overrides можно использовать позже, когда события/слоты станут разными.
 */
function createPreset({ typeId, typeName, overrides = {} }) {
    // Создаём новый объект property, объединяя overrides.property и наше изменение
    const property = overrides.property
        ? {
            ...overrides.property,
            typeobject: {
                ...overrides.property.typeobject,
                value: typeId // Перезаписываем value
            }
        }
        : createProperty();

    return {
        typeId,
        type: typeName,
        property: clone(property),
        events: overrides.events ? clone(overrides.events) : createEvents(),
        sensors: overrides.sensors ? createSensors(overrides.sensors) : createSensors(),
        ui: overrides.ui ? clone(overrides.ui) : createUi(overrides.ui),
    };
}

module.exports = { createPreset };
