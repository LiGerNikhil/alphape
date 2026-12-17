# Alpha-pe Solutions – Website (React + Vite)

Mobile-first, glassmorphism website for Alpha-pe Solutions: Personal Loan & Overdraft, careers, vacancies and HR desk.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build      # output in /dist
npm run preview
```

## Pages
| Route | Page |
|---|---|
| `/` | Home |
| `/loans` | Loans, EMI calculator, comparison table, eligibility, FAQ |
| `/careers` | Vacancies, overview table, hiring process, interview address |
| `/careers/:slug` | Job detail (cluster-manager, team-leader, aro-caller) |
| `/hr` | HR Desk: both HR contacts and enquiry form |

## Edit content
- Phones, email, address: `src/data/site.js`
- Vacancies / JDs: `src/data/jobs.js` (add an object to add a job)
- Colours: CSS variables at the top of `src/index.css`
- Loan enquiry WhatsApp number: `salesWhatsapp` in `src/data/site.js`

## Deploy
- **Netlify / Vercel / Cloudflare Pages:** connect the GitHub repo. Build command `npm run build`, publish directory `dist`. `public/_redirects` handles React Router routes on Netlify.
- Logo files are in `public/` (`logo.png`, `icon.png`, `favicon.png`).
