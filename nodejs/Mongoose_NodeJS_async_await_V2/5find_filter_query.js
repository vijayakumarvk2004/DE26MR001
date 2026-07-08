const mongoose = require('mongoose')
const url = "mongodb://127.0.0.1:27017/kaaviyan_dbs"

async function startApp(){
    try{
        await mongoose.connect(url);
        console.log("DB is connected successfully");

        const empSchema = new mongoose.Schema({
            empno: Number,
            ename: String,
            job: String,
            mgr: Number,
            hiredate: Date,
            sal: Number,
            deptno: Number,
        });

        const Emp = mongoose.model("emps", empSchema)
        // const Emp = mongoose.model("employee", empSchema)
        console.log("model is created successfully");
        
        let filterQuery = {
            deptno: 20
        }

        const result = await Emp.find(filterQuery)
                                .sort({sal: -1})
        console.log(result);

    } catch(err){
        console.error("Connection or Query Error:", err);        
    }finally{
        
    }
}
startApp()