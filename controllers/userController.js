const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const generateToken = require("../utils/generateToken");

exports.createUser = async (req,res)=>{
    const user = new User(req.body);
    const savedUser = await user.save();
    res.json(savedUser);
};

exports.getUsers = async (req,res)=>{
    const users = await User.find();
    res.json(users);
};

exports.getUserById = async (req,res)=>{
    const user = await User.findById(req.params.id);
    res.json(user);
};

exports.updateUser = async (req,res)=>{
    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(updatedUser);
};

exports.deleteUser = async (req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.send("User deleted");
};

exports.register = async (req,res)=>{
    try{

        console.log("BODY:", req.body);

        const {name,email,password} = req.body;

        const hashedPassword = await bcrypt.hash(password,10);

        const user = new User({
            name,
            email,
            password:hashedPassword
        });

        const savedUser = await user.save();

        console.log("SAVED USER:", savedUser);

        res.json({message:"User registered"});

    }
    catch(err){
        console.log("ERROR:", err);
        res.status(500).json(err);
    }
};

exports.login = async (req,res)=>{
    try{

        const {email,password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(401).json({message:"Invalid password"});
        }

        const token = generateToken(user);

        res.json({
            message:"Login successful",
            token
        });

    }
    catch(err){
        res.status(500).json(err);
    }
};