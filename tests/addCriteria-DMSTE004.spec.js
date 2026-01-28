const {test, expect} = require('@playwright/test');
const { exec } = require('child_process');
const { selectCategoryWithSub } = require('../helpers/CategorySubCat.helper');
const { dropdownIndex, openDropdown, selectMultiSelectOption } = require('../helpers/DropdowIndex.helper');
const { clickPlusOf, checkAllSubsUnder } = require('../helpers/AddButtonCompanyType.helpers');
const data = require('../test-data/addCriteria.data');
const { expectSelectedRegionCodes, expectSelectedcompanyCode, expectSelectedbillCycleField, expectSelectedpaymentTypeField } = require('../helpers/expecCheckboxField.helpers');
const { radioButtonrunTimeFlag, selectRunWeekDay, billCycleValue, setOneTimeOnlyDate, selectRunMonth  } = require('../helpers/runTime.helpers');
const { existsCriteria } = require('../helpers/db/criteriaRepo');
const db = require('../helpers/db/oracleClient');
const { expectDialog } = require('../helpers/ui/dialog.helper');
const { getLatestCriteriaIdByUser } = require('../helpers/getLatestCriteriaIdByUser.helpers');
const { saveCriteriaId, loadCriteriaId } = require('../helpers/saveCriteriaId.helpers');
const fs = require('fs');
// const {loginWithOTP} = require('../utils/auth.login');


