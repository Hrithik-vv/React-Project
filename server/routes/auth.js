const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User');

// register
router.post('/register', async (req,res)=>{
  const {name,email,password} = req.body;
  try {
    let user = await User.findOne({email});
    if(user) return res.status(400).json({msg:'User exists'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    user = new User({name,email,password:hash});
    await user.save();
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});
    res.json({token, user: {id:user._id, name:user.name, email:user.email, role:user.role}});
  } catch(e){ res.status(500).json({msg:'Server error'}) }
});

// login
router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  try {
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({msg:'Invalid credentials'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});
    res.json({token, user: {id:user._id, name:user.name, email:user.email, role:user.role}});
  } catch(e){ res.status(500).json({msg:'Server error'}) }
});

module.exports = router;
