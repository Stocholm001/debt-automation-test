// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://test-ids.ais.co.th/oauth2/authorize?client_id=ToRTfIhhXampl_bo3EMb9P6ZL8sa&scope=openid&response_type=code&redirect_uri=https://sit-debt-web.intra.ais/auth/authentication');
  await page.locator('#username').click();
  await page.locator('#username').fill('nopaa571');
  await page.locator('#username').press('Tab');
  await page.locator('#password').fill('Lac#Debt10561');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.goto('https://sit-debt-web.intra.ais/tele/home');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Debt/);
});
