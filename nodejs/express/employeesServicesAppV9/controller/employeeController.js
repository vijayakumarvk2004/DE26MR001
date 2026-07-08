const { MongoClient, ObjectId } = require('mongodb')

exports.getAllEmployees=async(req,res)=>{
    let url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try{
        await MongodbClient.connect();
        const db = await MongodbClient.db('vijay_mongoDB');
        let result = await db.collection('employees').find({}, {}).toArray()
        // console.log(result);
 
        if(result.length>0){ 
            console.log("Document Found")
            console.log(result);
            res.json(result);
        }else
            console.log("Document Not Found with the criteria", filterCriteria);
    }catch (err){
        console.log(err)
        res.status(404).json({"Error Message":"Not Found"})
    }finally{
        await MongodbClient.close();
    }
    console.log('--- Fetching all employees ---');
    res.json(empList);
}

exports.getEmployeeById = async (req, res) => {
    const id = req.params.id;
    const url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);

    try {
        await MongodbClient.connect();
        const db = MongodbClient.db('vijay_mongoDB');
        console.log(id);        
        const filterCriteria = { _id: new ObjectId(id) };        
        const result = await db.collection('employees').findOne(filterCriteria);
        if (result) {
            console.log("Document Found:", result);
            res.status(200).json(result);
        } else {
            console.log("Document Not Found with the criteria", filterCriteria);
            res.status(404).json({ "Error Message": "Employee Not Found" });
        }
    } catch (err) {
        console.error("Server Error:", err);
        res.status(500).json({ "Error": "Internal Server Error", "Details": err.message });
    } finally {
        await MongodbClient.close();
    }
};

exports.createEmployee=async(req,res)=>{
    const newEmp = req.body;
    if(!newEmp.empName){
        res.status(400).json({
            status:"Field Error",
            field: "empName",
            message:"Employee name is required"
        });
    }
    if(newEmp.empName.length<3){
        res.status(400).json({
            status:"Field Error",
            field: "empName",
            message:"Employee name must be atleast 3 characters"
        });
    }
    if(newEmp.empName.length>20){
        res.status(400).json({
            status:"Field Error",
            field: "empName",
            message:"Employee name should not exceed 20 characters"
        });
    }
    if(!newEmp.job){
        res.status(400).json({
            status:"Field Error",
            field: "job",
            message:"Job is required"
        });
    }
    if(!newEmp.salary){
        res.status(400).json({
            status:"Field Error",
            field: "salary",
            message:"Salary is required"
        });
    }
    if(newEmp.salary<10000){
        res.status(400).json({
            status:"Field Error",
            field:"salary",
            message:"Salray should not less than 10,000"
        })
    }
    if(newEmp.salary>100000){
        res.status(400).json({
            status:"Field Error",
            field:"salary",
            message:"Salray should not greater than 1,00,000"
        })
    }
    if(!newEmp.mobileNo){
        res.status(400).json({
            status:"Field Error",
            field: "mobileNo",
            message:"Mobile Number is required"
        });
    }
    if(!newEmp.emailId){
        res.status(400).json({
            status:"Field Error",
            field: "emailId",
            message:"Email Id is required"
        });
    }
    let url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try{
        await MongodbClient.connect();
        const db = await MongodbClient.db('vijay_mongoDB');
        let result = await db.collection('employees').insertOne(newEmp)
        console.log(result); 
        if(result.acknowledged)
            res.status(201).send("Document is created successfully with Id", result.insertedId);
    }catch (err){
        console.log(err)
        res.status(404).send("Error at uploading employee details")
    }finally{
        await MongodbClient.close();
    }
}

exports.updateEmployee=async(req,res)=>{
    const id = req.params.id;
    let url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try{
        await MongodbClient.connect();
        let filterQuery = {_id: new ObjectId(id)}
        let updateFields = req.body
        const db = await MongodbClient.db('vijay_mongoDB');
        let result = await db.collection('employees').updateOne(filterQuery,{$set: updateFields})
        console.log(result); 
        if(result.acknowledged)
            console.log("Document is created successfully with Id", result.insertedId);
            res.status(200).send("Updated")
    }catch (err){
        console.log(err)
        res.status(400).send("Error at update")
    }finally{
        await MongodbClient.close();
    }
}

exports.deleteEmployee=async(req,res)=>{
    const id = req.params.id;
    const url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try {
        await MongodbClient.connect();
        const db = MongodbClient.db('vijay_mongoDB');
        console.log(id);
        const filterCriteria = { _id: new ObjectId(id) };
        const result = await db.collection('employees').deleteOne(filterCriteria);
        if (result) {
            console.log("Document deleted");
            res.status(200).json(result);
        } else {
            console.log("Document Not Found with the id", filterCriteria);
            res.status(404).json({ "Error Message": "Employee Not Found" });
        }
    } catch (err) {
        console.error("Server Error:", err);
        res.status(500).json({ "Error": "Internal Server Error", "Details": err.message });
    } finally {
        await MongodbClient.close();
    }
}