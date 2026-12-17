import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer, MobileDock } from './components/Chrome.jsx';
import Home from './pages/Home.jsx';
import Loans from './pages/Loans.jsx';
import Careers from './pages/Careers.jsx';
import JobDetail from './pages/JobDetail.jsx';
import HRDesk from './pages/HRDesk.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    return () => {};
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <div className="bg" aria-hidden="true"><i /><i /><i /></div>
      <ScrollTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loans" element={<Loans />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<JobDetail />} />
          <Route path="/hr" element={<HRDesk />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
