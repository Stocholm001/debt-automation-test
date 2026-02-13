const {test, expect} = require('@playwright/test');
const { exec } = require('child_process');
const { selectCategoryWithSub } = require('../../helpers/CategorySubCat.helper');
const { dropdownIndex, openDropdown, selectMultiSelectOption } = require('../../helpers/DropdowIndex.helper');
const { clickPlusOf, checkAllSubsUnder } = require('../../helpers/AddButtonCompanyType.helpers');
const data = require('../../test-data/addCriteria.data');
const { expectSelectedRegionCodes, expectSelectedcompanyCode, expectSelectedbillCycleField, expectSelectedpaymentTypeField } = require('../../helpers/expecCheckboxField.helpers');
const { radioButtonrunTimeFlag, selectRunWeekDay, billCycleValue, setOneTimeOnlyDate, selectRunMonth  } = require('../../helpers/runTime.helpers');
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
const { existsCriteriaMaster, getCalendarTransactionByCriteria, existsCalendarTransaction, getCalendarTransactionByCriteriaAndJobType, getCriteriaTypesByCriteriaId, getTempTransactionByCriteriaAndMode, getById } = require('../../helpers/db/criteriaRepo');
const { importFile } = require('../../helpers/importFile.helpers')
const { saveDbResultDB } = require('../../helpers/saveDbResultDB.helper')
const { existsDccCriteriaHistory, existsDccTempTransaction } = require('../../helpers/db/loadtextRepo');
const { buildDbResult, DbResultInCalendarTransaction, DbResultCalendarTransactionByJobType, buildTempTransactionResult } = require('../../helpers/db/dbResult');
const { takeScreenshot } = require('../../helpers/takeScreenshot.helper')
const { radioButtonSelectDevice, radioButtonNegoFlag, radioButtonWocFlag, radioButtonExemptFlag } = require('../../helpers/radioButton.helper');
const { time } = require('console');
const { validateDccCalendarTransaction } = require('../../helpers/db/expectedResultDB');
const { readBAFromFile } = require('../../helpers/readBAFromFile.helper');
// const {loginWithOTP} = require('../utils/auth.login');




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
    // await CollectionSegment(page, 'A60-SP');
    // await CollectionSegment(page, 'A60-AA');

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
    if(data.ivrRobotFlag.value === true) {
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

    
    //Assign Job Field
    await page.locator('#assignJob').selectOption(data.AssignJobField.value);


    //Msg ID (Main) * 
    await page.locator('#messageId').click();
    async function MsgIDmain(page, text) {
      await page
        .locator('tr', {hasText: text})
        .locator('input[type=checkbox]')
        .check();
    }


    await MsgIDmain(page, data.MsgID.Main);
    await page.getByRole('button', {name: ' Submit '}).click();
    
 
    // Msg ID (Second) : ทำเฉพาะตอนเป็น Mandatory*
    const msgSecondLabel = page.locator('label', { hasText: 'Msg ID (Second)' });
    const isMsgSecondRequired = await msgSecondLabel.locator('text=*').isVisible().catch(() => false);
    
    if (isMsgSecondRequired) {
    // เปิด popup เลือก Msg ID (Second)
    await page.locator('#messageIdFbb').click();
    
    const msgIds = [data.MsgID.Second];
    for (const id of msgIds) {
      await page.locator('tr', { hasText: id })
      .locator('input[type="checkbox"]')
      .first()
      .check();
    
      await page.getByRole('button', { name: /Submit/i }).click();
    
      // ถ้าเจอ Data not found > ปิด dialog ของมัน แล้วไปตัวถัดไป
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
      if(data.criteriaType.value === 'LOADTEXT') {
        await importFile(page, data.filePath.value);
      }
      console.log('data.criteriaType.value =', data.criteriaType.value);
      

      //ScrollToBARegisterDate Field
      const ScrollToTop = page.getByText('Frequency');
      await ScrollToTop.scrollIntoViewIfNeeded();



      //Frequency Tab
      await page.getByText('Frequency').click();


      if (data.criteriaType.value === 'CRITERIA') {
      //Run Time option
        await radioButtonrunTimeFlag(page, 'D');


        // await selectRunWeekDay(page, 'Friday'); // Sunday , Monday , Tuesday , Wednesday ,  Friday ,  Thursday


        //billCycleValue
        // await page.locator('#billCycleValue').click();
        // await billCycleValue(page, '14');
        // await page.getByRole('button', {name: ' Submit '}).click();

      }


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
        'TC001-save-error-fullpage.png',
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

      
      
      if (data.criteriaType.value === 'CRITERIA') {
        
        //Run Time option
        await radioButtonrunTimeFlag(page, 'D');


            // await selectRunWeekDay(page, 'Friday'); // Sunday , Monday , Tuesday , Wednesday ,  Friday ,  Thursday


            //billCycleValue
            // await page.locator('#billCycleValue').click();
            // await billCycleValue(page, '14');
            // await page.getByRole('button', {name: ' Submit '}).click();
      }
      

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
        'TC001-save-success-fullpage.png',
        {fullPage: true}
      );
      

      await page.getByRole('button', {name: 'Close'}).click();

      //Search Function
      await page.locator('#modeId').selectOption(data.ModeField.value);
      await page.locator('button', {
          has: page.locator('span', { hasText: 'Search' })
        }).click();


      const criteriaId = await getLatestCriteriaIdByUser(page, 'ALOAB571');
      console.log('criteriaId =', criteriaId);

      saveCriteriaId(criteriaId);
      // saveCriteriaResponseById(fullResponse, criteriaId)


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
      const criteriaIdNotFount = '999';
      await page.locator('#modeId').selectOption(data.ModeField.value);
      
      await page.locator('#criteriaId').fill(criteriaIdNotFount)
      await page.getByRole('button', { name: 'Search' }).click();

      const popupError = page.getByRole('dialog');
      await expect(popupError.getByText('Warning')).toBeVisible();
      await expect(popupError.getByText('Data not found')).toBeVisible();

      await takeScreenshot(
        page,
        'TC002-Search-Not-Data',
        {fullPage: true}

      );
      await page.getByRole('button', {name: 'Close'}).click();
      
      //Search Function Positive Case
      await page.locator('#criteriaId').fill(String(criteriaId));

      await page.locator('button', {
          has: page.locator('span', { hasText: 'Search' })
        }).click();


      //ตรวจสอบ Result หลังจาก Search
      const rows = page.locator('table tbody tr')
      await expect(rows.first()).toBeVisible();

      const count = await rows.count();
      expect (count).toBeGreaterThan(0);

      await expect(rows.first()).toContainText(String(criteriaId));
      
      
    
});



