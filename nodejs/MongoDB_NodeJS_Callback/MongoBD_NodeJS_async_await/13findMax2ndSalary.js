const { MongoClient } = require('mongodb')
async function findManyDocumnetTesting(){
    let url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try{
        await MongodbClient.connect();
        let filterCriteria = {deptno: 10}
        let projectionFields = {
            _id: 0,
            mgr: 0,
            hiredate: 0,
            comm: 0
        }
        const db = await MongodbClient.db('vijay_mongoDB');
        let result = await db.collection('emps').find(filterCriteria).project(projectionFields).sort({sal:-1}).skip(1).limit(1).toArray()
        // console.log(result);
 
        if(result.length>0){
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
findManyDocumnetTesting();