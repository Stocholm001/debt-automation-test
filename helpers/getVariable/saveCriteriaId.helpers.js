const fs = require('fs');



const FILE_PATH = 'storage/criteria.json';

function saveCriteriaId(criteriaId) {
  fs.writeFileSync(
    'storage/criteria.json',
    JSON.stringify({ criteriaId }),
    'utf-8'
  );
}

function loadCriteriaId() {
    if (!fs.existsSync(FILE_PATH)) {
      throw new Error('criteria.json not found. Please run @TC002 first.');
    }
  
    const raw = fs.readFileSync(FILE_PATH, 'utf-8');
    const { criteriaId } = JSON.parse(raw);
    return criteriaId;
  }



module.exports = { saveCriteriaId, loadCriteriaId,  };



