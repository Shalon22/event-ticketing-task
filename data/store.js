const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "..", "db.json");
const rawData = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

// Deep-clone so in-memory mutations never alter the loaded seed template
const store = {
  users: structuredClone(rawData.users || []),
  events: structuredClone(rawData.events || []),
  tickets: structuredClone(rawData.tickets || []),
};

function getNextId(items) {
  if (!items.length) return 1;
  return Math.max(...items.map((item) => Number(item.id) || 0)) + 1;
}

module.exports = {
  store,
  getNextId,
};