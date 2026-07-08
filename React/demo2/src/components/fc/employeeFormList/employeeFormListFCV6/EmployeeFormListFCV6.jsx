import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import { toast, ToastContainer } from 'react-toastify';
import EmployeeDetails from "./EmployeeDetails";
import CreateEmployee from "./CreateEmployee";
import UpdateEmployee from "./updateEmployee";

function EmployeeFormListFCV6() {
    const API_URL = 'http://localhost:5000/api/employees'
    const [isEdit, setIsEdit] = useState(false);
    const [empList, setEmpList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currEmp, setCurrEmp] = useState(null); // Start with null to represent "nothing selected"

    // 1. Memoized refresh function
    const refreshList = useCallback(() => {
        axios.get(API_URL)
            .then(res => setEmpList(res.data))
            .catch(err => {
                console.error(err);
                toast.error("Failed to fetch employees");
            })
            .finally(() => setIsLoading(false));
    }, []);

    // 2. Corrected useEffect with dependency array
    useEffect(() => {
        // Initial fetch
        refreshList();
    }, [refreshList]);

    const handleEdit = (emp) => {
        setIsEdit(true);
        setCurrEmp(emp); // Formik's enableReinitialize will catch this
    };

    const clearFields = () => {
        setIsEdit(false);
        setCurrEmp(null);
    };

    // 3. Updated handlers to wait for Axios to finish before refreshing
    const handleSubmit = (emp) => {
        axios.post(API_URL, emp)
            .then(() => {
                toast.success("Employee created successfully.", { theme: "colored" });
                refreshList(); // Only refresh AFTER success
            })
            .catch(console.error);
    };

    const edithandleSubmit = (emp) => {
        axios.put(`${API_URL}/${emp._id}`, emp)
            .then(() => {
                toast.success("Employee updated successfully.", { theme: "colored" });
                setIsEdit(false);
                setCurrEmp(null);
                refreshList();
            })
            .catch(console.error);
    };

    const handleDelete = (_id) => {
        axios.delete(`${API_URL}/${_id}`)
            .then(() => {
                toast.error("Employee deleted successfully.", { theme: "colored" });
                refreshList();
            })
            .catch(console.error);
    };

    return (
        <div className="container mt-4">
            <h3>Employee Operations App V6 Using Dialog Create Employee Form</h3>
            
            
            {isEdit && currEmp ? (
                <UpdateEmployee 
                    clearFields={clearFields} 
                    edithandleSubmit={edithandleSubmit} 
                    currEmp={currEmp} 
                />
            ) : (
                <CreateEmployee handleSubmit={handleSubmit} />
            )}

            <EmployeeDetails 
                empList={empList} 
                handleEdit={handleEdit} 
                handleDelete={handleDelete} 
                isLoading={isLoading} 
            />
            
            <ToastContainer />
        </div>
    );
}

export default EmployeeFormListFCV6;