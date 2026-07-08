import { useState } from "react"
import ON from '../../assets/ON.webp'
import OFF from '../../assets/OFF.webp'

export default function Light(){
    const[toggle,setToggle]=useState(true)
    let button=toggle?"btn btn-danger":"btn btn-success"
    let bg={backgroundColor:toggle?"white":"black",color:toggle?"black":"white",height:"100vh"}
    return <div style={bg}>
        <h1>Toggle Bulb</h1>
        {
            toggle?(<div><img src={ON} alt="BulbON" width={'300px'} height={'450px'}/></div>):
            (<div><img src={OFF} alt="BulbOFF" width={'300px'} height={'450px'}/></div>)
        }
        <div>
            <button className={button }onClick={()=>setToggle(!toggle)}>{toggle?"OFF":"ON"}</button>
        </div>
    </div>
}