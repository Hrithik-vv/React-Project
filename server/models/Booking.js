const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref:'User'},
  show: {type: mongoose.Schema.Types.ObjectId, ref:'Show'},
  seats: [String],
  totalPrice: Number,
  paymentStatus: {type:String, enum:['pending','paid','failed'], default:'pending'},
  createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('Booking', BookingSchema);
