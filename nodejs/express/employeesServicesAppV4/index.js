var express = require('express')

empList = [
    {
        id : 101,
        empName: "Anil",
        job:"Business Analyst",
        salary: 50000,
        mobileNo: 76567876,
        emailId:"anil@gmail.com"
    },
    {
        id : 102,
        empName: "Boran",
        job:"IT Analyst",
        salary: 60000,
        mobileNo: 765765,
        emailId:"boran@gmail.com"
    },
    {
        id : 103,
        empName: "Chandu",
        job:"PAT",
        salary: 26000,
        mobileNo: 98989898,
        emailId:"chandu@gmail.com"
    }
]

const app = express()

app.use(express.json())

app.get("/employees", function(req,res){
    const {url,path,method,params,query,body}=req
    console.log('*********************Get all employee***************************');
    console.log("url:", url);
    console.log("path:", path);
    console.log("method:", method);
    console.log("params:", params);
    console.log("query:", query);
    console.log("body:", body);
    res.send(empList)
})

app.get('/employees/:id', function(req,res){
    const {url,path,method,params,query,body}=req
    console.log("**********Get employee by id*****************");
    console.log(url)
    console.log(path)
    console.log(method)
    console.log(params)
    console.log(query)
    console.log(body)
    let emp=empList.find(emp=>emp.id==params.id)
    console.log("Hi, I am from get-employee-by-id service");
    if(emp)
        res.send(emp)
    else
        res.send("Employee not found in the given Id: ",params.id)
})
 
app.post('/employees', function(req,res){
    const {url,path,method,params,query,body}=req
    console.log('*********************Create Employee***************************');
    console.log("url:", url);
    console.log("path:", path);
    console.log("method:", method);
    console.log("params:", params);
    console.log("query:", query);
    console.log("body:", body);
    empList=[...empList,body]
    res.send(`Record added to the collection`)
})
 
app.put('/employees/:id', function(req,res){
    const {url,path,method,params,query,body}=req
    console.log('*********************Update operation***************************');
    console.log("url:", url);
    console.log("path:", path);
    console.log("method:", method);
    console.log("params:", params);
    console.log("query:", query);
    console.log("body:", body);
    let found=searchEmployee(params.id)
    console.log(body)
    console.log("************Found",found);
    if(found){
        empList=empList.map(Emp=>Emp.id==params.id?body:Emp)
        res.send(`Employee details updated`);
    }
    else{
        empList=[...empList,body]
        res.send(`Employee details added`);
    }
})

app.delete('/employees/:id', function(req,res){
    const {url,path,method,params,query,body}=req
    console.log('*********************Delete operation***************************');
    console.log("url:", url);
    console.log("path:", path);
    console.log("method:", method);
    console.log("params:", params);
    console.log("query:", query);
    console.log("body:", body);
    let found=searchEmployee(params.id)
    if(found){
        empList=empList.filter((Emp)=>Emp.id!=params.id)
        res.send("Employee details deleted")
    }
    else
        res.send("Record not found")
})
 
function searchEmployee(id){
    for(let i=0;i<empList.length;i++){
        let emp=empList[i]
        if(emp.id==id)
            return true;
    }
    return false;
}

app.listen(5000, function(err,res){
    if(!err){
        console.log("Application started successfully on port No:5000");
    }
})