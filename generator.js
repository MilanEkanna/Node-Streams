const fs = require('fs')

console.log("Generating 1000000 Lines");

//Here we are open a write stream to write in our source file
const writeStream = fs.createWriteStream('source.txt');

for (let i = 0; i <= 10000; i++) {
    writeStream.write("Hello My name is Milan. How is Your day buddy\n")
}

//This is to tell the stream that we are done
writeStream.end();

console.log("We are done and your source.txt is ready");

