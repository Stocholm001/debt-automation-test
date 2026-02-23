const { expect } = require('@playwright/test');
//FCMsgID.helpers.js
function resolveMsgId(input, mode = 'fixed') {
    // ถ้าเป็น string แสดงว่า fix มาแล้ว
    if (typeof input === 'string') {
      return input;
    }
  
    // ถ้าเป็น array
    if (Array.isArray(input)) {
      if (mode === 'random') {
        return input[Math.floor(Math.random() * input.length)];
      }
  
      // ถ้าไม่ random → ถือว่า array ต้องมีแค่ 1 ค่า
      return input[0];
    }
  
    throw new Error('Invalid MsgID input');
  }




  async function selectMsgId(page, buttonSelector, msgId) {
    await page.locator(buttonSelector).click();
  
    const checkbox = page
      .locator('tr', { hasText: msgId })
      .locator('input[type="checkbox"]')
      .first();
  
    await checkbox.check();
    await page.getByRole('button', { name: /Submit/i }).click();
  
    console.log('Selected MsgID =', msgId);
  }


  
  
  
  async function handleSecondFlow(page) {
  
    await page.click('#messageIdFbb');
  
    let attempt = 0;
    const maxAttempt = 10;
  
    while (attempt < maxAttempt) {
      attempt++;
      await page.waitForTimeout(300);
  
      // ======================
      // 1. Handle Warning
      // ======================
      const warning = page
        .locator('.cdk-overlay-pane')
        // .filter({ hasText: /data not found/i });
        .filter({ hasText: /(data not found|ไม่พบข้อมูล)/i });
  
      if (await warning.count() > 0) {
        console.log(`Warning detected (${attempt})`);
  
        await warning.getByRole('button', { name: /close/i }).click();
        await page.waitForTimeout(300);
        continue;
      }
  
      // ======================
      // 2. Handle Checkbox Dialog
      // ======================
    //   const dialog = page.locator('.cdk-overlay-pane').last();
      const dialog = page
        .locator('.cdk-overlay-pane:visible')
        .filter({ hasText: 'Message ID (Second) Result' });
      const checkboxCount = await dialog.getByRole('checkbox').count();
  
      if (checkboxCount > 0) {
  
        console.log(`Checkbox dialog (${attempt})`);
  
        const randomIndex = Math.floor(Math.random() * checkboxCount);
        await dialog.getByRole('checkbox').nth(randomIndex).check();
  
        const submitBtn = dialog.getByRole('button', { name: /submit/i });
  
        await submitBtn.click();
  
        // รอแค่ให้ submit clickable ใหม่ หรือ overlay เปลี่ยน
        await page.waitForTimeout(1000);
  
        continue;
      }
  
      // ======================
      // 3. ไม่มี dialog แล้ว
      // ======================
      console.log(' Flow finished');
      break;
    }
  
    if (attempt === maxAttempt) {
      throw new Error('Max attempts reached - possible infinite dialog');
    }
  }
  
  

  
  module.exports = { resolveMsgId, selectMsgId, handleSecondFlow };