test('@TC003 Verify database after created criteria', async () => {

  const criteriaId = loadCriteriaId();
  
  //ตรวจสอบข้อมูลใน(criteriaId)TABLE: CriteriaMaster
  const exists1 = await existsCriteriaMaster(criteriaId);
  console.log(`DB check: CRITERIA_ID_in_CriteriaMaster = ${criteriaId} → exists = ${exists1}`);
  expect(exists1).toBe(true);

  //ตรวจสอบข้อมูลใน(criteriaId)TABLE: CalendarTransaction
  const exists2 = await existsCalendarTransaction(criteriaId);
  console.log(`DB check: CRITERIA_ID_in_CalendarTransaction = ${criteriaId} → exists = ${exists2}`);
  expect(exists2).toBe(true);


  //ตรวจสอบข้อมูลใน(criteriaId)TABLE: DccCriteriaHistory
  let exists3 = null;
  let exists4 = null;


  if(data.criteriaType.value === 'LOADTEXT') {
  exists3 = await existsDccCriteriaHistory(criteriaId);
  console.log(`DB check: CRITERIA_ID_DCC_CRITERIA_HISTORY = ${criteriaId} → exists = ${exists3}`);
  expect(exists3).toBe(true);


  //ตรวจสอบข้อมูลใน(criteriaId)TABLE: DccTempTransaction
  exists4 = await existsDccTempTransaction(criteriaId);
  console.log(`DB check: CRITERIA_dcc_temp_transaction = ${criteriaId} → exists = ${exists4}`);
  expect(exists4).toBe(true);

  }


  //ตรวจสอบข้อมูลใน(jobTypes)TABLE: CalendarTransaction
  const rows = await getCalendarTransactionByCriteria(criteriaId);

  const jobTypes = rows
    .map(r => r.JOB_TYPE)
    .filter(type => type !== 'GENERATE')
    .sort();
  
  if (data.autoAssign.value === true) {
    expect(jobTypes).toEqual(['ASSIGN', 'QUERY']);
  } else {
    expect(jobTypes).toEqual(['QUERY']);
  }
  
  console.log('[DB][CalendarTransaction][LATEST JOB_TYPE]', jobTypes);

  const dbResult = buildDbResult({
    criteriaId,
    exists1,
    jobTypes,
    exists3,
    exists4,
  });

  saveDbResultDB(
    'TC003-Verify-database-after-created-criteria',
    dbResult
  );



});


