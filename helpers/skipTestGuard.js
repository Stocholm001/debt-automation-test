const { test } = require('@playwright/test');
const { saveDbResultDB } = require('../helpers/saveDbResultDB.helper')


function skipIfCriteriaNotMatch(testName, data, expectedType) {
    const isMatch = data.criteriaType.value === expectedType;
  
    if (!isMatch) {
      saveDbResultDB(testName, {
        status: 'SKIPPED',
        reason: `Skip because criteriaType is not ${expectedType}`
      });
  
      test.skip(true, `Skip because criteriaType is not ${expectedType}`);
    }
  }


module.exports = { skipIfCriteriaNotMatch };
