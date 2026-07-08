import { useState } from "react"
import {toast, ToastContainer} from 'react-toastify'

export default function TodoList(){
    const [task,setTask]=useState('')
    const [taskList,setTaskList]=useState([])
    const [errMsg,setErrMsg]=useState('')
    function addTask(){
        if(!task){
            setErrMsg("Task should not be empty")
            return;
        }
        else{
            setErrMsg("")
        }
        setTaskList([...taskList,task])
        setTask("")
        toast.success("Task added successfully")
    }
    function deleteTask(ind){
        taskList.splice(ind,1)
        setTaskList([...taskList])
        toast.error("Task completed successfully")
    }
    return <div>
        <h3>Todos App</h3>
        <div className="row">
            <div className="col-3 text-end">
                <label>Enter Task:</label>
            </div>
            <div className="col-6">
                <input type="text" className="form-control"
                value={task}
                onChange={(e)=>setTask(e.target.value)}/>
                <p className="text-danger">{errMsg}</p>
            </div>
            <div className="col-3 text-start">
                <button className="btn btn-primary" onClick={addTask}>Add Task</button>
            </div>
        </div>
        <div>
            <table className="table">
                <thead className="table-dark">
                    <tr>
                        <th>Task Id</th>
                        <th>Task</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        taskList.map((ele,ind)=>{
                            return <tr>
                                <td>{ind+1}</td>
                                <td>{ele}</td>
                                <td><button className="btn btn-danger"
                                onClick={()=>deleteTask(ind)}>Delete</button></td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
        <ToastContainer/>
    </div>
}