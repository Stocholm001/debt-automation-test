// helpers/screenshot.helper.js
const fs = require('fs');
const path = require('path');

async function takeScreenshot(page, fileName, options = {}) {
  // บังคับนามสกุลเป็น .png
  const ext = path.extname(fileName).toLowerCase();
  if (!ext) {
    fileName += '.png';
  } else if (ext !== '.png') {
    fileName = fileName.replace(ext, '.png');
  }

  const baseDir = path.join(
    process.cwd(),
    'test-results',
    'TC001-save-success-fullpage'
  );

  

  fs.mkdirSync(baseDir, { recursive: true });

  const screenshotPath = path.join(baseDir, fileName);

  await page.screenshot({
    ...options,          // spread ก่อน
    path: screenshotPath,
    type: 'png'          //  ล็อก mime
  });
}

module.exports = { takeScreenshot };
