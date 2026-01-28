const { expect } = require('@playwright/test');
const { dropdownIndex } = require('./DropdowIndex.helper');




async function expectSelectedRegionCodes(page, values) {
  const regionDD = page
    .locator('div.multiselect-dropdown')
    .nth(dropdownIndex.regionCode);

  const selected = regionDD.locator('.selected-item');

  await expect(selected).toHaveCount(values.length);

  for (const v of values) {
    const code = v.split(':')[0].trim();
    await expect(
      selected.filter({ hasText: code })
    ).toHaveCount(1);
  }
}


async function expectSelectedcompanyCode(page, values) {
    const companyCodeDD = page
      .locator('div.multiselect-dropdown')
      .nth(dropdownIndex.companyCode);
  
    const selected = companyCodeDD.locator('.selected-item');
  
    await expect(selected).toHaveCount(values.length);
  
    for (const v of values) {
      const code = v.split(':')[0].trim();
      await expect(
        selected.filter({ hasText: code })
      ).toHaveCount(1);
    }
  }



  async function expectSelectedbillCycleField(page, values) {
    const billCycleFieldDD = page
      .locator('div.multiselect-dropdown')
      .nth(dropdownIndex.billCycle);
  
    const selected = billCycleFieldDD.locator('.selected-item');
  
    await expect(selected).toHaveCount(values.length);
  
    for (const v of values) {
      const code = v.split(':')[0].trim();
      await expect(
        selected.filter({ hasText: code })
      ).toHaveCount(1);
    }
  }


  async function expectSelectedpaymentTypeField(page, values) {
    const paymentTypeFieldDD = page
      .locator('div.multiselect-dropdown')
      .nth(dropdownIndex.paymentType);
  
    const selected = paymentTypeFieldDD.locator('.selected-item');
  
    await expect(selected).toHaveCount(values.length);
  
    for (const v of values) {
      const code = v.split(':')[0].trim();
      await expect(
        selected.filter({ hasText: code })
      ).toHaveCount(1);
    }
  }


  

module.exports = { expectSelectedRegionCodes, expectSelectedcompanyCode, expectSelectedbillCycleField, expectSelectedpaymentTypeField };
