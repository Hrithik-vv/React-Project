import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="brand-footer">🎬 <span className="brand-name">MovieVerse</span></div>
          <p className="muted">© {new Date().getFullYear()} MovieVerse. All rights reserved.</p>
        </div>

        <div className="footer-links">
          <Link to="/movies">Movies</Link>
          <Link to="/mybookings">My Bookings</Link>
          <Link to="/admin">Admin</Link>
        </div>

        <div className="footer-contact">
          <p className="muted">Contact: <a href="mailto:support@movieverse.app">support@movieverse.app</a></p>
        </div>
      </div>
    </footer>
  );
}
