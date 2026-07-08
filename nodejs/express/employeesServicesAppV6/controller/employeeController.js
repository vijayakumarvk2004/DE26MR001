let empList = [
    {
        id: 101,
        empName: "Anil",
        job: "Business Analyst",
        salary: 50000,
        mobileNo: 76567876,
        emailId: "anil@gmail.com"
    },
    {
        id: 102,
        empName: "Boran",
        job: "IT Analyst",
        salary: 60000,
        mobileNo: 765765,
        emailId: "boran@gmail.com"
    },
    {
        id: 103,
        empName: "Chandu",
        job: "PAT",
        salary: 26000,
        mobileNo: 98989898,
        emailId: "chandu@gmail.com"
    }
];

function searchEmployee(id){
    return empList.some(emp => emp.id == id);
}

exports.getAllEmployees=(req,res)=>{
    console.log('--- Fetching all employees ---');
    res.json(empList);
}

exports.getEmployeeById=(req,res)=>{
    const id = req.params.id;
    const emp = empList.find(e => e.id == id);
    
    if (emp) {
        res.json(emp);
    } else {
        res.status(404).send(`Employee not found with ID: ${id}`);
    }
}

exports.createEmployee=(req,res)=>{
    const newEmp = req.body;
    empList = [...empList, newEmp];
    res.status(201).send("Record added to the collection");
}

exports.updateEmployee=(req,res)=>{
    const id = req.params.id;
    const found = searchEmployee(id);

    if (found) {
        // Use == because params.id is a string and emp.id is a number
        empList = empList.map(emp => emp.id == id ? req.body : emp);
        res.send("Employee details updated");
    } else {
        empList = [...empList, req.body];
        res.send("Employee details added");
    }
}

exports.deleteEmployee=(req,res)=>{
    const id = req.params.id;
    const found = searchEmployee(id);

    if (found) {
        empList = empList.filter(emp => emp.id != id);
        res.send("Employee details deleted");
    } else {
        res.status(404).send("Record not found");
    }
}