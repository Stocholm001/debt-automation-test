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

// function validateDccCalendarTransaction({
//     criteriaType,
//     assignRows,
//     queryRows,
//     preassignIds   //พิ่มตรงนี้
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
  
//           // 🔥 เช็ค PREJOB_ID เฉพาะ LOADTEXT + ASSIGN เท่านั้น
//           if (
//             criteriaType === 'LOADTEXT' &&
//             jobType === 'ASSIGN' &&
//             preassignIds &&
//             !preassignIds.includes(row.PREJOB_ID)
//           ) {
//             errors.push(
//               `[${jobType}] PREJOB_ID expected in ${JSON.stringify(preassignIds)} but got ${row.PREJOB_ID}`
//             );
//           }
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

// function isTodayLocal(dateValue) {
//     if (!dateValue) return false;
  
//     const dbDate = new Date(dateValue);
//     const today = new Date();
  
//     return (
//       dbDate.getFullYear() === today.getFullYear() &&
//       dbDate.getMonth() === today.getMonth() &&
//       dbDate.getDate() === today.getDate()
//     );
//   }
  
//   function validateDccCalendarTransaction({
//     criteriaType,
//     assignRows,
//     queryRows,
//     preassignIds
//   }) {
  
//     const errors = [];
  
//     const checkField = (jobType, field, actual, expected) => {
  
//       // ===== NOT_NULL =====
//       if (expected === 'NOT_NULL') {
//         if (actual == null || actual === '') {
//           errors.push(
//             `[${jobType}] ${field} expected NOT_NULL but got ${actual}`
//           );
//         }
//         return;
//       }
  
//       // ===== TODAY =====
//       if (expected === 'TODAY') {
//         if (!isTodayLocal(actual)) {
//           errors.push(
//             `[${jobType}] ${field} expected TODAY but got ${actual}`
//           );
//         }
//         return;
//       }
  
//       // ===== NULL =====
//       if (expected === null) {
//         if (actual !== null) {
//           errors.push(
//             `[${jobType}] ${field} expected null but got ${actual}`
//           );
//         }
//         return;
//       }
  
//       // ===== NORMAL VALUE =====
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
  
//           // เปลี่ยนตรงนี้เป็น TODAY
//           checkField(jobType, 'EXECUTE_DTM', row.EXECUTE_DTM, 'TODAY');
//         }
  
//         if (mode === 'NOTHING') {
//           checkField(jobType, 'RUN_RESULT_FLAG', row.RUN_RESULT_FLAG, 'N');
//           checkField(jobType, 'RUN_RESULT_DESC', row.RUN_RESULT_DESC, 'NOTHING');
//           checkField(jobType, 'JOB_ID', row.JOB_ID, null);
//           checkField(jobType, 'EXECUTE_DTM', row.EXECUTE_DTM, null);
  
//           // เช็ค PREJOB_ID เฉพาะ LOADTEXT + ASSIGN
//           if (
//             criteriaType === 'LOADTEXT' &&
//             jobType === 'ASSIGN' &&
//             preassignIds &&
//             !preassignIds.includes(row.PREJOB_ID)
//           ) {
//             errors.push(
//               `[${jobType}] PREJOB_ID expected in ${JSON.stringify(preassignIds)} but got ${row.PREJOB_ID}`
//             );
//           }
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
  
  

