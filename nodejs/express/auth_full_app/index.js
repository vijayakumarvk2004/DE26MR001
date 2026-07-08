var express = require('express');
var cookieParser = require('cookie-parser');
var session = require('express-session')


var app = express();
app.use(express.json())
app.set("view engine", "ejs");
app.use(cookieParser());
app.use(session({
    secret: "nothing"
}))
app.use(express.static("./resourcess"));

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
process.on('uncaughtException', err => {
    console.error('There was an uncaught error', err)
    process.exit(1) //mandatory (as per the Node.js docs)
  })