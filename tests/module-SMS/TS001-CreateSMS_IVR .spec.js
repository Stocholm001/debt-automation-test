const {test, expect} = require('@playwright/test');
const { exec } = require('child_process');
const { selectCategoryWithSub } = require('../../helpers/CategorySubCat.helper');
const { dropdownIndex, openDropdown, selectMultiSelectOption } = require('../../helpers/DropdowIndex.helper');
const { clickPlusOf, checkAllSubsUnder } = require('../../helpers/AddButtonCompanyType.helpers');
const datasets = require('../../test-data/data-module-SMS/TS001/addCriteria.data');
const data = datasets.value;
const { expectSelectedRegionCodes, expectSelectedcompanyCode, expectSelectedbillCycleField, expectSelectedpaymentTypeField } = require('../../helpers/expecCheckboxField.helpers');
const { radioButtonrunTimeFlag, selectRunWeekDay, billCycleValue, setOneTimeOnlyDate, selectRunMonth, selectBillCycleCheckbox  } = require('../../helpers/runTime.helpers');
// const { existsCriteria, getById } = require('../helpers/db/criteriaRepo');
const db = require('../../helpers/db/oracleClient');
const { expectDialog } = require('../../helpers/ui/dialog.helper');
const { getLatestCriteriaIdByUser } = require('../../helpers/getVariable/getLatestCriteriaIdByUser.helpers');
const { saveCriteriaId, loadCriteriaId } = require('../../helpers/getVariable/saveCriteriaId.helpers');
const fs = require('fs');
const path = require('path');
const { captureSuccessDialog } = require('../../helpers/captureSuccess.helper');
const { saveCriteriaResponseById } = require('../../helpers/getVariable/saveCriteriaResponse.helpers');
const { expectCriteriaMatchesDb } = require('../../helpers/getVariable/expectCriteriaFields.helpers');
const { loadCriteriaResponse } = require('../../helpers/getVariable/loadCriteriaResponse.helpers');
const { existsCriteriaMaster, getCalendarTransactionByCriteria, existsCalendarTransaction, getCalendarTransactionByCriteriaAndJobType, getCriteriaTypesByCriteriaId, getTempTransactionByCriteriaAndMode, getDccCriteriaHistory, getById } = require('../../helpers/db/criteriaRepo');
const { importFile } = require('../../helpers/importFile.helpers')
const { saveDbResultDB } = require('../../helpers/saveDbResultDB.helper')
const { existsDccCriteriaHistory, existsDccTempTransaction } = require('../../helpers/db/loadtextRepo');
const { buildDbResult, DbResultInCalendarTransaction, DbResultCalendarTransactionByJobType, buildTempTransactionResult } = require('../../helpers/db/dbResult');
const { takeScreenshot } = require('../../helpers/takeScreenshot.helper')
const { radioButtonSelectDevice, radioButtonNegoFlag, radioButtonWocFlag, radioButtonExemptFlag, radioOptionInBillCycle } = require('../../helpers/radioButton.helper');
const { time } = require('console');
const { validateDccCalendarTransaction, validateDccCriteriaHistory, validateCalendarTransactionModeAndJobType } = require('../../helpers/db/expectedResultDB');
const { readBAFromFile } = require('../../helpers/readBAFromFile.helper');
const { isTodaySafe } = require('../../helpers/todate.helper');
const { skipIfCriteriaNotMatch } = require('../../helpers/skipTestGuard');
const { copyJsonToDriveD, copyImagesToDriveD } = require('../../helpers/copyResults.helpers');
const { resolveMsgId, selectMsgId, handleSecondFlow } = require('../../helpers/FCMsgID.helpers');




