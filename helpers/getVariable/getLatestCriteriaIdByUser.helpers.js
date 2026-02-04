//  const { expect } = require('@playwright/test');


// // helpers/getLatestCriteriaIdByUser.helpers.js

// async function getLatestCriteriaIdByUser(page, userId) {
//     let latestBody = null;
  
//     const handler = async (res) => {
//       try {
//         if (res.status() !== 200) return;
//         const body = await res.json().catch(() => null);
//         if (body && Array.isArray(body.resultList)) {
//           latestBody = body;
//         }
//       } catch (_) {}
//     };
  
//     // ฟัง response ทุกตัว
//     page.on('response', handler);
  
//     // trigger search (ถ้าหน้านี้ auto-search อยู่แล้ว ก็ไม่ต้อง click)
//     await page.locator('button:has-text("Search")').click();
  
//     // รอให้ตาราง render
//     await page.waitForTimeout(2000);
  
//     // เลิกฟัง
//     page.off('response', handler);
  
//     if (!latestBody) {
//       throw new Error('ไม่พบ response ที่มี resultList');
//     }
  
//     const list = latestBody.resultList.filter(
//       x => x.create_by === userId
//     );
  
//     if (list.length === 0) {
//       throw new Error(`ไม่พบ criteria ของ user ${userId}`);
//     }
  
//     return Math.max(...list.map(x => Number(x.criteriaId)));
//   }
  
//   module.exports = { getLatestCriteriaIdByUser };




const fs = require('fs');

const RESPONSE_PATH = 'storage/criteriaResponse.json';

function ensureStorageDir() {
  if (!fs.existsSync('storage')) {
    fs.mkdirSync('storage', { recursive: true });
  }
}

// helpers/getLatestCriteriaIdByUser.helpers.js
async function getLatestCriteriaIdByUser(page, userId) {
  let latestBody = null;

  const handler = async (res) => {
    try {
      if (res.status() !== 200) return;

      // ล็อคเส้น API ให้ตรง
      if (res.request().method() !== 'POST') return;
      if (!res.url().endsWith('/app/debt-sms/transaction/dmste004/search-data')) return;

      const body = await res.json().catch(() => null);
      if (body && Array.isArray(body.resultList)) {
        latestBody = body;
      }
    } catch (_) {}
  };

  page.on('response', handler);

  await page.locator('button:has-text("Search")').click();
  await page.waitForTimeout(2000);

  page.off('response', handler);

  if (!latestBody) {
    throw new Error('ไม่พบ response จาก dmste004/search-data');
  }

  // 1️ หา criteria ล่าสุดของ user
  const list = latestBody.resultList.filter(x => x.create_by === userId);
  if (list.length === 0) {
    throw new Error(`ไม่พบ criteria ของ user ${userId}`);
  }

  const latest = list.reduce((max, cur) =>
    Number(cur.criteriaId) > Number(max.criteriaId) ? cur : max
  );

  // 2️ เซฟ criteriaResponse.json = แค่ record เดียว
  ensureStorageDir();
  fs.writeFileSync(RESPONSE_PATH, JSON.stringify(latest, null, 2), 'utf-8');

  // 3️ return criteriaId (เหมือนเดิม)
  return Number(latest.criteriaId);
}

module.exports = { getLatestCriteriaIdByUser };


