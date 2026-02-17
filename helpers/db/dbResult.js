const { expect } = require('@playwright/test');


//helpers\db\dbResult.js

function DbResultInCalendarTransaction({
    criteriaId,
    jobTypes,
    ModId,
    exists2,

  }) {
    return {
      CalendarTransaction: {
        criteriaId,
        jobTypes,
        ModId,
        exists: exists2,

      }
    }
}



function DbResultCalendarTransactionByJobType({
  criteriaId,
  assignRows,
  queryRows,
  criteriaTypes = [],
  exists2,
}) {

  const dcc_calendar_transaction = [];

  if (queryRows?.length) {
    dcc_calendar_transaction.push({
      JOB_TYPE: 'QUERY',
      ...queryRows[0],
    });
  }

  if (assignRows?.length) {
    dcc_calendar_transaction.push({
      JOB_TYPE: 'ASSIGN',
      ...assignRows[0],
    });
  }

  return {
    CalendarTransaction: {
      criteriaId,
      exists: exists2,
      criteria_type: criteriaTypes,
      dcc_calendar_transaction,
    },
  };
}



function buildDbResult({
    criteriaId,
    exists1,
    jobTypes,
    exists3,
    exists4,
  }) {
    return {
      CriteriaMaster: {
        table: 'CriteriaMaster',
        criteriaId,
        exists: exists1,
      },
  
      CalendarTransaction: {
        table: 'CalendarTransaction',
        criteriaId,
        jobTypes,
      },
  
      DccCriteriaHistory: {
        table: 'DccCriteriaHistory',
        criteriaId,
        exists: exists3,
      },
  
      DccTempTransaction: {
        table: 'DccTempTransaction',
        criteriaId,
        exists: exists4,
      },
    };
  }



  function buildTempTransactionResult({
    criteriaId,
    modeId,
    tempRows = [],
    exists
  }) {
  
    const billingAccounts = tempRows.map(r => r.BILLING_ACC_NUM);
  
    return {
      DccTempTransaction: {
        table: 'DccTempTransaction',
        modeId,
        criteriaId,
        exists,
        totalBA: billingAccounts.length,
        billingAccounts
      }
    };
  }
  
  function SaveDccCriteriaHistoryResult({
    criteriaId,
    modeId,
    exists
  }) {
  
  
    return {
      DccTempTransaction: {
        table: 'DccCriteriaHistory',
        modeId,
        criteriaId,
        exists,
      }
    };
  }
  



module.exports = { DbResultInCalendarTransaction, DbResultCalendarTransactionByJobType, buildDbResult, buildTempTransactionResult };