test('@TC004 Verify field in database after created criteria', async () => {
  const criteriaResponse = loadCriteriaResponse();

  const row = await getById(criteriaResponse.criteriaId, criteriaResponse.lastUpdateBy);
  expect(row).toBeTruthy();

  const FIELD_MAPPING = [

    { json: 'criteriaDesc', db: 'CRITERIA_DESCRIPTION' },
    { json: 'companyCode', db: 'COMPANY_CODE' },
    { json: 'collectionSegment', db: 'COLLECTION_SEGMENT_LIST' },
    { json: 'paymentType', db: 'PAYMENT_TYPE_LIST' },
    { json: 'billCycle', db: 'BILL_CYCLE_LIST' },
    { json: 'region', db: 'REGION_LIST' },
    { json: 'mobileStatus', db: 'MOBILE_STATUS_LIST' },
    { json: 'productGroup', db: 'PRODUCT_GROUP_LIST' },
    { json: 'cateSubCate', db: 'CATE_SUBCATE_LIST' },
    { json: 'minInvoiceMny', db: 'MIN_INVOICE_MNY' },
    { json: 'invoiceCount', db: 'INVOICE_COUNT' },
    { json: 'debtMnyFrom', db: 'DEBT_MNY_FROM' },
    { json: 'debtMnyTo', db: 'DEBT_MNY_TO' },
    { json: 'arMnyFrom', db: 'AR_MNY_FROM' },
    { json: 'arMnyTo', db: 'AR_MNY_TO' },
    { json: 'debtAgeFrom', db: 'DEBT_AGE_FROM' },
    { json: 'debtAgeTo', db: 'DEBT_AGE_TO' },
    { json: 'creditTermFlag', db: 'CREDIT_TERM_FLAG' },
    { json: 'statusAgeFrom', db: 'STATUS_AGE_FROM' },
    { json: 'statusAgeTo', db: 'STATUS_AGE_TO' },
    { json: 'serviceAgeFrom', db: 'SERVICE_AGE_FROM' },
    { json: 'serviceAgeTo', db: 'SERVICE_AGE_TO' },
    { json: 'statusReason', db: 'STATUS_REASON_LIST' },
    { json: 'actionReason', db: 'ACTION_REASON_LIST' },
    { json: 'exemptFlag', db: 'EXEMPT_FLAG' },
    { json: 'unassignDay', db: 'ASSIGN_DURATION' },
    { json: 'campaignCode', db: 'CAMPAIGN_CODE' },
    { json: 'agentType', db: 'AGENT_TYPE' },
    { json: 'assignType', db: 'ASSIGN_TYPE' },
    { json: 'assignJob', db: 'ASSIGN_JOB' },
    { json: 'dueDay', db: 'DUE_DAY' },
    { json: 'callType', db: 'CALL_TYPE' },
    { json: 'messageId', db: 'MESSAGE_ID' },
    { json: 'maxCall', db: 'MAX_CALL' },
    { json: 'maxRedial', db: 'MAX_REDIAL' },
    { json: 'templateId', db: 'TEMPLATE_ID' },
    { json: 'caRegisterDateFrom', db: 'CHECK_DAT_FROM', type: 'date' },
    { json: 'caRegisterDateTo', db: 'CHECK_DAT_TO', type: 'date' },
    { json: 'runType', db: 'RUN_TYPE' },
    { json: 'runAt', db: 'RUN_AT' },
    { json: 'runBillType', db: 'RUN_BILL_TYPE' },
    { json: 'runBillDay', db: 'RUN_BILL_DAY' },
    { json: 'runStartDate', db: 'RUN_START_DAT', type: 'date'},
    { json: 'runEndDate', db: 'RUN_END_DAT', type: 'date'},
    { json: 'autoAssignFlag', db: 'AUTO_ASSIGN_FLAG' },
    { json: 'lastUpdateBy', db: 'LAST_UPDATE_BY' },
    { json: 'lastUpdateDate', db: 'LAST_UPDATE_DTM', type: 'date'},
    { json: 'orderLevel', db: 'ORDER_LEVEL' },
    { json: 'priorityNo', db: 'PRIORITY_NO' },
    { json: 'baRegisterDateFrom', db: 'DF_DAT_FROM', type: 'date' },
    { json: 'baRegisterDateTo', db: 'DF_DAT_TO', type: 'date' },
    { json: 'ca_status', db: 'CA_STATUS' },
    { json: 'ca_inactive_dat_from', db: 'CA_INACTIVE_DAT_FROM' },
    { json: 'ca_inactive_dat_to', db: 'CA_INACTIVE_DAT_TO' },
    { json: 'unlock_mode_flag', db: 'UNLOCK_MODE_FLAG' },
    { json: 'companyType', db: 'COMPANY_TYPE_LIST' },
    { json: 'template_id_ctype', db: 'TEMPLATE_ID_CTYPE' },
    { json: 'fixCompanyTypeFlag', db: 'FIX_COMPANY_TYPE_FLAG' },
    { json: 'exemptReason', db: 'EXEMPT_REASON' },
    { json: 'create_by', db: 'CREATE_BY' },
    { json: 'bill_system_list', db: 'BILL_SYSTEM_LIST' },
    { json: 'ivrRobotFlag', db: 'IVR_ROBOT_FLAG' },
    { json: 'bundlingFlag', db: 'BUNDLING_FLAG' },


    
  ];

  expectCriteriaMatchesDb(expect, criteriaResponse, row, FIELD_MAPPING);



});


