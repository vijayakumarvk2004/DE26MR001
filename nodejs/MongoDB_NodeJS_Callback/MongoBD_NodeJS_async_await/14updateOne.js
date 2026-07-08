const { MongoClient } = require('mongodb')
async function connectionTesting(){
    let url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try{
        await MongodbClient.connect();
        let filterQuery = {empName: "Rakesh"}
        let updateFields = {salary: 82000}
        const db = await MongodbClient.db('vijay_mongoDB');
        let result = await db.collection('employees').updateOne(filterQuery,{$set: updateFields})
        console.log(result); 
        if(result.acknowledged)
            console.log("Document is created successfully with Id", result.insertedId);
    }catch (err){
        console.log(err)
    }finally{
        await MongodbClient.close();
    }
}
connectionTesting();