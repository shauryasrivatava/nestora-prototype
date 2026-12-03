import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import Brand from './Brand';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="shell navbar__inner">
        <Brand />
        <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/build" onClick={() => setOpen(false)}>Build a package</NavLink>
          <NavLink to="/dashboard" onClick={() => setOpen(false)}>My lifestyle</NavLink>
          <Link to="/build" className="btn btn--primary btn--small" onClick={() => setOpen(false)}>
            Start building <ArrowRight size={16} />
          </Link>
        </nav>
        <button className="navbar__toggle" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