test('@TC005 Select Mode ID + Criteria ID in table dcc_calendar_transaction', async () => {

  const criteriaId = loadCriteriaId();
  
  //ตรวจสอบข้อมูลใน(criteriaId)TABLE: CalendarTransaction เจอข้อมูล
  const exists2 = await existsCalendarTransaction(criteriaId);
  console.log(`DB check: CRITERIA_ID_in_CalendarTransaction = ${criteriaId} → exists = ${exists2}`);
  expect(exists2).toBe(true);

   //ตรวจสอบข้อมูลใน(jobTypes)TABLE: CalendarTransaction
  const rows = await getCalendarTransactionByCriteria(criteriaId);

  const jobTypes = rows
    .map(r => r.JOB_TYPE)
    .filter(type => type !== 'GENERATE')
    .sort();

  const ModId = [...new Set(
    rows
      .map(r => r.MODE_ID)
      .filter(Boolean)
    )].sort();

  
  if (data.autoAssign.value === true) {
    expect(jobTypes).toEqual(['ASSIGN', 'QUERY']);
  } else {
    expect(jobTypes).toEqual(['QUERY']);
  }



  const dbResult = DbResultInCalendarTransaction({
    criteriaId,
    jobTypes,
    ModId,
    exists2,
  });

  saveDbResultDB(
    'TC005-Verify-database-after-created-criteria-valid',
    dbResult
  );




});



test('@TC006 Select Mode ID + Criteria ID in table dcc_calendar_transaction Not fount', async () => {

  const criteriaId = '99999';
  
  //ตรวจสอบข้อมูลใน(criteriaId)TABLE: CalendarTransaction เจอข้อมูล
  const exists2 = await existsCalendarTransaction(criteriaId);
  console.log(`DB check: CRITERIA_ID_in_CalendarTransaction = ${criteriaId} → exists = ${exists2}`);
  expect(exists2).toBe(false);

   //ตรวจสอบข้อมูลใน(jobTypes)TABLE: CalendarTransaction
  const rows = await getCalendarTransactionByCriteria(criteriaId);

  const jobTypes = rows
    .map(r => r.JOB_TYPE)
    .filter(type => type !== 'GENERATE')
    .sort();


  const dbResult = DbResultInCalendarTransaction({
    criteriaId,
    exists2,

  });

  saveDbResultDB(
    'TC005-Verify-database-after-created-criteria-valid',
    dbResult
  );




});




