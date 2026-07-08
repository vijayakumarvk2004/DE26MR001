import React from 'react'
import {Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from '@mui/material'
import { useState } from 'react'
 
function EmployeesDetails(props) {
   
    const [dialogFlag,setDialogFlag] = useState(false)
    const [currEmp, setCurrEmp] =  useState({});
    const handleOk = () => {
        console.log('I am from handleOk()');
        setDialogFlag(false)
        
        props.handleDelete(currEmp._id)
    }
    const handleCancel = () => {
        console.log('I am from handleCancel()');
        setDialogFlag(false)
    }
 
  return (
    <div>
            <h3>Employees Details</h3>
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
                        props.empList.map((emp,ind)=>{
                            return <tr key={emp._id}>
                                <td>{emp._id}</td>
                                <td>{emp.empName}</td>
                                <td>{emp.job}</td>
                                <td>{emp.salary}</td>
                                <td>{emp.mobileNo}</td>
                                <td>{emp.emailId}</td>
                                <td>
                                    <button className="btn btn-success" onClick={()=>props.handleEdit(emp)}>Edit</button>
                                    <button className="btn btn-danger mx-1"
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
            <Dialog open={dialogFlag}>
                <DialogTitle> Employee Delete Caution!</DialogTitle>
                <DialogContent>
                    <DialogContentText>Are you sure? Do you really eant to delete this Employee</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <button className='btn btn-danger' onClick={handleOk}>Ok</button>
                    <button className='btn btn-primary' onClick={handleCancel}>Cancel</button>
                </DialogActions>
            </Dialog>
        </div>
  )
}
 
export default EmployeesDetails