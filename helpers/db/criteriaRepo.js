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
  modeIds,
  jobType
) {

  // ถ้าเป็น string ให้แปลงเป็น array
  if (!Array.isArray(modeIds)) {
    modeIds = [modeIds];
  }

  const binds = {
    criteriaId,
    jobType
  };

  const modePlaceholders = modeIds
    .map((mode, index) => {
      const key = `mode${index}`;
      binds[key] = mode;
      return `:${key}`;
    })
    .join(', ');

  const sql = `
    SELECT
      c.MODE_ID,
      c.JOB_TYPE,
      c.PREJOB_ID,
      c.JOB_ID,
      c.EXECUTE_DTM,
      c.RUN_RESULT_FLAG,
      c.RUN_RESULT_DESC,
      c.ROWID
    FROM dcc_calendar_transaction c
    WHERE c.CRITERIA_ID = :criteriaId
      AND c.MODE_ID IN (${modePlaceholders})
      AND c.JOB_TYPE = :jobType
  `;

  return db.query(sql, binds);
}


async function getTempTransactionByCriteriaAndMode(
  criteriaId,
  modeId
) {
  const sql = `
    SELECT
      d.MODE_ID,
      d.CRITERIA_ID,
      d.BILLING_ACC_NUM,
      d.PREASSIGN_ID
    FROM dcc_temp_transaction d
    WHERE d.CRITERIA_ID = :criteriaId
      AND d.MODE_ID = :modeId
  `;

  return db.query(sql, {
    criteriaId,
    modeId
  });
}

async function getDccCriteriaHistory(
  criteriaId,
  modeIds,
  
) {

  if (!Array.isArray(modeIds)) {
    modeIds = [modeIds];
  }

  const binds = {
    criteriaId,
    
  };

  const modePlaceholders = modeIds
    .map((mode, index) => {
      const key = `mode${index}`;
      binds[key] = mode;
      return `:${key}`;
    })
    .join(', ');

  const sql = `
    SELECT
      c.CRITERIA_ID,
      c.MODE_ID,
      c.PREASSIGN_ID

    FROM DCC_CRITERIA_HISTORY c
    WHERE c.CRITERIA_ID = :criteriaId
      AND c.MODE_ID IN (${modePlaceholders})
  `;

  return db.query(sql, binds);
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
  getTempTransactionByCriteriaAndMode,
  getDccCriteriaHistory
};
