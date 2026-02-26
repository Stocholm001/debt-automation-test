async function radioButtonSelectDevice(page, value) {
    await page
      .locator('mat-radio-group[formcontrolname="deviceContractFlag"]')
      .locator(`input[type=radio][value=${value}]`)
      .check();
  }



//Radio button in Nego(Y, N, A)
async function radioButtonNegoFlag(page, value) {
    await page
      .locator('mat-radio-group[formcontrolname="negoFlag"]')
      .locator(`input[type=radio][value=${value}]`)
      .check();
  }



  //Radio button in Woc(Y, N, A)
async function radioButtonWocFlag(page, value) {
    await page
      .locator('mat-radio-group[formcontrolname="wocFlag"]')
      .locator(`input[type=radio][value=${value}]`)
      .check();
  }



  //Radio button in exemptFlag(Y, N, A)
  async function radioButtonExemptFlag(page, value) {
    await page
      .locator('mat-radio-group[formcontrolname="exemptFlag"]')
      .locator(`input[type=radio][value=${value}]`)
      .check();
  }


  async function radioOptionInBillCycle(page, radioValue, inputValue) {

    const billCycleGroup = page.locator(
      'mat-radio-group[formcontrolname="billRunType"]'
    );
  
    await billCycleGroup
      .locator(`input[type="radio"][value="${radioValue}"]`)
      .check();
  
    const inputIdMap = {
      B: '#beforeEndBill input',
      A: '#afterOverDue input'
    };
  
    const inputLocator = page.locator(inputIdMap[radioValue]);
  
    await inputLocator.waitFor({ state: 'visible' });
    await inputLocator.fill(inputValue);

  }
  






module.exports = { radioButtonSelectDevice, radioButtonNegoFlag, radioButtonWocFlag, radioButtonExemptFlag, radioOptionInBillCycle };