test('@TC001 Add Criteria DMSTE004', async ({page}) => {
  test.setTimeout(0);
    await page.goto(process.env.APP_URL);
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

    if(data.companyTypeAllOption.value === true){
      await checkAllSubsUnder(page, data.companyTypeAll.value);
    }else {
      await clickPlusOf(page, data.companyTypemulltiSelect.ComCode, data.companyTypemulltiSelect.ComType); 
    }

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
    //   const checkbox = page.locator('#exemptPassFlag-input')

    //   if (shouldCheck) {
    //     if (!(await checkbox.isChecked())) {
    //       await checkbox.check();
    //     }
    //   } else {
    //     if (await checkbox.isChecked()) {
    //       await checkbox.uncheck();
    //     }
    //   }

    }

    // await setByPassExemptCode(page, false);
    if(data.ByPassExemptCode76.value === true) {
      await page.locator('#exemptPassFlag-input').check();
    }


    

    //Broadband Only Field
    async function BroadbandOptionCheckbox(page, OptionCheckbox = true) {
    //   const checkbox = page.locator('#broadbandOnly-input')

    //   if (OptionCheckbox) {
    //     if (!(await checkbox.isChecked())) {
    //       await checkbox.check();
    //     }
    //   } else {
    //     if (await checkbox.isChecked()) {
    //       await checkbox.uncheck();
    //     }
    //   }
    }

    // await BroadbandOptionCheckbox(page, false);
    if(data.BroadbandCheckbox.value === true){
      await page.locator('#broadbandOnly-input').check();
    }

    

    //Collection Segment
    await page.locator('#collectionSegment').click();

    const dialogCollectionSegmentResult = page.locator('mat-dialog-container', {
      has: page.locator('h5', { hasText: 'Collection Segment Result' })
    });

    // เปิด page size
    await dialogCollectionSegmentResult.locator('mat-paginator mat-select').click();

    // เลือก 50 (option อยู่ใน overlay เสมอ)
    await page.locator('.cdk-overlay-pane mat-option span', {
      hasText: '50'
    }).click();
    // await page.locator('mat-paginator mat-select').click();
    // await page.getByRole('option', {name: '50'}).click();
    async function CollectionSegment(page, values) {
      for(const text of values){
      await page
        .locator('span', {hasText: text})
        .locator('xpath=ancestor::tr')
        .locator('input[type=checkbox]')
        .check();
      }
    }

    await CollectionSegment(page, data.CollectionSegmentOptions.value);

    await page.getByRole('button', {name: ' Submit '}).click();
    

    //radioButton(Device Contract Only, Non Device Contract, ALL)
    await radioButtonSelectDevice(page, data.DeviceContractRadio.value);
    


    //DebtAmountFrom, DebtAmountTo
    await page.locator('#debtAmountFrom input').fill(data.DebtAmount.From.value);
    await page.locator('#debtAmountTo input').fill(data.DebtAmount.To.value);


    //DebtAgeFrom, DebtAgeTo
    await page.locator('#debtAgeFrom input').fill(data.DebtAge.From.value);
    await page.locator('#debtAgeTo input').fill(data.DebtAge.To.value);

    //unAssignDat
    await page.locator('#unAssignDat input').fill(data.unAssignDat.value);


    //LockMode(TS,TSC,THR,THB) Field
    if(data.CheckLockMode.value === true){
      await page.locator('#checkLockModeFlag-input').check();
    }

    
    //(+Credit Term) Field
    if(data.CreditTerm.value === true){
      await page.locator('#creditTremFlag-input').check();
    }


    //suspendDate Field
    const ScrollToSuspendDate = page.locator('#suspendDate');
    await ScrollToSuspendDate.scrollIntoViewIfNeeded();


    await page.evaluate(() => {
      const input = document.querySelector('#suspendDate');
      input.value = '1993-02-27';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    });

    
		// const suspendDate = data.suspendDateField.value;
		// 	  await page.evaluate(({ suspendDate }) => {
		// 		const input = document.querySelector('#suspendDate');
		// 		input.value = suspendDate;
		// 		input.dispatchEvent(new Event('input', { bubbles: true }));
		// 		input.dispatchEvent(new Event('change', { bubbles: true }));
		// 		input.dispatchEvent(new Event('blur', { bubbles: true }));
		// 	  }, { suspendDate });


    //Send IVR Robot Checkbox
    if(data.SendIVRRobotFlag.value === true) {
      await page.locator('#ivrRobotFlag-input').check();
    }
  

    //Radio button in Nego(O, N, A)
    await radioButtonNegoFlag(page, data.NegoRadioButton.value);


    //Radio button in Woc(Y, N, A)
    await radioButtonWocFlag(page, data.WocRadioButton.value);


    //Radio button in exemptFlag(Y, N, A)
    await radioButtonExemptFlag(page, data.ExemptRadioButton.value);

    
    //BA Status Field
    await openDropdown(page, 'BAStatus');
    await selectMultiSelectOption(page, data.BAStatusField.value);
    await page.getByText('Add criteria').click();


    //MobileStatus Field TS
    if(data.ModeField.value === 'TS'){
    await openDropdown(page, 'MobileStatus');
    await selectMultiSelectOption(page, data.MobileStatusModeTS.value);
    await page.getByText('Add criteria').click();
    };


    //MobileStatus Field TSC
    if(data.ModeField.value === 'TSC'){
    await page.locator('#mobileStatus').selectOption(data.MobileStatusModeTSC.value);
    };

    // await page.pause();
    //ScrollToBARegisterDate Field
    const ScrollToBARegisterDate = page.locator('#baRegisterDateTo');
    await ScrollToBARegisterDate.scrollIntoViewIfNeeded();


    //BARegisterDate From
		const BARegisterDateFrom = data.BARegisterDate.From.value;
			  await page.evaluate(({ BARegisterDateFrom }) => {
				const input = document.querySelector('#baRegisterDateFrom');
				input.value = BARegisterDateFrom;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			  }, { BARegisterDateFrom });


    

    //BARegisterDate To
		const BARegisterDateTo = data.BARegisterDate.To.value;
			  await page.evaluate(({ BARegisterDateTo }) => {
				const input = document.querySelector('#baRegisterDateTo');
				input.value = BARegisterDateTo;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			  }, { BARegisterDateTo });


    //CARegisterDate From 
		const CARegisterDateFrom = data.BARegisterDate.From.value;
			  await page.evaluate(({ CARegisterDateFrom }) => {
				const input = document.querySelector('#CaRegisterDateFrom');
				input.value = CARegisterDateFrom;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			  }, { CARegisterDateFrom });

    //BARegisterDate To
		const CARegisterDateTo = data.BARegisterDate.To.value;
			  await page.evaluate(({ CARegisterDateTo }) => {
				const input = document.querySelector('#CaRegisterDateTo');
				input.value = CARegisterDateTo;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			  }, { CARegisterDateTo });

    
    //Category and Sub Category Field
    await selectCategoryWithSub(page, data.CategoryAndSubCategory)
    // await page.pause();
    
    //Assign Job Field
    await page.locator('#assignJob').selectOption(data.AssignJobField.value);


    //Msg ID (Main) * 
    // await page.locator('#messageId').click();
    // async function MsgIDmain(page, text) {
    //   await page
    //     .locator('tr', {hasText: text})
    //     .locator('input[type=checkbox]')
    //     .check();
    // }

    
    // await MsgIDmain(page, data.MsgID.Main);
    // await page.getByRole('button', {name: ' Submit '}).click();
    
 
    // // Msg ID (Second): ทำเฉพาะตอนเป็น Mandatory*
    // const msgSecondLabel = page.locator('label', { hasText: 'Msg ID (Second)' });
    // const isMsgSecondRequired = await msgSecondLabel.locator('text=*').isVisible().catch(() => false);
    
    // if (isMsgSecondRequired) {
    // // เปิด popup เลือก Msg ID (Second)
    // await page.locator('#messageIdFbb').click();
    
    // const msgIds = [data.MsgID.Second];
    // for (const id of msgIds) {
    //   await page.locator('tr', { hasText: id })
    //   .locator('input[type="checkbox"]')
    //   .first()
    //   .check();
    
    //   await page.getByRole('button', { name: /Submit/i }).click();
    
    //   // ถ้าเจอ Data not found > ปิด dialog ของมัน แล้วไปตัวถัดไป
    //   const warn = page.locator('mat-dialog-container', {
    //   has: page.getByText(/Data not found/i),
    //   });
    
    //   if (await warn.isVisible().catch(() => false)) {
    //   await warn.getByRole('button', { name: /^Close$/i }).click();
    //   await warn.waitFor({ state: 'hidden', timeout: 10_000 });
    //   continue;
    //   }
    
    //   // รอ popup company type ถัดไปพร้อม (ถ้ามี)
    //   await page.getByRole('button', { name: /Submit/i })
    //   .waitFor({ state: 'visible', timeout: 15_000 })
    //   .catch(() => {});
    //   }
    // }
    const msgId = data.SendIVRRobotFlag.value
    ? data.MsgID.MainIvrRobotTrue
    : data.MsgID.MainIvrRobotFalse
  
    await selectMsgId(
      page,
      '#messageId',
      resolveMsgId(msgId)
    );

    await handleSecondFlow(page);
    
    
    

      //Due Day Field
      await page.getByText('Add criteria').click();
      await page.locator('#dueDay input').fill(data.DueDay.value);


      //Product Group 
      await openDropdown(page, 'ProductGroup');
      await selectMultiSelectOption(page, data.ProductGroup.value);
      await page.getByText('Add criteria').click();
      console.log('Product Group:', data.ProductGroup.value);


      //Priority Field
      await page.locator('#priorityNo input').fill(data.Priority.value);

      //ScrollToBARegisterDate Field
      // const ScrollToBARegisterDate = page.locator('#isLoadText-input');
      // await ScrollToBARegisterDate.scrollIntoViewIfNeeded();

      //import file
      if(data.criteriaType.value === 'LOADTEXT') {
        await importFile(page, data.filePath.value);
      }
      console.log('data.criteriaType.value =', data.criteriaType.value);
      

    //   //ScrollToBARegisterDate Field
    //   const ScrollToTop = page.getByText('Frequency');
    //   await ScrollToTop.scrollIntoViewIfNeeded();

      //หน้าจอที่2
      //Frequency Tab
      await page.getByText('Frequency').click();
      



			//runStartDatFrom and runStartDatTo
			const runStartDatFrom = data.runStartDat.From;
			const runStartDatTo   = data.runStartDat.To;
		
			if (data.criteriaType.value === 'CRITERIA') {
			await page.evaluate(({ runStartDatFrom }) => {
				const input = document.querySelector('#runStartDat');
				input.value = runStartDatFrom;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			}, { runStartDatFrom });
			
			await page.evaluate(({ runStartDatTo }) => {
				const input = document.querySelector('#runEndDat');
				input.value = runStartDatTo;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			}, { runStartDatTo });
			
			}
      // await page.pause();

      //autoAssign
      if (data.autoAssign.value) {
      await page.locator('#autoAssignFlag-input').check();
      
      }


      //Verify error
      if(data.criteriaType.value === 'CRITERIA'){
        await page.getByLabel('One Time Only').check();
      }
      

			await page.evaluate(() => {
				const input = document.querySelector('#oneTimeOnlyDate');
				input.value = '2024-01-01';
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			});


      await page.getByRole('button', {name: ' Save '}).click();

      const popupError = page.getByRole('dialog');
      await expect(popupError.getByText('Error')).toBeVisible();

      await takeScreenshot(
        page,
        'TC001-Add Criteria',
        'save unsuccessful',
        { fullPage: true }
      );
      
      await page.getByRole('button', {name: ' Close '}).click();
      
      

      const today = new Date().toISOString().split('T')[0];
			await page.evaluate(({today}) => {
				const input = document.querySelector('#oneTimeOnlyDate');
				input.value = today ;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
				input.dispatchEvent(new Event('blur', { bubbles: true }));
			},{today});


    //Run Time option
    if (data.criteriaType.value === 'CRITERIA') {
      if (data.runTimeSelect.value === 'D'){
        await radioButtonrunTimeFlag(page, data.runTimeSelect.value);

      } else if(data.runTimeSelect.value === 'W'){
        await radioButtonrunTimeFlag(page, data.runTimeSelect.value);
        await selectRunWeekDay(page, 'Tuesday');
          
      } else if(data.runTimeSelect.value === 'B'){
        await radioButtonrunTimeFlag(page, data.runTimeSelect.value);
        await page.locator('#billCycleValue').click();
        await selectBillCycleCheckbox(page, '11');
        await radioOptionInBillCycle(page, data.BillCycleBeforeOrAfter.value, data.BillCycleValueDay.value);

      } else if(data.runTimeSelect.value === 'O'){
        await radioButtonrunTimeFlag(page, data.runTimeSelect.value);
        await setOneTimeOnlyDate(page, data.OneTimeOnlyDate.value );

      }else if(data.runTimeSelect.value === 'M'){
      await radioButtonrunTimeFlag(page, data.runTimeSelect.value);
      await selectRunMonth(page, data.Monthly.value);
      if(data.lastDayOfMonthFlag.value === true){
        await page.locator('#lastDayOfMonthFlag-input').check();
        }
      }

    }
      
    await page.pause();

      await page.getByRole('button', {name: ' Save '}).click();
      

      const popup = page.getByRole('dialog');
      await expect(popup.getByText('Do you want to save data?')).toBeVisible();
      await page.getByRole('button', {name: ' Yes '}).click();


      await expectDialog(page, {
        title: 'Success',
        message: 'Save Success'
      })


      await takeScreenshot(
        page,
        'TC001-Add Criteria',
        'success',
        { fullPage: true }
      );
      

      await page.getByRole('button', {name: 'Close'}).click();

      //Search Function
      await page.locator('#modeId').selectOption(data.ModeField.value);
      await page.locator('button', {
          has: page.locator('span', { hasText: 'Search' })
        }).click();


      const criteriaId = await getLatestCriteriaIdByUser(page, data.UserID.value);
      console.log('UserID =', data.UserID.value);
      console.log('criteriaId =', criteriaId);
      
      saveCriteriaId(criteriaId);
      // saveCriteriaResponseById(fullResponse, criteriaId)

      const imagePath =
      `test-results/TC001-Add Criteria`;

      copyImagesToDriveD(imagePath);


})


