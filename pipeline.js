const fs = require('fs');
const { pipeline } = require('stream');

/*
|--------------------------------------------------------------------------
| pipeline.js
|--------------------------------------------------------------------------
|
| This script demonstrates how to use the pipeline() API to copy data from
| a Readable Stream to a Writable Stream. Unlike pipe(), pipeline()
| automatically handles backpressure, error handling, and stream cleanup,
| making it the recommended approach for production applications.
|
*/

console.log('Starting file transfer using pipeline()...');

// Create a readable stream from the source file
const readStream = fs.createReadStream('source.txt');

// Create a writable stream for the destination file
const writeStream = fs.createWriteStream('copy.txt');

// Copy data from source.txt to copy.txt
pipeline(
    readStream,
    writeStream,

    // Callback is executed after completion or if an error occurs
    (err) => {
        if (err) {
            console.error('❌ Something went wrong while copying the file.');
            console.error(err);
        } else {
            console.log('✅ File copied successfully.');
        }
    }
);