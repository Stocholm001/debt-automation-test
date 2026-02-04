// // helpers/getVariable/expectCriteriaFields.helpers.js

// function normalize(value) {
//     if (value === null || value === undefined) return null;
//     return String(value).replace(/\s+/g, ' ').trim();
//   }
  
//   function normalizeNumber(value) {
//     if (value === null || value === undefined || value === '') return null;
//     return Number(value);
//   }
  
//   /**
//    * @param {import('@playwright/test').expect} expect
//    * @param {object} criteriaResponse  // ข้อมูลจากหน้าเว็บ
//    * @param {object} dbRow              // ข้อมูลจาก DB
//    * @param {Array<{json:string, db:string, type?:'string'|'number'}>} mapping
//    */
//   function expectCriteriaMatchesDb(expect, criteriaResponse, dbRow, mapping) {
//     for (const m of mapping) {
//         const jsonVal = (m.expected !== undefined) ? m.expected : criteriaResponse[m.json];
//         const dbVal = dbRow[m.db];
  
//       if (m.type === 'number') {
//         expect(
//           normalizeNumber(dbVal),
//           `Field ${m.json} <> ${m.db}`
//         ).toBe(normalizeNumber(jsonVal));
//       } else {
//         // default = string
//         expect(
//           normalize(dbVal),
//           `Field ${m.json} <> ${m.db}`
//         ).toBe(normalize(jsonVal));
//       }
//     }
//   }
  
//   module.exports = { expectCriteriaMatchesDb };
  


const fs = require('fs');
const path = require('path');

function normalize(value) {
  if (value === null || value === undefined) return null;
  return String(value).replace(/\s+/g, ' ').trim();
}

function normalizeNumber(value) {
  if (value === null || value === undefined || value === '') return null;
  return Number(value);
}

// เพิ่มแค่นี้ เพื่อรองรับ m.type === 'date'
function normalizeDate(value) {
  if (value === null || value === undefined || value === '') return null;

  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;

  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

function saveCompareResult(data) {
  const dir = path.join(process.cwd(), 'test-results', 'TC004-Verify-field-in-database-after-created-criteria');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const filePath = path.join(
    dir,
    `criteria_${data.criteriaId}_${Date.now()}.json`
  );

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  console.log('[DB-COMPARE] saved:', filePath);
}

/**
 * @param {import('@playwright/test').expect} expect
 * @param {object} criteriaResponse
 * @param {object} dbRow
 * @param {Array<{json:string, db:string, type?:'string'|'number'|'date', expected?:any}>} mapping
 */
function expectCriteriaMatchesDb(expect, criteriaResponse, dbRow, mapping) {
  const results = [];

  for (const m of mapping) {
    const jsonVal =
      m.expected !== undefined ? m.expected : criteriaResponse[m.json];
    const dbVal = dbRow[m.db];

    let pass = false;

    if (m.type === 'number') {
      pass = normalizeNumber(dbVal) === normalizeNumber(jsonVal);

      expect(
        normalizeNumber(dbVal),
        `Field ${m.json} <> ${m.db}`
      ).toBe(normalizeNumber(jsonVal));

    } else if (m.type === 'date') {
      pass = normalizeDate(dbVal) === normalizeDate(jsonVal);

      expect(
        normalizeDate(dbVal),
        `Field ${m.json} <> ${m.db}`
      ).toBe(normalizeDate(jsonVal));

    } else {
      pass = normalize(dbVal) === normalize(jsonVal);

      expect(
        normalize(dbVal),
        `Field ${m.json} <> ${m.db}`
      ).toBe(normalize(jsonVal));
    }

    results.push({
      jsonField: m.json,
      dbField: m.db,
      expected: jsonVal,
      actual: dbVal,
      pass,
    });
  }

  // เขียน report หลังเทียบเสร็จ 
  saveCompareResult({
    criteriaId: criteriaResponse.criteriaId,
    lastUpdateBy: criteriaResponse.lastUpdateBy,
    comparedAt: new Date().toISOString(),
    summary: {
      total: results.length,
      passed: results.filter(r => r.pass).length,
      failed: results.filter(r => !r.pass).length,
    },
    results,
  });
}

//  export แบบเดิม: มีแค่ตัวเดียว
module.exports = { expectCriteriaMatchesDb };

