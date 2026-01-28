const { expect } = require('@playwright/test');

const CATEGORY_SUB_MAP = {
  B: ['B/SME', 'B/KEY'], // 'B/SME', 'B/KEY'
  E: ['E/ROY', 'E/TOT'], // 'E/ROY', 'E/TOT'
  G: ['G/EMB', 'G/NON', 'G/GOV', 'G/STA'],   // 'G/EMB', 'G/NON', 'G/GOV', 'G/STA'
  I: ['I/AIS'], // 'I/AIS', 'I/PRE'
  R: ['R/FOR', 'R/THA'], // 'R/FOR', 'R/THA'
};




async function checkByValue(page, value) {
  await page
    .locator('mat-checkbox')
    .locator(`input[type="checkbox"][value="${value}"]`)
    .check();
}



async function selectCategoryWithSub(page, ...categories) {
  for (const category of categories) {
    // เลือก Category
    await checkByValue(page, category);

    // เลือก Sub Category ของ Category นั้น
    const subs = CATEGORY_SUB_MAP[category] || [];
    for (const sub of subs) {
      await page.locator(`input[type="checkbox"][value="${sub}"]`).waitFor({ state: 'visible' });
      await checkByValue(page, sub);
    }
  }
}



module.exports = { selectCategoryWithSub };
