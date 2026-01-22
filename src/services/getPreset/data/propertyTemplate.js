
// src/data/propertyTemplate.js
const PROPERTY_TEMPLATE = {
    objectname: {
        value: "",
        type: "input",
        label: "Имя объекта",
        placeholder: "укажите имя объекта",
        optional: true,
    },
    typeobject: {
        value: "",
        type: "select",
        label: "Тип объекта",
        placeholder: "",
        optional: true,
        // options НЕ здесь — берёшь из meta
    },
    typedevice: {
        value: "",
        type: "input",
        label: "Тип Устройства",
        placeholder: "укажите тип устройства",
        optional: true,
    },
    port: {
        value: "",
        type: "input",
        label: "Порт",
        placeholder: "укажите порт",
        optional: true,
    },
    addresssserver: {
        value: "",
        type: "input",
        label: "Адрес сервера",
        placeholder: "укажите адрес сервера",
        optional: true,
    },
    imeidevice: {
        value: "",
        type: "input",
        label: "Уникальный ID устройства",
        placeholder: "укажите IMEI",
        optional: true,
    },
    uz: {
        value: "",
        type: "select",
        label: "Учётная запись",
        placeholder: "",
        optional: true,
        // options НЕ здесь — meta
    },
    phonenumber: {
        value: "",
        type: "input",
        label: "Телефонный номер",
        placeholder: "укажите телефон",
        optional: false,
    },
    markaobject: {
        value: "",
        type: "input",
        label: "Марка",
        placeholder: "укажите марку",
        optional: false,
    },
    modelobject: {
        value: "",
        type: "input",
        label: "Модель",
        placeholder: "укажите модель",
        optional: false,
    },
    vinobject: {
        value: "",
        type: "input",
        label: "VIN",
        placeholder: "укажите VIN",
        optional: false,
    },
    gosnomerobject: {
        value: "",
        type: "input",
        label: "Гос. номер",
        placeholder: "укажите гос. номер",
        optional: false,
    },
    idbitrixobject: {
        value: "",
        type: "select",
        label: "ID Bitrix",
        placeholder: "",
        optional: false,
        // options НЕ здесь — meta
    },
};

module.exports = { PROPERTY_TEMPLATE };
