import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Art.jsx';
import { Reveal, Head, JobCard, HRCards } from '../components/Bits.jsx';
import { jobs, hiringSteps, interview } from '../data/jobs.js';
import { site, mailto, mapsUrl } from '../data/site.js';

const cats = ['All', 'Management', 'Telecalling'];

export default function Careers() {
  const [c, setC] = useState('All');
  const list = jobs.filter((j) => c === 'All' || j.category === c);
  return (
    <>
      <section className="page-hero">
        <div className="container hero-in">
          <div className="hero-copy">
            <span className="chip"><Icon n="briefcase" size={14} /> Careers</span>
            <h1>We are <em>hiring</em></h1>
            <p>Build your career in Personal Loan and Overdraft sales with Alpha-pe Solutions. Walk in for a direct interview at our Noida office.</p>
            <div className="btn-row">
              <a href="#openings" className="btn btn-p">View Openings <Icon n="arrow" size={18} /></a>
              <Link to="/hr" className="btn btn-g">Contact HR</Link>
            </div>
          </div>
          <div className="hero-art sm hero-photo-wrap">
            <img className="hero-photo" src="/hiring-megaphone.jpg" alt="We are hiring" />
          </div>
        </div>
      </section>

      <section className="sec" id="openings">
        <div className="container">
          <Head tag="Open positions" title="Current vacancies" text="All roles are in Sales – Personal Loan & Overdraft (OD)." />
          <Reveal className="hiring-banner">
            <img src="/hiring-grunge.jpg" alt="Hiring opportunities at Alpha-pe Solutions" />
            <div>
              <span>DIRECT INTERVIEW</span>
              <strong>Start your career in finance sales</strong>
            </div>
          </Reveal>
          <div className="filters" role="tablist">
            {cats.map((x) => <button key={x} className={`pill ${c === x ? 'on' : ''}`} onClick={() => setC(x)}>{x}</button>)}
          </div>
          <div className="grid g3">{list.map((j, i) => <JobCard key={j.slug} job={j} delay={i * 90} />)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Head tag="At a glance" title="Vacancies overview" />
          <Reveal className="glass tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Position</th><th>Department</th><th>Experience</th><th>Location</th><th></th></tr></thead>
              <tbody>{jobs.map((j) => (
                <tr key={j.slug}>
                  <td data-l="Position"><b>{j.title}</b></td>
                  <td data-l="Department">{j.dept}</td>
                  <td data-l="Experience">{j.exp}</td>
                  <td data-l="Location">{j.location}</td>
                  <td data-l=""><Link className="link" to={`/careers/${j.slug}`}>Details <Icon n="arrow" size={16} /></Link></td>
                </tr>
              ))}</tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="sec dark">
        <div className="container">
          <Head light tag="Hiring process" title="Four easy steps" />
          <div className="steps">
            {hiringSteps.map((s, i) => (
              <Reveal key={s.t} delay={i * 100} className="glass-d step col"><b>{i + 1}</b><span>{s.t}</span><small>{s.d}</small></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container two">
          <Reveal className="glass card">
            <span className="ico big"><Icon n="pin" size={28} /></span>
            <h3>Direct interview</h3>
            <p><b>{interview.company}</b><br />{interview.address}</p>
            <p>{interview.note}</p>
            <div className="btn-row">
              <a className="btn btn-p" href={mapsUrl} target="_blank" rel="noreferrer"><Icon n="pin" size={18} /> Get directions</a>
            </div>
          </Reveal>
          <Reveal delay={120} className="glass card">
            <span className="ico big"><Icon n="mail" size={28} /></span>
            <h3>Email your resume</h3>
            <p>Send your updated resume with the position name in the subject line.</p>
            <a className="mail" href={mailto('Job Application - Alpha-pe Solutions')}>{site.email}</a>
            <div className="btn-row">
              <a className="btn btn-p" href={mailto('Job Application - Alpha-pe Solutions')}><Icon n="mail" size={18} /> Send email</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container"><Head tag="HR contacts" title="Get started with HR" /><HRCards subject="Careers page" /></div>
      </section>
    </>
  );
}