function isTodayLocal(dateValue) {
    if (!dateValue) return false;
  
    const dbDate = new Date(dateValue);
    const today = new Date();
  
    return (
      dbDate.getFullYear() === today.getFullYear() &&
      dbDate.getMonth() === today.getMonth() &&
      dbDate.getDate() === today.getDate()
    );
  }
  
  function validateDccCalendarTransaction({
    actualRows,
    expectedCondition
  }) {
    const errors = [];
  
    if (!actualRows || actualRows.length === 0) {
      return {
        isValid: false,
        errors: ['No rows returned from dcc_calendar_transaction']
      };
    }
  
    actualRows.forEach(row => {
  
      // ✅ FIX ตรงนี้
      const jobType =
        row.JOB_TYPE ||
        row.job_type ||
        row.JOBTYPE ||
        row.jobType;
  
      if (!jobType) {
        errors.push(`JOB_TYPE is missing in row: ${JSON.stringify(row)}`);
        return;
      }
  
      const expected = expectedCondition[jobType];
  
      if (!expected) {
        errors.push(`[${jobType}] No expected condition defined`);
        return;
      }
  
      Object.keys(expected).forEach(field => {
  
        const expectedValue = expected[field];
        const actualValue = row[field];
  
        if (expectedValue === 'TODAY') {
          if (!isTodayLocal(actualValue)) {
            errors.push(
              `[${jobType}] ${field} expected TODAY but got ${actualValue}`
            );
          }
          return;
        }
  
        if (Array.isArray(expectedValue)) {
          if (!expectedValue.includes(actualValue)) {
            errors.push(
              `[${jobType}] ${field} expected one of ${expectedValue} but got ${actualValue}`
            );
          }
          return;
        }
  
        if (expectedValue === null) {
          if (actualValue !== null) {
            errors.push(
              `[${jobType}] ${field} expected null but got ${actualValue}`
            );
          }
          return;
        }
  
        if (actualValue !== expectedValue) {
          errors.push(
            `[${jobType}] ${field} expected ${expectedValue} but got ${actualValue}`
          );
        }
  
      });
  
    });
  
    return {
      isValid: errors.length === 0,
      errors
    };
  }


  function validateDccCriteriaHistory({
    actualRows,
    criteriaId,
    modeId,
    preassignId   //เปลี่ยนเป็น single value
  }) {
  
    const errors = [];
  
    if (!actualRows || actualRows.length === 0) {
      return { isValid: false, errors: ['No rows returned'] };
    }
  
    const row = actualRows[0]; // ใช้แค่ row เดียว
  
    if (row.CRITERIA_ID !== criteriaId) {
      errors.push(
        `CRITERIA_ID expected ${criteriaId} but got ${row.CRITERIA_ID}`
      );
    }
  
    if (row.MODE_ID !== modeId) {
      errors.push(
        `MODE_ID expected ${modeId} but got ${row.MODE_ID}`
      );
    }
  
    if (row.PREASSIGN_ID !== preassignId) {
      errors.push(
        `PREASSIGN_ID expected ${preassignId} but got ${row.PREASSIGN_ID}`
      );
    }
  
    return {
      isValid: errors.length === 0,
      errors
    };
  }
  


  function validateCalendarTransactionModeAndJobType({
    actualRows,
    criteriaId,
    expectedModeId,
    expectedJobTypes
  }) {
  
    const errors = [];
  
    let modeIds = [];
    let jobTypes = [];
  
    if (!actualRows || actualRows.length === 0) {
      errors.push(
        `criteriaId ${criteriaId} not found in dcc_calendar_transaction`
      );
    } else {
  
      jobTypes = [...new Set(
        actualRows
          .map(r =>
            r.JOB_TYPE ||
            r.job_type ||
            r.JOBTYPE ||
            r.jobType
          )
          .filter(t => t && t !== 'GENERATE')
      )].sort();
  
      modeIds = [...new Set(
        actualRows
          .map(r =>
            r.MODE_ID ||
            r.mode_id ||
            r.MODEID ||
            r.modeId
          )
          .filter(Boolean)
      )];
  
      if (!modeIds.includes(expectedModeId)) {
        errors.push(
          `expected ModeId ${expectedModeId} but got ${modeIds.join(',')}`
        );
      }
  
      if (jobTypes.join(',') !== expectedJobTypes.sort().join(',')) {
        errors.push(
          `expected ${expectedJobTypes.join(',')} but got ${jobTypes.join(',')}`
        );
      }
    }
  
    return {
      isValid: errors.length === 0,
      errors,
      actual: { modeIds, jobTypes }
    };
  }
  
  
  
  module.exports = { validateDccCalendarTransaction, validateDccCriteriaHistory, validateCalendarTransactionModeAndJobType };
  
  
  
  