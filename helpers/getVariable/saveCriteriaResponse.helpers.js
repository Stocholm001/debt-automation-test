// const fs = require('fs');

// const FILE_PATH = 'storage/criteriaResponse.json';

// function ensureStorageDir() {
//   if (!fs.existsSync('storage')) {
//     fs.mkdirSync('storage', { recursive: true });
//   }
// }

// function saveCriteriaResponse(response) {
//   ensureStorageDir();
//   fs.writeFileSync(
//     FILE_PATH,
//     JSON.stringify(response, null, 2),
//     'utf-8'
//   );
// }

// function loadCriteriaResponse() {
//   if (!fs.existsSync(FILE_PATH)) {
//     throw new Error('criteriaResponse.json not found. Please run search testcase first.');
//   }
//   return JSON.parse(fs.readFileSync(FILE_PATH, 'utf-8'));
// }


// module.exports = {
//   saveCriteriaResponse,
//   loadCriteriaResponse,
// };


const fs = require('fs');

const FILE_PATH = 'storage/criteriaResponse.json';

function ensureStorageDir() {
  if (!fs.existsSync('storage')) {
    fs.mkdirSync('storage', { recursive: true });
  }
}

// บันทึกเฉพาะ 1 record ที่ criteriaId ตรงกัน
function saveCriteriaResponseById(fullResponse, criteriaId) {
  if (!fullResponse || !Array.isArray(fullResponse.resultList)) {
    throw new Error('Invalid response: resultList not found');
  }

  const found = fullResponse.resultList.find(
    x => Number(x.criteriaId) === Number(criteriaId)
  );

  if (!found) {
    throw new Error(`criteriaId ${criteriaId} not found in response.resultList`);
  }

  ensureStorageDir();

  // จะเก็บแบบ object เดียว (แนะนำ)
  fs.writeFileSync(FILE_PATH, JSON.stringify(found, null, 2), 'utf-8');
}



module.exports = { saveCriteriaResponseById };
