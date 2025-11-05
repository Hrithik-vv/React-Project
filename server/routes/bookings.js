const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Show = require('../models/show')
const auth = require('../middleware/auth');

// create booking (assumes seats are locked for user)
router.post('/', auth, async (req,res)=>{
  const {showId, seats, paymentStatus='paid'} = req.body;
  const show = await Show.findById(showId);
  if(!show) return res.status(404).json({msg:'Show not found'});

  // validate seats are locked by this user
  const userId = req.user._id.toString();
  for(const s of seats) {
    const lock = show.lockedBy.get(s);
    if(!lock || lock.userId !== userId) return res.status(400).json({msg:`Seat ${s} not locked by user`});
  }

  // mark seats booked
  for(const s of seats) {
    show.seats.set(s,'booked');
    show.lockedBy.delete(s);
  }
  await show.save();

  const totalPrice = seats.length * show.price;
  const booking = new Booking({
    user: req.user._id,
    show: show._id,
    seats, totalPrice, paymentStatus
  });
  await booking.save();

  // optionally send email here

  res.json(booking);
});

// get user's bookings
router.get('/my', auth, async (req,res)=>{
  const bookings = await Booking.find({user: req.user._id}).populate({path:'show', populate:'movie theatre'});
  res.json(bookings);
});

module.exports = router;
