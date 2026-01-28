// const fs = require('fs');
// const path = require('path');

// const fileSixteen = path.join(__dirname, 'sixteen', 'fileSixteen.txt');
// const fileTwenty = path.join(__dirname, 'twenty', 'fileTwenty.txt');

// fs.readFile(fileSixteen, 'utf8', (errSixteen, dataSixteen) => {
//   if (errSixteen) {
//     console.error('Error reading the file:', errSixteen);
//     return;
//   }
//   fs.readFile(fileTwenty, 'utf8', (errTwenty, dataTwenty) => {
//     if (errTwenty) {
//       console.error('Error reading the file:', errTwenty);
//       return;
//     }
//     fs.writeFile(fileSixteen, dataTwenty, 'utf8', (errSixteenWrite) => {
//       if (errSixteenWrite) {
//         console.error('Error writing to fileSixteen:', errSixteenWrite);
//         return;
//       }
//       console.log('✅ fileSixteen updated (got content from fileTwenty)');
//     });
//     fs.writeFile(fileTwenty, dataSixteen, 'utf8', (errTwentyWrite) => {
//       if (errTwentyWrite) {
//         console.error('Error writing to fileTwenty:', errTwentyWrite);
//         return;
//       }
//       console.log('✅ fileTwenty updated (got content from fileSixteen)');
//     });
//   });
// });

// **************************************

// const fs = require('fs').promises;
// const path = require('path');

// async function swapFiles() {
//   try {
//     const fileSixteen = path.join(__dirname, 'sixteen', 'fileSixteen.txt');
//     const fileTwenty = path.join(__dirname, 'twenty', 'fileTwenty.txt');
//     const [dataSixteen, dataTwenty] = await Promise.all([
//       fs.readFile(fileSixteen, 'utf8'),
//       fs.readFile(fileTwenty, 'utf8'),
//     ]);
//     await Promise.all([
//       fs.writeFile(fileSixteen, dataTwenty, 'utf8'),
//       fs.writeFile(fileTwenty, dataSixteen, 'utf8'),
//     ]);
//     console.log('✅ Files swapped successfully!');
//   } catch (error) {
//     console.error('Error during file swap:', error);
//   }
// }
// swapFiles();

// ********************************************************************************* */

const fs = require('fs').promises;
const path = require('path');

async function swapFilesGender() {
  try {
    const fileSixteen = path.join(__dirname, 'sixteen', 'fileSixteen.txt');
    const fileTwenty = path.join(__dirname, 'twenty', 'fileTwenty.txt');

    const [dataSixteen, dataTwenty] = await Promise.all([
      fs.readFile(fileSixteen, 'utf8'),
      fs.readFile(fileTwenty, 'utf8'),
    ]);

    const sixteenArray = JSON.parse(dataSixteen);
    const twentyArray = JSON.parse(dataTwenty);

    const allPeople = [...sixteenArray, ...twentyArray];

    const males = allPeople.filter((person) => person.gender === 'male');
    const females = allPeople.filter((person) => person.gender === 'female');

    await Promise.all([
      fs.writeFile(fileSixteen, JSON.stringify(males, null, 2), 'utf8'),
      fs.writeFile(fileTwenty, JSON.stringify(females, null, 2), 'utf8'),
    ]);

    console.log('✅ Files swapped successfully!');
  } catch (error) {
    console.error('Error during file swap:', error);
  }
}
swapFilesGender();
