async function checkByValue(page, value) {
  const checkbox = page.locator(
    `input[type="checkbox"][value="${value}"]`
  );

  await checkbox.waitFor({ state: 'visible' });
  await checkbox.check();
}

async function selectCategoryWithSub(page, categoryMap) {
  for (const [category, subCategories] of Object.entries(categoryMap)) {

    // เลือก Category (B / E / G / I / R)
    await checkByValue(page, category);

    // เลือก Sub Category
    for (const sub of subCategories) {
      await checkByValue(page, sub);
    }
  }
}

module.exports = { selectCategoryWithSub };
