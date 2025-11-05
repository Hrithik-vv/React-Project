const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const axios = require('axios');

// create (admin)
router.post('/', auth, roles('admin'), async (req,res)=>{
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.json(movie);
  } catch(e){ res.status(500).json({msg:'err'}) }
});

// list
router.get('/', async (req,res)=>{
  // simple search & filter
  const {q, genre, year, page=1, limit=20} = req.query;
  const filter = {};
  if(q) filter.title = {$regex: q, $options:'i'};
  if(genre) filter.genre = genre;
  if(year) filter.releaseDate = {$gte: new Date(`${year}-01-01`), $lte: new Date(`${year}-12-31`)};
  const movies = await Movie.find(filter).skip((page-1)*limit).limit(Number(limit));
  res.json(movies);
});

// get by id (with reviews avg)
router.get('/:id', async (req,res)=>{
  const movie = await Movie.findById(req.params.id);
  if(!movie) return res.status(404).json({msg:'Not found'});
  res.json(movie);
});

// optionally: fetch trending from TMDb
router.get('/tmdb/trending', async (req,res)=>{
  if(!process.env.TMDB_API_KEY) return res.status(400).json({msg:'TMDb key missing'});
  const resp = await axios.get(`https://api.themoviedb.org/3/trending/movie/week?api_key=${process.env.TMDB_API_KEY}`);
  res.json(resp.data);
});

module.exports = router;
