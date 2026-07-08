const {MongoClient}=require('mongodb')
async function connectionTesting(){
    let url="mongodb://localhost:27017"
    const mongoClient=new MongoClient(url)
    try{
        await mongoClient.connect()
        console.log("MongoDB server connected successfully")
        
    }
    catch(err){
        console.log(err);
        
    }
    finally{
        await mongoClient.close()
    }
}
connectionTesting();