// importing the required modules
var express = require('express');
 
//app creation
const app = express();
 
//defining the servicess
app.get('/hello', function(req,res){
    res.send("Hello World")
})

app.get('/hi', function(req,res){
    res.send("Hi, I am from hi service.")
})

//registering the app with port
app.listen(5000, function(err,res){
    if(err){
        console.log("Application startup is failed...")
        return
    }
    console.log("Application is started successfully on port no:5000");
})
 