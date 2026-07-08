const express = require('express');
const mongoose = require('mongoose');
const url=require("./config/db_details.js").dev_db_url;
const app = express();
const cors = require('cors');

// Import the routes from the file above
const employeeRoutes = require('./routes/employeeRoutes.js');
const leaveRoutes = require('./routes/leaveRoutes.js');
const loanRoutes = require('./routes/loanRoutes.js');

// Middleware to parse incoming JSON
app.use(express.json());

mongoose.connect(url)
    .then(()=>{
        console.log("DB is connected successfully.");
    })
    .catch((err)=>{
        console.log("Error occured while connecting DB.");
    })

app.use(cors()); 

// OR, be more specific (best practice):
app.use(cors({
  origin: 'http://localhost:5173'
}));

// Root/Home route
app.get('/', function(req, res) {
    res.send("Home page - Employee API is running");
});

// Use the employee routes
app.use('/api/employees',employeeRoutes);
app.use('/api/leaves',leaveRoutes);
app.use('api/lones',loanRoutes);

// Start the server
const PORT = process.env.PORT || 5001;
app.listen(PORT, function(err) {
    if (!err) {
        console.log(`Application started successfully on port No: ${PORT}`);
    } else {
        console.log("Error occurred, server can't start", err);
    }
});