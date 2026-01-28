// helpers/ui/dialog.helper.js
const { expect } = require('@playwright/test');

/**
 * Verify Angular Material dialog title & message
 * @param {import('@playwright/test').Page} page
 * @param {Object} options
 * @param {string} options.title - Dialog title (h5)
 * @param {string|RegExp} options.message - Dialog message (h6)
 * @param {number} [options.timeout=15000]
 */
async function expectDialog(page, { title, message, timeout = 15000 }) {
  const dialog = page
    .locator('mat-dialog-container, .mat-mdc-dialog-surface')
    .last();

  await expect(dialog).toBeVisible({ timeout });

  if (title) {
    await expect(dialog.locator('h5')).toHaveText(title);
  }

  if (message) {
    await expect(dialog.locator('h6')).toContainText(message);
  }

  return dialog; // เผื่ออยาก chain ต่อ (กดปิด ฯลฯ)
}

module.exports = { expectDialog };
