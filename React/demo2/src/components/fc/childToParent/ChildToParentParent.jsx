import { useState } from "react";
import ChildToParentChild  from "./ChildToParentChild";

export default function ChildToParentParent(){
    const[disp,setDisp]=useState('')
    const sendMsg=(msg)=>{
        setDisp(msg)
    }
    return <div style={{height:"100vh",backgroundColor:"black",color:"white"}}>
        <h3 style={{color:"yellow"}}>Child to Parent Prop Exchange</h3>
        <h3>The message from the child component is:</h3>
        <h4 style={{color:"red"}}>{disp}</h4>
        <ChildToParentChild sendMsg={sendMsg}/>
    </div>
}