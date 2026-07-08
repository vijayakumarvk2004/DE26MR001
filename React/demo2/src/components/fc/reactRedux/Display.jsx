import { useSelector } from "react-redux";
 
function Display(){
    const counterObj = useSelector(state=>state)
    return(
        <div>
            <h3>Current Count is : {counterObj.count}</h3>
        </div>
    )
}
export default Display;