import React from 'react';
import { Link } from 'react-router-dom';

export default function MovieCard({movie}){
  return (
    <div className="border p-2 rounded shadow">
      <img src={movie.poster} alt={movie.title} className="w-full h-60 object-cover"/>
      <h3 className="mt-2 font-bold">{movie.title}</h3>
      <p className="text-sm">{movie.genre?.join(', ')}</p>
      <Link to={`/movie/${movie._id}`} className="text-blue-600">Details</Link>
    </div>
  );
}
