

// Уникальные ID типов техники (для внутреннего использования)
const VEHICLE_TYPE_IDS = {
    SAMOSVAL: 1,
    BETONOMESHALKA: 2,
    BENZOVOZ: 3,
    FURA: 4,
    LEGKOVOY: 5,
    FURGON: 6,
    GAZEL: 7,
    MANIPULYATOR: 8,
    KRAN: 9,
    KATOK: 10,
    TRAKTOR: 11,
    EKSKAVATOR_POGRUZCHIK: 12,
    FRONTALNY_POGRUZCHIK: 13,
    EKSKAVATOR: 14,
    BULDOZER: 15,
    MIKSER: 16,
    DRUGOE: 17
};

// Человекочитаемые названия (для UI, логов)
const VEHICLE_TYPE_NAMES = {
    [VEHICLE_TYPE_IDS.SAMOSVAL]: 'Самосвал',
    [VEHICLE_TYPE_IDS.BETONOMESHALKA]: 'Бетономешалка',
    [VEHICLE_TYPE_IDS.BENZOVOZ]: 'Бензовоз',
    [VEHICLE_TYPE_IDS.FURA]: 'Фура',
    [VEHICLE_TYPE_IDS.LEGKOVOY]: 'Легковой автомобиль',
    [VEHICLE_TYPE_IDS.FURGON]: 'Фургон',
    [VEHICLE_TYPE_IDS.GAZEL]: 'Газель',
    [VEHICLE_TYPE_IDS.MANIPULYATOR]: 'Манипулятор',
    [VEHICLE_TYPE_IDS.KRAN]: 'Кран',
    [VEHICLE_TYPE_IDS.KATOK]: 'Каток',
    [VEHICLE_TYPE_IDS.TRAKTOR]: 'Трактор',
    [VEHICLE_TYPE_IDS.EKSKAVATOR_POGRUZCHIK]: 'Экскаватор‑погрузчик',
    [VEHICLE_TYPE_IDS.FRONTALNY_POGRUZCHIK]: 'Фронтальный погрузчик',
    [VEHICLE_TYPE_IDS.EKSKAVATOR]: 'Экскаватор',
    [VEHICLE_TYPE_IDS.BULDOZER]: 'Бульдозер',
    [VEHICLE_TYPE_IDS.MIKSER]: 'Миксер',
    [VEHICLE_TYPE_IDS.DRUGOE]: 'Другое'
};

// Стандартные датчики (используются во всех типах техники)
const BASE_SENSORS = [
    { name: 'Скорость', type: 'speed', param: 'speed', from: 'speed', measur: 'км/ч' },
    { name: 'Курс', type: 'course', param: 'course', from: 'course', measur: null },
    { name: 'Широта', type: 'lat', param: 'lat', from: 'lat', measur: null },
    { name: 'Долгота', type: 'lon', param: 'lon', from: 'lon', measur: null },
    { name: 'Спутники', type: 'sats', param: 'sats', from: 'sats', measur: null },
    { name: 'Время терминала', type: 'time', param: 'time_terminal', from: 'time_terminal', measur: null },
];


