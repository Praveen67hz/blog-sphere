const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const verifyToken = require("../middleware/authmiddleware");

const router = express.Router();

router.post("/signup", async(req,res) => {
    try{
      const{name,email,password,role} = req.body;
      const existingUser = await User.findOne({email: email.toLowerCase() });
      
      if(existingUser) return res.status(400).json({message: "User already exits"});

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({
        name,
        email,
        password: hashedPassword,
        isAdmin: role === "admin"
      });

      await newUser.save();
      res.status(201).json({message: "User registered successfully"});
    }
    catch(err) {
       res.status(500).json({message: "Registration failed",error:err.message});
    }
});

module.exports = router;