import { useFormik } from "formik";
import { useState } from "react"

export default function UpdateEmployee({clearFields,edithandleSubmit,currEmp}){
    
    const [emp, setEmp] = useState({...currEmp})
    const formik = useFormik({
                initialValues:{
                    empName:currEmp.empName,
                    job:currEmp.job,
                    salary:currEmp.salary,
                    mobileNo:currEmp.mobileNo,
                    emailId:currEmp.emailId
                },         
                onSubmit:(values,{resetForm}) =>{
                    console.log(values);
                    edithandleSubmit(values);
                    resetForm();
                },         
                validate:(emp)=>{
                    console.log(emp);
                    let errors ={}
                    if(!emp.id){
                        errors.id = 'Employee Name is required'
                    }
                    if(!emp.empName){
                        errors.empName = 'Employee Name is required'
                    }
                     if(!emp.job){
                        errors.job = 'Job is required'
                    }
                     if(!emp.salary){
                        errors.salary = 'Salary Name is required'
                    }
                    else if(emp.salary<10000){
                        errors.salary='Salary should greater than 10000'
                    }
                    else if(emp.salary>200000){
                        errors.salary='Salary should not exceed 200000'
                    }
                     if(!emp.mobileNo){
                        errors.mobileNo = 'Mobile number is required'
                    }
                     if(!emp.emailId){
                        errors.emailId = 'Email id  is required'
                    }
                    return errors;
                    // return{}
         
                }
         
            })
    const {id,empName,job,salary,mobileNo,emailId}=emp
    return <div>
        <h4>Edit Employee</h4>
        <div className="col-md-3 text-start mx-auto">
                <form autoComplete='off' onSubmit={formik.handleSubmit}>
                <div >
                    <label htmlFor="id">Employee Name</label>
                    <input type="text" name="id" id="id"
                    className="form-control" value={formik.values.id}
                    onChange={formik.handleChange}
                    ></input>
                    {formik.errors.empName? <p className='text-danger'>{formik.errors.empName }</p>  : null}
 
                </div>
                <div >
                    <label htmlFor="empName">Employee Name</label>
                    <input type="text" name="empName" id="empName"
                    className="form-control" value={formik.values.empName}
                    onChange={formik.handleChange}
                    ></input>
                    {formik.errors.empName? <p className='text-danger'>{formik.errors.empName }</p>  : null}
 
                </div>
                <div>
                    <label htmlFor="job">Job</label>
                    <input type="text" name="job" id="job"
                    className="form-control"  value={formik.values.job}
                    onChange={formik.handleChange}
                    ></input>
                    {formik.errors.job? <p className='text-danger'>{formik.errors.job }</p>  : null}
                </div>
                <div>
                    <label htmlFor="mobileNo">Mobile No</label>
                    <input type="text" name="mobileNo" id="mobileNo"
                    className="form-control"  value={formik.values.mobileNo}
                    onChange={formik.handleChange}
                    ></input>
                    {formik.errors.mobileNo? <p className='text-danger'>{formik.errors.mobileNo }</p>  : null}
                </div>
                <div>
                    <label htmlFor="salary">Salary</label>
                    <input type="text" name="salary" id="salary"
                    className="form-control"  value={formik.values.salary}
                    onChange={formik.handleChange}
                    ></input>
                    {formik.errors.salary? <p className='text-danger'>{formik.errors.salary }</p>  : null}
                </div>
                <div>
                    <label htmlFor="emailId">Email Id</label>
                    <input type="text" name="emailId" id="emailId"
                    className="form-control"  value={formik.values.emailId}
                    onChange={formik.handleChange}
                    ></input>
                    {formik.errors.emailId? <p className='text-danger'>{formik.errors.emailId }</p>  : null}
                </div>
                <div className="text-center my-3">
                    <button type="submit" className="btn btn-primary">Create</button>
                    <button type='button' className="btn btn-danger ms-2" onClick={clearFields}>Cancel</button>
                </div>
                </form>
               
            </div>
    </div>
}