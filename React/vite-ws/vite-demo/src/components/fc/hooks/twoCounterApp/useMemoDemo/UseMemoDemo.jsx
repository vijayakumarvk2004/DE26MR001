import { useCallback, useMemo, useState } from "react"
import MyButton from "./MyButton"
 
function UseMemoDemo(){
    const[countBy1, setCountBy1] = useState(0)
    const[countBy5, setCountBy5] = useState(0)
 
    const incrementBy5 = useCallback(()=>{
        setCountBy5(countBy5 + 5)
    },[countBy5])

    const isEven=useMemo(()=>{
        for(let x=0;x<2999999999;x++) 'nothing to do'
        return countBy1%2==0? true:false
    },[countBy1])
 
    const incrementBy1 = useCallback(()=>{
        setCountBy1(countBy1 + 1)
    },[countBy1])
    return(
        <div>
            <h3>useMemo() Hook Demo</h3>
            <h3>{countBy1} is {isEven?"Even":"Odd"}</h3>
            <div>
                <MyButton count = {countBy1} incrementBy = {incrementBy1}>Increment by 1</MyButton>
                <MyButton count = {countBy5} incrementBy= {incrementBy5}>Increment by 5</MyButton>
            </div>
        </div>
    )
}
export default UseMemoDemo;