// // helpers/screenshot.helper.js
// const fs = require('fs');
// const path = require('path');

// async function takeScreenshot(page, fileName, options = {}) {
//   // บังคับนามสกุลเป็น .png
//   const ext = path.extname(fileName).toLowerCase();
//   if (!ext) {
//     fileName += '.png';
//   } else if (ext !== '.png') {
//     fileName = fileName.replace(ext, '.png');
//   }

//   const baseDir = path.join(
//     process.cwd(),
//     'test-results',
//     'TC001-save-success-fullpage'
//   );



//   fs.mkdirSync(baseDir, { recursive: true });

//   const screenshotPath = path.join(baseDir, fileName);

//   await page.screenshot({
//     ...options,          // spread ก่อน
//     path: screenshotPath,
//     type: 'png'          //  ล็อก mime
//   });
// }

// module.exports = { takeScreenshot };

// helpers/screenshot.helper.js
const fs = require('fs');
const path = require('path');

async function takeScreenshot(page, folderName, fileName = 'screenshot', options = {}) {

  if (typeof folderName !== 'string') {
    throw new Error('folderName must be string');
  }

  if (typeof fileName !== 'string') {
    throw new Error('fileName must be string');
  }

  // บังคับ .png
  const ext = path.extname(fileName).toLowerCase();
  if (!ext) fileName += '.png';
  else if (ext !== '.png') fileName = fileName.replace(ext, '.png');

  const baseDir = path.join(
    process.cwd(),
    'test-results',
    folderName
  );

  fs.mkdirSync(baseDir, { recursive: true });

  const screenshotPath = path.join(baseDir, fileName);

  await page.screenshot({
    ...options,
    path: screenshotPath,
    type: 'png'
  });

  return screenshotPath;
}

module.exports = { takeScreenshot };



