const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const auth = require('../middleware/auth');

router.post('/', auth, async (req,res)=>{
  const {movieId, rating, comment} = req.body;
  const review = new Review({user:req.user._id, movie: movieId, rating, comment});
  await review.save();
  res.json(review);
});

router.get('/movie/:movieId', async (req,res)=>{
  const reviews = await Review.find({movie: req.params.movieId}).populate('user','name');
  res.json(reviews);
});

module.exports = router;
