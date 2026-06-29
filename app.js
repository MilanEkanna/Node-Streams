const fs = require('fs');

//Creating readable and writable stream

const readStream = fs.createReadStream('source.txt')
const writeStream = fs.createWriteStream('copy.txt');

// We will use this count for further getting the count of chunks
let chunkCount = 0;

//Listening to readable streams events
readStream.on('data', (chunk) => {
    chunkCount++;

    //here we are recieving our first chunk and consoling its count and size
    console.log(`\nRead : Receive chunk ${chunkCount} having its length ${chunk.length}`);

    // writing the chunk in our destination file also checking for the backpressure condition
    const canKeepWritting = writeStream.write(chunk);

    if (canKeepWritting === false) {
        //backpressure occurs
        console.log("Writting stream is full Backpressure occurs");
        readStream.pause();
    }

})


//end event to tell that there is no data left to read 
readStream.on('end', () => {
    console.log(`\nRead Finished Total chunk found are ${chunkCount}`);
    writeStream.end();
})

writeStream.on('drain', () => {
    console.log('This is drain event and I have space again');
    readStream.resume()
})

writeStream.on('finish', () => {
    console.log("The data is finally transfer and file is saved successfully");

})