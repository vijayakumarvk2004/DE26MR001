const { MongoClient } = require('mongodb')
async function findOne(){
    let url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try{
        await MongodbClient.connect();
        let filterCriteria = {empName: "Rakesh"}
        const db = await MongodbClient.db('vijay_mongoDB');
        let result = await db.collection('employees').findOne(filterCriteria)
        // console.log(result);
 
        if(result){
            console.log("Document Found")
            console.log(result);
        }else
            console.log("Document Not Found with the criteria", filterCriteria);
    }catch (err){
        console.log(err)
    }finally{
        await MongodbClient.close();
    }
}
findOne();