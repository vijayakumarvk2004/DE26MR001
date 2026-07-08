const mongoose = require('mongoose');

// Define a list of allowed jobs (Enum)
const allowedJobs = ['Developer', 'Manager', 'Analyst', 'Tester', 'HR', 'Sales'];

const employeeSchema = new mongoose.Schema({
    empName: {
        type: String,
        required: [true, 'Employee name is required'],
        trim: true, // Removes extra spaces from both ends
        minlength: [3, 'Name must be at least 3 characters long'],
        maxlength: [50, 'Name cannot exceed 50 characters']
    },
    job: {
        type: String,
        required: [true, 'Job title is required'],
        enum: {
            values: allowedJobs,
            message: '{VALUE} is not a valid job category'
        }
    },
    salary: {
        type: Number,
        required: [true, 'Salary is required'],
        min: [10000, 'Salary cannot be negative'],
        max: [100000, 'Salary exceeds the maximum limit']
    },
    mobileNo: {
        type: String,
        required: [true, 'Mobile number is required'],
        unique: true, // Prevents duplicate phone numbers
        validate: {
            validator: function(v) {
                // Regex for exactly 10 digits
                return /^\d{10}$/.test(v);
            },
            message: props => `${props.value} is not a valid 10-digit mobile number!`
        }
    },
    emailId: {
        type: String,
        required: [true, 'Email ID is required'],
        unique: true,
        lowercase: true, // Automatically converts Email to lowercase
        trim: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email address'
        ]
    }
}, { 
    timestamps: true // Adds createdAt and updatedAt
});

const Employee = mongoose.model('Employee', employeeSchema);

module.exports = Employee;