import { Formik, Form, Field, ErrorMessage } from "formik";

export default function UpdateEmployee({ clearFields, edithandleSubmit, currEmp }) {
    
    // 1. Validation Logic
    const validate = (values) => {
        let errors = {};
        if (!values._id) errors._id = 'ID is required';
        if (!values.empName) errors.empName = 'Employee Name is required';
        if (!values.job) errors.job = 'Job is required';
        
        if (!values.salary) {
            errors.salary = 'Salary is required';
        } else if (values.salary < 10000) {
            errors.salary = 'Salary should be greater than 10000';
        } else if (values.salary > 200000) {
            errors.salary = 'Salary should not exceed 200000';
        }

        if (!values.mobileNo) errors.mobileNo = 'Mobile number is required';
        if (!values.emailId) errors.emailId = 'Email ID is required';
        
        return errors;
    };

    return (
        <div>
            <h4>Edit Employee</h4>
            <div className="col-md-3 text-start mx-auto">
                <Formik
                    // 2. Enable reinitialize is crucial for Edit forms!
                    enableReinitialize={true} 
                    initialValues={{
                        _id: currEmp?._id || '',
                        empName: currEmp?.empName || '',
                        job: currEmp?.job || '',
                        salary: currEmp?.salary || 0,
                        mobileNo: currEmp?.mobileNo || '',
                        emailId: currEmp?.emailId || ''
                    }}
                    validate={validate}
                    onSubmit={(values, { resetForm }) => {
                        edithandleSubmit(values);
                        resetForm();
                    }}
                >
                    {() => (
                        <Form>
                            <div className="mb-2">
                                <label htmlFor="_id">ID</label>
                                <Field name="_id" type="text" className="form-control" readOnly />
                                <ErrorMessage name="_id" component="div" className="text-danger" />
                            </div>

                            <div className="mb-2">
                                <label htmlFor="empName">Employee Name</label>
                                <Field name="empName" type="text" className="form-control" />
                                <ErrorMessage name="empName" component="div" className="text-danger" />
                            </div>

                            <div className="mb-2">
                                <label htmlFor="job">Job</label>
                                <Field name="job" type="text" className="form-control" />
                                <ErrorMessage name="job" component="div" className="text-danger" />
                            </div>

                            <div className="mb-2">
                                <label htmlFor="salary">Salary</label>
                                <Field name="salary" type="number" className="form-control" />
                                <ErrorMessage name="salary" component="div" className="text-danger" />
                            </div>

                            <div className="mb-2">
                                <label htmlFor="mobileNo">Mobile No</label>
                                <Field name="mobileNo" type="tel" className="form-control" />
                                <ErrorMessage name="mobileNo" component="div" className="text-danger" />
                            </div>

                            <div className="mb-2">
                                <label htmlFor="emailId">Email ID</label>
                                <Field name="emailId" type="email" className="form-control" />
                                <ErrorMessage name="emailId" component="div" className="text-danger" />
                            </div>

                            <div className="text-center my-3">
                                <button type="submit" className="btn btn-primary">Update</button>
                                <button type="button" className="btn btn-danger ms-2" onClick={clearFields}>
                                    Cancel
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}