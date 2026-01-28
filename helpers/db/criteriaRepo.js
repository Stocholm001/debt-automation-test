// helpers/db/criteriaRepo.js
const db = require('./oracleClient');

async function maxSeq() {
  const sql = `
    select max(report_seq) as MAX_SEQ from dcc_report_lt_criteria
  `;

  const rows = await db.query(sql);

  return rows[0].MAX_SEQ;
}

async function existsCriteria(criteriaId) {
  const sql = `
    SELECT COUNT(1) AS CNT
    FROM dcc_criteria_master
    WHERE criteria_id = :criteriaId
      AND mode_id IN ('TS', 'TSC')
  `;

  const rows = await db.query(sql, {
    criteriaId: Number(criteriaId),
  });

  return Number(rows[0]?.CNT ?? 0) > 0;
}

module.exports = { maxSeq, existsCriteria };
