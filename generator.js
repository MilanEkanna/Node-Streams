const fs = require('fs');

/*
|--------------------------------------------------------------------------
| generator.js
|--------------------------------------------------------------------------
|
| This script generates a sample `source.txt` file containing 10,001 lines
| of text. The generated file is used throughout this repository to
| demonstrate Readable Streams, Writable Streams, Backpressure, pipe(),
| and pipeline() in Node.js.
|
*/

console.log('Generating 10,000 lines in source.txt...');

// Create a writable stream for source.txt
const writeStream = fs.createWriteStream('source.txt');

// Write sample data into the file
for (let i = 0; i <= 10000; i++) {
    writeStream.write(`Line ${i}: Hello! My name is Milan. How is your day, buddy?\n`);
}

// Signal that no more data will be written
writeStream.end();

// Fired after all data has been successfully written to disk
writeStream.on('finish', () => {
    console.log('✅ source.txt has been generated successfully.');
});