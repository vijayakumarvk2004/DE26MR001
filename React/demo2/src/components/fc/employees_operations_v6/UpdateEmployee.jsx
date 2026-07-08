import { useFormik } from "formik";
import { useState } from "react";


function UpdateEmployee(props){
    const formik =   useFormik({
            initialValues:{
                ...props.curEmp
            },
            onSubmit: (values, someObj)=>{
                console.log(values);
                console.log(someObj);
                //  props.createEmployee(values);
                 props.updateEmployee(values)
                 someObj.resetForm();
            },
            validate: (emp)=>{
                console.log(emp);
                let errors = {}
                if(!emp.empName){
                    errors.empName ='Employee Name is required'
                }
                if(!emp.job){
                    errors.job ='Job is required'
                }
                if(!emp.salary){
                    errors.salary ='Salary is required'
                }
                if(!emp.mobileNo){
                    errors.mobileNo ='MobileNo is required'
                }
                if(!emp.emailId){
                    errors.emailId ='EmailId is required'
                }
                return errors;
                // return {}
            }
        })
    // const [emp, setEmp] =  useState({
    //         // "id": '', 
    //         // "empName": "", 
    //         // job: "", 
    //         // salary: '', 
    //         // mobileNo: '', 
    //         // emailId: ''
    //         ...props.curEmp
    //     })
    console.log(props);
    
    // const {id, empName, job, salary, mobileNo, emailId} = emp;
    return (
        <div className="col-3 mx-auto text-start">
            <h3>Update Employee Form</h3>
            <form autoComplete='off' onSubmit={formik.handleSubmit}>
                <div>
                    <label htmlFor="">Employee Id:</label>
                    <input type="text" className="form-control" 
                        value={formik.values.id}
                        readOnly
                        disabled
                    />
                </div>
                <div>
                    <label htmlFor="empName">EmployeeName:</label>
                    <input type="text" name="empName" 
                        id="empName"
                        className="form-control"
                        value={formik.values.empName}
                        onChange={formik.handleChange}
                    />
                    {formik.errors.empName? <p className='text-danger'>{formik.errors.empName}</p> :  null}
                </div>
                <div>
                    <label htmlFor="job">Job:</label>
                    <input type="text" name="job" 
                        id="job"
                        className="form-control"
                        value={formik.values.job}
                        onChange={formik.handleChange}
                    />
                    {formik.errors.job? <p className='text-danger'>{formik.errors.job}</p> :  null}
                </div>
                <div>
                    <label htmlFor="salary">Salary:</label>
                    <input type="text" name="salary" 
                        id="salary"
                        className="form-control"
                        value={formik.values.salary}
                        onChange={formik.handleChange}
                    />
                    {formik.errors.salary? <p className='text-danger'>{formik.errors.salary}</p> :  null}
                </div>
                <div>
                    <label htmlFor="mobileNo">MobileNo:</label>
                    <input type="text" name="mobileNo" 
                        id="mobileNo"
                        className="form-control"
                        value={formik.values.mobileNo}
                        onChange={formik.handleChange}
                    />
                    {formik.errors.mobileNo? <p className='text-danger'>{formik.errors.mobileNo}</p> :  null}
                </div>
                <div>
                    <label htmlFor="emailId">EmailId:</label>
                    <input type="text" name="emailId" 
                        id="emailId"
                        className="form-control"
                        value={formik.values.emailId}
                        onChange={formik.handleChange}
                    />
                    {formik.errors.emailId? <p className='text-danger'>{formik.errors.emailId}</p> :  null}
                </div>
                <div className="text-center my-3">
                    <button type="sumbit" className="btn btn-primary">Update</button>
                    <button className="btn btn-primary ms-3"
                        onClick={props.cancelEditEmployee}
                    >Cancel</button>
                </div>
            </form>
            
            
            {/* <div className="text-center my-3">
                <button className="btn btn-primary"
                    onClick={()=>{
                        props.updateEmployee(emp)
                    }}
                >Update</button>
                <button className="btn btn-primary ms-3"
                    onClick={props.cancelEditEmployee}
                >Cancel</button>
            </div> */}

        </div>
    )
}
export default UpdateEmployee;