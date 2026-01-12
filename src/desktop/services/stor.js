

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



const property = {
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
            { value: '0', label: 'Экскаватор' },
            { value: '1', label: 'Бульдозер' },
            { value: '2', label: 'Погрузчик' }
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
            { value: '0', label: 'Экскаватор' },
            { value: '1', label: 'Бульдозер' },
            { value: '2', label: 'Погрузчик' }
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
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.BETONOMESHALKA]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.BETONOMESHALKA],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.BENZOVOZ]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.BENZOVOZ],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.FURA]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.FURA],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.LEGKOVOY]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.LEGKOVOY],
        property: property,
        events: {
            refill: { minV: 5, time: 600 },
            drain: { minV: 5, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.FURGON]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.FURGON],
        property: property,
        events: {
            refill: { minV: 10, time: 600 },
            drain: { minV: 10, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 126, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.GAZEL]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.GAZEL],
        property: property,
        events: {
            refill: { minV: 10, time: 600 },
            drain: { minV: 10, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 126, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.MANIPULYATOR]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.MANIPULYATOR],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.KRAN]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.KRAN],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.KATOK]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.KATOK],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.TRAKTOR]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.TRAKTOR],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.EKSKAVATOR_POGRUZCHIK]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.EKSKAVATOR_POGRUZCHIK],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.FRONTALNY_POGRUZCHIK]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.FRONTALNY_POGRUZCHIK],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.EKSKAVATOR]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.EKSKAVATOR],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.BULDOZER]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.BULDOZER],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.MIKSER]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.MIKSER],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    },
    [VEHICLE_TYPE_IDS.DRUGOE]: {
        type: VEHICLE_TYPE_NAMES[VEHICLE_TYPE_IDS.DRUGOE],
        property: property,
        events: {
            refill: { minV: 20, time: 600 },
            drain: { minV: 20, time: 600 },
            trips: { minD: 0, speed: 10, sats: 7, engine: 1 },
            parkings: { minD: 0, engine: 0 },
            idle: { minD: 1200, engine: 1, speed: 10 },
            stops: { engine: 1, speed: 10 },
            pressure: {},
            temp: {},
            speed: { maxS: 96, timeD: 30 },
            geo: {}
        },
        sensors: { base_sensors: BASE_SENSORS, custom_sensors: [] },
        ui: { sensors: ['speed', 'ignition', 'pwr', 'oil', 'engine'] }
    }
}

module.exports = { VEHICLE_TYPE_IDS, VEHICLE_TYPE_NAMES }





