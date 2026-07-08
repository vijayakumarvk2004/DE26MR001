let posts=document.getElementById("posts");
(function (){
    fetch("http://localhost:3000/posts")
    .then(res=>res.json())
    .then(data=>{
        posts.innerHTML="";
        for(let obj of data){

            let div=document.createElement("div");
            let h5=document.createElement("h5");
            let p=document.createElement("p");

            h5.innerText=obj.title;
            p.innerText=obj.body;

            div.appendChild(h5);
            div.appendChild(p);
            div.id="post"
 
            posts.appendChild(div);
        } 
        // console.log(data)
    })
    .catch(err=>console.log(err))
})();