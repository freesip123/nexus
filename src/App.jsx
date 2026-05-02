import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Resources from './pages/Resources';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/:slug" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<Portfolio />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/:slug" element={<Contact />} />
          <Route path="*" element={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', flexDirection: 'column', gap: '16px' }}>
              <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '5rem', fontWeight: 700, color: 'rgba(255,255,255,0.1)' }}>404</h1>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>Page not found</p>
              <a href="/" style={{ textDecoration: 'none', marginTop: '8px', padding: '12px 24px', borderRadius: '12px', background: 'linear-gradient(135deg,#4f46e5,#6366f1)', color: 'white', fontWeight: 600 }}>Go Home</a>
            </div>
          } />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
