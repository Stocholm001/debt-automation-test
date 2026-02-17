


// function copyJsonToDriveD(originalPath) {
//   const fs = require('fs');
//   const path = require('path');

//   const targetFolder = 'D:/playwright-db-copy';

//   if (fs.existsSync(targetRoot)) {
//     fs.rmSync(targetRoot, { recursive: true, force: true });
//     console.log(' Deleted old playwright-db-copy folder');
//   }

  
//   const match = originalPath.match(/TC\d+/);

//   if (!match) {
//     throw new Error(`TC code not found in path: ${originalPath}`);
//   }

//   const tcCode = match[0];

//   const finalFolder = path.join(targetFolder, tcCode);

//   if (!fs.existsSync(finalFolder)) {
//     fs.mkdirSync(finalFolder, { recursive: true });
//   }


//   const targetPath = path.join(finalFolder, `db-result.txt`);

//   fs.copyFileSync(originalPath, targetPath);

//   console.log(` Copied to: ${targetPath}`);
// }



// function copyImagesToDriveD(folderPath) {
//   const fs = require('fs');
//   const path = require('path');

//   const targetRoot = 'D:/playwright-db-copy';

//   if (fs.existsSync(targetRoot)) {
//     fs.rmSync(targetRoot, { recursive: true, force: true });
//     console.log(' Deleted old playwright-db-copy folder');
//   }

//   if (!fs.existsSync(folderPath)) {
//     throw new Error(`Folder not found: ${folderPath}`);
//   }

//   // ดึง TC code จาก path
//   const match = folderPath.match(/TC\d+/);
//   if (!match) {
//     throw new Error(`TC code not found in path: ${folderPath}`);
//   }

//   const tcCode = match[0];

//   const finalFolder = path.join(targetRoot, tcCode);

//   if (!fs.existsSync(finalFolder)) {
//     fs.mkdirSync(finalFolder, { recursive: true });
//   }

//   const allowedExtensions = ['.png', '.jpg', '.jpeg', '.webp'];

//   // อ่านไฟล์ทั้งหมดในโฟลเดอร์
//   const files = fs.readdirSync(folderPath);

//   files.forEach(file => {
//     const ext = path.extname(file).toLowerCase();

//     if (allowedExtensions.includes(ext)) {
//       const sourcePath = path.join(folderPath, file);
//       const targetPath = path.join(finalFolder, file);

//       fs.copyFileSync(sourcePath, targetPath);
//       console.log(` Copied: ${file}`);
//     }
//   });

//   console.log(` All images copied to: ${finalFolder}`);
// }




// module.exports = { copyJsonToDriveD, copyImagesToDriveD };


function copyJsonToDriveD(originalPath) {
  const fs = require('fs');
  const path = require('path');

  const targetRoot = 'D:/playwright-Test-Results';

  const match = originalPath.match(/TC\d+/);
  if (!match) {
    throw new Error(`TC code not found in path: ${originalPath}`);
  }

  const tcCode = match[0];
  const finalFolder = path.join(targetRoot, tcCode);

  // ลบเฉพาะโฟลเดอร์ของ TC นี้
  if (fs.existsSync(finalFolder)) {
    fs.rmSync(finalFolder, { recursive: true, force: true });
    console.log(`🗑 Deleted old folder: ${tcCode}`);
  }

  fs.mkdirSync(finalFolder, { recursive: true });

  const targetPath = path.join(finalFolder, 'db-result.txt');

  fs.copyFileSync(originalPath, targetPath);

  console.log(` Copied JSON to: ${targetPath}`);
}


function copyImagesToDriveD(folderPath) {
  const fs = require('fs');
  const path = require('path');

  const targetRoot = 'D:/playwright-Test-Results';

  if (!fs.existsSync(folderPath)) {
    throw new Error(`Folder not found: ${folderPath}`);
  }

  const match = folderPath.match(/TC\d+/);
  if (!match) {
    throw new Error(`TC code not found in path: ${folderPath}`);
  }

  const tcCode = match[0];
  const finalFolder = path.join(targetRoot, tcCode);

  //  ลบเฉพาะโฟลเดอร์ของ TC นี้
  if (fs.existsSync(finalFolder)) {
    fs.rmSync(finalFolder, { recursive: true, force: true });
    console.log(` Deleted old folder: ${tcCode}`);
  }

  fs.mkdirSync(finalFolder, { recursive: true });

  const allowedExtensions = ['.png', '.jpg', '.jpeg', '.webp'];
  const files = fs.readdirSync(folderPath);

  files.forEach(file => {
    const ext = path.extname(file).toLowerCase();

    if (allowedExtensions.includes(ext)) {
      const sourcePath = path.join(folderPath, file);
      const targetPath = path.join(finalFolder, file);

      fs.copyFileSync(sourcePath, targetPath);
      console.log(` Copied: ${file}`);
    }
  });

  console.log(` All images copied to: ${finalFolder}`);
}

module.exports = { copyJsonToDriveD, copyImagesToDriveD };
