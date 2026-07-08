var express = require('express')
 
const app = express()

app.use(express.json())

//get all employees
app.get("/employees", function(req,res){
    console.log(req);
   
    res.send('Hi, I am from get-all-employees service')
})
 
//get employees by id
app.get('/employees/:id', function(req,res){
    const {url,path,method,params,query,body}=req
    console.log("**********Get employee by id*****************");
    
    console.log(url)
    console.log(path)
    console.log(method)
    console.log(params)
    console.log(query)
    console.log(body)
    console.log("Hi, I am from get-employee-by-id service");    
    res.send("Hi, I am from get-employee-by-id service")
})
 
// create employees
app.post('/employees', function(req,res){
    const url = req.url
    const path = req.path
    const method =req.method
    const params = req.params
    const query = req.query
    const body = req.body
 
    console.log('*********************  create operation  ***************************');
   
 
    console.log("url:", url);
    console.log("path:", path);
    console.log("method:", method);
    console.log("params:", params);
    console.log("query:", query);
    console.log("body:", body);
    res.send("Hi, I am from create-employee service")
})
 
// update employees
app.put('/employees', function(req,res){
    res.send("Hi, I am from update-employee service")
})
 
// delete employees
app.delete('/employees/:id', function(req,res){
    const url = req.url
    const path = req.path
    const method =req.method
    const params = req.params
    const query = req.query
    const body = req.body
 
    console.log('*********************  delete operation  ***************************');
   
 
    console.log("url:", url);
    console.log("path:", path);
    console.log("method:", method);
    console.log("params:", params);
    console.log("query:", query);
    console.log("body:", body);
   
    res.send("Hi, I am from delete-employee service")
})
 
 
app.listen(5000, function(err,res){
    if(!err){
        console.log("Application started successfully on port No:5000");
    }
})