test('@TC002 Verify search functionality by Criteria ID', async ({page}) => {
    test.setTimeout(0);
      await page.goto(process.env.APP_URL);
  
      await expect(
      page.getByText('SMS/IVR')
      ).toBeVisible({ timeout: 90_000 });
  
      await page.getByText('SMS/IVR').click();
      await page.getByRole('button', {name: 'Transaction'}).click();
      await page.getByText('DMSTE004 Set Criteria Master').click();

      //Search Function Negative Case
      const criteriaId = loadCriteriaId();
      const criteriaIdNotFount = '987978';
      await page.locator('#modeId').selectOption(data.ModeField.value);
      
      await page.locator('#criteriaId').fill(criteriaIdNotFount)
      await page.getByRole('button', { name: 'Search' }).click();

      const popupError = page.getByRole('dialog');
      await expect(popupError.getByText('Warning')).toBeVisible();
      await expect(popupError.getByText('Data not found')).toBeVisible();

      await takeScreenshot(
        page,
        'TC002-Search',
        'Not-Data',
        { fullPage: true }
      );
      await page.getByRole('button', {name: 'Close'}).click();
      
      //Search Function Positive Case
      await page.locator('#criteriaId').fill(String(criteriaId));

      await page.locator('button', {
          has: page.locator('span', { hasText: 'Search' })
        }).click();
      

    
      await page.getByText('Items per page:').scrollIntoViewIfNeeded();

      
      await takeScreenshot(
        page,
        'TC002-Search',
        'Valid-Data',
        { fullPage: true }

      );


      //ตรวจสอบ Result หลังจาก Search
      const rows = page.locator('table tbody tr')
      await expect(rows.first()).toBeVisible();

      const count = await rows.count();
      expect (count).toBeGreaterThan(0);

      await expect(rows.first()).toContainText(String(criteriaId));

      const imagePath =
      `test-results/TC002-Search`;

      copyImagesToDriveD(imagePath);


      
      
    
});


