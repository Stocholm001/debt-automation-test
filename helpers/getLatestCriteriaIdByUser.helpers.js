const { expect } = require('@playwright/test');


// helpers/getLatestCriteriaIdByUser.helpers.js

async function getLatestCriteriaIdByUser(page, userId) {
    let latestBody = null;
  
    const handler = async (res) => {
      try {
        if (res.status() !== 200) return;
        const body = await res.json().catch(() => null);
        if (body && Array.isArray(body.resultList)) {
          latestBody = body;
        }
      } catch (_) {}
    };
  
    // ฟัง response ทุกตัว
    page.on('response', handler);
  
    // trigger search (ถ้าหน้านี้ auto-search อยู่แล้ว ก็ไม่ต้อง click)
    await page.locator('button:has-text("Search")').click();
  
    // รอให้ตาราง render
    await page.waitForTimeout(2000);
  
    // เลิกฟัง
    page.off('response', handler);
  
    if (!latestBody) {
      throw new Error('ไม่พบ response ที่มี resultList');
    }
  
    const list = latestBody.resultList.filter(
      x => x.create_by === userId
    );
  
    if (list.length === 0) {
      throw new Error(`ไม่พบ criteria ของ user ${userId}`);
    }
  
    return Math.max(...list.map(x => Number(x.criteriaId)));
  }
  
  module.exports = { getLatestCriteriaIdByUser };
  