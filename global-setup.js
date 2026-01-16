import { chromium } from '@playwright/test';

export default async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('https://test-ids.ais.co.th/oauth2/authorize?client_id=ToRTfIhhXampl_bo3EMb9P6ZL8sa&scope=openid&response_type=code&redirect_uri=https://sit-debt-web.intra.ais/auth/authentication');
  await page.locator('#username').click();
  await page.locator('#username').fill('nopaa571');
  await page.locator('#username').press('Tab');
  await page.locator('#password').fill('Lac#Debt10561');
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.context().storageState({ path: 'storageState.json' });

  await browser.close();
};