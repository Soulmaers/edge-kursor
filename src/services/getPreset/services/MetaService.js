

// src/services/MetaService.js
const { VEHICLE_TYPES } = require("../data/vehicleTypes");

class MetaService {
    constructor(deps = {}) {
        // позже подключишь БД/Bitrix/что угодно
        this.getAccounts = deps.getAccounts || (async () => ([
            { value: "0", label: "Курсор" },
            { value: "1", label: "Бизнес-актив" },
        ]));

        this.getBitrixObjects = deps.getBitrixObjects || (async () => ([
            { value: "0", label: "Howo 622" },
            { value: "1", label: "Howo 153" },
        ]));
    }

    async getMeta() {
        /* const [accounts, bitrixObjects] = await Promise.all([
             this.getAccounts(),
             this.getBitrixObjects(),
         ]);*/

        return {
            vehicleTypes: VEHICLE_TYPES.map((t) => ({ value: String(t.id), label: t.name }))

        };
    }
}

module.exports = { MetaService };
