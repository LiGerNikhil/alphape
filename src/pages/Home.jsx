import { Link } from 'react-router-dom';
import { Icon } from '../components/Art.jsx';
import { Reveal, Head, JobCard } from '../components/Bits.jsx';
import { jobs } from '../data/jobs.js';
import { site, tel } from '../data/site.js';

const products = [
  { icon: 'rupee', t: 'Personal Loan', d: 'Unsecured funding for weddings, travel, medical needs, home renovation or debt consolidation.',
    li: ['No collateral required', 'Fixed EMI, flexible tenure', 'Minimal documentation'] },
  { icon: 'chart', t: 'Overdraft (OD)', d: 'A revolving credit line. Use what you need, repay when you can, and pay interest only on the amount used.',
    li: ['Interest on utilised amount', 'Ideal for cash-flow gaps', 'Reusable limit'] },
];
const why = [
  ['shield', 'Trusted Process', 'Clear guidance and transparent communication at every step.'],
  ['zap', 'Quick Support', 'Fast callbacks and a focused team to move your file ahead.'],
  ['doc', 'Simple Paperwork', 'A clean checklist so you submit only what is needed.'],
  ['target', 'Right Match', 'We align your profile with suitable lending partners.'],
];
const steps = ['Enquire', 'Get a Callback', 'Share Documents', 'Receive Funds'];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-in">
          <div className="hero-copy">
            <span className="chip"><Icon n="zap" size={14} /> Personal Loan &amp; Overdraft</span>
            <h1>Funding made <em>simple</em>, growth made <em>faster</em></h1>
            <p>Alpha-pe Solutions helps salaried and self-employed customers get the right Personal Loan and Overdraft facility, with guided support from first call to final approval.</p>
            <div className="btn-row">
              <Link to="/loans" className="btn btn-p">Explore Loans <Icon n="arrow" size={18} /></Link>
              <Link to="/careers" className="btn btn-g">We&apos;re Hiring</Link>
            </div>
            <ul className="trust">
              <li><Icon n="check" size={16} /> No collateral for PL</li>
              <li><Icon n="check" size={16} /> Guided paperwork</li>
              <li><Icon n="check" size={16} /> Noida based team</li>
            </ul>
          </div>
          <div className="hero-art hero-photo-wrap">
            <img className="hero-photo" src="/loan-consultation.jpg" alt="Loan and finance consultation" />
            <div className="glass chipcard c1"><Icon n="rupee" size={18} /> Personal Loan</div>
            <div className="glass chipcard c2"><Icon n="chart" size={18} /> Overdraft</div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Head tag="What we offer" title="Two products. One simple journey." text="Choose the facility that fits your need. Our team handles the rest." />
          <div className="grid g2">
            {products.map((p, i) => (
              <Reveal key={p.t} delay={i * 120} className="glass card">
                <span className="ico big"><Icon n={p.icon} size={28} /></span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                <ul className="ticks">{p.li.map((x) => <li key={x}><Icon n="check" size={16} /> {x}</li>)}</ul>
                <Link to="/loans" className="link">Know more <Icon n="arrow" size={16} /></Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Head tag="Why Alpha-pe" title="Built around your convenience" />
          <div className="grid g4">
            {why.map(([ic, t, d], i) => (
              <Reveal key={t} delay={i * 90} className="glass card sm">
                <span className="ico"><Icon n={ic} /></span>
                <h3>{t}</h3><p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="container">
          <Head light tag="Process" title="How it works" />
          <div className="steps">
            {steps.map((s, i) => (
              <Reveal key={s} delay={i * 110} className="glass-d step">
                <b>{i + 1}</b><span>{s}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Head tag="Careers" title="Join the Alpha-pe team" text="We are hiring for Personal Loan and Overdraft sales at our Noida office." />
          <Reveal className="career-banner">
            <img src="/hiring-grunge.jpg" alt="Explore careers at Alpha-pe Solutions" />
            <div className="career-banner-copy">
              <span>Grow with us</span>
              <h3>Build a rewarding sales career in Noida</h3>
              <Link to="/careers" className="btn btn-g">Explore careers</Link>
            </div>
          </Reveal>
          <div className="grid g3">{jobs.map((j, i) => <JobCard key={j.slug} job={j} delay={i * 100} />)}</div>
          <Reveal className="center"><Link to="/careers" className="btn btn-p">All Vacancies <Icon n="arrow" size={18} /></Link></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Reveal className="cta glass">
            <div>
              <h2>Questions? Talk to our team.</h2>
              <p>Reach HR for job enquiries, or visit us at {site.address}</p>
            </div>
            <div className="btn-row">
              {site.hr.map((h) => <a key={h.name} className="btn btn-p" href={tel(h.phone)}><Icon n="phone" size={18} /> HR {h.name}</a>)}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
