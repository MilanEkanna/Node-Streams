const fs = require('fs');

/*
|--------------------------------------------------------------------------
| pipe.js
|--------------------------------------------------------------------------
|
| This script demonstrates how to use the pipe() method to transfer data
| from a Readable Stream to a Writable Stream. The pipe() method
| automatically handles reading, writing, backpressure, and closes the
| writable stream once all data has been transferred.
|
*/

console.log('Starting file transfer using pipe()...');

// Create readable and writable streams
const readStream = fs.createReadStream('source.txt');
const writeStream = fs.createWriteStream('copy.txt');

// Transfer data from source.txt to copy.txt
readStream.pipe(writeStream);

// Fired after all data has been successfully written to copy.txt
writeStream.on('finish', () => {
    console.log('✅ The data has been successfully copied and saved to copy.txt.');
});