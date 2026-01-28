const fs = require('fs');
const path = require('path');

const myModule = require('./dir/file');

console.log(myModule.count);
console.log(myModule.greet('John', 25));

const filePath = path.join(__dirname, 'sample.txt');
const fileToDelete = path.join(__dirname, 'dir', 'fileToDelete.php');
const oldFilePath = path.join(__dirname, 'dir', 'file.js');
const newFilePath = path.join(__dirname, 'dir', 'renamedFile.js');

fs.writeFile(filePath, 'This is a sample file.', (writeErr) => {
  if (writeErr) {
    throw writeErr;
  }
  console.log('File has been created.');
});

fs.appendFile(filePath, '\nAppending some text. \n', (appendErr) => {
  if (appendErr) {
    throw appendErr;
  }
  console.log('Text has been appended.');
});

fs.readFile(filePath, 'utf8', (readErr, data) => {
  if (readErr) {
    console.error('Error reading the file:', readErr);
    return;
  }
  console.log(data);
});

fs.mkdir(path.join(__dirname, 'newDir', 'home'), { recursive: true }, (mkdirErr) => {
  if (mkdirErr) {
    console.error('Error creating directory:', mkdirErr);
  }
});

fs.readdir(path.join(__dirname, 'newDir', 'home'), (readdirErr, files) => {
  if (readdirErr) {
    console.error('Error reading directory:', readdirErr);
    return;
  }
  console.log('Files in directory:', files);
  files.forEach((file) => {
    fs.stat(path.join(__dirname, 'newDir', 'home', file), (statErr, stats) => {
      if (statErr) {
        console.error('Error getting file stats:', statErr);
        return;
      }
      console.log(`Stats for ${file}:`, stats);
    });
  });
});

fs.rm(path.join(__dirname, 'newDir'), { recursive: true }, (rmErr) => {
  if (rmErr) {
    console.error('Error removing directory:', rmErr);
  } else {
    console.log('Directory removed successfully.');
  }
});

fs.unlink(fileToDelete, (unlinkErr) => {
  if (unlinkErr) {
    console.error('Error deleting file:', unlinkErr);
  }
});

fs.rename(oldFilePath, newFilePath, (renameErr) => {
  if (renameErr) {
    console.error('Error renaming file:', renameErr);
  }
});
