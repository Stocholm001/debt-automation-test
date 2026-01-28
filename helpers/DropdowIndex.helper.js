const { expect } = require('@playwright/test');


    const dropdownIndex = {
      regionCode: 0,
      companyCode: 1,
      billCycle: 2,
      paymentType: 3,
      BAStatus: 4,
      MobileStatus:5,
      ProductGroup:6,
    };
    
    async function openDropdown(page, key) {
      await page
        .locator('div.multiselect-dropdown')
        .nth(dropdownIndex[key])
        .locator('.dropdown-btn span')
        .click({ force: true });
    }


    //     async function selectMultiSelectOption(page, label) {
    //   await page
    //     .locator('div.dropdown-list:not([hidden])')
    //     .locator('li.multiselect-item-checkbox')
    //     .filter({ hasText: label })
    //     .first()
    //     .click();
    // }
    async function selectMultiSelectOption(page, label) {
      const list = page.locator('div.dropdown-list:not([hidden])');
      await list.waitFor({ state: 'visible', timeout: 60_000 });
    
      const labels = Array.isArray(label)
        ? label.map(s => String(s).trim()).filter(Boolean)
        : String(label).split(',').map(s => s.trim()).filter(Boolean);
    
      for (const one of labels) {
        await list
          .locator('li.multiselect-item-checkbox')
          .filter({ hasText: new RegExp(`^\\s*${escapeRegExp(one)}\\s*$`) }) // ให้ตรงคำว่า ALL จริงๆ
          .first()
          .click();
      }
    }
    
    function escapeRegExp(str) {
      return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    
    


module.exports = { dropdownIndex, openDropdown, selectMultiSelectOption };