test('@TC001 Add Criteria DMSTE004', async ({page}) => {
 test.setTimeout(90_000);
 
//  await loginWithOTP(page);
    await page.goto(process.env.APP_URL);

    // guard ว่าเข้า app แล้ว
    await expect(
    page.getByText('SMS/IVR')
    ).toBeVisible({ timeout: 90_000 });

    await page.getByText('SMS/IVR').click();
    await page.getByRole('button', {name: 'Transaction'}).click();
    await page.getByText('DMSTE004 Set Criteria Master').click();

    await page.locator('button', {
        has: page.locator('span', { hasText: 'Add' })
      }).click();

    //**Mode Field
    const dialog = page.getByRole('dialog', {name: 'Add Criteria'});
    const CriteriaTab = dialog.getByRole('tabpanel', {name: 'Criteria'});

    
    await CriteriaTab.locator('#modeId').selectOption(data.ModeField.value);
    await expect(CriteriaTab.locator('#modeId')).toHaveValue(data.ModeField.value);

    // //Description
    await page.locator('#description').fill(data.Description.value.Text);
    
    // regionCode Field
    await openDropdown(page, 'regionCode');
    await selectMultiSelectOption(page, data.regionCodeField.value);
    await expectSelectedRegionCodes(page, data.regionCodeField.value )

    //companyCode Field;
    await openDropdown(page, 'companyCode');
    await selectMultiSelectOption(page, data.CompanyCode.value);
    await expectSelectedcompanyCode(page, data.CompanyCode.value);
    await page.getByText('Add criteria').click();
    
  


    //companyType Field
    await page.locator('#companyType').click();
    await clickPlusOf(page, data.companyTypemulltiSelect.ComCode, data.companyTypemulltiSelect.ComType); 
    // await checkAllSubsUnder(page, data.companyTypeAll.value);


    
    // await page.getByRole('checkbox', {name: 'AWN'}).check();
    // await page.getByRole('checkbox', {name: 'AWN/AWN : Mobile 3G'}).check();
    // await page.getByRole('checkbox', {name: 'AIR/AIR : Air Net'}).check();
    await page.getByRole('button', {name: ' Submit '}).click();
    


    //billCycle Field
    await openDropdown(page, 'billCycle');
    await selectMultiSelectOption(page, data.billCycleField.value);
    await page.getByText('Add criteria').click();
    await expectSelectedbillCycleField(page, data.billCycleField.value);
    


    //paymentType Field
    await openDropdown(page, 'paymentType');
    await selectMultiSelectOption(page, data.paymentTypeField.value);
    await page.getByText('Add criteria').click();
    await expectSelectedpaymentTypeField(page, data.paymentTypeField.value);
    


    //By Pass Exempt Code : 76(TCR) Field
    async function setByPassExemptCode(page , shouldCheck = true) {
      const checkbox = page.locator('#exemptPassFlag-input')

      if (shouldCheck) {
        if (!(await checkbox.isChecked())) {
          await checkbox.check();
        }
      } else {
        if (await checkbox.isChecked()) {
          await checkbox.uncheck();
        }
      }

    }

    await setByPassExemptCode(page, false);


    //Broadband Only Field
    async function BroadbandOptionCheckbox(page, OptionCheckbox = true) {
      const checkbox = page.locator('#broadbandOnly-input')

      if (OptionCheckbox) {
        if (!(await checkbox.isChecked())) {
          await checkbox.check();
        }
      } else {
        if (await checkbox.isChecked()) {
          await checkbox.uncheck();
        }
      }
    }

    await BroadbandOptionCheckbox(page, false);

    

    //Collection Segment
    await page.locator('#collectionSegment').click();
    async function CollectionSegment(page, text) {
      await page
        .locator('tr', {hasText: text})
        .locator('input[type=checkbox]')
        .check();

    }

    await CollectionSegment(page, 'ALL');
    // await CollectionSegment(page, 'A60-SP');
    // await CollectionSegment(page, 'A60-AA');
    await page.getByRole('button', {name: ' Submit '}).click();
    

    //radioButton(Device Contract Only, Non Device Contract, ALL)
    async function radioButtonSelectDevice(page, value) {
      await page
        .locator('mat-radio-group[formcontrolname="deviceContractFlag"]')
        .locator(`input[type=radio][value=${value}]`)
        .check();
    }
    await radioButtonSelectDevice(page, 'N');



    //DebtAmountFrom, DebtAmountTo
    await page.locator('#debtAmountFrom input').fill('1000');
    await page.locator('#debtAmountTo input').fill('10000');


    //DebtAgeFrom, DebtAgeTo
    await page.locator('#debtAgeFrom input').fill('10');
    await page.locator('#debtAgeTo input').fill('100');

    //unAssignDat
    await page.locator('#unAssignDat input').fill('5');



    //LockMode(TS,TSC,THR,THB) Field
    async function LockMode(page , shouldCheck = true) {
      const checkbox = page.locator('#checkLockModeFlag-input')

      if (shouldCheck) {
        if (!(await checkbox.isChecked())) {
          await checkbox.check();
        }
      } else {
        if (await checkbox.isChecked()) {
          await checkbox.uncheck();
        }
      }

    }

    await LockMode(page, false);


    //(+Credit Term) Field
    async function CreditTerm(page , shouldCheck = true) {
      const checkbox = page.locator('#creditTremFlag-input')

      if (shouldCheck) {
        if (!(await checkbox.isChecked())) {
          await checkbox.check();
        }
      } else {
        if (await checkbox.isChecked()) {
          await checkbox.uncheck();
        }
      }
    }
    await CreditTerm(page, false);


    //suspendDate Field
    const ScrollToSuspendDate = page.locator('#suspendDate');
    await ScrollToSuspendDate.scrollIntoViewIfNeeded();


    await page.evaluate(() => {
      const input = document.querySelector('#suspendDate');
      input.value = '2026-02-25';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    });
    

    //Send IVR Robot Checkbox
    async function SendIVRRobot(page , shouldCheck = true) {
      const checkbox = page.locator('#ivrRobotFlag-input')

      if (shouldCheck) {
        if (!(await checkbox.isChecked())) {
          await checkbox.check();
        }
      } else {
        if (await checkbox.isChecked()) {
          await checkbox.uncheck();
        }
      }

    }
    await SendIVRRobot(page, false);




    //Radio button in Nego(Y, N, A)
    async function radioButtonNegoFlag(page, value) {
      await page
        .locator('mat-radio-group[formcontrolname="negoFlag"]')
        .locator(`input[type=radio][value=${value}]`)
        .check();
    }
    await radioButtonNegoFlag(page, 'A');


    //Radio button in Woc(Y, N, A)
    async function radioButtonWocFlag(page, value) {
      await page
        .locator('mat-radio-group[formcontrolname="wocFlag"]')
        .locator(`input[type=radio][value=${value}]`)
        .check();
    }
    await radioButtonWocFlag(page, 'A');


    //Radio button in exemptFlag(Y, N, A)
    async function radioButtonExemptFlag(page, value) {
      await page
        .locator('mat-radio-group[formcontrolname="exemptFlag"]')
        .locator(`input[type=radio][value=${value}]`)
        .check();
    }
    await radioButtonExemptFlag(page, 'N');


    //BA Status Field
    await openDropdown(page, 'BAStatus');
    await selectMultiSelectOption(page, 'Active');
    await page.getByText('Add criteria').click();


    //MobileStatus Field
    await openDropdown(page, 'MobileStatus');
    await selectMultiSelectOption(page, 'Select All');
    await page.getByText('Add criteria').click();



    //ScrollToBARegisterDate Field
    const ScrollToBARegisterDate = page.locator('#baRegisterDateTo');
    await ScrollToBARegisterDate.scrollIntoViewIfNeeded();


    //BARegisterDate From
    await page.evaluate(() => {
      const input = document.querySelector('#baRegisterDateFrom');
      input.value = '1993-02-25';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    });

    //BARegisterDate To
    await page.evaluate(() => {
      const input = document.querySelector('#baRegisterDateTo');
      input.value = '2026-02-05';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    });



    //CARegisterDate From 
    await page.evaluate(() => {
      const input = document.querySelector('#CaRegisterDateFrom');
      input.value = '1993-02-25';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    });

    //CARegisterDate To
    await page.evaluate(() => {
      const input = document.querySelector('#CaRegisterDateTo');
      input.value = '2026-02-05';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    });


    //Category and Sub Category Field
    await selectCategoryWithSub(page, 'B', 'E', 'G', 'I', 'R');


    //Assign Job Field
    await page.locator('#assignJob').selectOption('PRE-DD');



    //Msg ID (Main) * 
    await page.locator('#messageId').click();
    async function MsgIDmain(page, text) {
      await page
        .locator('tr', {hasText: text})
        .locator('input[type=checkbox]')
        .check();

    }
    await MsgIDmain(page, 'MSAD000074');
    await page.getByRole('button', {name: ' Submit '}).click();

 
    // ===== Msg ID (Second) : ทำเฉพาะตอนเป็น Mandatory (*) =====
    const msgSecondLabel = page.locator('label', { hasText: 'Msg ID (Second)' });
    const isMsgSecondRequired = await msgSecondLabel.locator('text=*').isVisible().catch(() => false);
    
    if (isMsgSecondRequired) {
    // เปิด popup เลือก Msg ID (Second)
    await page.locator('#messageIdFbb').click();
    
    const msgIds = ['MSAD000249', 'MSAD000378', 'MSAD000389'];
    for (const id of msgIds) {
      await page.locator('tr', { hasText: id })
      .locator('input[type="checkbox"]')
      .first()
      .check();
    
      await page.getByRole('button', { name: /Submit/i }).click();
    
      // ถ้าเจอ Data not found → ปิด dialog ของมัน แล้วไปตัวถัดไป
      const warn = page.locator('mat-dialog-container', {
      has: page.getByText(/Data not found/i),
      });
    
      if (await warn.isVisible().catch(() => false)) {
      await warn.getByRole('button', { name: /^Close$/i }).click();
      await warn.waitFor({ state: 'hidden', timeout: 10_000 });
      continue;
      }
    
      // รอ popup company type ถัดไปพร้อม (ถ้ามี)
      await page.getByRole('button', { name: /Submit/i })
      .waitFor({ state: 'visible', timeout: 15_000 })
      .catch(() => {});
      }
    }
      // ถ้าไม่ required (*) → จะข้ามมาที่นี่เลย แล้วไป step ต่อไป




      //Due Day Field
      await page.getByText('Add criteria').click();
      await page.locator('#dueDay input').fill('1')


      //Product Group 
      await openDropdown(page, 'ProductGroup');
      await selectMultiSelectOption(page,'ALL');
      await page.getByText('Add criteria').click();


      //Priority Field
      await page.locator('#priorityNo input').fill('');
      await page.locator('#priorityNo input').fill('2');


    //ScrollToBARegisterDate Field
      // const ScrollToBARegisterDate = page.locator('#isLoadText-input');
      // await ScrollToBARegisterDate.scrollIntoViewIfNeeded();

      //import file
      // await page.locator('#isLoadText-input').check();
      // await expect(
      //   page.getByRole('button', { name: /Import File/i })
      // ).toBeEnabled();
      
      // await page.locator('#file').setInputFiles('C:\\Users\\aloab571\\Documents\\Test1.txt');


      //ScrollToBARegisterDate Field
      const ScrollToTop = page.getByText('Frequency');
      await ScrollToTop.scrollIntoViewIfNeeded();



      //Frequency Tab
      await page.getByText('Frequency').click();

      //runStartDat From
      await page.evaluate(() => {
        const input = document.querySelector('#runStartDat');
        input.value = '2026-01-20';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        input.dispatchEvent(new Event('blur', { bubbles: true }));
      });

      //runEndDat
      await page.evaluate(() => {
        const input = document.querySelector('#runEndDat');
        input.value = '2026-01-25';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        input.dispatchEvent(new Event('blur', { bubbles: true }));
      });


      // //autoAssign
      // await page.locator('#autoAssignFlag-input').check();


      // //Run Time option
      await radioButtonrunTimeFlag(page, 'D');


      // await selectRunWeekDay(page, 'Friday'); // Sunday , Monday , Tuesday , Wednesday ,  Friday ,  Thursday


      //billCycleValue
      // await page.locator('#billCycleValue').click();
      // await billCycleValue(page, '14');
      // await page.getByRole('button', {name: ' Submit '}).click();

      


      await page.getByRole('button', {name: ' Save '}).click();

      const popup = page.getByRole('dialog');
      await expect(popup.getByText('Do you want to save data?')).toBeVisible();


      await page.getByRole('button', {name: ' Yes '}).click();

      await expectDialog(page, {
        title: 'Success',
        message: 'Save Success'
      })

      // const dialog2 = page.locator('mat-dialog-container, .mat-mdc-dialog-surface').last();

      // await expect(dialog2).toBeVisible({ timeout: 15000 });
      // await expect(dialog2.locator('h5')).toHaveText('Success');         // title
      // await expect(dialog2.locator('h6')).toContainText('Save Success');



      // await page.pause();







    
    


})



