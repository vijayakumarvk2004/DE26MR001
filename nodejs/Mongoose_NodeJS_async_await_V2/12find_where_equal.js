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
            // mgr: Number,
            // hiredate: Date,
            sal: Number,
            deptno: Number,
        });

        const Emp = mongoose.model("emps", empSchema)
        // const Emp = mongoose.model("employee", empSchema)
        console.log("model is created successfully");
        
        let filterQuery = {
            deptno: 20
        }
        let projectioFields = {
            _id:0,
            mgr: 0,
            hiredate: 0,
            comm: 0
        } 
        const result = await Emp.find(filterQuery, projectioFields)
                                .where('deptno').equals(10)
                                .or()
                                .where('deptno').equals(20)
                                .sort({deptno:1,sal: -1})
        console.log(result);

    } catch(err){
        console.error("Connection or Query Error:", err);        
    }finally{
        
    }
}
startApp()