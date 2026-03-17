require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const User = require("./models/user");
const connectDB = require("./config/db");
const userRoutes = require("./routes/users");

const app = express();

app.use(express.json());

connectDB();

app.use("/api/v1/users", userRoutes);

app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).json({
        message:"Something went wrong"
    });
});

app.post("/users", async (req,res)=>{
    try{
        const user = new User(req.body);
        const savedUser = await user.save();
        res.json(savedUser);
    }
    catch(err){
        res.status(500).json(err);
    }
});

app.get("/users", async (req,res)=>{
    const users = await User.find();
    res.json(users);
});

app.put("/users/:id", async (req,res)=>{
    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(updatedUser);
});

app.get("/users/:id", async (req,res)=>{
    try{
        const user = await User.findById(req.params.id);

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        res.json(user);
    }
    catch(err){
        res.status(500).json(err);
    }
});

app.get("/search", async (req,res)=>{
    try{
        const name = req.query.name;

        const users = await User.find({
            name: { $regex: name, $options: "i" }
        });

        res.json(users);
    }
    catch(err){
        res.status(500).json(err);
    }
});

app.get("/", (req,res)=>{
    res.send("API running");
});

app.listen(process.env.PORT, ()=>{
    console.log(`Server running on port ${process.env.PORT}`);
});