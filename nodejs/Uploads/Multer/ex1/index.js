var express = require('express');
const multer = require('multer');
// var fileUpload = require('express-fileupload')
const upload = multer({ dest: 'uploads/' })
let latestProfile='';
var app = express();
app.set("view engine", "ejs")
app.use(express.json());
app.use("/uploads", express.static('./uploads'));
app.use('/home', express.static('./index.html'));
// app.use(fileUpload());
app.get("/", function (req, res) {
    return res.send("Welcome to my home page")
})
app.get("/profile", function (req, res) {
    console.log("latestProfile: ", latestProfile);
    
    res.render("profile.ejs", {latestProfile});
})
app.post('/upload', upload.single('profile_img'), function (req, res) {
    const { body, params, query, file, files } = req;
    console.log("body :", body);
    console.log("params :", params);
    console.log("query :", query);
    console.log("file :", file);
    latestProfile = file.filename;
    console.log("files :", files);
    // console.log("req: ", req);
    
    console.log("file.buffer :", file.buffer);
    console.log("================================");
    // res.write("<a href='http://localhost:5005/profile'> View Profile</a>");
    let msg = `     
                    </h3>Profile uploaded successfully</h3>
                    <h3><a href='http://localhost:5005/profile'> View Profile</a></h3>
            `
    return res.send(msg)  
})

app.listen(5005, function (err, res) {
    if (err) {
        console.log("Error while server startup");
        throw err;
    }
    if (!err) {
        console.log("Server started successfully and running on port: 5005");
    }
});