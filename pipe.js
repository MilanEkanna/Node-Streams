const fs = require('fs');

//creating reading and writting events
const readStream = fs.createReadStream('source.txt');
const writeStream = fs.createWriteStream('copy.txt');

readStream.pipe(writeStream);

writeStream.on('finish', ()=>{
    console.log("The Data is finished for processing and is now saved in your disk");
    
})