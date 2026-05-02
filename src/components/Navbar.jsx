import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, Zap } from 'lucide-react';
import { navLinks } from '../data/siteData';

function DropdownMenu({ items, isOpen }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 z-50"
          style={{
            background: 'rgba(10,12,25,0.92)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div className="p-2">
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/8 transition-all duration-200 group"
                style={{ textDecoration: 'none' }}
              >
                <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <item.icon size={16} className="text-brand-400" style={{ color: '#818cf8' }} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-brand-300 transition-colors"
                    style={{ fontFamily: 'Satoshi, sans-serif' }}>
                    {item.label}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    {item.desc}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const timeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const handleMouseEnter = (label) => {
    clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(6,9,18,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group" style={{ textDecoration: 'none' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)' }}>
              <Zap size={18} className="text-white" />
            </div>
            <span className="font-display text-xl font-bold text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>
              Nexus<span style={{ color: '#818cf8' }}>.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && handleMouseEnter(link.label)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={link.path}
                  className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    color: location.pathname === link.path ? '#a5b4fc' : 'rgba(255,255,255,0.7)',
                    background: location.pathname === link.path ? 'rgba(99,102,241,0.1)' : 'transparent',
                    textDecoration: 'none',
                    fontFamily: 'Satoshi, sans-serif',
                  }}
                  onMouseEnter={(e) => {
                    if (location.pathname !== link.path) {
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (location.pathname !== link.path) {
                      e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown size={14} style={{
                      transition: 'transform 0.2s',
                      transform: activeDropdown === link.label ? 'rotate(180deg)' : 'rotate(0deg)',
                    }} />
                  )}
                </Link>
                {link.children && (
                  <DropdownMenu items={link.children} isOpen={activeDropdown === link.label} />
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact/quote" className="btn-primary text-sm py-2.5 px-5" style={{ textDecoration: 'none' }}>
              Get a Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl transition-colors"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'white' }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              background: 'rgba(6,9,18,0.97)',
              backdropFilter: 'blur(24px)',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <div className="flex items-center justify-between">
                    <Link
                      to={link.path}
                      className="flex-1 py-3 px-3 rounded-xl text-sm font-medium"
                      style={{
                        color: 'rgba(255,255,255,0.8)',
                        textDecoration: 'none',
                        fontFamily: 'Satoshi, sans-serif',
                      }}
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <button
                        onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
                        className="p-2 rounded-lg"
                        style={{ color: 'rgba(255,255,255,0.5)' }}
                      >
                        <ChevronDown size={16} style={{
                          transition: 'transform 0.2s',
                          transform: mobileExpanded === link.label ? 'rotate(180deg)' : 'rotate(0)',
                        }} />
                      </button>
                    )}
                  </div>
                  <AnimatePresence>
                    {link.children && mobileExpanded === link.label && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-4 space-y-1 pb-2"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm"
                            style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontFamily: 'Satoshi, sans-serif' }}
                          >
                            <child.icon size={14} style={{ color: '#818cf8' }} />
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="pt-3 pb-1">
                <Link to="/contact/quote" className="btn-primary w-full justify-center" style={{ textDecoration: 'none' }}>
                  Get a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
