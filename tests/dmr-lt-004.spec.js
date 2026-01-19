// @ts-check
import { test, expect } from '@playwright/test';
const { maxSeq } = require('../helpers/db/criteriaRepo');

test('search', async ({ page }) => {
  await page.goto('https://test-ids.ais.co.th/oauth2/authorize?client_id=ToRTfIhhXampl_bo3EMb9P6ZL8sa&scope=openid&response_type=code&redirect_uri=https://sit-debt-web.intra.ais/auth/authentication');

  await page.getByRole('button', { name: 'Letter' }).click();
  await page.getByRole('button', { name: 'Report' }).click();
  await page.getByRole('link', { name: 'DMRLT004 รายงานใบตอบรับ' }).click();
  await page.getByLabel('Mode : *').selectOption('TL');

  const max = await maxSeq();

  console.info('maxSeq:', max);

  await page.getByRole('textbox', { name: 'Report Seq :' }).click();
  await page.getByRole('textbox', { name: 'Report Seq :' }).fill(max.toString());
  
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(max).toBe('690100011');
});
