var express=require('express')

const app=express()

app.get('/get-all-employees',function(req,res){
    res.send("Hi, I am from get-all-employees services.")
})

app.get('/get-employee-by-id',function(req,res){
    res.send("Hi, I am from get-employee-by-id services.")
})

app.get('/create-employee',function(req,res){
    res.send("Hi, I am from create-employee services.")
})

app.get('/update-employee',function(req,res){
    res.send("Hi, I am from update-employee services.")
})

app.get('/delete-employee',function(req,res){
    res.send("Hi, I am from delete-employee services.")
})

app.listen(5000,function(err,res){
    if(!err){
        console.log("Application successfully started on port no: 5000")
    }
    else{
        console.log("Error at starting the application")
    }
})