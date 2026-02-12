// helpers/db/criteriaRepo.js
const db = require('./oracleClient');

// async function existsCriteriaMaster(criteriaId) {
//   const sql = `
//     SELECT COUNT(1) AS CNT
//     FROM dcc_criteria_master
//     WHERE criteria_id = :criteriaId
//       AND mode_id IN ('TS', 'TSC')
//   `;

//   const rows = await db.query(sql, {
//     criteriaId: Number(criteriaId),
//   });

//   return Number(rows[0]?.CNT ?? 0) > 0;
// }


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


async function getCriteriaTypesByCriteriaId(
  criteriaId,
  expectedCriteriaType 
) {
  const sql = `
    SELECT criteria_type
    FROM dcc_criteria_master
    WHERE criteria_id = :criteriaId
      AND mode_id IN ('TS', 'TSC')
  `;

  const rows = await db.query(sql, {
    criteriaId: Number(criteriaId),
  });

  if (!Array.isArray(rows)) {
    return [];
  }

  let types = rows
    .map(r => r.CRITERIA_TYPE ?? r.criteria_type)
    .filter(Boolean);

  
  if (expectedCriteriaType) {
    types = types.filter(t => t === expectedCriteriaType);
  }

  return [...new Set(types)];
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



async function getCalendarTransactionByCriteria(criteriaId) {
  const sql = `
    SELECT JOB_TYPE, MODE_ID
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


async function getCalendarTransactionByCriteriaAndJobType(
  criteriaId,
  modeId,
  jobType
) {
  const sql = `
    SELECT
      c.MODE_ID,
      c.CRITERIA_ID,
      c.JOB_TYPE,
      c.PREJOB_ID,
      c.JOB_ID,
      c.EXECUTE_DTM,
      c.RUN_RESULT_FLAG,
      c.RUN_RESULT_DESC,
      c.ROWID
    FROM dcc_calendar_transaction c
    WHERE c.CRITERIA_ID = :criteriaId
      AND c.MODE_ID = :modeId
      AND c.JOB_TYPE = :jobType
  `;

  return db.query(sql, {
    criteriaId: Number(criteriaId),
    modeId,
    jobType,
  });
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


module.exports = { existsCriteriaMaster, 
  getCalendarTransactionByCriteria, 
  existsCalendarTransaction, 
  getCalendarTransactionByCriteriaAndJobType, 
  getCriteriaTypesByCriteriaId,
  getById,
};
