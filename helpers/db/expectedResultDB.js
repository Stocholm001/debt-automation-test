// //db\expectedResultDB.js

// function validateDccCalendarTransaction({
//     criteriaType,
//     assignRows,
//     queryRows
//   }) {
  
//     const errors = [];
  
//     const checkField = (jobType, field, actual, expected) => {
//       if (expected === 'NOT_NULL') {
//         if (actual == null || actual === '') {
//           errors.push(
//             `[${jobType}] ${field} expected NOT_NULL but got ${actual}`
//           );
//         }
//         return;
//       }
  
//       if (actual !== expected) {
//         errors.push(
//           `[${jobType}] ${field} expected ${expected} but got ${actual}`
//         );
//       }
//     };
  
//     const validateRows = (rows, jobType, mode) => {
//       if (!rows || rows.length === 0) {
//         errors.push(`[${jobType}] No rows found`);
//         return;
//       }
  
//       rows.forEach(row => {
//         if (mode === 'SUCCESS') {
//           checkField(jobType, 'RUN_RESULT_FLAG', row.RUN_RESULT_FLAG, 'S');
//           checkField(jobType, 'RUN_RESULT_DESC', row.RUN_RESULT_DESC, 'SUCCESS');
//           checkField(jobType, 'PREJOB_ID', row.PREJOB_ID, 'NOT_NULL');
//           checkField(jobType, 'JOB_ID', row.JOB_ID, null);
//           checkField(jobType, 'EXECUTE_DTM', row.EXECUTE_DTM, 'NOT_NULL');
//         }
  
//         if (mode === 'NOTHING') {
//           checkField(jobType, 'RUN_RESULT_FLAG', row.RUN_RESULT_FLAG, 'N');
//           checkField(jobType, 'RUN_RESULT_DESC', row.RUN_RESULT_DESC, 'NOTHING');
//           checkField(jobType, 'JOB_ID', row.JOB_ID, null);
//           checkField(jobType, 'EXECUTE_DTM', row.EXECUTE_DTM, null);
//         }
//       });
//     };

    
  
//     if (criteriaType === 'CRITERIA') {
//       validateRows(queryRows, 'QUERY', 'NOTHING');
//       validateRows(assignRows, 'ASSIGN', 'NOTHING');
//     }
  
//     if (criteriaType === 'LOADTEXT') {
//       validateRows(queryRows, 'QUERY', 'SUCCESS');
//       validateRows(assignRows, 'ASSIGN', 'NOTHING');
//     }
  
//     return {
//       isValid: errors.length === 0,
//       errors
//     };
//   }
  
  

  
  

  
//   module.exports = { validateDccCalendarTransaction };
  
// db\expectedResultDB.js

function validateDccCalendarTransaction({
    criteriaType,
    assignRows,
    queryRows,
    preassignIds   //พิ่มตรงนี้
  }) {
  
    const errors = [];
  
    const checkField = (jobType, field, actual, expected) => {
      if (expected === 'NOT_NULL') {
        if (actual == null || actual === '') {
          errors.push(
            `[${jobType}] ${field} expected NOT_NULL but got ${actual}`
          );
        }
        return;
      }
  
      if (actual !== expected) {
        errors.push(
          `[${jobType}] ${field} expected ${expected} but got ${actual}`
        );
      }
    };
  
    const validateRows = (rows, jobType, mode) => {
      if (!rows || rows.length === 0) {
        errors.push(`[${jobType}] No rows found`);
        return;
      }
  
      rows.forEach(row => {
  
        if (mode === 'SUCCESS') {
          checkField(jobType, 'RUN_RESULT_FLAG', row.RUN_RESULT_FLAG, 'S');
          checkField(jobType, 'RUN_RESULT_DESC', row.RUN_RESULT_DESC, 'SUCCESS');
          checkField(jobType, 'PREJOB_ID', row.PREJOB_ID, 'NOT_NULL');
          checkField(jobType, 'JOB_ID', row.JOB_ID, null);
          checkField(jobType, 'EXECUTE_DTM', row.EXECUTE_DTM, 'NOT_NULL');
        }
  
        if (mode === 'NOTHING') {
          checkField(jobType, 'RUN_RESULT_FLAG', row.RUN_RESULT_FLAG, 'N');
          checkField(jobType, 'RUN_RESULT_DESC', row.RUN_RESULT_DESC, 'NOTHING');
          checkField(jobType, 'JOB_ID', row.JOB_ID, null);
          checkField(jobType, 'EXECUTE_DTM', row.EXECUTE_DTM, null);
  
          // 🔥 เช็ค PREJOB_ID เฉพาะ LOADTEXT + ASSIGN เท่านั้น
          if (
            criteriaType === 'LOADTEXT' &&
            jobType === 'ASSIGN' &&
            preassignIds &&
            !preassignIds.includes(row.PREJOB_ID)
          ) {
            errors.push(
              `[${jobType}] PREJOB_ID expected in ${JSON.stringify(preassignIds)} but got ${row.PREJOB_ID}`
            );
          }
        }
  
      });
    };
  
    if (criteriaType === 'CRITERIA') {
      validateRows(queryRows, 'QUERY', 'NOTHING');
      validateRows(assignRows, 'ASSIGN', 'NOTHING');
    }
  
    if (criteriaType === 'LOADTEXT') {
      validateRows(queryRows, 'QUERY', 'SUCCESS');
      validateRows(assignRows, 'ASSIGN', 'NOTHING');
    }
  
    return {
      isValid: errors.length === 0,
      errors
    };
  }
  
  module.exports = { validateDccCalendarTransaction };
  