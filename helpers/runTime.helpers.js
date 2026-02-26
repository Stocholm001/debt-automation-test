const { expect } = require('@playwright/test');

async function radioButtonrunTimeFlag(page, value) {
    await page
      .locator('mat-radio-group[formcontrolname="runType"]')
      .locator(`input[type=radio][value="${value}"]`)
      .check();
  }

//Weekly
async function selectRunWeekDay(page, dayLabel) {
  await page.locator('#runWeek').waitFor({ state: 'visible' });
  await page.locator('#runWeek').selectOption({ label: dayLabel });
}


  //BillCycle
    async function billCycleValue(page, number) {
      await page
        .locator('tr', {hasText: number})
        .locator('input[type=checkbox]')
        .check();

    }


  //OneTimeOnly
  async function setOneTimeOnlyDate(page, dateValue) {
    await page.evaluate((value) => {
      const input = document.querySelector('#oneTimeOnlyDate');
  
      if (!input) return;
  
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    }, dateValue);
  }

  
  
  
//Monthly
async function selectRunMonth(page, daysLabel) {
  const dd = page.locator('#runMonth');
    await dd.waitFor({ state: 'visible' });
    await dd.selectOption({ label: daysLabel }); 
  }



async function selectBillCycleCheckbox(page, billCycleValue) {
  const row = page.getByRole('row').filter({
    has: page.getByRole('cell', { name: billCycleValue, exact: true })
  });

    await row.getByRole('checkbox').check();
    await page.getByRole('button', {name: ' Submit '}).click();


  }
  

  

module.exports= { radioButtonrunTimeFlag, selectRunWeekDay, billCycleValue, setOneTimeOnlyDate, selectRunMonth, selectBillCycleCheckbox  };