import Decrement from "./Decrement";
import Display from "./Display";
import Increment from "./Increment";
import Reset from "./Reset";
 
function CounterReduxDemoFC(){
    return(
        <div>
            <h3>Counter Redux Demo</h3>
            <Display></Display>
            <div>
                <Increment></Increment>
                <Decrement></Decrement>
                <Reset></Reset>
            </div>
        </div>
    )
}
export default CounterReduxDemoFC;