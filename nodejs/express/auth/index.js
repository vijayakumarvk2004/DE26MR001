var express = require('express');

var app = express();
app.use(express.json())
app.use(require('./routes'))

app.listen(5005, function (err) {
    if (err) {
        console.log("Error occured while starting server");
        console.log(err);
    }
    if (!err) {
        console.log("Server is started successfully and running on port: 5005");
    }
})