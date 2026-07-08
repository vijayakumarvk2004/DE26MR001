import { useState } from "react"
import ChildCounter from "./ChildCounter"

export default function ParentCounter(){
    const [count,setCount]=useState(0)
    const [value,setValue]=useState('')
    let decrement=()=>setCount(count-1)
    let reset=()=>setCount(0)
    let increment=()=>setCount(count+1)
    let disp=(value)=>setValue(value)
    return <div style={{height:"100vh",backgroundColor:"yellow",border:"1px solid black"}}>
        <h3>Parent Component</h3>
        <h3>Counter App</h3>
        <ChildCounter count={count} disp={disp}/>
        <div className="my-3">
            <button onClick={decrement} className="btn btn-danger mx-1">Decrease</button>
            <button onClick={reset} className="btn btn-primary mx-1">Reset</button>
            <button onClick={increment} className="btn btn-success mx-1">Increase</button>
        </div>
        <h3>Value from child component : {value}</h3>
    </div>
}