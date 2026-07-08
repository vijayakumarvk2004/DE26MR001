import React from 'react'
function Counter1(props){
    console.log(props);
    console.log("I'm from Counter 1");   
    return <div>
        <h3>Increment by 1 curretn status {props.countBy1}</h3>
    </div>
}
export default React.memo(Counter1);