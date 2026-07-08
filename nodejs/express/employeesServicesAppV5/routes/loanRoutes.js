const express=require('express')
const router=express.Router()

router.get("/loans",function(req,res){
    res.send("Hi, I am from get-all-loans service")
})

router.get("/loans/:id",function(req,res){
    res.send("Hi, I am from get-loan-by-id service")
})

router.post("/loans",function(req,res){
    res.send("Hi, I am from create-loan service")
})

router.put("/loans/:id",function(req,res){
    res.send("Hi, I am from upate-loan service")
})

router.patch("/loans/:id",function(req,res){
    res.send("Hi, I am from patch-update-loan service")
})

router.delete("/loans/:id",function(req,res){
    res.send("Hi, I am from delete-loan service")
})

module.exports=router