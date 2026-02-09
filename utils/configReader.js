const fs = require('fs');
const path = require('path');

const settingsPath = path.join(__dirname, '..', 'settings.json');

function getSettings() {
  const rawData = fs.readFileSync(settingsPath);
  return JSON.parse(rawData);
}

module.exports = { getSettings };
