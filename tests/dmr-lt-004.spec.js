require('dotenv').config();

import { test, expect } from '@playwright/test';
const { maxSeq } = require('../helpers/db/criteriaRepo');

test('search success', async ({ page }) => {
  await page.goto(process.env.APP_URL);

  await page.getByRole('button', { name: 'Letter' }).click();
  await page.getByRole('button', { name: 'Report' }).click();
  await page.getByRole('link', { name: 'DMRLT004 รายงานใบตอบรับ' }).click();
  await page.getByLabel('Mode : *').selectOption('TL');

  const max = await maxSeq();

  await page.getByRole('textbox', { name: 'Report Seq :' }).click();
  await page.getByRole('textbox', { name: 'Report Seq :' }).fill(max.toString());
  
  await page.getByRole('button', { name: 'Search' }).click();

  await page.waitForSelector('table tbody tr');
  const rows = await page.locator('table tbody tr').count();
  expect(rows).toBeGreaterThan(0);
}); 

test('search fail', async ({ page }) => {
  await page.goto(process.env.APP_URL);

  await page.getByRole('button', { name: 'Letter' }).click();
  await page.getByRole('button', { name: 'Report' }).click();
  await page.getByRole('link', { name: 'DMRLT004 รายงานใบตอบรับ' }).click();
  await page.getByLabel('Mode : *').selectOption('TL');

  const max = (await maxSeq()) + 1;

  console.log("max :", max);

  await page.getByRole('textbox', { name: 'Report Seq :' }).click();
  await page.getByRole('textbox', { name: 'Report Seq :' }).fill(max.toString());
  
  await page.getByRole('button', { name: 'Search' }).click();

  const modal = page.getByRole('dialog');
  await expect(modal).toBeVisible();

  await expect(modal.getByText('Data not found')).toBeVisible();

  await modal.getByRole('button', { name: /close/i }).click();

  await expect(modal).toBeHidden();
});
