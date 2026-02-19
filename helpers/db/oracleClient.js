// require('dotenv').config();
// const oracledb = require('oracledb');

// // ใช้ Thick mode
// oracledb.initOracleClient({
//   libDir: process.env.OCI_LIB_DIR,
// });

// async function query(sql, binds = {}, options = {}) {
//   const connection = await oracledb.getConnection({
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     connectString: process.env.DB_CONNECT_STRING,
//   });

//   try {
//     const result = await connection.execute(sql, binds, {
//       outFormat: oracledb.OUT_FORMAT_OBJECT,
//       ...options,
//     });
//     return result.rows || [];
//   } finally {
//     await connection.close();
//   }
// }

// module.exports = { query };


require('dotenv').config();
const oracledb = require('oracledb');

// ใช้ Thick mode
oracledb.initOracleClient({
  libDir: process.env.OCI_LIB_DIR,
});

async function query(sql, binds = {}, options = {}) {
  const connection = await oracledb.getConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING,
  });

  try {
    //ใส่ตรงนี้
    console.log('[DB] CONNECT =', process.env.DB_CONNECT_STRING);
    console.log('[DB] USER =', process.env.DB_USER);

    const result = await connection.execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
      ...options,
    });

    return result.rows || [];
  } finally {
    await connection.close();
  }
}

module.exports = { query };




