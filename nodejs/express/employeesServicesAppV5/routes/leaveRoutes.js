const express=require('express')
const router=express.Router()

router.get("/leaves",function(req,res){
    res.send("Hi, I am from get-all-leaves service")
})

router.get("/leaves/:id",function(req,res){
    res.send("Hi, I am from get-leave-by-id service")
})

router.post("/leaves",function(req,res){
    res.send("Hi, I am from create-leave service")
})

router.put("/leaves/:id",function(req,res){
    res.send("Hi, I am from upate-leave service")
})

router.patch("/leaves/:id",function(req,res){
    res.send("Hi, I am from patch-update-leave service")
})

router.delete("/leaves/:id",function(req,res){
    res.send("Hi, I am from delete-leave service")
})

module.exports=router