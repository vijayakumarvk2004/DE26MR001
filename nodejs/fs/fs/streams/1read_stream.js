var fs = require('fs');
var rs = fs.createReadStream('NodeJSNotes.txt');

rs.on("data", function (chunk) {
    console.log(chunk);
    console.log(chunk.length);
})

/*
rs.on("data", chunk =>{
    console.log(chunk);
    console.log(chunk.length);
})
*/
/*
function readFile(chunk){
    console.log(chunk);
    console.log(chunk.length);
}
rs.on("data", readFile)
*/