test('@TC003 Verify Mode ID + Criteria ID in table dcc_calendar_transaction', async () => {

  const criteriaId = loadCriteriaId();
  const rows = await getCalendarTransactionByCriteria(criteriaId);

  const expectedModeId = data.ModeField.value;
  const expectedJobTypes = data.autoAssign.value
    ? ['ASSIGN', 'QUERY']
    : ['QUERY'];

  const result = validateCalendarTransactionModeAndJobType({
    actualRows: rows,
    criteriaId,
    expectedModeId,
    expectedJobTypes
  });

  saveDbResultDB(
    'TC003-Verify-ModeID-and-CriteriaID-in-CalendarTransaction',
    {
      CalendarTransaction: {
        criteriaId,
        actual: result.actual,
        expected: { modeId: expectedModeId, jobTypes: expectedJobTypes },
        isValid: result.isValid,
        errors: result.errors
      }
    }
  );

  expect(result.isValid, result.errors.join(' | ')).toBe(true);

  const originalPath = `test-results/TC003-Verify-ModeID-and-CriteriaID-in-CalendarTransaction/db-result.json`;
  copyJsonToDriveD(originalPath);

});


test('@TC004 Verify data case Criteria_type = CRITERIA', async () => {
  skipIfCriteriaNotMatch('TC004-Verify data case Criteria_type = CRITERIA',
  data,
  'CRITERIA'

);

  const criteriaId = loadCriteriaId();

  // CALENDAR
  const assignRows =
    await getCalendarTransactionByCriteriaAndJobType(
      criteriaId,
      data.ModeField.value,
      'ASSIGN'
    );

  const queryRows =
    await getCalendarTransactionByCriteriaAndJobType(
      criteriaId,
      data.ModeField.value,
      'QUERY'
    );

  const actualRows = [...assignRows, ...queryRows];

  // EXPECTED
  let expectedCondition = {};

  if (data.criteriaType.value === 'CRITERIA') {
    expectedCondition = {
      QUERY: {
        RUN_RESULT_FLAG: 'N',
        RUN_RESULT_DESC: 'NOTHING',
        PREJOB_ID: null,
        JOB_ID: null,
        EXECUTE_DTM: null
      },
      ASSIGN: {
        RUN_RESULT_FLAG: 'N',
        RUN_RESULT_DESC: 'NOTHING',
        PREJOB_ID: null,
        JOB_ID: null,
        EXECUTE_DTM: null
      }
    };
  }

  //VALIDATE
  const validationResult = validateDccCalendarTransaction({
    actualRows,
    expectedCondition
  });

  const dbResultCalendarTransaction = {
    criteriaId,
    assignRows,
    queryRows,
    expectedCondition,
    validationResult
  };

  console.log('TC004 Validation result:', validationResult);

  //SAVE
  saveDbResultDB(
    'TC004-Verify data case Criteria_type = CRITERIA',
    {
      dbResultCalendarTransaction
    }
  );

  //ASSERT
  expect(queryRows.length, 'QUERY rows should not be empty')
    .toBeGreaterThan(0);

  expect(assignRows.length, 'ASSIGN rows should not be empty')
    .toBeGreaterThan(0);

  expect(validationResult.isValid).toBe(true);

  const originalPath = `test-results/TC004-Verify data case Criteria_type = CRITERIA/db-result.json`;
  copyJsonToDriveD(originalPath);

  

});


