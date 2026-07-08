let disp=true
let button=document.getElementById("button")
let box=document.getElementById("box")
function action(){
    console.log("Called")
    disp=!disp
    if(!disp){
        box.style.visibility="hidden"
        button.innerText="Show"
    }
    else{
        box.style.visibility=""
        button.innerText="Hide"
    }
}