// helpers/db/criteriaRepo.js
const db = require('./oracleClient');

async function maxSeq() {
  const sql = `
    select max(report_seq) as MAX_SEQ from dcc_report_lt_criteria
  `;

  const rows = await db.query(sql);

  return rows[0].MAX_SEQ;
}

module.exports = { maxSeq };