test('@TC002 Verify the search by mode id', async ({page}) => {
  test.setTimeout(90_000);
 
      await page.goto(process.env.APP_URL);
  
      await expect(
      page.getByText('SMS/IVR')
      ).toBeVisible({ timeout: 90_000 });
  
      await page.getByText('SMS/IVR').click();
      await page.getByRole('button', {name: 'Transaction'}).click();
      await page.getByText('DMSTE004 Set Criteria Master').click();

      //Search Function
      await page.locator('#modeId').selectOption(data.ModeField.value);
  
      await page.locator('button', {
          has: page.locator('span', { hasText: 'Search' })
        }).click();


      const criteriaId = await getLatestCriteriaIdByUser(page, 'ALOAB571');
      console.log('criteriaId =', criteriaId);

      saveCriteriaId(criteriaId);




      // await page.pause();
})




test('@TC003 Verify search functionality by Criteria ID', async ({page}) => {
    test.setTimeout(90_000);
 
      await page.goto(process.env.APP_URL);
  
      await expect(
      page.getByText('SMS/IVR')
      ).toBeVisible({ timeout: 90_000 });
  
      await page.getByText('SMS/IVR').click();
      await page.getByRole('button', {name: 'Transaction'}).click();
      await page.getByText('DMSTE004 Set Criteria Master').click();

      //Search Function
      const criteriaId = loadCriteriaId();
      await page.locator('#modeId').selectOption(data.ModeField.value);
      await page.locator('.criteriaId').fill(String(criteriaId));


      await page.locator('button', {
          has: page.locator('span', { hasText: 'Search' })
        }).click();


});




test('@TC004 Verify database after created criteria', async () => {
  // const rows = await db.query(`SELECT 'OK' AS STATUS FROM dual`);
  // console.log(rows);
  // expect(rows[0].STATUS).toBe('OK');

  const criteriaId = 27;

  const exists = await existsCriteria(criteriaId);
  console.log(`DB check: CRITERIA_ID = ${criteriaId} → exists = ${exists}`);
  expect(exists).toBe(true);
});