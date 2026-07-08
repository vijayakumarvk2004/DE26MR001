import { useState } from "react";

function CreateEmployee({handleSubmit}){
    const [emp, setEmp] = useState({
        name:'',
        job:'',
        salary:'',
        mobile:'',
        email:''
    })
    const clearFields=()=>{
        setEmp({
            id:'',
            name:'',
            job:'',
            salary:'',
            mobile:'',
            email:''
        })
    }
    const {name,job,salary,mobile,email} = emp;
    return <div><h4>Create Employee</h4>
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
            <button className="btn btn-primary" onClick={()=>handleSubmit(emp)}>Create</button>
            <button className="btn btn-danger ms-1" onClick={clearFields}>Clear</button>
        </div>
        </div>
}
export default CreateEmployee;