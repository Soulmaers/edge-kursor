
// src/data/baseSensors.js
const BASE_SENSORS = [
    { name: "Скорость", type: "Скорость", param: "speed", from: "speed", measur: "км/ч" },
    { name: "Курс", type: "Курс", param: "course", from: "course", measur: null },
    { name: "Широта", type: "Широта", param: "lat", from: "lat", measur: null },
    { name: "Долгота", type: "Долгота", param: "lon", from: "lon", measur: null },
    { name: "Спутники", type: "Спутники", param: "sats", from: "sats", measur: null },
    { name: "Время терминала", type: "Время терминала", param: "time_terminal", from: "time_terminal", measur: null },
];

module.exports = { BASE_SENSORS };