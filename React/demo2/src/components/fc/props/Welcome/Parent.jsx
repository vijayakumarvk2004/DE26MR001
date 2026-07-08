import Child from './Child.jsx'

function Parent(){
    let name="Vijay"
    return<div style={{backgroundColor:"blue",height:"100vh"}}>
    <h1>I am Parent component</h1>
    <Child name={name} />
    <Child name={"Vijayakumar"}/>
    </div>
}
export default Parent;