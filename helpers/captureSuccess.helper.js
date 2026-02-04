const { expect } = require('@playwright/test');


async function captureSuccessDialog(page, fileName) {
    const dialog = page.locator('mat-dialog-container, .mat-mdc-dialog-surface').last();
    await expect(dialog).toBeVisible();
    await dialog.screenshot({ path: `screenshots/${fileName}.png` });
  }




module.exports = { captureSuccessDialog };