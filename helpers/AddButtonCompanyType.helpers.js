const { expect } = require('@playwright/test');



// async function clickPlusOf(page, parentLabel, ...subLabels) {
//     const parent = page.locator('mat-tree-node', { hasText: parentLabel });
  
//     // กดปุ่ม + (add) ของ parent
//     await parent
//       .locator('button', { has: page.locator('mat-icon', { hasText: 'add' }) })
//       .click();
  
//     // ติ๊ก sub ที่ต้องการ (1 หรือหลายตัว)
//     for (const sub of subLabels) {
//       await page
//         .getByRole('checkbox', { name: sub })
//         .check();
//     }
//   }

async function clickPlusOf(page, parentLabel, subLabels = []) {
  const parents = Array.isArray(parentLabel) ? parentLabel : [parentLabel];
  const subs = Array.isArray(subLabels) ? subLabels : [subLabels];

  for (const parentText of parents) {
    // หา parent row
    const parentRow = page
      .locator('mat-tree-node, mat-nested-tree-node')
      .filter({ hasText: parentText })
      .first();

    await parentRow.waitFor({ state: 'visible', timeout: 15000 });

    // กด expand ถ้ามีปุ่ม +
    const toggleBtn = parentRow.locator(
      'button[mattreenodetoggle], button.mat-tree-node-toggle'
    );

    if (await toggleBtn.count()) {
      await toggleBtn.first().click();
    }

    // เลือกเฉพาะ sub ที่ขึ้นต้นด้วย parent
    const subsForParent = subs.filter(s =>
      s.startsWith(`${parentText}/`)
    );

    for (const sub of subsForParent) {
      // sub เป็น node คนละตัว ต้องหาแบบ global
      const checkbox = page.getByRole('checkbox', {
        name: sub,
        exact: true,
      });

      await checkbox.waitFor({ state: 'visible', timeout: 15000 });
      await checkbox.check();
    }
  }
}




async function checkAllSubsUnder(page, labels) {
  const parents = Array.isArray(labels) ? labels : [labels];

  for (const label of parents) {
    const checkbox = page.getByRole('checkbox', {
      name: label,
      exact: true,
    });

    await checkbox.waitFor({ state: 'visible', timeout: 15000 });
    await checkbox.check();
  }
}


  // async function checkAllSubsUnder(page, label) {
  //   await page
  //     .locator('mat-checkbox', { hasText: label })
  //     .locator('input[type="checkbox"]')
  //     .check();
  // }
  


  


module.exports= { clickPlusOf, checkAllSubsUnder }