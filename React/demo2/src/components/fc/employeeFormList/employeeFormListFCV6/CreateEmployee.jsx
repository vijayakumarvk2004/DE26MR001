import { useFormik,Formik,Form,Field,ErrorMessage } from "formik";
import { useState } from "react";

function CreateEmployee({handleSubmit}){
    const formik = useFormik({
            initialValues:{
                empName:'',
                job:'',
                salary:'',
                mobileNo:'',
                emailId:''
            },
     
            onSubmit:(values,{resetForm}) =>{
                console.log(values);
                handleSubmit(values);
                resetForm();
            },
     
            validate:(emp)=>{
                console.log(emp);
                let errors ={}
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
    
    return <div><h4>Create Employee</h4>
        <div className="col-md-3 text-start mx-auto">
                <Formik
                    initialValues={{
                        empName:'',
                        job:'',
                        salary:'',
                        mobileNo:'',
                        emailId:''
                    }}
                    onSubmit={(values,{resetForm}) =>{
                        console.log(values);
                        handleSubmit(values);
                        resetForm();
                    }}
                    validate={(emp)=>{
                        console.log(emp);
                        let errors ={}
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
            
                    }}
                >
                    <Form>
                        <div>
                            <label htmlFor="empName">Employee Name</label>
                            <Field 
                                type='text'
                                name='empName'
                                className='form-control'
                            ></Field>
                            <ErrorMessage name="empName"
                                className="text-danger"
                            ></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="job">Job</label>
                            <Field 
                                type='text'
                                name='job'
                                className='form-control'
                            ></Field>
                            <ErrorMessage name="job"
                                className="text-danger"
                            ></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="salary">Salary</label>
                            <Field 
                                type='number'
                                name='salary'
                                className='form-control'
                            ></Field>
                            <ErrorMessage name="salary"
                                className="text-danger"
                            ></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="mobileNo">MobileNo</label>
                            <Field 
                                type='tel'
                                name='mobileNo'
                                className='form-control'
                            ></Field>
                            <ErrorMessage name="mobileNo"
                                className="text-danger"
                            ></ErrorMessage>
                        </div>
                        <div>
                            <label htmlFor="emailId">EmailId</label>
                            <Field 
                                type='email'
                                name='emailId'
                                className='form-control'
                            ></Field>
                            <ErrorMessage name="emailId"
                                className="text-danger"
                            ></ErrorMessage>
                        </div>
                        <div className="text-center my-3">
                            <button type="submit" className="btn btn-primary">Create</button>
                            <button type='button' className="btn btn-danger ms-2" onClick={formik.resetForm}>Clear</button>
                        </div>
                    </Form>                
                </Formik>              
            </div>
        </div>
}
export default CreateEmployee;