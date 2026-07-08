import { useState } from "react"

export default function CounterApp(){
    const [count,setCount]=useState(0)
    return <div>
            <h3>Counter App</h3>
            <h3>Current count : {count}</h3>
            <button onClick={()=>setCount(count-1)}>Decrement</button>
            <button onClick={()=>setCount(0)}>Reset</button>
            <button onClick={()=>setCount(count+1)}>Increment</button>
        </div>
}