const PROPERTY = {
    objectname: {
        value: '',
        type: 'input',
        label: 'Имя объекта',
        placeholder: 'укажите имя объекта',
        optional: true
    },
    typeobject: {
        value: '',
        type: 'select',
        label: 'Тип объекта',
        placeholder: '',
        optional: true,
        options: [
            { value: '1', label: 'Экскаватор' },
            { value: '2', label: 'Бульдозер' },
            { value: '3', label: 'Погрузчик' }
        ]
    },
    typedevice: {
        value: '',
        type: 'input',
        label: 'Тип Устройства',
        placeholder: 'укажите тип устройства',
        optional: true
    },
    port: {
        value: '',
        type: 'input',
        label: 'Порт',
        placeholder: 'укажите порт',
        optional: true
    },
    addresssserver: {
        value: '',
        type: 'input',
        label: 'Адрес сервера',
        placeholder: 'укажите адрес сервера',
        optional: true
    },
    imeidevice: {
        value: '',
        type: 'input',
        label: 'Уникальный ID устройства',
        placeholder: 'укажите IMEI',
        optional: true
    },
    uz: {
        value: '',
        type: 'select',
        label: 'Учётная запись',
        placeholder: '',
        optional: true,
        options: [
            { value: '0', label: 'Курсор' },
            { value: '1', label: 'Бизнес-актив' }
        ]
    },
    phonenumber: {
        value: '',
        type: 'input',
        label: 'Телефонный номер',
        placeholder: 'укажите телефон',
        optional: false
    },
    markaobject: {
        value: '',
        type: 'input',
        label: 'Марка',
        placeholder: 'укажите марку',
        optional: false
    },
    modelobject: {
        value: '',
        type: 'input',
        label: 'Модель',
        placeholder: 'укажите модель',
        optional: false
    },
    vinobject: {
        value: '',
        type: 'input',
        label: 'VIN',
        placeholder: 'укажите VIN',
        optional: false
    },
    gosnomerobject: {
        value: '',
        type: 'input',
        label: 'Гос. номер',
        placeholder: 'укажите гос. номер',
        optional: false
    },
    idbitrixobject: {
        value: '',
        type: 'select',
        label: 'ID Bitrix',
        placeholder: '',
        optional: false,
        options: [
            { value: "0", label: "Howo 622" },
            { value: "1", label: "Howo 153" }
        ],
    },
}



const GLOBAL = {
    [VEHICLE_TYPE_IDS.SAMOSVAL]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.SAMOSVAL],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.BETONOMESHALKA]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.BETONOMESHALKA],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.BENZOVOZ]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.BENZOVOZ],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.FURA]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.FURA],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.LEGKOVOY]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.LEGKOVOY],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.FURGON]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.FURGON],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.GAZEL]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.GAZEL],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.MANIPULYATOR]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.MANIPULYATOR],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.KRAN]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.KRAN],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.KATOK]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.KATOK],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.TRAKTOR]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.TRAKTOR],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.EKSKAVATOR_POGRUZCHIK]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.EKSKAVATOR_POGRUZCHIK],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.FRONTALNY_POGRUZCHIK]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.FRONTALNY_POGRUZCHIK],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.EKSKAVATOR]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.EKSKAVATOR],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.BULDOZER]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.BULDOZER],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.MIKSER]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.MIKSER],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    },
    [VEHICLE_TYPE_IDS.DRUGOE]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.DRUGOE],
        property: PROPERTY,
        events: {
            refill: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            drain: {
                enabled: true,
                uses: { pwr: "oil" },
                rules: {
                    oil: { minV: 50, minTime: 300 }
                }
            },
            trips: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats", mileage: 'mileage' },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 },
                    mileage: { greaterThan: 500 }
                }
            },
            stops: {
                enabled: true,
                uses: { pwr: "pwr", speed: "speed", sats: "sats" },

                rules: {
                    pwr: { greaterThan: 27 },
                    speed: { greaterThan: 10 },
                    sats: { greaterThan: 7 }
                }
            },
            parkings: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: {
                    pwr: { greaterThan: 27 },
                }
            },
            idle: {
                enabled: true,
                uses: { pwr: "pwr", speed: 'speed' },
                rules: { pwr: { greaterThan: 27 }, speed: { speed: 10 }, sats: { sats: 7 }, time: { time: 1200 } }
            },

            pressure: {},
            temp: {},
            speed: {
                enabled: true,
                uses: { speed: "speed", sats: 'sats' },
                rules: { speed: { greaterThan: 96 }, sats: { sats: 7 }, time: { time: 60 } }
            },

            geo: {},
            moto: {
                enabled: true,
                uses: { pwr: "pwr" },
                rules: { pwr: { greaterThan: 27 }, time: { time: 300 } }
            }
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: {
            panel: {
                slots: ['speed', 'ignition', 'pwr', 'oil', 'engine', 'mileage', 'engine_hours',
                    'engine_coolant_temp', 'engine_rpm', 'oiltemp']
            }
        }
    }
}


module.exports = { GLOBAL }





