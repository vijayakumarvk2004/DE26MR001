//-------------html module------------
//let http = require('http');
// http.createServer(function (req, res) {
//   res.writeHead(200, {'Content-Type': 'text/html'});
//   res.end('Hello World!');
// }).listen(8080);


//------------fs stream-----------------
// let readStream=fs.createReadStream('Products.txt',{encoding:'utf-8'})

// let data=''
// let finalData=''

// readStream.on('data',(chunks)=>{
//   console.log(chunks);
//   data=data+chunks;
// })
// readStream.on('error',(err)=>{
//   console.log("Reading file error:"+err);
// })
// readStream.on('end',()=>{
//   finalData=data.toString();
//   console.log("Final data:",finalData);
// })

//-----------import and export----------
// const imports=require('./data')
// console.log(imports)

//-----------fs-----------------------
let fs=require('fs');
// if(! fs.existsSync('./docs')){
//   fs.mkdir('./docs',(err)=>{
//     if(err){
//       console.log(err)
//     }
//     console.log("Folder created")
//   }) //create the directory
// }
// else{
//   console.log("Folder name is already taken")
// }
// fs.rmdir('./docs',console.log) //Remove the directory