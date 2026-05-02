import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, TrendingUp, Shield, Sparkles } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { services, stats, testimonials } from '../data/siteData';

function HeroOrb({ style }) {
  return (
    <div style={{
      position: 'absolute',
      borderRadius: '50%',
      filter: 'blur(80px)',
      pointerEvents: 'none',
      ...style,
    }} />
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4">
        <HeroOrb style={{ width: 600, height: 600, background: 'rgba(79,70,229,0.12)', top: '10%', left: '50%', transform: 'translateX(-50%)' }} />
        <HeroOrb style={{ width: 400, height: 400, background: 'rgba(6,182,212,0.08)', top: '20%', right: '5%' }} />
        <HeroOrb style={{ width: 300, height: 300, background: 'rgba(139,92,246,0.1)', bottom: '20%', left: '5%' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="section-tag">
              <Sparkles size={12} style={{ color: '#818cf8' }} />
              Digital Agency of the Future
            </span>
          </motion.div>

          <motion.h1
            className="heading-xl text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            We Build Digital
            <br />
            <span className="text-gradient">Experiences That Scale</span>
          </motion.h1>

          <motion.p
            className="text-xl mb-10 max-w-2xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Satoshi, sans-serif', lineHeight: 1.7 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            From web development to AI marketing — we craft full-stack digital solutions that drive measurable growth for ambitious companies worldwide.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Link to="/contact/quote" className="btn-primary" style={{ textDecoration: 'none', fontSize: '1rem' }}>
              Start Your Project <ArrowRight size={18} />
            </Link>
            <Link to="/portfolio" className="btn-outline" style={{ textDecoration: 'none', fontSize: '1rem' }}>
              <Play size={16} /> View Our Work
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-6 mt-14"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <div className="flex items-center gap-2">
              <div className="flex">
                {[0,1,2,3,4].map(i => (
                  <Star key={i} size={14} fill="#fbbf24" style={{ color: '#fbbf24', marginRight: -2 }} />
                ))}
              </div>
              <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>
                5.0 from 200+ reviews
              </span>
            </div>
            <div className="w-px h-4" style={{ background: 'rgba(255,255,255,0.15)' }} />
            <div className="flex -space-x-2">
              {['SC','MR','EW','JL','SP'].map((init, i) => (
                <div key={i} className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2"
                  style={{
                    background: ['#4f46e5','#06b6d4','#8b5cf6','#ec4899','#10b981'][i],
                    borderColor: '#060912',
                    fontFamily: 'Satoshi, sans-serif',
                    color: 'white',
                  }}>
                  {init}
                </div>
              ))}
            </div>
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>
              350+ happy clients
            </span>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '200px',
          background: 'linear-gradient(transparent, #060912)',
          pointerEvents: 'none',
        }} />
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="card text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-4xl font-bold mb-1 text-gradient" style={{ fontFamily: 'Clash Display, sans-serif' }}>
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">What We Do</span>
            <h2 className="heading-lg text-white mb-4">
              Full-Stack <span className="text-gradient">Digital Services</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>
              Everything you need to dominate your industry online — under one roof, executed by specialists.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl overflow-hidden p-10 lg:p-16 relative"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="section-tag">Why Nexus</span>
                <h2 className="heading-lg text-white mb-6">
                  We Don't Just Build — <br />
                  <span className="text-gradient">We Transform</span>
                </h2>
                <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Satoshi, sans-serif', lineHeight: 1.7 }}>
                  Most agencies deliver beautiful work. We deliver measurable business outcomes. Every decision we make is rooted in data, strategy, and a relentless focus on your growth.
                </p>
                <Link to="/about/story" className="btn-primary" style={{ textDecoration: 'none' }}>
                  Our Story <ArrowRight size={16} />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: TrendingUp, title: 'Results-Driven', desc: 'Every campaign is tied to measurable KPIs that impact your bottom line.' },
                  { icon: Shield, title: 'Full Transparency', desc: 'Real-time reporting dashboards. No black boxes, no hidden metrics.' },
                  { icon: Sparkles, title: 'AI-Powered Edge', desc: 'We leverage the latest AI tools to give your business an unfair advantage.' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-5 rounded-2xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                      style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)' }}>
                      <Icon size={18} style={{ color: '#818cf8' }} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1" style={{ fontFamily: 'Clash Display, sans-serif' }}>{title}</h4>
                      <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">Client Love</span>
            <h2 className="heading-lg text-white">
              Don't Take Our <span className="text-gradient">Word For It</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                className="card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} fill="#fbbf24" style={{ color: '#fbbf24' }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Satoshi, sans-serif' }}>
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', color: 'white', fontFamily: 'Satoshi, sans-serif' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white" style={{ fontFamily: 'Satoshi, sans-serif' }}>{t.name}</div>
                    <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Satoshi, sans-serif' }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="rounded-3xl p-12 lg:p-16 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(79,70,229,0.2), rgba(6,182,212,0.1))',
              border: '1px solid rgba(99,102,241,0.25)',
            }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.15), transparent 70%)',
              pointerEvents: 'none',
            }} />
            <h2 className="heading-lg text-white mb-5 relative">
              Ready to <span className="text-gradient">Grow Together?</span>
            </h2>
            <p className="text-lg mb-8 relative" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Satoshi, sans-serif' }}>
              Book a free strategy session and discover exactly how we can accelerate your business growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
              <Link to="/contact/schedule" className="btn-primary" style={{ textDecoration: 'none', fontSize: '1rem', padding: '14px 28px' }}>
                Book Free Consultation <ArrowRight size={18} />
              </Link>
              <Link to="/contact/quote" className="btn-outline" style={{ textDecoration: 'none', fontSize: '1rem' }}>
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
