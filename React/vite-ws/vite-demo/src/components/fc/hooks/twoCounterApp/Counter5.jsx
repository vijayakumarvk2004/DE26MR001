import React from 'react'
function Counter5(props){
    console.log(props);
    console.log("I'm from Counter 5");   
    return <div>
        <h3>Increment by 1 curretn status {props.countBy5}</h3>
    </div>
}
export default React.memo(Counter5);