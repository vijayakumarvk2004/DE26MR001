import React from "react";
 
function MyButton(props){
    console.log(props);
    return(
        
            <button onClick={props.incrementBy}>{props.children}-{props.count}</button>
        
    )
}
export default React.memo(MyButton);