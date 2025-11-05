import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import MovieCard from '../components/MovieCard';

export default function Home(){
	const [movies, setMovies] = useState([]);
	const [query, setQuery] = useState('');

	useEffect(()=>{
		API.get('/movies').then(res=> setMovies(res.data)).catch(()=>{});
	},[]);

	const featured = movies.slice(0,6).filter(m => m.title.toLowerCase().includes(query.toLowerCase()));

	return (
		<div>
			<section className="hero">
				<div className="hero-inner container">
					<div>
						<h1 className="hero-title">MovieVerse — Find your next favorite film</h1>
						<p className="hero-sub">Browse, discover and book seats at the best theatres near you.</p>

						<div className="hero-actions">
							<input className="search-input" placeholder="Search movies..." value={query} onChange={e=>setQuery(e.target.value)} />
							<Link to="/movies" className="btn">Browse all movies</Link>
						</div>
					</div>
					<div className="hero-illustration card">
						<h3 className="mb-2">Featured</h3>
						{featured.length ? (
							<div className="grid grid-cols-3 gap-4">
								{featured.map(m => <MovieCard key={m._id} movie={m} />)}
							</div>
						) : (
							<p>No movies available yet.</p>
						)}
					</div>
				</div>
			</section>

			<section className="container p-4">
				<h2 className="text-xl mb-4">Popular picks</h2>
				<div className="grid grid-cols-3 gap-4">
					{movies.slice(0,9).map(m => <MovieCard key={m._id} movie={m} />)}
				</div>
			</section>
		</div>
	);
}
