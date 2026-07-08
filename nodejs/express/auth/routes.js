var express = require('express');
var router = express.Router();
var tokens = [];
const auth = (req, res, next)=>{
    const { headers } = req;
    console.log("headers: ", headers);
    let token = headers.token;
    console.log("All Tokesn: ", tokens);
    console.log(tokens.includes(token));
    if(tokens.includes(token-0))
        next();
    else
        return res.status(400).send("insufficiant previlliges")
}
router.get("/", function (req, res) {
    res.send("Welcome to my home page.")
})
router.get("/aboutus", function (req, res) {
    res.send("This is about us page.")
})
router.get("/contactus", function (req, res) {
    res.send("This is contact us page.")
})
router.get("/services", function (req, res) {
    res.send("This is servicess page.")
})
router.post("/login", function (req, res) {
    const { body, params, query, file, files, headers } = req;
    console.log("body: ", body);
    console.log("params: ", params);
    console.log("query: ", query);
    console.log("file: ", file);
    console.log("files: ", files);
    console.log("headers: ", headers);
    let token = Math.round(Math.random() * 1000000);
    // console.log();
    tokens.push(token);
    res.send({ status: "success", token, message: "Login is completed successfully" });
})
router.get("/secured1", auth, function (req, res) {
    res.send("This is secured1 page.")
})
router.get("/secured2", auth, function (req, res) {
    res.send("This is secured2 page.")
})
router.post("/logout", auth, function (req, res) {
    const { headers } = req;
    let token = headers.token - 0;
    tokens = tokens.filter(ct => ct != token);
    res.send("logout is completed successfully.")
})

module.exports = router;