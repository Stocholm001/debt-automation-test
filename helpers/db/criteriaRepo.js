// helpers/db/criteriaRepo.js
const db = require('./oracleClient');

async function existsCriteriaMaster(criteriaId) {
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



async function existsCalendarTransaction(criteriaId) {
  const sql = `
    SELECT COUNT(1) AS CNT
    FROM dcc_calendar_transaction
    WHERE criteria_id = :criteriaId
  `;

  const rows = await db.query(sql, {
    criteriaId: Number(criteriaId),
  });

  return Number(rows[0]?.CNT ?? 0) > 0;
}




// async function getCalendarTransactionByCriteria(criteriaId) {
//   const sql = `
//     SELECT DISTINCT JOB_TYPE
//     FROM dcc_calendar_transaction
//     WHERE criteria_id = :criteriaId
//       AND mode_id IN ('TS', 'TSC')
//   `;

//   return db.query(sql, { criteriaId: Number(criteriaId) });
// }
async function getCalendarTransactionByCriteria(criteriaId) {
  const sql = `
    SELECT JOB_TYPE
    FROM dcc_calendar_transaction
    WHERE criteria_id = :criteriaId
      AND mode_id IN ('TS', 'TSC')
      AND set_seq = (
        SELECT MAX(set_seq)
        FROM dcc_calendar_transaction
        WHERE criteria_id = :criteriaId
          AND mode_id IN ('TS', 'TSC')
      )
  `;

  return db.query(sql, { criteriaId: Number(criteriaId) });
}





async function getById(criteriaId, lastUpdateBy) {
  const sql = `
    SELECT *
    FROM (
      SELECT *
      FROM dcc_criteria_master
      WHERE criteria_id = :criteriaId
        AND last_update_by = :lastUpdateBy
      ORDER BY last_update_dtm DESC
    )
    WHERE ROWNUM = 1
  `;

  const rows = await db.query(sql, {
    criteriaId: Number(criteriaId),
    lastUpdateBy: String(lastUpdateBy),
  });

  return rows[0] || null;
}


module.exports = { existsCriteriaMaster, getCalendarTransactionByCriteria, existsCalendarTransaction, getById };
