const express = require('express');
const mongoose = require('mongoose');
const url=require("./config/db_details.js").dev_db_url;
const app = express();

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
        
// Root/Home route
app.get('/', function(req, res) {
    res.send("Home page - Employee API is running");
});

// Use the employee routes
app.use(employeeRoutes);
app.use(leaveRoutes);
app.use(loanRoutes);

// Start the server
const PORT = 5000;
app.listen(PORT, function(err) {
    if (!err) {
        console.log(`Application started successfully on port No: ${PORT}`);
    } else {
        console.log("Error occurred, server can't start", err);
    }
});