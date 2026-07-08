// const mongoose = require('mongoose')
import mongoose from "mongoose";

const url = "mongodb://127.0.0.1:27017/vijay_mongoDB"
 
async function startApp(){
    try{
        await mongoose.connect(url);
        console.log("DB is connected successfully");
 
    } catch(err){
        console.error("Connection or Query Error:", err);        
    }finally{
       
    }
}
startApp()