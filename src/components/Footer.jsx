import { Link } from 'react-router-dom';
import { Zap, Globe, ExternalLink, GitBranch, Mail, MapPin, Phone } from 'lucide-react';
import { navLinks } from '../data/siteData';

export default function Footer() {
  return (
    <footer style={{
      background: 'rgba(4,6,14,0.9)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5" style={{ textDecoration: 'none' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)' }}>
                <Zap size={18} className="text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white" style={{ fontFamily: 'Clash Display, sans-serif' }}>
                Nexus<span style={{ color: '#818cf8' }}>.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Satoshi, sans-serif' }}>
              We're a full-service digital agency helping ambitious companies build exceptional online experiences, drive sustainable growth, and lead their industries.
            </p>
            <div className="flex items-center gap-3">
              {[Globe, ExternalLink, GitBranch].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.15)'; e.currentTarget.style.color = '#818cf8'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {navLinks.filter(l => l.children).map((section) => (
              <div key={section.label}>
                <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: 'Clash Display, sans-serif' }}>
                  {section.label}
                </h4>
                <ul className="space-y-2.5">
                  {section.children.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="text-sm transition-colors duration-200"
                        style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', fontFamily: 'Satoshi, sans-serif' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#a5b4fc'}
                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact bar */}
        <div className="py-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex flex-wrap items-center gap-6">
            {[
              { icon: Mail, text: 'hello@nexusagency.com' },
              { icon: Phone, text: '+1 (555) 000-1234' },
              { icon: MapPin, text: 'San Francisco, CA' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Satoshi, sans-serif' }}>
                <Icon size={14} style={{ color: '#818cf8' }} />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Satoshi, sans-serif' }}>
            © 2025 Nexus Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link key={item} to="#" className="text-xs transition-colors"
                style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontFamily: 'Satoshi, sans-serif' }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
