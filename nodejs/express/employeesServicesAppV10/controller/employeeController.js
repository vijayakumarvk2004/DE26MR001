const Employee = require('../models/Employee');

exports.createEmployee = async (req, res) => {
    try {
        const newEmp = await Employee.create(req.body);
        res.status(201).json(newEmp);
    } catch (err) {
        res.status(400).json({ error: err.message });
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
        const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ message: "Not found" });
        res.status(200).json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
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