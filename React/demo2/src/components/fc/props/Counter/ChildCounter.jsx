import { useState } from "react"

export default function ChildCounter({count,disp}){
    const [value,setValue]=useState('')
    let display=()=>disp(value)
    return <div style={{margin:"auto",backgroundColor:"black",color:"yellow",width:"60%",padding:"20px"}}>
        <h3>Child Component</h3>
        <h4>Count : {count}</h4>
        {/* <input  /> */}
        <input value={value} onChange={(e)=>setValue(e.target.value)} />
        <button onClick={display}>Display</button>
    </div>
}