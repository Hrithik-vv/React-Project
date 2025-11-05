const mongoose = require('mongoose');

const TheatreSchema = new mongoose.Schema({
  name: String,
  location: String,
  screens: [{
    screenNumber: Number,
    rows: Number,
    cols: Number,
    // optional seat map override
  }]
});

module.exports = mongoose.model('Theatre', TheatreSchema);
