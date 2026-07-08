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

function getAllEmployees(){
    return empList;
}

function getEmployeeById(id){
    return empList.find(emp=>emp.id==id);
}

function createEmployee(emp){
    emp={id:empList[empList.length-1].id+1,...emp}
    empList=[...empList,emp]
    return emp;
}

function updateEmployee(emp){
    let found=searchEmployee(emp.id)
    if(found){
        empList=empList.map(Emp=>Emp.id===emp.id?emp:Emp)
        return `Employee details updated\n${emp}`;
    }
    else{
        empList=[...empList,emp]
        return `Employee details added\n${emp}`;
    }
}

function updateEmployeePatch(updatedDetails){
    let found=searchEmployee(updatedDetails.id)
    if(found){
        empList=empList.map(emp=>emp.id===updatedDetails.id?{...emp,...updatedDetails}:emp)
        return `Employee details updated\n${emp}`;
    }
    else{
        return "Record not found";
    }
}

function searchEmployee(id){
    for(let i=0;i<empList.length;i++){
        if(emp.id==id)
            return true;
    }
    return false;
}

function deleteEmployeeById(id){
    let emp=getEmployeeById(id);
    if(emp)
        empList=empList.filter((Emp)=>Emp.id!=id)
    else
        return "Record not found"
    return emp;
}

var result = getAllEmployees();
console.log("***********************get all employees**************************")
console.log(result);

let id=102
console.log(`**********************get employee  by id: ${id}*************************`)
result=getEmployeeById(id)
if(result)
    console.log(result);
else
    console.log("Result not found")

let obj={
    empName:"Vijay",
    job: "PAT",
    salary: 26000,
    mobile: 9344710986,
    emailId:"vijay@gmail.com"
}
result=createEmployee(obj)
console.log("********************Create employee**************")
console.log(result)

result=getAllEmployees()
console.log("***********************get all employees**************************")
console.log(result)

id=104
result=getEmployeeById(id)
console.log(`**********************get employee  by id: ${id}*************************`)
console.log(result)

obj={
    id:104,
    empName:"Vijayakumar",
    job:"PAT",
    salary:27000,
    mobile:9344710986,
    emailId:"vijayakumar@gmail.com"
}
result=updateEmployee(obj)
console.log(`**********************Update employee*************************`)
console.log(result)

obj={
    id:104,
    salary:26000
}
result=updateEmployeePatch(obj)
console.log(`**********************Update employee(Patch)*************************`)
console.log(result)

id=104
result=deleteEmployeeById(id)
console.log(`**********************delete employee  by id: ${id}*************************`)
console.log(result)