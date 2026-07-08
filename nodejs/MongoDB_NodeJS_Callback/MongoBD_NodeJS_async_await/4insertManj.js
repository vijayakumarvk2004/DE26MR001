const { MongoClient } = require('mongodb')
async function insertMany(){
    let url = "mongodb://127.0.0.1:27017/";
    const MongodbClient = new MongoClient(url);
    try{
        await MongodbClient.connect();
        let empList = [{
            empName: "Rakesh",
            job: "Programmar Annalyst",
            salary: 76000,
            mobileNo: 9988776655,
            emailId: "rakesh@gmail.com"
        },
        {
            empName: "Vijay",
            job: "Programmar Annalyst",
            salary: 76000,
            mobileNo: 9988776656,
            emailId: "vijay@gmail.com"
        },
        {
            empName: "Sunil",
            job: "Programmar Annalyst",
            salary: 76000,
            mobileNo: 9988776657,
            emailId: "sunil@gmail.com"
        },
        {
            empName: "Vimal",
            job: "Programmar Annalyst",
            salary: 76000,
            mobileNo: 9988776658,
            emailId: "vimal@gmail.com"
        },
        {
            empName: "Kamal",
            job: "Programmar Annalyst",
            salary: 76000,
            mobileNo: 9988776659,
            emailId: "kamal@gmail.com"
        }
    ]
        const db = await MongodbClient.db('vijay_mongoDB');
        let result = await db.collection('employees').insertMany(empList)
        console.log(result);
 
        if(result.acknowledged)
            console.log("Document is created successfully with Id", result.insertedId);
    }catch (err){
        console.log(err)
    }finally{
        await MongodbClient.close();
    }
}
insertMany();