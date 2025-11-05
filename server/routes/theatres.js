const express = require('express');
const router = express.Router();
const Theatre = require('../models/Theatre');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');

router.post('/', auth, roles('admin'), async (req,res)=>{
  const theatre = new Theatre(req.body);
  await theatre.save();
  res.json(theatre);
});

router.get('/', async (req,res)=>{
  const theatres = await Theatre.find();
  res.json(theatres);
});

module.exports = router;
