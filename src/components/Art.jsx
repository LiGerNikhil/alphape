const P = {
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6',
  pin: 'M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  briefcase: 'M3 7h18v13H3z M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M3 13h18',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M23 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
  target: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  check: 'M20 6L9 17l-5-5',
  rupee: 'M6 3h12 M6 8h12 M6 13h3c4 0 6-2.5 6-5 M9 13l6 8',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6v6l4 2',
  doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8',
  arrow: 'M5 12h14 M12 5l7 7-7 7',
  menu: 'M3 6h18 M3 12h18 M3 18h18',
  close: 'M18 6L6 18 M6 6l12 12',
  chart: 'M3 3v18h18 M7 14l4-4 4 4 5-6',
  chat: 'M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2-5.4A8.4 8.4 0 1 1 21 11.5z',
  zap: 'M13 2L3 14h9l-1 8 10-12h-9z',
  chev: 'M6 9l6 6 6-6',
  home: 'M3 11l9-8 9 8 M5 10v10h14V10',
};

export function Icon({ n, size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[n].split(' M').map((d, i) => <path key={i} d={(i ? 'M' : '') + d} />)}
    </svg>
  );
}

const Defs = () => (
  <defs>
    <linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#15b5b0" /><stop offset="1" stopColor="#0b6b7e" /></linearGradient>
    <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#e5a52a" /></linearGradient>
    <linearGradient id="gn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f3f1" /><stop offset="1" stopColor="#8fdcd5" /></linearGradient>
  </defs>
);

const CoinStack = ({ x, y, n = 4 }) => (
  <g className="float-s">
    {Array.from({ length: n }).map((_, i) => (
      <g key={i} transform={`translate(${x} ${y - i * 14})`}>
        <ellipse cx="0" cy="10" rx="34" ry="11" fill="#c98a14" />
        <rect x="-34" y="0" width="68" height="10" fill="#e5a52a" />
        <ellipse cx="0" cy="0" rx="34" ry="11" fill="url(#gg)" stroke="#c98a14" strokeWidth="1.5" />
      </g>
    ))}
  </g>
);

const Note = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} className="float">
    <rect x="-64" y="-34" width="128" height="68" rx="10" fill="url(#gn)" stroke="#0b6b7e" strokeWidth="2" />
    <rect x="-54" y="-25" width="108" height="50" rx="6" fill="none" stroke="#0b6b7e" strokeOpacity=".35" strokeDasharray="4 4" />
    <circle cx="0" cy="0" r="16" fill="url(#gt)" />
    <text x="0" y="7" textAnchor="middle" fontSize="20" fontWeight="600" fill="#fff" fontFamily="Oswald, sans-serif">₹</text>
  </g>
);

export function HeroArt() {
  return (
    <svg viewBox="0 0 400 400" className="art" role="img" aria-label="Rising growth chart with coins and currency notes">
      <Defs />
      <circle cx="200" cy="200" r="178" fill="url(#gt)" opacity=".1" />
      <circle cx="200" cy="200" r="124" fill="url(#gt)" opacity=".12" className="pulse" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className="bar" x={74 + i * 46} y={304 - (i + 1) * 40} width="30" height={(i + 1) * 40} rx="9"
          fill="url(#gt)" opacity={0.5 + i * 0.12} style={{ animationDelay: `${i * 140}ms` }} />
      ))}
      <path className="draw" d="M80 230 L140 196 L196 212 L262 140 L318 96" fill="none" stroke="#e5a52a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M296 94 L320 94 L320 118" fill="none" stroke="#e5a52a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Note x={118} y={96} r={-10} />
      <CoinStack x={326} y={318} n={4} />
      <g className="float">
        <circle cx="62" cy="330" r="30" fill="url(#gg)" stroke="#c98a14" strokeWidth="2" />
        <text x="62" y="341" textAnchor="middle" fontSize="30" fontWeight="600" fill="#fff" fontFamily="Oswald, sans-serif">₹</text>
      </g>
    </svg>
  );
}

export function JobsArt() {
  return (
    <svg viewBox="0 0 400 320" className="art" role="img" aria-label="Briefcase with documents and target">
      <Defs />
      <circle cx="200" cy="170" r="140" fill="url(#gt)" opacity=".12" className="pulse" />
      <g className="float">
        <rect x="90" y="120" width="220" height="150" rx="18" fill="url(#gt)" />
        <path d="M160 120 V100 a14 14 0 0 1 14-14 h52 a14 14 0 0 1 14 14 V120" fill="none" stroke="#0c4455" strokeWidth="10" />
        <rect x="90" y="184" width="220" height="12" fill="#0c4455" opacity=".35" />
        <rect x="184" y="174" width="32" height="32" rx="7" fill="url(#gg)" />
      </g>
      <g className="float-s">
        <rect x="236" y="40" width="92" height="116" rx="10" fill="#fff" stroke="#0b6b7e" strokeWidth="2" transform="rotate(8 282 98)" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x="250" y={62 + i * 20} width={i === 0 ? 40 : 64} height="8" rx="4" fill="#15b5b0" opacity=".7" transform="rotate(8 282 98)" />)}
      </g>
      <g className="float">
        <circle cx="84" cy="80" r="34" fill="#fff" stroke="#0b6b7e" strokeWidth="2" />
        <circle cx="84" cy="80" r="22" fill="none" stroke="#15b5b0" strokeWidth="5" />
        <circle cx="84" cy="80" r="9" fill="#e5a52a" />
      </g>
      <CoinStack x={330} y={290} n={3} />
    </svg>
  );
}

export function LoanArt() {
  return (
    <svg viewBox="0 0 400 320" className="art" role="img" aria-label="Currency notes and coins illustration">
      <Defs />
      <circle cx="200" cy="170" r="140" fill="url(#gt)" opacity=".12" className="pulse" />
      <Note x={190} y={110} r={-8} />
      <Note x={214} y={186} r={6} />
      <Note x={190} y={256} r={-4} />
      <CoinStack x={84} y={270} n={5} />
      <CoinStack x={330} y={120} n={3} />
    </svg>
  );
}
