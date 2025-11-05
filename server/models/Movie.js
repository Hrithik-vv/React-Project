const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: String,
  description: String,
  genre: [String],
  poster: String,
  trailerUrl: String,
  releaseDate: Date,
  tmdbId: Number // optional
});

module.exports = mongoose.model('Movie', MovieSchema);
