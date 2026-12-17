import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Art.jsx';
import { site, tel, wa } from '../data/site.js';

export function Reveal({ as: T = 'div', delay = 0, className = '', children, ...p }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <T ref={ref} className={`rv ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...p}>
      {children}
    </T>
  );
}

export const Head = ({ tag, title, text, light }) => (
  <Reveal className={`head ${light ? 'light' : ''}`}>
    {tag && <span className="chip">{tag}</span>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </Reveal>
);

export function JobCard({ job, delay = 0 }) {
  return (
    <Reveal delay={delay} className="glass job">
      <div className="job-top">
        <span className="ico"><Icon n={job.icon} /></span>
        <span className="tagline">{job.category}</span>
      </div>
      <h3>{job.title}</h3>
      <p>{job.summary}</p>
      <ul className="meta">
        <li><Icon n="briefcase" size={16} /> {job.exp}</li>
        <li><Icon n="pin" size={16} /> {job.location}</li>
      </ul>
      <Link to={`/careers/${job.slug}`} className="btn btn-p full">View &amp; Apply <Icon n="arrow" size={18} /></Link>
    </Reveal>
  );
}

export function HRCards({ subject = 'Job enquiry' }) {
  return (
    <div className="grid g2">
      {site.hr.map((h, i) => (
        <Reveal key={h.name} delay={i * 120} className="glass hr">
          <span className="ico big"><Icon n="users" size={28} /></span>
          <small className="over">{h.role}</small>
          <h3>HR {h.name}</h3>
          <a className="hr-num" href={tel(h.phone)}>{h.display}</a>
          <div className="btn-row">
            <a className="btn btn-p" href={tel(h.phone)}><Icon n="phone" size={18} /> Call</a>
            <a className="btn btn-wa" target="_blank" rel="noreferrer"
              href={wa(h.phone, `Hello ${h.name}, I want to enquire about a job at Alpha-pe Solutions. (${subject})`)}>
              <Icon n="chat" size={18} /> WhatsApp
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
