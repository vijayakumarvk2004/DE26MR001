let h1=document.getElementById('h1')
let content=document.getElementById("content")
function handleClick(){
    console.log("Function called")
    h1.innerText="Updated header"
    let h2=document.createElement("h2")
    h2.innerText="Header 2"
    content.appendChild(h2)
}
