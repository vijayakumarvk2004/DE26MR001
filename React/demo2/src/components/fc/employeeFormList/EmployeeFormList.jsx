import axios from "axios";
import { useEffect, useState } from "react";

export default function EmployeeFormList(){

    const [isEdit,setIsEdit]=useState(false);
    const [eName,setEName]=useState("");
    const [job,setJob]=useState("");
    const [salary,setSalary]=useState("");
    const [mobile,setMobile]=useState("");
    const [email,setEmail]=useState("");
    const [empList,setEmpList]=useState([]);
    const [editId,setEditId]=useState(0);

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
        setName(editEmp.name)
        setJob(editEmp.job)
        setSalary(editEmp.salary)
        setMobile(editEmp.mobile)
        setEmail(editEmp.email)
        setEditId(editEmp.id)
    }

    const handleSubmit=()=>{
        const employee={
            eName,
            job,
            salary,
            mobile,
            email
        }
        if(isEdit){
            axios.put(`http://localhost:3000/employees/${editId}`,employee)
                .then(console.log)
                .catch(console.log)
            setIsEdit(false)
        }
        else{
            axios.post("http://localhost:3000/employees",employee)
                .then(console.log)
                .catch(console.log)
        }
        clearFields()
        refreshList()
    }

    const clearFields=()=>{
        setEName("")
        setJob("")
        setSalary("")
        setMobile("")
        setEmail("")
        setIsEdit(false)
    }

    const handleDelete=(id)=>{
        axios.delete(`http://localhost:3000/employees/${id}`)
            .then(console.log)
            .catch(console.log)
        
    }

    return <div>
        <h3>Employee Form</h3>
        <h4>{isEdit?"Edit":"Create"} Employee</h4>
        <div>            
            <form className="col-3 mx-auto text-start">
                <label>Name</label>
                <input type="text"
                    value={eName}
                    className="form-control"
                    onChange={(e)=>setEName(e.target.value)} />
                <label>Job</label>
                <input type="text"
                    value={job}
                    className="form-control"
                    onChange={(e)=>setJob(e.target.value)} />
                <label>Salary</label>
                <input type="number"
                    value={salary}
                    className="form-control"
                    onChange={(e)=>setSalary(e.target.value)} />
                <label>Mobile</label>
                <input type="tel"
                    value={mobile}
                    className="form-control"
                    onChange={(e)=>setMobile(e.target.value)} />
                <label>Email</label>
                <input type="text"
                    value={email}
                    className="form-control"
                    onChange={(e)=>setEmail(e.target.value)} />
            </form>
            <div className="my-3">
                <button className="btn btn-primary" onClick={handleSubmit}>{isEdit?"Update":"Create"}</button>
                <button className="btn btn-danger ms-1" onClick={clearFields}>{isEdit?"Cancel":"Clear"}</button>
            </div>
        </div>
        <div>
            <h3>Employee List</h3>
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Job</th>
                        <th>Salary</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody className="table-primary text-start">
                    {
                        empList.map((emp,ind)=>{
                            return <tr key={emp.id}>
                                <td className="">{emp.id}</td>
                                <td>{emp.eName}</td>
                                <td>{emp.job}</td>
                                <td>{emp.salary}</td>
                                <td>{emp.mobile}</td>
                                <td>{emp.email}</td>
                                <td className="text-center">
                                    <button className="btn btn-success" onClick={()=>handleEdit(ind)}>Edit</button>
                                    <button className="btn btn-danger mx-1" onClick={()=>handleDelete(emp.id)}>Delete</button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
    </div>
}