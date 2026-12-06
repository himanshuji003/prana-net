const User = require("../models/User");
const validate = require("../utils/validation")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const redisClient = require("../config/redis")
// Create user
exports.createUser = async (req, res) => {
  try {
    const allowedKeys = ["name", "email", "role", "department"];
    const incomingKeys = Object.keys(req.body || {});
    const unexpectedKeys = incomingKeys.filter(
      (key) => !allowedKeys.includes(key),
    );

    if (unexpectedKeys.length > 0) {
      return res.status(400).json({
        error: `Unexpected fields: ${unexpectedKeys.join(", ")}`,
      });
    }

    const { name, email, role, department } = req.body || {};

    if (typeof name !== "string" || name.trim().length < 2) {
      return res
        .status(400)
        .json({ error: "Name must be a string with at least 2 characters." });
    }

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return res.status(400).json({ error: "A valid email is required." });
    }

    if (department !== undefined && typeof department !== "string") {
      return res
        .status(400)
        .json({ error: "Department must be a string when provided." });
    }

    if (
      role !== undefined &&
      !["citizen", "officer", "official"].includes(role)
    ) {
      return res.status(400).json({
        error: "Role must be one of: citizen, officer, official.",
      });
    }

    const sanitizedUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: role || "citizen",
      ...(department ? { department: department.trim() } : {}),
    };

    const user = await User.create(sanitizedUser);
    res.json(user);
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({ error: "Email already exists." });
    }
    res.status(500).json({ error: err.message });
  }
};

// Get all users
exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.register = async (req,res)=>{
  try{
    validate(req.body);
    const {name,email,role,password} = req.body;
    req.body.password = await bcrypt.hash(password,10);

    const user = await User.create(req.body);
    res.status(201).json({message:"User created successfully"})
  }
  catch(err){
    res.status(500).json({ error: err.message });
  }
}

exports.login = async(req,res)=>{
  try{
    const {email,password} = req.body;

    if(!email){
          throw new Error("Invalid Email ID");
    }

    if(!password){
          throw new Error("Invalid Password");
    }

    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({error:"User not found"})
    }
    
    const isMatch = await bcrypt.compare(password,user.password);

    if(!isMatch){
        return res.status(401).json({error:"Invalid credentials"})
    }
    const token = jwt.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});
    res.cookie("token",token,{maxAge:60*60*1000});
    res.status(200).json({message:"Login successful"});
    
  }
  catch(err){
    res.status(500).json({ error: err.message });
  }
}

exports.logout = async(req,res)=>{
  try{
    const {token} = req.cookies;
    const payload = jwt.decode(token);
    
    await redisClient.set(`token:${token}`,payload.exp);
     res.cookie("token",null,{expires:new Date(Date.now())});
     res.send("Logged out successfully");
  }
  catch(err){
      res.status(503).send("Error"+err);
  }
}



