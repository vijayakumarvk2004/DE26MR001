function add(){
    let first=Number(document.getElementById("first").value)
    let second=Number(document.getElementById("second").value)
    result.value=""
    result.value=first+second
}
function sub(){
    let first=Number(document.getElementById("first").value)
    let second=Number(document.getElementById("second").value)
    result.value=""
    result.value=first-second
}
function multiple(){
    let first=Number(document.getElementById("first").value)
    let second=Number(document.getElementById("second").value)
    result.value=""
    result.value=first*second
}
function divide(){
    let first=Number(document.getElementById("first").value)
    let second=Number(document.getElementById("second").value)
    result.value=""
    result.value=first/second
}
function clear_(){
    console.log("Called clear")
    document.getElementById("first").value= "";
    document.getElementById("second").value= "";
    document.getElementById("result").value= "";
}