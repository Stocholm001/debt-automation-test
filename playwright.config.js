// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  globalSetup: './utils/global.setup',
  

  testDir: './tests',
  // login + save session ที่นี่ครั้งเดียว


  /* =======================
     Global test behavior
     ======================= */
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // workers: process.env.CI ? 1 : undefined, // ใช้ session เดียว ปลอดภัยสุด
  workers: 1,

  reporter: [['html', { open: 'never' }]],

  
  use: {
    // headless: false,
    headless: process.env.CI ? true : false,
    ignoreHTTPSErrors: true,
    navigationTimeout: 180_000,
    actionTimeout: 60_000,
    viewport: { width: 1600, height: 900 },
    bypassCSP: true,
    permissions: ['clipboard-read', 'clipboard-write'],

    storageState: 'storage/auth.json',


    trace: 'retain-on-failure',
    screenshot: 'on',
    video: 'retain-on-failure',
  },

 

  //projects

//   projects: [
//     {
//       name: 'chromium',
//       use: {
//         ...devices['Desktop Chrome'],
//         launchOptions: {
//           args: [
//             '--disable-web-security',
//             '--allow-running-insecure-content',
//             '--disable-features=IsolateOrigins,site-per-process',
//             '--disable-site-isolation-trials',
//           ],
//         },
//       },
//     },

//     // DB test → ไม่ใช้ browser
//     {
//       name: 'db',
//       testMatch: /.*\.db\.spec\.js/,
//     },
//   ],
// });

projects: [
  // =============================
  // SMS Module
  // =============================
  {
    name: 'SMS',
    testDir: './tests/module-SMS',
    use: {
      ...devices['Desktop Chrome'],
      launchOptions: {
        args: [
          '--disable-web-security',
          '--allow-running-insecure-content',
          '--disable-features=IsolateOrigins,site-per-process',
          '--disable-site-isolation-trials',
        ],
      },
    },
  },

  // =============================
  // OM Module
  // =============================
  {
    name: 'OM',
    testDir: './tests/module-OM',
    use: {
      ...devices['Desktop Chrome'],
    },
  },

  // =============================
  // DB Test
  // =============================
  {
    name: 'DB',
    testDir: './tests/module-SMS',
    use: {
      browserName: 'chromium',
    },
  },
],

});

