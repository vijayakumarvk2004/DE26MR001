import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { useState } from "react";
import MyDialog from "./MyDialog";


function EmployeesDetails(props){
    const[dialogFlag, setDialogFlag] = useState(false);
    const [currEmp, setCurrEmp] =  useState({});
    console.log(props);
    
    const handleOk = ()=>{
        console.log('I am from handleOk()');
        setDialogFlag(false);
        props.deleteEmployee(currEmp)
    }
    const handleCancel = ()=>{
        console.log('I am from handleCancel()');
        setDialogFlag(false);
    }
    return (
        <div>
                <h3>Employees Details</h3>
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>Emp Id</th>
                            <th>Emp Name</th>
                            <th>Job</th>
                            <th>Salary</th>
                            <th>Mobile No</th>
                            <th>Email Id</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody className="table-primary">
                    {
                        props.empList.map(emp=>{
                            return <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.empName}</td>
                                <td>{emp.job}</td>
                                <td>{emp.salary}</td>
                                <td>{emp.mobileNo}</td>
                                <td>{emp.emailId}</td>
                                <td>
                                    <button className="btn btn-success"
                                        onClick={()=>props.editEmployee(emp)}
                                    >Edit</button>
                                    <button className="btn btn-danger"
                                        onClick={()=>{
                                            setCurrEmp(emp);
                                            setDialogFlag(true)}
                                        }
                                    >Delete</button>
                                </td>

                            </tr>
                        })
                    }
                </tbody>
                </table>
                <MyDialog dialogFlag={dialogFlag}
                    handleOk={handleOk}
                    handleCancel = {handleCancel}
                ></MyDialog>
            </div>
    )
}
export default EmployeesDetails;