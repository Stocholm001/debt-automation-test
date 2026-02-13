const fs = require('fs');

function readBAFromFile(filePath) {
  return fs
    .readFileSync(filePath, 'utf-8')
    .split('\n')
    .map(x => x.trim())
    .filter(Boolean);
}


module.exports = { readBAFromFile };

