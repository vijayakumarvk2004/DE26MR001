import React from 'react'
import { useReducer } from "react";
 
const intialState = 0;
function counterReducer(state, action){
    console.log("state: ", state);
    console.log("action: ", action);
   
    if(action == 'increment'){
        return state + 1
    }
    else if(action == 'decrement'){
        return state - 1
    }
    else if(action == 'reset'){
        return 0
    }
    else{
        return state
    }
 
}
function useReducerDemo(){
    const [count, dispatch] = useReducer(counterReducer, intialSttate)
    return <div>
        <h3>Counter App Using UseReducer()</h3>
        <h3>current count is: {count}</h3>
        <div>
            <button onClick={()=>dispatch('increment')}>increment</button>
            <button onClick={()=>dispatch('decrement')}>decrement</button>
            <button onClick={()=>dispatch('reset')}>reset</button>
        </div>
    </div>
}
export default React.memo(useReducerDemo)