import { useMemo, useState } from 'react';
import { Icon } from '../components/Art.jsx';
import { Reveal, Head } from '../components/Bits.jsx';
import { site, wa } from '../data/site.js';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

const compare = [
  ['Type', 'Lump sum, fixed EMI', 'Revolving credit limit'],
  ['Interest charged on', 'Full loan amount', 'Utilised amount only'],
  ['Repayment', 'Fixed monthly EMI', 'Flexible, repay anytime'],
  ['Best for', 'One-time big expense', 'Ongoing cash-flow needs'],
  ['Collateral', 'Generally not required', 'As per lender policy'],
];
const faqs = [
  ['What is the difference between a Personal Loan and Overdraft?', 'A Personal Loan gives a lump sum repaid in fixed EMIs. An Overdraft gives a limit you can draw from repeatedly, paying interest only on what you use.'],
  ['Do I need collateral?', 'Personal Loans are generally unsecured. Overdraft requirements vary by lender and profile; our team will guide you.'],
  ['How long does approval take?', 'Timelines depend on the lender and on how complete your documents are. Complete paperwork speeds things up.'],
  ['Are interest rates fixed?', 'Rates, fees and tenure are set by the lending partner based on your profile. The calculator here is indicative only.'],
];

function Calc() {
  const [a, setA] = useState(500000);
  const [r, setR] = useState(12);
  const [t, setT] = useState(36);
  const emi = useMemo(() => {
    const m = r / 1200;
    return (a * m * Math.pow(1 + m, t)) / (Math.pow(1 + m, t) - 1);
  }, [a, r, t]);
  const Row = ({ l, v, min, max, step, set, val }) => (
    <label className="rng"><span>{l}<b>{v}</b></span>
      <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(+e.target.value)} /></label>
  );
  return (
    <div className="glass calc">
      <h3>EMI Calculator</h3>
      <Row l="Loan amount" v={inr(a)} min={50000} max={5000000} step={10000} set={setA} val={a} />
      <Row l="Interest rate (p.a.)" v={`${r}%`} min={8} max={30} step={0.25} set={setR} val={r} />
      <Row l="Tenure" v={`${t} months`} min={6} max={84} step={6} set={setT} val={t} />
      <div className="emi"><small>Estimated monthly EMI</small><strong>{inr(emi)}</strong>
        <small>Total payable {inr(emi * t)} · Indicative only</small></div>
    </div>
  );
}

function Enquiry() {
  const [f, setF] = useState({ name: '', phone: '', product: 'Personal Loan', amount: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = (e) => {
    e.preventDefault();
    const msg = `Hello Alpha-pe Solutions, I want to apply for ${f.product}.\nName: ${f.name}\nMobile: ${f.phone}\nAmount: ${f.amount ? '₹' + f.amount : 'Not decided'}`;
    window.open(wa(site.salesWhatsapp, msg), '_blank', 'noopener');
  };
  return (
    <form className="glass form" onSubmit={go}>
      <h3>Apply / Enquire</h3>
      <input required placeholder="Full name" value={f.name} onChange={set('name')} />
      <input required type="tel" inputMode="numeric" pattern="[0-9+ ]{10,14}" placeholder="Mobile number" value={f.phone} onChange={set('phone')} />
      <select value={f.product} onChange={set('product')}><option>Personal Loan</option><option>Overdraft</option></select>
      <input type="number" inputMode="numeric" placeholder="Required amount (₹)" value={f.amount} onChange={set('amount')} />
      <button className="btn btn-wa full" type="submit"><Icon n="chat" size={18} /> Continue on WhatsApp</button>
    </form>
  );
}

export default function Loans() {
  return (
    <>
      <section className="page-hero">
        <div className="container hero-in">
          <div className="hero-copy">
            <span className="chip">Loans</span>
            <h1>Personal Loan &amp; <em>Overdraft</em></h1>
            <p>Understand your options, estimate your EMI and start your application in minutes.</p>
          </div>
          <div className="hero-art sm hero-photo-wrap">
            <img className="hero-photo" src="/loan-wema.jpg" alt="Salary based personal loan" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container two">
          <Calc />
          <Enquiry />
        </div>
      </section>

      <section className="sec tight">
        <div className="container loan-gallery" aria-label="Loan options">
          <figure><img src="/loan-wema.jpg" alt="Salary based loan" /><figcaption>Flexible funding</figcaption></figure>
          <figure><img src="/loan-finance.jpg" alt="Personal finance planning" /><figcaption>Simple process</figcaption></figure>
          <figure><img src="/loan-consultation.jpg" alt="Loan consultation" /><figcaption>Guided support</figcaption></figure>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <Head tag="Compare" title="Personal Loan vs Overdraft" />
          <Reveal className="glass tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Feature</th><th>Personal Loan</th><th>Overdraft</th></tr></thead>
              <tbody>{compare.map(([a, b, c]) => (
                <tr key={a}><td data-l="Feature">{a}</td><td data-l="Personal Loan">{b}</td><td data-l="Overdraft">{c}</td></tr>
              ))}</tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container grid g2">
          <Reveal className="glass card"><span className="ico big"><Icon n="check" size={28} /></span><h3>Basic Eligibility</h3>
            <ul className="ticks">
              <li><Icon n="check" size={16} /> Indian resident, age 21 to 60 years</li>
              <li><Icon n="check" size={16} /> Salaried or self-employed with stable income</li>
              <li><Icon n="check" size={16} /> Good credit score (CIBIL 700+ preferred)</li>
              <li><Icon n="check" size={16} /> Minimum income as per lender policy</li>
            </ul></Reveal>
          <Reveal delay={120} className="glass card"><span className="ico big"><Icon n="doc" size={28} /></span><h3>Documents Needed</h3>
            <ul className="ticks">
              <li><Icon n="check" size={16} /> PAN &amp; Aadhaar</li>
              <li><Icon n="check" size={16} /> Latest 3 months salary slips (salaried)</li>
              <li><Icon n="check" size={16} /> 6 months bank statement</li>
              <li><Icon n="check" size={16} /> ITR / business proof (self-employed)</li>
            </ul></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container narrow">
          <Head tag="FAQ" title="Frequently asked questions" />
          {faqs.map(([q, a], i) => (
            <Reveal as="details" key={q} delay={i * 60} className="glass faq"><summary>{q}<Icon n="chev" size={20} /></summary><p>{a}</p></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
