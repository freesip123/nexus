import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Mail, Phone, MapPin, Calendar, MessageSquare, CheckCircle, Send } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { faqs } from '../data/siteData';

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className="rounded-2xl overflow-hidden cursor-pointer"
      style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between p-5 gap-4"
        style={{ background: open ? 'rgba(99,102,241,0.06)' : 'transparent' }}>
        <span className="font-semibold text-white text-sm" style={{ fontFamily: 'Satoshi, sans-serif' }}>{q}</span>
        <ChevronDown size={18} style={{
          color: '#818cf8',
          flexShrink: 0,
          transition: 'transform 0.25s',
          transform: open ? 'rotate(180deg)' : 'rotate(0)',
        }} />
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Satoshi, sans-serif' }}>
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ContactForm({ type }) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div className="card text-center py-16" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}>
          <CheckCircle size={32} style={{ color: '#10b981' }} />
        </div>
        <h3 className="heading-md text-white mb-3">Message Sent!</h3>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Satoshi, sans-serif' }}>
          Our team will get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      {type === 'schedule' && (
        <div className="p-4 rounded-xl mb-2" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)' }}>
          <p className="text-sm" style={{ color: '#a5b4fc', fontFamily: 'Satoshi, sans-serif' }}>
            📅 Free 30-minute strategy session. No commitment required.
          </p>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: 'First Name', placeholder: 'Alex' },
          { label: 'Last Name', placeholder: 'Rivera' },
        ].map(({ label, placeholder }) => (
          <div key={label}>
            <label className="block text-xs font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>{label}</label>
            <input type="text" placeholder={placeholder} required
              className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'white',
                fontFamily: 'Satoshi, sans-serif',
              }}
              onFocus={e => e.target.style.borderColor = '#818cf8'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
            />
          </div>
        ))}
      </div>
      {[
        { label: 'Email', placeholder: 'alex@company.com', type: 'email' },
        { label: 'Company', placeholder: 'Acme Inc.', type: 'text' },
      ].map(({ label, placeholder, type }) => (
        <div key={label}>
          <label className="block text-xs font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>{label}</label>
          <input type={type} placeholder={placeholder} required
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'white',
              fontFamily: 'Satoshi, sans-serif',
            }}
            onFocus={e => e.target.style.borderColor = '#818cf8'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>
      ))}
      {type === 'quote' && (
        <div>
          <label className="block text-xs font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>Services Needed</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {['Web Dev', 'Web Design', 'SEO', 'Content', 'Social Media', 'AI Marketing'].map((s) => (
              <label key={s} className="flex items-center gap-2 cursor-pointer text-sm"
                style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Satoshi, sans-serif' }}>
                <input type="checkbox" style={{ accentColor: '#6366f1' }} /> {s}
              </label>
            ))}
          </div>
        </div>
      )}
      {type === 'schedule' && (
        <div>
          <label className="block text-xs font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>Preferred Date</label>
          <input type="date" required
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: 'Satoshi, sans-serif' }}
            onFocus={e => e.target.style.borderColor = '#818cf8'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>
      )}
      <div>
        <label className="block text-xs font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>
          {type === 'schedule' ? 'What would you like to discuss?' : 'Tell us about your project'}
        </label>
        <textarea rows={4} placeholder="Share your goals, challenges, and what success looks like for you..." required
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontFamily: 'Satoshi, sans-serif' }}
          onFocus={e => e.target.style.borderColor = '#818cf8'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
        />
      </div>
      <button type="submit" className="btn-primary w-full justify-center" style={{ fontSize: '0.95rem' }}>
        {type === 'schedule' ? 'Book Consultation' : 'Send Message'} <Send size={16} />
      </button>
    </form>
  );
}

export default function Contact() {
  const { slug } = useParams();

  if (slug === 'faq') {
    return (
      <div>
        <PageHeader tag="FAQ" title="Common " highlight="Questions Answered" subtitle="Everything you need to know before working with us." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} index={i} />)}
          </div>
        </section>
      </div>
    );
  }

  if (slug === 'quote') {
    return (
      <div>
        <PageHeader tag="Get a Quote" title="Let's Talk " highlight="Numbers" subtitle="Tell us about your project and we'll craft a tailored proposal within 48 hours." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-2xl mx-auto">
            <ContactForm type="quote" />
          </div>
        </section>
      </div>
    );
  }

  if (slug === 'schedule') {
    return (
      <div>
        <PageHeader tag="Free Consultation" title="Book a " highlight="Strategy Session" subtitle="A free 30-minute call with our experts to map out your growth strategy." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-2xl mx-auto">
            <ContactForm type="schedule" />
          </div>
        </section>
      </div>
    );
  }

  // Main Contact
  return (
    <div>
      <PageHeader tag="Contact Us" title="Let's Build " highlight="Something Great" subtitle="Whether you have a project in mind or just want to explore possibilities, we'd love to hear from you." />
      <section className="py-10 pb-24 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="heading-md text-white mb-6">Get In Touch</h2>
            <ContactForm type="general" />
          </div>
          <div className="space-y-6">
            <div className="card">
              <h3 className="font-bold text-white mb-5" style={{ fontFamily: 'Clash Display, sans-serif' }}>Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@nexusagency.com' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 000-1234' },
                  { icon: MapPin, label: 'Office', value: '100 Market St, San Francisco, CA 94105' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center"
                      style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                      <Icon size={15} style={{ color: '#818cf8' }} />
                    </div>
                    <div>
                      <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Satoshi, sans-serif' }}>{label}</div>
                      <div className="text-sm font-medium text-white mt-0.5" style={{ fontFamily: 'Satoshi, sans-serif' }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 className="font-bold text-white mb-4" style={{ fontFamily: 'Clash Display, sans-serif' }}>Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { icon: Calendar, label: 'Schedule Free Consultation', path: '/contact/schedule' },
                  { icon: MessageSquare, label: 'Get a Project Quote', path: '/contact/quote' },
                ].map(({ icon: Icon, label }) => (
                  <button key={label} className="w-full flex items-center gap-3 p-4 rounded-xl transition-all text-left"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}>
                    <Icon size={18} style={{ color: '#818cf8' }} />
                    <span className="text-sm font-medium text-white" style={{ fontFamily: 'Satoshi, sans-serif' }}>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
