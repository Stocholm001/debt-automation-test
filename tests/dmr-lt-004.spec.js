require('dotenv').config();

import { test, expect } from '@playwright/test';
const { maxSeq } = require('../helpers/db/criteriaRepo');

test('search', async ({ page }) => {
  await page.goto(process.env.APP_URL);

  await page.getByRole('button', { name: 'Letter' }).click();
  await page.getByRole('button', { name: 'Report' }).click();
  await page.getByRole('link', { name: 'DMRLT004 รายงานใบตอบรับ' }).click();
  await page.getByLabel('Mode : *').selectOption('TL');

  const max = await maxSeq();

  console.info('maxSeq:', max);

  await page.getByRole('textbox', { name: 'Report Seq :' }).click();
  await page.getByRole('textbox', { name: 'Report Seq :' }).fill(max.toString());
  
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(max).toBe('690100006');
});
