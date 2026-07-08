import { useFormik, Formik, Form, Field, ErrorMessage } from "formik";
import { useState } from "react";


function CreateEmployee(props){
    const formik =   useFormik({
        
    })
    console.log(props);
    function clearEmployeeForm(){
        // setEmp({
        //     "id": '', 
        //     "empName": "", 
        //     job: "", 
        //     salary: '', 
        //     mobileNo: '', 
        //     emailId: ''
        // });
    }
    // const {id, empName, job, salary, mobileNo, emailId} = emp;    
    return (
        
        <div className="col-3 mx-auto text-start">
            <h3>Create Employee Form</h3>
            <Formik initialValues={{
            "id": '', 
            "empName": "", 
            job: "", 
            salary: '', 
            mobileNo: '', 
            emailId: ''
        }}
        onSubmit= {(values, someObj)=>{
            console.log(values);
            console.log(someObj);
             props.createEmployee(values);
             someObj.resetForm();
        }}
        validate={ (emp)=>{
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
            
        }}>
                <Form>
                    <div>
                        <label htmlFor="empName">EmployeeName:</label>
                        <Field type="text" 
                            name="empName"
                            className="form-control"
                        ></Field>
                        <ErrorMessage name="empName"
                            className="text-danger" 
                        ></ErrorMessage>
                    </div>
                    <div>
                        <label htmlFor="empName">Job:</label>
                        <Field type="text" 
                            name="job"
                            className="form-control"
                        ></Field>
                        <ErrorMessage name="job"></ErrorMessage>
                    </div>
                    <div>
                        <label htmlFor="empName">Salary:</label>
                        <Field type="text" 
                            name="salary"
                            className="form-control"
                        ></Field>
                        <ErrorMessage name="salary"></ErrorMessage>
                    </div>
                    <div>
                        <label htmlFor="empName">MobileNo:</label>
                        <Field type="text" 
                            name="mobileNo"
                            className="form-control"
                        ></Field>
                        <ErrorMessage name="mobileNo"></ErrorMessage>
                    </div>
                    <div>
                        <label htmlFor="empName">EmailId:</label>
                        <Field type="text" 
                            name="emailId"
                            className="form-control"
                        ></Field>
                        <ErrorMessage name="emailId"></ErrorMessage>
                    </div>
                    <div className="text-center my-3">
                        <button type="sumbit" className="btn btn-primary">Create</button>
                        <button className="btn btn-primary ms-3"
                            onClick={formik.resetForm}
                        >Clear</button>
                    </div>
                </Form>
            </Formik>
        </div>
    )
}

export default CreateEmployee;