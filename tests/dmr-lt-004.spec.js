// @ts-check
import { test, expect } from '@playwright/test';

test('search', async ({ page }) => {
  await page.goto('https://test-ids.ais.co.th/oauth2/authorize?client_id=ToRTfIhhXampl_bo3EMb9P6ZL8sa&scope=openid&response_type=code&redirect_uri=https://sit-debt-web.intra.ais/auth/authentication');

  await page.getByRole('button', { name: 'Letter' }).click();
  await page.getByRole('button', { name: 'Report' }).click();
  await page.getByRole('link', { name: 'DMRLT004 รายงานใบตอบรับ' }).click();
  await page.getByLabel('Mode : *').selectOption('TL');
  await page.getByRole('button', { name: 'Search' }).click();
});
