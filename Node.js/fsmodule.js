const fs = require('node:fs');

//const a = fs.readFileSync('file.txt');
//console.log(a.toString());

fs.writeFile('file.txt', "this is a data", ()=>{
    console.log("written")
})

console.log("Finished");