const Employee = require('../models/Employee');

exports.createEmployee = async (req, res) => {
    try {
        const newEmp = await Employee.create(req.body);
        res.status(201).json({
            status: 'success',
            data: newEmp
        });
    } catch (err) {
        // Check if the error is a Mongoose Validation Error
        if (err.name === 'ValidationError') {
            const formattedErrors = {};
            // Loop through the errors object provided by Mongoose
            Object.keys(err.errors).forEach((key) => {
                formattedErrors[key] = err.errors[key].message;
            });
 
            return res.status(400).json({
                status: 'fail',
                message: 'Validation Error',
                errors: formattedErrors
            });
        }
 
        // Handle Duplicate Key Errors (e.g., unique email)
        if (err.code === 11000) {
            const field = Object.keys(err.keyValue)[0];
            return res.status(400).json({
                status: 'fail',
                message: `Duplicate value error: ${field} already exists.`
            });
        }
 
        // General Server Error
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error'
        });
    }
};

exports.getAllEmployees = async (req, res) => {
    try {
        const emps = await Employee.find().sort({ createdAt: -1 });
        res.status(200).json(emps);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get a single employee by ID
exports.getEmployeeById = async (req, res) => {
    try {
        const emp = await Employee.findById(req.params.id);
        
        if (!emp) {
            return res.status(404).json({ message: "Employee not found" });
        }
        
        res.status(200).json(emp);
    } catch (err) {
        // This catch block handles "CastError" (invalid MongoDB ID format)
        res.status(400).json({ error: "Invalid ID format" });
    }
};

exports.updateEmployee = async (req, res) => {
    try {
        const newEmp = await Employee.create(req.body);
        res.status(201).json({
            status: 'success',
            data: newEmp
        });
    } catch (err) {
        // Check if the error is a Mongoose Validation Error
        if (err.name === 'ValidationError') {
            const formattedErrors = {};
            // Loop through the errors object provided by Mongoose
            Object.keys(err.errors).forEach((key) => {
                formattedErrors[key] = err.errors[key].message;
            });
 
            return res.status(400).json({
                status: 'fail',
                message: 'Validation Error',
                errors: formattedErrors
            });
        }
 
        // Handle Duplicate Key Errors (e.g., unique email)
        if (err.code === 11000) {
            const field = Object.keys(err.keyValue)[0];
            return res.status(400).json({
                status: 'fail',
                message: `Duplicate value error: ${field} already exists.`
            });
        }
 
        // General Server Error
        res.status(500).json({
            status: 'error',
            message: 'Internal Server Error'
        });
    }
};

exports.deleteEmployee = async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Employee deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.actionHi = async(req,res)=>{
    res.send('Hi, I am from actionHi')
}

exports.actionHellow = async(req,res)=>{
    res.send('Hi, I am from actionHellow')
}

exports.actionLogin = async(req,res)=>{
    res.send('Hi, I am from actionLogin')
}

exports.actionLogout = async(req,res)=>{
    res.send('Hi, I am from actionLogout')
}