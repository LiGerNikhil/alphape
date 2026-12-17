import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Art.jsx';
import { Reveal } from '../components/Bits.jsx';
import { jobs, interview } from '../data/jobs.js';
import { site, tel, wa, mailto, mapsUrl } from '../data/site.js';
import NotFound from './NotFound.jsx';

export default function JobDetail() {
  const { slug } = useParams();
  const job = jobs.find((j) => j.slug === slug);
  if (!job) return <NotFound />;
  const msg = `Hello, I want to apply for the ${job.title} position at Alpha Pay Solutions.`;
  return (
    <>
      <section className="page-hero tight">
        <div className="container">
          <Link to="/careers" className="back"><Icon n="arrow" size={16} className="flip" /> All vacancies</Link>
          <span className="chip">WE ARE HIRING</span>
          <h1>{job.title}</h1>
          <ul className="meta big">
            <li><Icon n="briefcase" size={18} /> {interview.company}</li>
            <li><Icon n="target" size={18} /> {job.dept}</li>
            <li><Icon n="clock" size={18} /> {job.exp}</li>
            <li><Icon n="pin" size={18} /> {job.location}</li>
          </ul>
        </div>
      </section>

      <section className="sec tight">
        <div className="container detail">
          <div className="stack">
            <Reveal className="glass card"><h3>Job description</h3><p>{job.about}</p></Reveal>
            <Reveal className="glass card"><h3>Roles &amp; responsibilities</h3>
              <ul className="ticks">{job.roles.map((x) => <li key={x}><Icon n="check" size={16} /> {x}</li>)}</ul></Reveal>
            <Reveal className="glass card"><h3>Requirements</h3>
              <ul className="ticks">{job.reqs.map((x) => <li key={x}><Icon n="check" size={16} /> {x}</li>)}</ul></Reveal>
          </div>
          <aside className="stack side">
            <Reveal className="glass card"><h3>Interview details</h3>
              <p><b>Company:</b> {interview.company}</p>
              <p><b>Interview address:</b> {interview.address}</p>
              <p>{interview.note}</p>
              <a className="btn btn-g full" href={mapsUrl} target="_blank" rel="noreferrer"><Icon n="pin" size={18} /> Get directions</a></Reveal>
            <Reveal delay={100} className="glass card apply"><h3>Apply now!</h3>
              {site.hr.map((h) => (
                <div key={h.name} className="ap-row">
                  <b>HR {h.name}</b>
                  <div className="btn-row">
                    <a className="btn btn-p" href={tel(h.phone)}><Icon n="phone" size={18} /> {h.display}</a>
                    <a className="btn btn-wa" target="_blank" rel="noreferrer" href={wa(h.phone, msg)}><Icon n="chat" size={18} /> WhatsApp</a>
                  </div>
                </div>
              ))}
              <a className="btn btn-g full" href={mailto(`Application for ${job.title}`)}><Icon n="mail" size={18} /> {site.email}</a>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
