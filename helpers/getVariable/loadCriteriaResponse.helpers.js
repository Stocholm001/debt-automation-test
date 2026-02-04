// helpers/getVariable/loadCriteriaResponse.helpers.js
const fs = require('fs');
const path = require('path');

function loadCriteriaResponse() {
  const filePath = path.join(process.cwd(), 'storage', 'criteriaResponse.json');

  if (!fs.existsSync(filePath)) {
    throw new Error(`ไม่พบไฟล์: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

module.exports = { loadCriteriaResponse };
