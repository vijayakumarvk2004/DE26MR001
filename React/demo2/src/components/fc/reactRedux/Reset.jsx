import { useDispatch } from "react-redux";
 
function Decrement(){
    const dispatch = useDispatch();
    return(
        <button onClick={()=>dispatch({type:'decrement'})}>Reset</button>
    )
}
export default Decrement;