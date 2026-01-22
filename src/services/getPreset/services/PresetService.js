

// src/services/PresetService.js


/*

конструктор создания пресета конфига по типу техники
*/
const { VEHICLE_TYPES } = require("../data/vehicleTypes");
const { createPreset } = require("../factories/presetFactory");

class PresetService {
    /**
     * @param {object} deps
     * @param {PresetRepository} deps.repo
     */
    constructor() {

    }

    /**
     * Сборка полного пресета по typeId:
     * - берём typeName из справочника
     * - берём overrides из repo (пока пусто)
     * - собираем фабрикой новый объект без мутаций ссылок
     */
    async buildPresetByType(typeId) {
        const id = Number(typeId);
        if (!Number.isFinite(id)) return null;

        const typeRow = VEHICLE_TYPES.find((t) => t.id === id);
        if (!typeRow) return null;

        //   const overrides = await this.repo.get(id); // пока null -> одинаковые события/слоты
        const preset = createPreset({
            typeId: id,
            typeName: typeRow.name,
            overrides: {},
        });

        return preset;
    }
}

module.exports = { PresetService };
