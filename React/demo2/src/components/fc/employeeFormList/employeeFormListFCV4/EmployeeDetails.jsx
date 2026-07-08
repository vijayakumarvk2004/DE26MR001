export default function EmployeeDetails({empList,handleEdit,handleDelete}){
    
    return <div>
            <h3>Employee List</h3>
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
                        empList.map((emp)=>{
                            return <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{emp.empName}</td>
                                <td>{emp.job}</td>
                                <td>{emp.salary}</td>
                                <td>{emp.mobileNo}</td>
                                <td>{emp.emailId}</td>
                                <td>
                                    <button className="btn btn-success" onClick={()=>handleEdit(emp)}>Edit</button>
                                    <button className="btn btn-danger mx-1" onClick={()=>handleDelete(emp.id)}>Delete</button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
}