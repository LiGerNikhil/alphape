import { useState } from 'react';
import { Icon } from '../components/Art.jsx';
import { Reveal, Head, HRCards } from '../components/Bits.jsx';
import { jobs } from '../data/jobs.js';
import { site, wa, mailto } from '../data/site.js';

export default function HRDesk() {
  const [f, setF] = useState({ name: '', phone: '', role: jobs[0].title, exp: '', note: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const text = `Hello, I am ${f.name || '[Your name]'} (${f.phone || '[mobile]'}). I want to apply for ${f.role}. Experience: ${f.exp || 'Fresher'}. ${f.note}`.trim();
  const ok = f.name.trim() && f.phone.trim();
  const guard = (e) => { if (!ok) { e.preventDefault(); alert('Please enter your name and mobile number first.'); } };
  return (
    <>
      <section className="page-hero tight">
        <div className="container">
          <span className="chip"><Icon n="users" size={14} /> HR Desk</span>
          <h1>Start your job <em>enquiry</em></h1>
          <p className="lead">Talk to either of our HR executives. Fill the quick form and send your enquiry to both on WhatsApp or by email.</p>
        </div>
      </section>

      <section className="sec tight"><div className="container"><HRCards subject="HR Desk" /></div></section>

      <section className="sec">
        <div className="container two">
          <Reveal className="glass form">
            <h3>Quick enquiry form</h3>
            <input placeholder="Your full name" value={f.name} onChange={set('name')} />
            <input type="tel" inputMode="numeric" placeholder="Mobile number" value={f.phone} onChange={set('phone')} />
            <select value={f.role} onChange={set('role')}>{jobs.map((j) => <option key={j.slug}>{j.title}</option>)}</select>
            <input placeholder="Experience (e.g. Fresher, 2 years)" value={f.exp} onChange={set('exp')} />
            <textarea rows="3" placeholder="Anything else? (optional)" value={f.note} onChange={set('note')} />
            <div className="stack-sm">
              {site.hr.map((h) => (
                <a key={h.name} onClick={guard} target="_blank" rel="noreferrer" className="btn btn-wa full" href={wa(h.phone, text)}>
                  <Icon n="chat" size={18} /> Send to HR {h.name}
                </a>
              ))}
              <a onClick={guard} className="btn btn-p full" href={mailto(`Job enquiry - ${f.role}`, text)}><Icon n="mail" size={18} /> Send by email</a>
            </div>
          </Reveal>
          <Reveal delay={120} className="glass card">
            <span className="ico big"><Icon n="mail" size={28} /></span>
            <h3>Send your resume</h3>
            <p>Email your updated resume to:</p>
            <a className="mail" href={mailto('Resume - Alpha-pe Solutions')}>{site.email}</a>
            <h3 style={{ marginTop: 20 }}>Visit us</h3>
            <p><Icon n="pin" size={16} /> {site.address}</p>
            <p className="mute">Direct interviews are welcome. Call HR before you visit.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
