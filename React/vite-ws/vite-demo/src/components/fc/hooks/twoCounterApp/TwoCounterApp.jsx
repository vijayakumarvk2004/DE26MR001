import { useState } from "react"
import Counter1 from "./Counter1"
import Counter5 from "./Counter5"

export default function TwoCounterApp(){
    const [countBy1,setCountBy1]=useState(0)
    const [countBy5,setCountBy5]=useState(0)
    return <div>
        <h3>Two Counter App</h3>
        <div>
            <Counter1 countBy1={countBy1}/>
            <Counter5 countBy5={countBy5}/>
        </div>
        <div>
            <button onClick={()=>setCountBy1(countBy1+1)}>Increment by 1</button>
            <button onClick={()=>setCountBy5(countBy5+5)}>Increment by 5</button>
        </div>
    </div>
}