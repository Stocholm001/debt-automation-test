import { chromium } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default async () => {
  const browser = await chromium.launch({ headless: true }); 
  const context = await browser.newContext();
  const page = await context.newPage();

  if (!process.env.APP_URL || !process.env.APP_USERNAME || !process.env.APP_PASSWORD) {
    throw new Error("Missing environment variables (.env)");
  }

  await page.goto(process.env.APP_URL, { waitUntil: 'networkidle' });
  
  console.log('USERNAME:', process.env.APP_USERNAME);
  //console.log('PASSWORD:', process.env.APP_PASSWORD);

  await page.fill('#username', process.env.APP_USERNAME);
  await page.fill('#password', process.env.APP_PASSWORD);

  await Promise.all([
    page.waitForURL('**/tele/home'),
    page.getByRole('button', { name: 'Log in' }).click()
  ]);

  // รอ element ที่มีเฉพาะหลัง login เท่านั้น
  await page.waitForSelector('body', { state: 'attached' });

  // ตรวจสอบว่าหลุดหน้า login แล้ว
  if (page.url().includes('login')) {
    throw new Error('Login failed - still on login page');
  }

  //  ตรวจสอบ cookie สำคัญ
  const cookies = await context.cookies();
  const hasAuthCookie = cookies.some(c => c.name === 'commonAuthId');

  if (!hasAuthCookie) {
    throw new Error('Login failed - auth cookie not found');
  }

  await context.storageState({ path: 'storage/auth.json' });

  await browser.close();
};
