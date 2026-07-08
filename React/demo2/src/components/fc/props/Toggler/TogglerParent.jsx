import { useState } from "react"
import TogglerChild from "./TogglerChild"

export default function TogglerParent(){
    const [toggle,setToggle]=useState(true)
    let btn=`btn ${toggle?"btn-danger":"btn-success"} my-3`
    return <div style={{backgroundColor:"yellow",height:"100vh",color:"black",border:"1px solid black"}}>
        <h3>Parent Component</h3>
        <TogglerChild toggle={toggle}/>
        <button className={btn} onClick={()=>setToggle(!(toggle))}>{toggle?"Hide":"Show"}</button>
    </div>
}