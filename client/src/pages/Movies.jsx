import React, {useEffect, useState} from 'react';
import API from '../services/api';
import MovieCard from '../components/MovieCard';

export default function Movies(){
  const [movies,setMovies] = useState([]);
  useEffect(()=> {
    API.get('/movies').then(res=> setMovies(res.data)).catch(console.error);
  },[]);
  return (
    <div>
      <h1 className="text-2xl mb-4">All Movies</h1>
      <div className="grid grid-cols-3 gap-4">
        {movies.map(m=> <MovieCard key={m._id} movie={m} />)}
      </div>
    </div>
  );
}
