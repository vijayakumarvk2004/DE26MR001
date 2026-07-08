import axios from "axios";
import { useEffect, useState } from "react";
import {toast,ToastContainer} from 'react-toastify';
import EmployeeDetails from "./EmployeeDetails";
import CreateEmployee from "./CreateEmployee";
import UpdateEmployee from "./updateEmployee";

function EmployeeFormListFCV3(){
 
    const [isEdit,setIsEdit]=useState(false);
    const [empList,setEmpList]=useState([]);
 
    const [currEmp, setCurrEmp] = useState({
        id:'',
        name:'',
        job:'',
        salary:'',
        mobile:'',
        email:''
    })
 
   
    useEffect(()=>{
        refreshList()
    })
 
    const refreshList=()=>{
        axios.get("http://localhost:3000/employees")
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
        axios.post("http://localhost:3000/employees",emp)
            .then(console.log)
            .catch(console.log)
            toast.success("Employee detail is successfully created.",{theme:"colored"})
       
        clearFields()
        refreshList()
    }
 
    const edithandleSubmit=(emp)=>{
        console.log(emp);
       
        axios.put(`http://localhost:3000/employees/${emp.id}`,emp)
                .then(console.log)
                .catch(console.log)
            setIsEdit(false)
            toast.success("Employee detail is successfully updated.",{theme:"colored"})
       
        clearFields()
        refreshList()
    }
 
 
    const clearFields=()=>{
        setIsEdit(false)
    }
 
    const handleDelete=(id)=>{
        axios.delete(`http://localhost:3000/employees/${id}`)
            .then(console.log)
            .catch(console.log)
            toast.error("employee detail is successfully deleted.",{theme:"colored"})
       
    }
  
    return <div>
        <div>
        <h3>ABC's Employees Operation using Function Component Version 3</h3>
        {isEdit ? <UpdateEmployee clearFields={clearFields} edithandleSubmit={edithandleSubmit} currEmp={currEmp}/>
    
 : 
        <CreateEmployee handleSubmit={handleSubmit} />
   }
</div>
               
        <EmployeeDetails empList={empList} handleEdit={handleEdit} handleDelete={handleDelete}/>
        <ToastContainer/>
    </div>
}
 
export default EmployeeFormListFCV3;