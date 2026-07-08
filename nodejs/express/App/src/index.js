require("dotenv").config(); // Move this to the very top
const express = require('express');
const mongoose = require('mongoose');
const { User } = require("./model/User.mjs");

const app = express();
app.use(express.json());

// Check if MONGO_URL exists before connecting
if (!process.env.MONGO_URL) {
    console.error("Missing MONGO_URL in .env file");
    process.exit(1);
}

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("Successfully connected to MongoDB"))
    .catch((err) => {
        console.log("*************ERROR***************");
        console.error(err.message);
    });

app.get("/", (req, res) => {
    res.send("Welcome from home");
});

app.post('/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).send(user);
  } catch (error) {
    res.status(400).send(error);
  }
});

// app.post('/users',(req,res)=>{
//     res.send("Hello")
// })

app.get('/users', async (req, res) => {
  const users = await User.find({});
  res.send(users);
});

// Get one user by ID
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).send();
  res.send(user);
});

const PORT = process.env.PORT || 3000;

// Note: app.listen callback doesn't take 'err' as an argument!
const server = app.listen(PORT, () => {
    console.log("App listening at port", PORT);
});

// Correct way to handle server startup errors
server.on('error', (err) => {
    console.log("Server failed to start:", err.message);
});