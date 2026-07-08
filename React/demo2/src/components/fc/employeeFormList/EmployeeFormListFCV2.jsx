import axios from "axios";
import { useEffect, useState } from "react";
import {toast,ToastContainer} from 'react-toastify';
 
function EmployeeFormListFCV2(){
 
    const [isEdit,setIsEdit]=useState(false);
    const [empList,setEmpList]=useState([]);
 
    const [emp, setEmp] = useState({
        editId:'',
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
 
    const handleEdit=(ind)=>{
        setIsEdit(true)
        const editEmp=empList[ind]
        setEmp({
            ...emp
        })
    }
 
    const handleSubmit=()=>{
   
        axios.post("http://localhost:3000/employees",emp)
            .then(console.log)
            .catch(console.log)
            toast.success("Employee detail is successfully created.",{theme:"colored"})
       
        clearFields()
        refreshList()
    }
 
    const EdithandleSubmit=()=>{
        console.log(emp);
       
        axios.put(`http://localhost:3000/employees/${emp.editId}`,emp)
                .then(console.log)
                .catch(console.log)
            setIsEdit(false)
            toast.success("Employee detail is successfully updated.",{theme:"colored"})
       
        clearFields()
        refreshList()
    }
 
 
    const clearFields=()=>{
        setEmp({
            editId:'',
            name:'',
            job:'',
            salary:'',
            mobile:'',
            email:''
        })
        setIsEdit(false)
    }
 
    const handleDelete=(id)=>{
        axios.delete(`http://localhost:3000/employees/${id}`)
            .then(console.log)
            .catch(console.log)
            toast.error("employee detail is successfully deleted.",{theme:"colored"})
       
    }
 
     
   
    const {editId,name,job,salary,mobile,email} = emp;
 
    return <div>
        <div>
        <h3>ABC's Employees Operation using Function Component Version 2</h3>
        {isEdit ? (
    <>
        <h4>Edit Employee</h4>
        <div>
            <form className="col-3 mx-auto text-start">
                <label>Employee ID:</label>
                <input
                    type="text"
                    value={editId}
                    className="form-control mb-2 bg-light"
                    readOnly
                />
                <label>Name:</label>
                <input type="text" value={name} className="form-control" onChange={(e) => setEmp({...emp, name: e.target.value})} />
                <label>Job:</label>
                <input type="text" value={job} className="form-control" onChange={(e) => setEmp({...emp, job: e.target.value})} />
                <label>Salary:</label>
                <input type="number" value={salary} className="form-control" onChange={(e) => setEmp({...emp, salary: e.target.value})} />
                <label>Mobile:</label>
                <input type="tel" value={mobile} className="form-control" onChange={(e) => setEmp({...emp, mobile: e.target.value})} />
                <label>Email ID:</label>
                <input type="text" value={email} className="form-control" onChange={(e) => setEmp({...emp, email: e.target.value})} />
            </form>
            <div className="my-3">
                <button className="btn btn-primary" onClick={EdithandleSubmit}>Update</button>
                <button className="btn btn-danger ms-1" onClick={clearFields}>Cancel</button>
            </div>
        </div>
    </>
) : (
    <>
        <h4>Create Employee</h4>
        <form className="col-3 mx-auto text-start">
            <label>Name:</label>
            <input type="text" value={name} className="form-control" onChange={(e) => setEmp({...emp, name: e.target.value})} />
            <label>Job:</label>
            <input type="text" value={job} className="form-control" onChange={(e) => setEmp({...emp, job: e.target.value})} />
            <label>Salary:</label>
            <input type="number" value={salary} className="form-control" onChange={(e) => setEmp({...emp, salary: e.target.value})} />
            <label>Mobile:</label>
            <input type="tel" value={mobile} className="form-control" onChange={(e) => setEmp({...emp, mobile: e.target.value})} />
            <label>Email Id:</label>
            <input type="text" value={email} className="form-control" onChange={(e) => setEmp({...emp, email: e.target.value})} />
        </form>
        <div className="my-3">
            <button className="btn btn-primary" onClick={handleSubmit}>Create</button>
            <button className="btn btn-danger ms-1" onClick={clearFields}>Clear</button>
        </div>
    </>
)}
</div>
       
       
        <div>
            <h3>Employee List</h3>
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Emp Id</th>
                        <th>Name</th>
                        <th>Job</th>
                        <th>Salary</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody className="table-primary">
                    {
                        empList.map((emp,ind)=>{
                            return <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.name}</td>
                                <td>{emp.job}</td>
                                <td>{emp.salary}</td>
                                <td>{emp.mobile}</td>
                                <td>{emp.email}</td>
                                <td>
                                    <button className="btn btn-success" onClick={()=>handleEdit(ind)}>Edit</button>
                                    <button className="btn btn-danger mx-1" onClick={()=>handleDelete(emp.id)}>Delete</button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
        <ToastContainer/>
    </div>
}
 
export default EmployeeFormListFCV2;