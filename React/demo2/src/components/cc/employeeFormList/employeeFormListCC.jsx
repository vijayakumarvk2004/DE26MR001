import { Component } from "react";
import axios from 'axios';

export default class employeeFormListCC extends Component{
    constructor(props){
        super(props);
        this.state={
            isEdit:false,
            eName:"",
            job:"",
            salary:"",
            mobile:"",
            email:"",
            empList:[],
            editId:0
        }
    }
    handleChange=(e)=>{
        const {name,value}=e.target
        this.setState({
            [name]:value
        })
    }
    clearFields=()=>{
        this.setState({
            eName:"",
            job:"",
            salary:"",
            mobile:"",
            email:"",
        })
    }
    refreshList=()=>{
        axios.get("http://localhost:3000/employees")
            .then(res=>{
                const Data=res.data
                this.setState({empList:Data})
            })
            .catch(console.log)
    }
    handleSubmit=(e)=>{
        console.log(e)
        e.preventDefault()
        const {eName,job,salary,mobile,email,isEdit}=this.state
        const employee={
            eName,
            job,
            salary,
            mobile,
            email
        }
        console.log(employee)
        if(isEdit){
            axios.put(`http://localhost:3000/employees/${editId}`,employee)
                .then(() => this.refreshList())
                .catch(console.log)
            this.setState({isEdit:false})
        }
        else{
            axios.post("http://localhost:3000/employees",employee)
                .then(() => this.refreshList())
                .catch(console.log)
        }
        this.clearFields()
        this.refreshList()
    }
    handleDelete=(id)=>{
        axios.delete(`http://localhost:3000/employees/${id}`)
            .then(() => this.refreshList())
            .catch(console.log)
    }
    componentDidMount() {
        this.refreshList();
    }
    render(){
        return <div>
                <h3>Employee Form</h3>
                <h4>{this.state.isEdit?"Edit":"Create"} Employee</h4>
                <div>            
                    <form className="col-3 mx-auto text-start">
                        <label>Name</label>
                        <input type="text"
                            name="eName"
                            value={this.state.eName}
                            className="form-control"
                            onChange={this.handleChange} />
                        <label>Job</label>
                        <input type="text"
                            value={this.state.job}
                            name="job"
                            className="form-control"
                            onChange={this.handleChange} />
                        <label>Salary</label>
                        <input type="number"
                            value={this.state.salary}
                            name="salary"
                            className="form-control"
                            onChange={this.handleChange} />
                        <label>Mobile</label>
                        <input type="tel"
                            value={this.state.mobile}
                            name="mobile"
                            className="form-control"
                            onChange={this.handleChange} />
                        <label>Email</label>
                        <input type="text"
                            value={this.state.email}
                            name="email"
                            className="form-control"
                            onChange={this.handleChange} />
                    </form>
                    <div className="my-3">
                        <button className="btn btn-primary" onClick={this.handleSubmit}>{this.state.isEdit?"Update":"Create"}</button>
                        <button className="btn btn-danger ms-1" onClick={this.clearFields}>{this.state.isEdit?"Cancel":"Clear"}</button>
                    </div>
                </div>
                <div>
                    <h3>Employee List</h3>
                    <table className="table table-striped table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>Id</th>
                                <th>Name</th>
                                <th>Job</th>
                                <th>Salary</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-primary text-start">
                            {
                                this.state.empList.map((emp,ind)=>{
                                    return <tr key={emp.id}>
                                        <td className="">{emp.id}</td>
                                        <td>{emp.eName}</td>
                                        <td>{emp.job}</td>
                                        <td>{emp.salary}</td>
                                        <td>{emp.mobile}</td>
                                        <td>{emp.email}</td>
                                        <td className="text-center">
                                            <button className="btn btn-success" onClick={()=>this.handleEdit(ind)}>Edit</button>
                                            <button className="btn btn-danger mx-1" onClick={()=>this.handleDelete(emp.id)}>Delete</button>
                                        </td>
                                    </tr>
                                })
                            }
                        </tbody>
                    </table>
                </div>
        </div>
    }
}