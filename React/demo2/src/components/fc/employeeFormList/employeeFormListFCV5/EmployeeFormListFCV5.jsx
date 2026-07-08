import axios from "axios";
import { useEffect, useState } from "react";
import {toast,ToastContainer} from 'react-toastify';
import EmployeeDetails from "./EmployeeDetails";
import CreateEmployee from "./CreateEmployee";
import UpdateEmployee from "./updateEmployee";

function EmployeeFormListFCV5(){
 
    const [isEdit,setIsEdit]=useState(false);
    const [empList,setEmpList]=useState([]);
    const [isLoading,setIsLoading]=useState(true)
 
    const [currEmp, setCurrEmp] = useState({
        id:'',
        empName:'',
        job:'',
        salary:'',
        mobileNo:'',
        emailId:''
    })
 
   
    useEffect(()=>{
        setTimeout(()=>{
            refreshList()
            setIsLoading(false)
        },5000)
        
    })
 
    const refreshList=()=>{
        axios.get("http://localhost:3000/employees2")
            .then(res=>setEmpList(res.data))
            .catch(console.log)
    }
 
    const handleEdit=(emp)=>{
        setIsEdit(true)
        setCurrEmp({
            ...emp
        })
    }
 
    const handleSubmit=(emp)=>{   
        axios.post("http://localhost:3000/employees2",emp)
            .then((res)=>{
                console.log(res)
                toast.success("Employee detail is successfully created.",{theme:"colored"})
            })
            .catch(console.log) 
        refreshList()
    }

    const clearFields=()=>{
        setIsEdit(false)
        setCurrEmp({
            empName:"",
            job:"",
            salary:"",
            mobileNo:"",
            emailId:""
        })
    }
 
    const edithandleSubmit=(emp)=>{
        console.log(emp);       
        axios.put(`http://localhost:3000/employees2/${emp.id}`,emp)
                .then((res)=>{
                    console.log(res)
                    toast.success("Employee detail is successfully updated.",{theme:"colored"})
                })
                .catch(console.log)
            setIsEdit(false)        
        setIsEdit(false)
        refreshList()
    }
 
    const handleDelete=(id)=>{
        axios.delete(`http://localhost:3000/employees2/${id}`)
            .then(console.log)
            .catch(console.log)
            toast.error("employee detail is successfully deleted.",{theme:"colored"})
    }
  
    return <div>
        <div>
            <h3>ABC's Employees Operation using Function Component Version 5 using Formik Component</h3>
            {
                isEdit ? <UpdateEmployee clearFields={clearFields} edithandleSubmit={edithandleSubmit} currEmp={currEmp}/>: 
                <CreateEmployee handleSubmit={handleSubmit} />
            }
        </div>
               
        <EmployeeDetails empList={empList} handleEdit={handleEdit} handleDelete={handleDelete} isLoading={isLoading} setIsLoading={setIsLoading} />
        <ToastContainer/>
    </div>
}
 
export default EmployeeFormListFCV5;