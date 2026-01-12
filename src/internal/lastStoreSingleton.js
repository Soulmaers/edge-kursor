

const { LastStore } = require('./lastStore');

// Единственный инстанс на весь процесс
const lastStore = new LastStore();

module.exports = { lastStore };