const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const router = express.Router();

const auth = require('../middleware/auth');
const Booking = require('../models/Booking');
const Show = require('../models/show');

const razor = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create order
router.post('/order', auth, async (req, res) => {
  const { amount } = req.body;
  const options = {
    amount: amount * 100, // in paise
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
  };
  const order = await razor.orders.create(options);
  res.json(order);
});

// Verify payment and confirm booking
router.post('/verify', auth, async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, showId, seats } = req.body;
  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSign = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
                             .update(sign.toString())
                             .digest("hex");

  if (razorpay_signature === expectedSign) {
    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ msg: "Show not found" });

    const userId = req.user._id.toString();
    for (const s of seats) {
      const lock = show.lockedBy.get(s);
      if (!lock || lock.userId !== userId) return res.status(400).json({ msg: `Seat ${s} not locked by you` });
      show.seats.set(s, "booked");
      show.lockedBy.delete(s);
    }
    await show.save();

    const booking = new Booking({
      user: req.user._id,
      show: showId,
      seats,
      totalPrice: seats.length * show.price,
      paymentStatus: "paid",
    });
    await booking.save();

    res.json({ success: true, booking });
  } else {
    res.status(400).json({ msg: "Invalid signature" });
  }
});

module.exports = router;
