import { useDispatch } from "react-redux";
 
function Increment(){
    const dispatch = useDispatch();
    return(
        <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
    )
}
export default Increment;