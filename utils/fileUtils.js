const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'test-data', 'runtimeData.json');

function writeData(key, value) {
  const data = JSON.parse(fs.readFileSync(dataPath));
  data[key] = value;
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

function readData(key) {
  const data = JSON.parse(fs.readFileSync(dataPath));
  return data[key];
}

module.exports = { writeData, readData };
