const db = require('../db/oracleClient');

/**
 * ใช้สำหรับ query หลายแถว
 */
async function querySql(sql, binds = {}) {
  try {
    const rows = await db.query(sql, binds);
    return rows;
  } catch (err) {
    console.error('[querySql ERROR]', err);
    throw err;
  }
}

/**
 * ใช้สำหรับ query แถวเดียว (เอา row แรก)
 */
async function queryOne(sql, binds = {}) {
  const rows = await querySql(sql, binds);
  return rows[0] || null;
}

module.exports = {
  querySql,
  queryOne,
};
