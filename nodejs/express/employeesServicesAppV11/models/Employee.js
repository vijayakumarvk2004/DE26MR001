const mongoose = require ('mongoose');

    
// 2. Define Schema - usuallt it shld sink with the collectionfield names in mongodb
const employeeSchema = new mongoose.Schema({
        //_id is removed from here so mongodb handles it automatically
        //_id: String, // this is optional as mongodb will create it automatically
    empName: String,
    job: String,
    salary: Number,
    mobileNo: String,
    emailId: String
    });
    
    // 3.Create Model - this is used to perform CRUD operations on the collection
const Emp = mongoose.model("employees", employeeSchema); // 3. Define Model - this is used to perform CRUD operations on the collection
module.exports=Emp;