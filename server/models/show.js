const mongoose = require('mongoose');

const ShowSchema = new mongoose.Schema({
  movie: {type: mongoose.Schema.Types.ObjectId, ref:'Movie', required:true},
  theatre: {type: mongoose.Schema.Types.ObjectId, ref:'Theatre', required:true},
  screenNumber: Number,
  date: Date, // date+time as single Date
  price: Number,
  seats: {
    // store seat states as map: "A1": "available" | "locked" | "booked"
    type: Map,
    of: String
  },
  lockedBy: {
    // optional: track locks with expiry
    type: Map,
    of: new mongoose.Schema({
      userId: String,
      expiresAt: Date
    }, {_id:false})
  }
});

module.exports = mongoose.model('Show', ShowSchema);
