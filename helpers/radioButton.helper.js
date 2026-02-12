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




module.exports = { radioButtonSelectDevice, radioButtonNegoFlag, radioButtonWocFlag, radioButtonExemptFlag };