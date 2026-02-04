const { expect } = require('@playwright/test');


// helpers/getLatestCriteriaFromResponse.helpers.js
function getLatestCriteriaFromResponse(response, userId) {
    const list = response.resultList.filter(x => x.create_by === userId);
  
    if (list.length === 0) {
      throw new Error(`ไม่พบ criteria ของ user ${userId}`);
    }
  
    return list.reduce((max, cur) =>
      Number(cur.criteriaId) > Number(max.criteriaId) ? cur : max
    );
  }
  
  module.exports = { getLatestCriteriaFromResponse };