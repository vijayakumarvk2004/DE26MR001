 import { useState } from "react"

export default function ChildToParentChild({sendMsg}){
    const[msg,setMsg]=useState('')
    return <div style={{width:"60%",margin:"auto",backgroundColour:"green"}}>
        <div style={{padding:"30px"}}>
            <h3 style={{display:"inline"}}>Enter Message</h3>
            <input style={{marginLeft:"30px",marginRight:"30px"}} onKeyDown={()=>{if(event.key==="Enter"){sendMsg(msg);setMsg('')}}} type="text" value={msg} onChange={(e)=>setMsg(e.target.value)} />
            <button className="btn btn-danger" onClick={()=>{sendMsg(msg);setMsg('')}}>Send</button>
        </div>
    </div>
}