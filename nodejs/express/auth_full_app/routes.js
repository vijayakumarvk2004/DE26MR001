var express = require('express');
var router = express.Router();
var tokens = [];
const auth = (req, res, next)=>{
    const { headers, cookies, session } = req;
    console.log("session: ", session);
    console.log("cookies: ", cookies);
    console.log("headers: ", headers);
    
    
    if (session.token)
        next()
    else
        // return res.status(400).send("insufficiant previlliges")
        res.render("insufficiant", {req, res})
}
// Home page
router.get("/", function (req, res) {
    res.render("home", {req, res});
})
// about us page
router.get("/aboutus", function (req, res) {
    res.render("aboutus", {req, res});
})
// Contact us page
router.get("/contactus", function (req, res) {
    res.render("contactus", {req, res});
})

router.get("/login", function (req, res) {
    res.render("login", {req, res});
})

// Login Page 
router.post("/login", function (req, res) {
    const { body, params, query, file, files, headers, cookies, session } = req;
    console.log("body: ", body);
    console.log("params: ", params);
    console.log("query: ", query);
    console.log("file: ", file);
    console.log("files: ", files);
    console.log("headers: ", headers);
    console.log("cookies: ", cookies);
    console.log("session: ", session);
    let token = Math.round(Math.random() * 1000000);
    res.cookie("token", token);
    session.token = token;
    // res.send({ status: "success", token, message: "Login is completed successfully" });
    res.render("home", {req, res, session})
})
// Secured page
router.get("/operations", auth, function (req, res) {
    res.render("operations", {req, res});
})

// Secured Page
router.get("/services", auth, function (req, res) {
    res.render("services", {req, res});
})

router.get("/blogs", auth, function (req, res) {
    res.render("blogs", {req, res});
})
// auth,
router.get("/logout", auth, function (req, res) {
    const { headers, cookies, session } = req;
    
    res.cookie("token", 0);
    delete session.token;
    res.clearCookie("token");
    res.clearCookie("connect.sid");

    console.log("cookies: ", cookies);
    // cookies.set('token', {maxAge: 0});
    // cookies.set('connect.sid', {maxAge: 0});
    res.render("logout", {req, res});
})


module.exports = router;
