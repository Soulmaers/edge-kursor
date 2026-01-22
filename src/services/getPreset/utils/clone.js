
// src/utils/clone.js
function clone(obj) {
    // Node 17+ обычно умеет structuredClone
    if (typeof global.structuredClone === "function") {
        return global.structuredClone(obj);
    }
    // fallback (хватает для plain objects/arrays)
    return JSON.parse(JSON.stringify(obj));
}

module.exports = { clone };
