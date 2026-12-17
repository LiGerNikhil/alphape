import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Icon } from './Art.jsx';
import { site, tel, wa, mapsUrl } from '../data/site.js';

const links = [
  ['/', 'Home'],
  ['/loans', 'Loans'],
  ['/careers', 'Careers'],
  ['/hr', 'HR Desk'],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    if (window.matchMedia('(max-width: 899px)').matches) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 10);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <div className="container nav-in">
        <Link to="/" className="brand" aria-label="Alpha-pe Solutions home">
          <img src="/logo.png" alt="Alpha-pe Solutions" width="140" height="70" />
        </Link>
        <nav className={`menu ${open ? 'open' : ''}`}>
          {links.map(([to, t]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'on' : '')}>{t}</NavLink>
          ))}
          <a className="btn btn-p menu-cta" href={tel(site.hr[0].phone)}><Icon n="phone" size={18} /> Call HR</a>
        </nav>
        <button className={`burger ${open ? 'open' : ''}`} type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        {open && <button className="nav-backdrop" type="button" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      </div>
    </header>
  );
}

export function MobileDock() {
  const h = site.hr[0];
  return (
    <div className="dock glass" role="navigation" aria-label="Quick actions">
      <Link to="/"><Icon n="home" size={20} />Home</Link>
      <a href={tel(h.phone)}><Icon n="phone" size={20} />Call HR</a>
      <a href={wa(h.phone, 'Hello, I want to enquire about a job at Alpha-pe Solutions.')} target="_blank" rel="noreferrer"><Icon n="chat" size={20} />WhatsApp</a>
      <Link to="/careers"><Icon n="briefcase" size={20} />Jobs</Link>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="brand light"><img src="/logo.png" alt="Alpha-pe Solutions" width="140" height="70" /></div>
            <p>Personal Loan and Overdraft assistance with simple paperwork, guided support and a team that is growing.</p>
          </div>
          <div>
            <h4>Explore</h4>
            {links.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}
          </div>
          <div>
            <h4>HR &amp; Careers</h4>
            {site.hr.map((h) => <a key={h.name} href={tel(h.phone)}><Icon n="phone" size={15} /> HR {h.name}: {h.display}</a>)}
            <a href={`mailto:${site.email}`}><Icon n="mail" size={15} /> {site.email}</a>
            <a href={mapsUrl} target="_blank" rel="noreferrer"><Icon n="pin" size={15} /> {site.address}</a>
          </div>
        </div>
        <p className="legal">
          © {new Date().getFullYear()} {site.name}. All rights reserved. Loan approval, interest rates and terms are at the
          sole discretion of the lending partners. Figures shown are indicative only.
        </p>
      </div>
    </footer>
  );
}
