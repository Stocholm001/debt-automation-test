import { chromium } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // console.log("USER:", process.env.USERNAMES);
  // console.log("PASS:", process.env.PASSWORDS);

  await page.goto(process.env.APP_URL);
  await page.locator('#username').click();
  await page.locator('#username').fill(process.env.USERNAME);
  await page.locator('#username').press('Tab');
  await page.locator('#password').fill(process.env.PASSWORD);
  await page.getByRole('button', { name: 'Log in' }).click();

  

  await page.context().storageState({ path: 'storage/auth.json' });

  await browser.close();
};