test('@TC005 Verify data in table dcc_temp_transaction(TotalBA)', async () => {

  skipIfCriteriaNotMatch('TC005 Verify data in table dcc_temp_transaction(TotalBA)',
  data,
  'LOADTEXT'

  );

  data.criteriaType.value;
  console.log('criteriaType =', data.criteriaType.value);

  
  const criteriaId = loadCriteriaId();

  const tempRows = await getTempTransactionByCriteriaAndMode(
    criteriaId,
    data.ModeField.value
  );

  const rows = await getTempTransactionByCriteriaAndMode(
    criteriaId,
    data.ModeField.value
  );

  console.log('tempRows =', tempRows);

  //  ACTUAL (จาก DB)
  const actualDbBA = tempRows.map(r => r.BILLING_ACC_NUM);
  const preassignIds = [
    ...new Set(rows.map(r => r.PREASSIGN_ID))
  ];

  // EXPECTED (จากไฟล์)
  const filePath = data.filePath.value;
  const expectedBA = readBAFromFile(filePath);

  // SORT เพื่อกันลำดับสลับ 
  actualDbBA.sort();
  expectedBA.sort();

  // หา diff ค่าที่อยู่ใน expected (จากไฟล์)แต่ไม่มีอยู่ใน DB
  const missingBA = expectedBA.filter(
    ba => !actualDbBA.includes(ba)
  );

  const extraBA = actualDbBA.filter(
    ba => !expectedBA.includes(ba)
  );

  const isTotalMatch = actualDbBA.length === expectedBA.length;
  const isDataMatch = missingBA.length === 0 && extraBA.length === 0;

  // SAVE RESULT 
  const dbResult = {
    DccTempTransaction: {
      table: 'DccTempTransaction',
      criteriaId,
      preassignIds: preassignIds,
      modeId: data.ModeField.value,

      actual: {
        totalBA: actualDbBA.length,
        billingAccounts: actualDbBA,

      },

      expected: {
        totalBA: expectedBA.length,
        billingAccounts: expectedBA
      },

      comparison: {
        totalMatch: isTotalMatch,
        dataMatch: isDataMatch,
        missingBA
        
      }
    }
  };

  saveDbResultDB(
    'TC005-Verify data in table dcc_temp_transaction',
    dbResult
  );

  // ASSERT 
  expect(isTotalMatch, 
    `Total mismatch: expected ${expectedBA.length} but got ${actualDbBA.length}`
  ).toBeTruthy();

  expect(isDataMatch, 
    `Missing BA: ${missingBA.join(', ')} | Extra BA: ${extraBA.join(', ')}`
  ).toBeTruthy();


  const originalPath = `test-results/TC005-Verify data in table dcc_temp_transaction/db-result.json`;
  copyJsonToDriveD(originalPath);


});


