const { expect } = require('@playwright/test');


async function radioButtonrunTimeFlag(page, value) {
    await page
      .locator('mat-radio-group[formcontrolname="runType"]')
      .locator(`input[type=radio][value="${value}"]`)
      .check();
  }




  //Weekly
  async function selectRunWeekDay(page, dayLabel) {
    const dd = page.locator('#runWeek');
    await dd.waitFor({ state: 'visible' });
    await dd.selectOption({ label: dayLabel }); // 'Thursday'
  }




    //BillCycle
    
    async function billCycleValue(page, number) {
      await page
        .locator('tr', {hasText: number})
        .locator('input[type=checkbox]')
        .check();

    }


    
//OneTimeOnly

async function setOneTimeOnlyDate(page, date) {
    await page.evaluate((val) => {
      const input = document.querySelector('#oneTimeOnlyDate');
      input.value = val;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    }, date);
  }
  
  




//Monthly

    async function selectRunMonth(page, daysLabel) {
        const dd = page.locator('#runMonth');
            await dd.waitFor({ state: 'visible' });
            await dd.selectOption({ label: daysLabel }); 
  }
  

module.exports= { radioButtonrunTimeFlag, selectRunWeekDay, billCycleValue, setOneTimeOnlyDate, selectRunMonth   };