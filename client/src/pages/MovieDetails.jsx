import React, {useEffect, useState} from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

export default function MovieDetails(){
  const {id} = useParams();
  const [movie,setMovie] = useState(null);
  const [shows,setShows] = useState([]);
  const [reviews,setReviews] = useState([]);

  useEffect(()=>{
    API.get(`/movies/${id}`).then(r=> setMovie(r.data)).catch(console.error);
    API.get('/shows', { params: { movieId: id }}).then(r=> setShows(r.data)).catch(console.error);
    API.get(`/reviews/movie/${id}`).then(r=> setReviews(r.data)).catch(console.error);
  },[id]);

  if(!movie) return <div>Loading...</div>;
  return (
    <div>
      <div className="flex gap-4">
        <img src={movie.poster} alt={movie.title} className="w-64"/>
        <div>
          <h1 className="text-2xl">{movie.title}</h1>
          <p>{movie.description}</p>
          <h3 className="mt-4">Shows</h3>
          <div>
            {shows.map(s=> (
              <div key={s._id} className="p-2 border my-2">
                <div>{new Date(s.date).toLocaleString()} - {s.theatre.name} - Screen {s.screenNumber} - ₹{s.price}</div>
                <Link to={`/book/${s._id}`} className="text-white bg-blue-600 px-2 py-1 rounded">Book Ticket</Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl">Reviews</h2>
        {reviews.map(r=> (
          <div key={r._id} className="border p-2 my-2">
            <strong>{r.user?.name}</strong> - {r.rating}/5
            <p>{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
