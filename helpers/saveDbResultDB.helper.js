// const fs = require('fs');
// const path = require('path');

// function saveDbResultDB(testName, data) {
//   const dir = path.join(process.cwd(), 'test-results', testName);
//   if (!fs.existsSync(dir)) {
//     fs.mkdirSync(dir, { recursive: true });
//   }

//   const filePath = path.join(dir, 'db-result.json');
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
// }



// module.exports = { saveDbResultDB };
const fs = require('fs');
const path = require('path');   // ✅ ต้องมีบรรทัดนี้

function saveDbResultDB(testName, ...data) {
  const dir = path.join(process.cwd(), 'test-results', testName);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const filePath = path.join(dir, 'db-result.json');

  fs.writeFileSync(
    filePath,
    JSON.stringify(data, null, 2),
    'utf-8'
  );
}

module.exports = { saveDbResultDB };