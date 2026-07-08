import { useState } from "react"

export default function UpdateEmployee({clearFields,edithandleSubmit,currEmp}){
    
    const [emp, setEmp] = useState({...currEmp})
    const {id,name,job,salary,mobile,email}=emp
    return <div>
        <h4>Edit Employee</h4>
        <div>
            <form className="col-3 mx-auto text-start">
                <label>Employee ID:</label>
                <input
                    type="text"
                    value={id}
                    className="form-control mb-2 bg-light"
                    readOnly
                    disabled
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
                <button className="btn btn-primary" onClick={()=>edithandleSubmit(emp)}>Update</button>
                <button className="btn btn-danger ms-1" onClick={clearFields}>Cancel</button>
            </div>
        </div>
    </div>
}