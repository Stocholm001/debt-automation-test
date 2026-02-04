const db = require('./oracleClient');

async function existsDccCriteriaHistory(criteriaId) {
  const sql = `
    SELECT COUNT(1) AS CNT
    FROM dcc_criteria_history
    WHERE criteria_id = :criteriaId
      AND mode_id IN ('TS', 'TSC')
  `;

  const rows = await db.query(sql, {
    criteriaId: Number(criteriaId),
  });

  return Number(rows[0]?.CNT ?? 0) > 0;
}



async function existsDccTempTransaction(criteriaId) {
    const sql = `
      SELECT COUNT(1) AS CNT
      FROM dcc_temp_transaction
      WHERE criteria_id = :criteriaId
        AND mode_id IN ('TS', 'TSC')
    `;
  
    const rows = await db.query(sql, {
      criteriaId: Number(criteriaId),
    });
  
    return Number(rows[0]?.CNT ?? 0) > 0;
  }


module.exports = { existsDccCriteriaHistory, existsDccTempTransaction };








module.exports = { existsDccCriteriaHistory, existsDccTempTransaction }




