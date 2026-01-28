const { expect } = require('@playwright/test');


const { expect } = require('@playwright/test');

async function importFile(page, filePath) {
  await page.locator('#isLoadText-input').check();

  const importBtn = page.getByRole('button', { name: /Import File/i });
  await expect(importBtn).toBeEnabled();

  await page.locator('#file').setInputFiles(filePath);
}

module.exports = { importFile };

  