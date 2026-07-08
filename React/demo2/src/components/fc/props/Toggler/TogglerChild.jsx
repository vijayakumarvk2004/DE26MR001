import './TogglerProp.css'
export default function TogglerChild({toggle}){
    console.log(toggle);
    let visibile={visibility:toggle?"visible":"hidden"}
    return <div style={{backgroundColor:"black",color:"yellow",width:"60%",margin:"auto",padding:"30px"}}>
        <h3>Child Component</h3>
        <div style={visibile} id="box"></div>
    </div>
}