const express = require('express');
const router = express.Router();
const Show = require('../models/show');
const Theatre = require('../models/Theatre');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const mongoose = require('mongoose');

// create show (admin)
router.post('/', auth, roles('admin'), async (req,res)=>{
  // req.body: movie, theatre, screenNumber, date, price
  // initialize seats map from theatre screen rows x cols
  const {movie, theatre, screenNumber, date, price} = req.body;
  const th = await Theatre.findById(theatre);
  if(!th) return res.status(400).json({msg:'Theatre not found'});
  const screen = th.screens.find(s=>s.screenNumber===screenNumber);
  if(!screen) return res.status(400).json({msg:'Screen not found'});
  const seats = new Map();
  const lockedBy = new Map();
  // generate seat ids e.g., A1.. based on rows, cols
  for(let r=0;r<screen.rows;r++){
    const rowLetter = String.fromCharCode(65 + r); // A, B, C...
    for(let c=1;c<=screen.cols;c++){
      seats.set(`${rowLetter}${c}`,'available');
    }
  }
  const show = new Show({
    movie, theatre, screenNumber, date, price, seats: Object.fromEntries(seats), lockedBy: {}
  });
  await show.save();
  res.json(show);
});

// get shows for movie or theatre/date
router.get('/', async (req,res)=>{
  const {movieId, theatreId, date} = req.query;
  const q = {};
  if(movieId) q.movie = movieId;
  if(theatreId) q.theatre = theatreId;
  if(date) {
    const d = new Date(date);
    const start = new Date(d.setHours(0,0,0,0));
    const end = new Date(d.setHours(23,59,59,999));
    q.date = {$gte:start, $lte:end};
  }
  const shows = await Show.find(q).populate('movie theatre');
  res.json(shows);
});

// lock seats (for booking flow) - simple lock with expiry
router.post('/:id/lock', auth, async (req,res)=>{
  const showId = req.params.id;
  const {seats} = req.body; // array
  const userId = req.user._id.toString();
  const lockExpiryMs = 5*60*1000; // 5 minutes

  const show = await Show.findById(showId);
  if(!show) return res.status(404).json({msg:'Show not found'});

  // remove expired locks
  const now = new Date();
  (show.lockedBy || new Map()).forEach((val, key) => {
    if(new Date(val.expiresAt) < now) {
      // free the seat
      show.seats.set(key, 'available');
      show.lockedBy.delete(key);
    }
  });

  // try lock requested seats
  for(const s of seats) {
    const state = show.seats.get(s);
    if(state === 'booked' || state === 'locked') {
      return res.status(400).json({msg:`Seat ${s} not available`});
    }
  }

  for(const s of seats) {
    show.seats.set(s,'locked');
    show.lockedBy.set(s, {userId, expiresAt: new Date(Date.now()+lockExpiryMs)});
  }

  await show.save();
  res.json({msg:'Locked', expiresIn: lockExpiryMs});
});

// unlock seats (manual or after timeout)
router.post('/:id/unlock', auth, async (req,res)=>{
  const show = await Show.findById(req.params.id);
  const {seats} = req.body;
  const userId = req.user._id.toString();
  for(const s of seats) {
    const lock = show.lockedBy.get(s);
    if(lock && lock.userId === userId) {
      show.lockedBy.delete(s);
      show.seats.set(s,'available');
    }
  }
  await show.save();
  res.json({msg:'Unlocked'});
});

module.exports = router;