test('@TC007 Verify data case Criteria_type = CRITERIA and LOADTEXT', async () => {

  const criteriaId = loadCriteriaId();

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

    const expectedCriteriaType = data.criteriaType.value;
    const criteriaTypes =
    await getCriteriaTypesByCriteriaId(
      criteriaId,
      expectedCriteriaType
      );

    const validationResult = validateDccCalendarTransaction({
      criteriaType: expectedCriteriaType,
      assignRows,
      queryRows
    });
    console.log('DB Validation Result:', validationResult);

    
    const dbResult =
    DbResultCalendarTransactionByJobType({
      criteriaId,
      criteriaTypes,
      assignRows,
      queryRows,
      exists2: true, 
    });

    if (data.criteriaType.value === 'CRITERIA') {

      dbResult.expectedResult = {
        criteriaType: expectedCriteriaType,
        expectedCondition: {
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
        },
        validationResult
      };
    
    } else if (data.criteriaType.value === 'LOADTEXT') {
    
      dbResult.expectedResult = {
        criteriaType: expectedCriteriaType,
        expectedCondition: {
          QUERY: {
            RUN_RESULT_FLAG: 'S',
            RUN_RESULT_DESC: 'SUCCESS',
            PREJOB_ID: 'NOT_NULL',
            JOB_ID: null,
            EXECUTE_DTM: 'NOT_NULL'
          },
          ASSIGN: {
            RUN_RESULT_FLAG: 'N',
            RUN_RESULT_DESC: 'NOTHING',
            PREJOB_ID: 'NOT_NULL',
            JOB_ID: null,
            EXECUTE_DTM: null
          }
        },
        validationResult
      };
    
    }

    
    saveDbResultDB(
      'TC007-Verify-database-DccCalendarTransaction',
      dbResult
    );


    expect(validationResult.isValid).toBe(true);


});



test('@TC008 Verify data in table dcc_temp_transaction(Total:BA)', async () => {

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

  // หา diff 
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
        missingBA,
        extraBA
      }
    }
  };

  saveDbResultDB(
    'TC008-Verify data in table dcc_temp_transaction',
    dbResult
  );

  // ASSERT 
  expect(isTotalMatch, 
    `Total mismatch: expected ${expectedBA.length} but got ${actualDbBA.length}`
  ).toBeTruthy();

  expect(isDataMatch, 
    `Missing BA: ${missingBA.join(', ')} | Extra BA: ${extraBA.join(', ')}`
  ).toBeTruthy();

});



test('@TC009 Verify data intable dcc_calendar_transaction(PREJOB_ID = Preassign_id)', async () => {

  const criteriaId = loadCriteriaId();

  const tempRows = await getTempTransactionByCriteriaAndMode(
    criteriaId,
    data.ModeField.value
  );
  console.log('tempRows =', tempRows);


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

  const expectedCriteriaType = data.criteriaType.value;
  const criteriaTypes =
  await getCriteriaTypesByCriteriaId(
    criteriaId,
    expectedCriteriaType
    );


    
    const rows = await getTempTransactionByCriteriaAndMode(
      criteriaId,
      data.ModeField.value
    );

    //  ACTUAL (จาก DB)
    const preassignIds = [
      ...new Set(rows.map(r => r.PREASSIGN_ID))
    ];

  const validationResult = validateDccCalendarTransaction({
    criteriaType: expectedCriteriaType,
    assignRows,
    queryRows,
    preassignIds 
  });
  console.log('DB Validation Result:', validationResult);



  const dbResult =
  DbResultCalendarTransactionByJobType({
    criteriaId,
    criteriaTypes,
    assignRows,
    queryRows,
    exists2: true, 
  });


  if (data.criteriaType.value === 'LOADTEXT') {
      
        dbResult.expectedResult = {
          criteriaType: expectedCriteriaType,
          expectedCondition: {
            QUERY: {
              RUN_RESULT_FLAG: 'S',
              RUN_RESULT_DESC: 'SUCCESS',
              PREJOB_ID: 'NOT_NULL',
              JOB_ID: null,
              EXECUTE_DTM: 'NOT_NULL'
            },
            ASSIGN: {
              RUN_RESULT_FLAG: 'N',
              RUN_RESULT_DESC: 'NOTHING',
              PREJOB_ID: preassignIds,
              JOB_ID: null,
              EXECUTE_DTM: null
            }
          },
          validationResult
        };
      
      }

  saveDbResultDB(
    'TC009-Verify data in table CarlendarTransaction(PREJOB_ID = Preassign_id)',
    dbResult
  );

});



  


 
    
