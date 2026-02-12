const { expect } = require('@playwright/test');

//db\expectedResultDB.js

// function validateDccCalendarTransaction({
//     criteriaType,
//     assignRows,
//     queryRows
//   }) {
  
//     if (criteriaType === 'CRITERIA') {
  
//       const validateRows = (rows) => {
//         if (!rows || rows.length === 0) return false;
  
//         return rows.every(row =>
//           row.RUN_RESULT_FLAG === 'N' &&
//           row.RUN_RESULT_DESC === 'NOTHING' &&
//           row.PREJOB_ID == null &&
//           row.JOB_ID == null &&
//           row.EXECUTE_DTM == null
//         );
//       };
  
//       return validateRows(queryRows) && validateRows(assignRows);
//     }
  
//     return false;
//   }

function validateDccCalendarTransaction({
    criteriaType,
    assignRows,
    queryRows
  }) {
  
    const validateRows = (rows, expectNotNull = false) => {
      if (!rows || rows.length === 0) return false;
  
      return rows.every(row =>
        row.RUN_RESULT_FLAG === (expectNotNull ? 'S' : 'N') &&
        row.RUN_RESULT_DESC === (expectNotNull ? 'SUCCESS' : 'NOTHING') &&
        row.PREJOB_ID != null &&
        row.JOB_ID == null &&
        (
          expectNotNull
            ? row.EXECUTE_DTM != null && row.EXECUTE_DTM !== ''
            : row.EXECUTE_DTM == null
        )
      );
    };
  
    if (criteriaType === 'CRITERIA') {
      return validateRows(queryRows, false) &&
             validateRows(assignRows, false);
    }
  
    if (criteriaType === 'LOADTEXT') {
      return validateRows(queryRows, true) &&
             validateRows(assignRows, true);
    }
  
    return false;
  }
  

  
  

  
  module.exports = { validateDccCalendarTransaction };
  
