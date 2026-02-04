

// async function importFile(page, filePath, Options = true) {
// if (!Options) return;

// await page.locator('#isLoadText-input').check();
// await page.locator('#file').setInputFiles(filePath);

// }


async function importFile(page, filePath) {
  
  await page.locator('#isLoadText-input').check();
  await page.locator('#file').setInputFiles(filePath);
  
  }
  




const CRITERIA_TYPE = {
  LOADTEXT: 'LOADTEXT',
  CRITERIA: 'CRITERIA',
};

function mapShouldRun(criteriaType) {
  return criteriaType === CRITERIA_TYPE.LOADTEXT;
}




module.exports = { importFile };
  