test('@TC006 Verify data in table dcc_calendar_transaction (PREJOB_ID = PREASSIGN_ID)', async () => {
  
  skipIfCriteriaNotMatch('TC006 Verify data in table dcc_calendar_transaction (PREJOB_ID = PREASSIGN_ID)',
    data,
    'LOADTEXT'
  
  );


  const criteriaId = loadCriteriaId();

  // TempTransaction
  const tempRows = await getTempTransactionByCriteriaAndMode(
    criteriaId,
    data.ModeField.value
  );

  const preassignIds = [
    ...new Set(tempRows.map(r => r.PREASSIGN_ID))
  ];

  const dbResultTempTransaction = {
    preassignIds
  };

  // CalendarTransaction
  const assignRows =
    await getCalendarTransactionByCriteriaAndJobType(
      criteriaId,
      data.ModeField.value,
      'ASSIGN'
    );

  // QUERY
  const queryRows =
    await getCalendarTransactionByCriteriaAndJobType(
      criteriaId,
      data.ModeField.value,
      'QUERY'
    );

  const actualRows = [...assignRows, ...queryRows];

  // EXPECTED 
  let expectedCondition = {};

  if (data.criteriaType.value === 'LOADTEXT') {
    expectedCondition = {
      QUERY: {
        RUN_RESULT_FLAG: 'S',
        RUN_RESULT_DESC: 'SUCCESS',
        PREJOB_ID: preassignIds,
        JOB_ID: null,
        EXECUTE_DTM: 'TODAY'
      },
      ASSIGN: {
        RUN_RESULT_FLAG: 'N',
        RUN_RESULT_DESC: 'NOTHING',
        PREJOB_ID: preassignIds,
        JOB_ID: null,
        EXECUTE_DTM: null
      }
    };
  }

  const validationResult = validateDccCalendarTransaction({
    actualRows,
    expectedCondition
  });

  // DB RESULT OBJECT
  const dbResultCalendarTransaction = {
    criteriaId,
    assignRows,
    queryRows,
    expectedCondition,
    validationResult
  };

  console.log('Validation result:', validationResult);

  // SAVE RESULT
  saveDbResultDB(
    'TC006-Verify data in table CarlendarTransaction(PREJOB_ID = Preassign_id)',
    {
      TempTransaction: dbResultTempTransaction,
      dbResultCalendarTransaction
    }
  );

  // ASSERT 
  expect(queryRows.length, 'QUERY rows should not be empty')
    .toBeGreaterThan(0);

  expect(validationResult.isValid).toBe(true);


  const originalPath = `test-results/TC006-Verify data in table CarlendarTransaction(PREJOB_ID = Preassign_id)/db-result.json`;
  copyJsonToDriveD(originalPath);


});

    
test('@TC007 Verify data Chek Mode ID + Criteria ID + Preassign_id in table dcc_criteria_history', async () => {

  skipIfCriteriaNotMatch('TC007-Verify data Chek Mode ID + Criteria ID + Preassign_id in table dcc_criteria_history',
    data,
    'LOADTEXT'
  
  );

  const criteriaId = loadCriteriaId();

  const queryTempTransaction = await getTempTransactionByCriteriaAndMode(
    criteriaId,
    data.ModeField.value
  );

  const preassignId = queryTempTransaction[0]?.PREASSIGN_ID;

  const gueryDccCriteriaHistory = await getDccCriteriaHistory(
    criteriaId,
    data.ModeField.value,
  );

  // Expected
  const expectedCondition = {
    CRITERIA_ID: criteriaId,
    MODE_ID: data.ModeField.value,
    PREASSIGN_ID: preassignId
  };

  // ใช้ expectedCondition ใน validator
  const validationResult = validateDccCriteriaHistory({
    actualRows: gueryDccCriteriaHistory,
    criteriaId: expectedCondition.CRITERIA_ID,
    modeId: expectedCondition.MODE_ID,
    preassignId: expectedCondition.PREASSIGN_ID
  });

  // Save ทุกครั้ง (pass / fail)
  saveDbResultDB(
    'TC007-Verify data Chek Mode ID + Criteria ID + Preassign_id in table dcc_criteria_history',
    {
      gueryDccCriteriaHistory,
      expectedCondition,
      validationResult
    }
  );

  expect(validationResult.isValid).toBe(true);


  const originalPath = `test-results/TC007-Verify data Chek Mode ID + Criteria ID + Preassign_id in table dcc_criteria_history/db-result.json`;
  copyJsonToDriveD(originalPath);
  



});



