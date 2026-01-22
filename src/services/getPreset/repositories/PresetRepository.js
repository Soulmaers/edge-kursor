

// src/repositories/PresetRepository.js
class PresetRepository {
    constructor() {
        this.map = new Map(); // typeId -> presetOverrides (не полный пресет, а overrides)
    }

    // сохраняем overrides (позже заменишь на БД)
    async set(typeId, overrides) {
        this.map.set(Number(typeId), overrides || {});
    }

    async get(typeId) {
        return this.map.get(Number(typeId)) || null;
    }
}

module.exports = { PresetRepository };
