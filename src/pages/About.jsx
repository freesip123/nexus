import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin, Clock, DollarSign } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { team, testimonials } from '../data/siteData';

export default function About() {
  const { slug } = useParams();

  if (slug === 'team') {
    return (
      <div>
        <PageHeader tag="Our Team" title="Meet the " highlight="Minds Behind Nexus" subtitle="A global team of strategists, designers, engineers, and growth experts united by one goal: your success." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {team.map((member, i) => (
              <motion.div key={i} className="card text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4"
                  style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', color: 'white', fontFamily: 'Satoshi, sans-serif' }}>
                  {member.avatar}
                </div>
                <h3 className="font-bold text-white mb-1" style={{ fontFamily: 'Clash Display, sans-serif' }}>{member.name}</h3>
                <p className="text-sm mb-3" style={{ color: '#818cf8', fontFamily: 'Satoshi, sans-serif' }}>{member.role}</p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (slug === 'testimonials') {
    return (
      <div>
        <PageHeader tag="Testimonials" title="What Our " highlight="Clients Say" subtitle="Real words from real clients who've experienced the Nexus difference." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            {[...testimonials, ...testimonials].map((t, i) => (
              <motion.div key={i} className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1 }}>
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} fill="#fbbf24" style={{ color: '#fbbf24' }} />)}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Satoshi, sans-serif' }}>"{t.text}"</p>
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
        </section>
      </div>
    );
  }

  if (slug === 'careers') {
    const openings = [
      { title: 'Senior Full-Stack Engineer', type: 'Full-time', location: 'Remote', salary: '$120k–$160k' },
      { title: 'UX/UI Designer', type: 'Full-time', location: 'San Francisco / Remote', salary: '$90k–$130k' },
      { title: 'SEO Strategist', type: 'Full-time', location: 'Remote', salary: '$70k–$100k' },
      { title: 'AI/ML Engineer', type: 'Full-time', location: 'Remote', salary: '$130k–$180k' },
      { title: 'Content Marketing Manager', type: 'Full-time', location: 'Remote', salary: '$65k–$90k' },
    ];
    return (
      <div>
        <PageHeader tag="Careers" title="Build the Future " highlight="With Us" subtitle="We're growing fast and always looking for exceptional people who want to do the best work of their careers." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-4xl mx-auto space-y-4">
            {openings.map((job, i) => (
              <motion.div key={i} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer"
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div>
                  <h3 className="font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif' }}>{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>
                    <span className="flex items-center gap-1"><Clock size={13} /> {job.type}</span>
                    <span className="flex items-center gap-1"><MapPin size={13} /> {job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign size={13} /> {job.salary}</span>
                  </div>
                </div>
                <Link to="/contact/quote" className="btn-outline text-sm whitespace-nowrap" style={{ textDecoration: 'none' }}>
                  Apply Now <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Default: Our Story or main About
  return (
    <div>
      <PageHeader tag="About Nexus" title="We Exist to " highlight="Accelerate Growth" subtitle="Founded in 2018, Nexus has become the go-to digital partner for companies serious about scaling." />
      <section className="py-10 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="heading-md text-white mb-6">The Nexus Story</h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Satoshi, sans-serif' }}>
                <p>It started with a simple belief: most businesses deserve better than mediocre digital agencies. So in 2018, our founders — veterans from top Silicon Valley companies and agencies — set out to build something different.</p>
                <p>We built Nexus on three principles: obsessive quality, radical transparency, and measurable results. No vanity metrics. No beautiful work that doesn't convert. Just real growth for real businesses.</p>
                <p>Today, we're a team of 40+ specialists across design, development, SEO, content, and AI marketing — helping companies in 15+ countries build exceptional digital presences.</p>
              </div>
              <div className="mt-8 flex gap-4">
                <Link to="/about/team" className="btn-primary" style={{ textDecoration: 'none' }}>
                  Meet the Team <ArrowRight size={16} />
                </Link>
                <Link to="/about/careers" className="btn-outline" style={{ textDecoration: 'none' }}>
                  Join Us
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{ n: '2018', l: 'Founded' }, { n: '40+', l: 'Team Members' }, { n: '15+', l: 'Countries Served' }, { n: '$2B+', l: 'Revenue Generated for Clients' }].map((s, i) => (
                <div key={i} className="card text-center">
                  <div className="text-3xl font-bold mb-2 text-gradient" style={{ fontFamily: 'Clash Display, sans-serif' }}>{s.n}</div>
                  <div className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Team preview */}
          <div className="text-center mb-10">
            <h2 className="heading-md text-white mb-2">Leadership Team</h2>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>The experts guiding your growth</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {team.map((member, i) => (
              <motion.div key={i} className="card text-center p-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold mx-auto mb-3"
                  style={{ background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', color: 'white', fontFamily: 'Satoshi, sans-serif' }}>
                  {member.avatar}
                </div>
                <div className="text-xs font-bold text-white" style={{ fontFamily: 'Satoshi, sans-serif' }}>{member.name}</div>
                <div className="text-xs mt-1" style={{ color: '#818cf8', fontFamily: 'Satoshi, sans-serif' }}>{member.role}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/about/team" className="btn-outline" style={{ textDecoration: 'none' }}>
              View Full Team <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
