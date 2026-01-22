

// src/factories/uiFactory.js
const { DEFAULT_PANEL_SLOTS } = require("../data/defaultUi");
const { clone } = require("../utils/clone");

function normalizeSlots(slots) {
    const out = Array.isArray(slots) ? slots.slice(0, 10) : [];
    while (out.length < 10) out.push(null);
    return out;
}

function createUi(overrides = {}) {
    const baseSlots = normalizeSlots(DEFAULT_PANEL_SLOTS);
    const nextSlots = overrides?.panel?.slots ? normalizeSlots(overrides.panel.slots) : baseSlots;

    return {
        panel: {
            slots: nextSlots,
        },
    };
}

module.exports = { createUi, normalizeSlots };
