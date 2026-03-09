const db = require('../../helpers/db/oracleClient');
const { test, expect} = require('@playwright/test');
const data = require('../../test-data/data-module-SMS/TS002/TestData.data');
const { querySql, queryOne } = require('../../helpers/TS002-SMS/queryDatabase');
const { saveDbResultDB } = require('../../helpers/saveDbResultDB.helper');





test('@TC001 Verify ', async () => {

    console.log('ModeID:', data.ModeID.value);
    console.log('CrireriaID:', data.CriteriaID.value);

    const modeId = data.ModeID.value;
    const criteriaId = data.CriteriaID.value; 

    const sql = `
    SELECT *
    FROM dcc_criteria_master
    WHERE MODE_ID = :modeId
    AND CRITERIA_ID = :criteriaId
    `;

    const row = await queryOne(sql, {
    modeId: data.ModeID.value,
    criteriaId: data.CriteriaID.value
    });

    console.log('DB RESULT =', row);


 try {

    expect(row).not.toBeNull();
    expect(row.CRITERIA_ID).toBe(criteriaId);

    // save ตอน PASS
    saveDbResultDB('TC001-asrfsert', {
        status: 'PASS',
        criteriaId,

        expected: { criteriaId }
  });

} catch (error) {

  // save ตอน FAIL
  saveDbResultDB('TC001-asrfsert', {
    status: 'FAIL',
    criteriaId,
    expected: { criteriaId }
  });

  throw error; 
}

});




test('@TC002 Verify ', async () => {

    console.log('ModeID:', data.ModeID.value);
    console.log('CrireriaID:', data.CriteriaID.value);
    
    const modeId = data.ModeID.value;
    const criteriaId = data.CriteriaID.value; 


    





    });


