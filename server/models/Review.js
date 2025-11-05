const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref:'User'},
  movie: {type: mongoose.Schema.Types.ObjectId, ref:'Movie'},
  rating: {type:Number, min:1, max:5},
  comment: String,
  createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('Review', ReviewSchema);
