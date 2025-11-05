import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar(){
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const [q, setQ] = useState('');

  const logout = ()=> {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  const onSearch = (e) => {
    e.preventDefault();
    if(q.trim()) navigate(`/movies?q=${encodeURIComponent(q.trim())}`);
    else navigate('/movies');
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" onClick={()=>navigate('/') }>
          <img src="/img/ChatGPT Image Nov 5, 2025, 11_37_11 AM.png" alt="MovieVerse" className="logo" />
         
        </div>

        <form onSubmit={onSearch} className="header-search">
          <input placeholder="Search movies, e.g. Inception" value={q} onChange={e=>setQ(e.target.value)} />
          <button className="btn" type="submit">Search</button>
        </form>

        <nav className="nav-links">
          <Link to="/movies">Movies</Link>
          {user ? (
            <>
              <Link to="/mybookings">My Bookings</Link>
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <button onClick={logout} className="link-button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
