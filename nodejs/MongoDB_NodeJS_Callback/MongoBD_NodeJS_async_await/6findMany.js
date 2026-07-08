const { MongoClient } = require('mongodb')
async function findManyDocumnetTesting(){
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
        }else
            console.log("Document Not Found with the criteria");
    }catch (err){
        console.log(err)
    }finally{
        await MongodbClient.close();
    }
}
findManyDocumnetTesting();