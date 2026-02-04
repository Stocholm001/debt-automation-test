const { expect } = require('@playwright/test');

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
  
  module.exports = { buildDbResult };
  