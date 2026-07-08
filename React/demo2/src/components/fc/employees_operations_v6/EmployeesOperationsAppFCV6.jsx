import axios from "axios";
import { useEffect, useState } from "react";
import EmployeesDetails from "./EmployeesDetails";
import CreateEmployee from "./CreateEmployee";
import UpdateEmployee from "./UpdateEmployee";


function EmployeesOperationsAppFCV6(){
    const [empList, setEmpList] = useState([]);
    const [formFlag, setFormFlag] = useState('create');
    const [curEmp, setCurEmp] =  useState({
        "id": '', 
        "empName": "", 
        job: "", 
        salary: '', 
        mobileNo: '', 
        emailId: ''
    })
    

    useEffect(()=>{
        getAllEmployees();
    }, [])

    function getAllEmployees(){
        axios.get('http://localhost:8082/employees')
        .then(res=>{
            console.log(res);
            setEmpList(res.data);
        })
        .catch(err=>{
            console.log(err);
            
        })
    }
    function createEmployee(emp){
        
        axios.post('http://localhost:8082/employees', emp)
        .then(res=>{
            console.log(res);
            // clearEmployeeForm();
            getAllEmployees();
            
        })
        .catch(err=>{
            console.log(err);
            
        })
    }
    /*
    function clearEmployeeForm(){
        setEmp({
            "id": '', 
            "empName": "", 
            job: "", 
            salary: '', 
            mobileNo: '', 
            emailId: ''
        });
    }
        */
    function editEmployee(emp){
        setFormFlag('edit');
        console.log(emp);
        
        setCurEmp({
            ...emp
        })
    }
    function updateEmployee(emp){
        
        axios.put('http://localhost:8082/employees/'+emp.id, emp)
        .then(res=>{
            console.log(res);
            // clearEmployeeForm();
            getAllEmployees();
            // setId('');
            setFormFlag('create');
            
        })
        .catch(err=>{
            console.log(err);
            
        })
    }
    function cancelEditEmployee(){
        setFormFlag('create');
    }
    function deleteEmployee(emp){
        console.log(emp);
        let emps = [...empList];
        axios.delete('http://localhost:8082/employees/'+emp.id)
        .then(res=>{
            console.log(res);
            getAllEmployees();
            
        })
        .catch(err=>{
            console.log(err);
            
        })
    }
    // const {id, empName, job, salary, mobileNo, emailId} = emp;
    return (
        
        <div>
            <h3>ABC's Employees Operations App V6 Using Reusable Dialog</h3>
            {
                formFlag=='create' && 
                <CreateEmployee createEmployee={createEmployee}></CreateEmployee>
            }
            {
                formFlag=='edit' && 
                <UpdateEmployee curEmp={curEmp}
                    updateEmployee={updateEmployee}
                    cancelEditEmployee={cancelEditEmployee}
                ></UpdateEmployee>
            }
            <EmployeesDetails empList={empList}
                editEmployee = {editEmployee}
                deleteEmployee = {deleteEmployee}
            ></EmployeesDetails>
            
        </div>
    )

}

export default EmployeesOperationsAppFCV6;
