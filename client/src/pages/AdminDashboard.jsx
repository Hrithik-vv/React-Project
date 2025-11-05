import React, { useState, useEffect } from 'react';
import API from '../services/api';

export default function AdminDashboard() {
  const [tab, setTab] = useState('movies');

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="flex gap-4 mb-4">
        <button onClick={() => setTab('movies')} className={`px-4 py-2 ${tab==='movies'?'bg-blue-600 text-white':'bg-gray-200'}`}>Movies</button>
        <button onClick={() => setTab('theatres')} className={`px-4 py-2 ${tab==='theatres'?'bg-blue-600 text-white':'bg-gray-200'}`}>Theatres</button>
        <button onClick={() => setTab('shows')} className={`px-4 py-2 ${tab==='shows'?'bg-blue-600 text-white':'bg-gray-200'}`}>Shows</button>
      </div>

      {tab === 'movies' && <MoviesAdmin />}
      {tab === 'theatres' && <TheatresAdmin />}
      {tab === 'shows' && <ShowsAdmin />}
    </div>
  );
}

function MoviesAdmin() {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', genre: '', poster: '', releaseDate: '' });

  useEffect(() => {
    API.get('/movies').then(r => setMovies(r.data));
  }, []);

  const submit = async e => {
    e.preventDefault();
    await API.post('/movies', { ...form, genre: form.genre.split(',').map(g => g.trim()) });
    alert('Movie added');
    const updated = await API.get('/movies');
    setMovies(updated.data);
  };

  return (
    <div>
      <h2 className="text-xl mb-2">Add Movie</h2>
      <form onSubmit={submit} className="grid grid-cols-2 gap-2 max-w-lg">
        {Object.keys(form).map(k => (
          <input key={k} className="border p-2" placeholder={k} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
        ))}
        <button className="bg-green-600 text-white p-2 col-span-2">Add Movie</button>
      </form>

      <h2 className="text-xl mt-6 mb-2">All Movies</h2>
      <ul>{movies.map(m => <li key={m._id}>{m.title}</li>)}</ul>
    </div>
  );
}

function TheatresAdmin() {
  const [theatres, setTheatres] = useState([]);
  const [form, setForm] = useState({ name: '', location: '', screenNumber: 1, rows: 5, cols: 8 });

  useEffect(() => {
    API.get('/theatres').then(r => setTheatres(r.data));
  }, []);

  const submit = async e => {
    e.preventDefault();
    const newTheatre = {
      name: form.name,
      location: form.location,
      screens: [{ screenNumber: Number(form.screenNumber), rows: Number(form.rows), cols: Number(form.cols) }]
    };
    await API.post('/theatres', newTheatre);
    alert('Theatre added');
    const updated = await API.get('/theatres');
    setTheatres(updated.data);
  };

  return (
    <div>
      <h2 className="text-xl mb-2">Add Theatre</h2>
      <form onSubmit={submit} className="grid grid-cols-2 gap-2 max-w-lg">
        {['name','location','screenNumber','rows','cols'].map(k => (
          <input key={k} className="border p-2" placeholder={k} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
        ))}
        <button className="bg-green-600 text-white p-2 col-span-2">Add Theatre</button>
      </form>

      <h2 className="text-xl mt-6 mb-2">All Theatres</h2>
      <ul>{theatres.map(t => <li key={t._id}>{t.name} - {t.location}</li>)}</ul>
    </div>
  );
}

function ShowsAdmin() {
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [form, setForm] = useState({ movie: '', theatre: '', screenNumber: 1, date: '', price: 150 });

  useEffect(() => {
    API.get('/movies').then(r => setMovies(r.data));
    API.get('/theatres').then(r => setTheatres(r.data));
  }, []);

  const submit = async e => {
    e.preventDefault();
    await API.post('/shows', form);
    alert('Show created');
  };

  return (
    <div>
      <h2 className="text-xl mb-2">Create Show</h2>
      <form onSubmit={submit} className="grid grid-cols-2 gap-2 max-w-lg">
        <select value={form.movie} onChange={e => setForm({ ...form, movie: e.target.value })} className="border p-2">
          <option value="">Select Movie</option>
          {movies.map(m => <option key={m._id} value={m._id}>{m.title}</option>)}
        </select>
        <select value={form.theatre} onChange={e => setForm({ ...form, theatre: e.target.value })} className="border p-2">
          <option value="">Select Theatre</option>
          {theatres.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
        </select>
        <input type="number" placeholder="Screen Number" value={form.screenNumber} onChange={e=>setForm({...form,screenNumber:e.target.value})} className="border p-2" />
        <input type="datetime-local" placeholder="Date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} className="border p-2" />
        <input type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} className="border p-2" />
        <button className="bg-green-600 text-white p-2 col-span-2">Create Show</button>
      </form>
    </div>
  );
}
