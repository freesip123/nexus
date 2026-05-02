import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { caseStudies } from '../data/siteData';

export default function Portfolio() {
  const { slug } = useParams();

  const successStories = [
    { client: 'Nova SaaS', result: 'Grew from 0 to $5M ARR in 18 months', desc: 'Complete brand build, web development, and growth marketing from day one.', metric: '5M ARR' },
    { client: 'PeakFit App', result: '2.3M app downloads in 6 months', desc: 'ASO, content marketing, and social media strategy driving viral growth.', metric: '2.3M downloads' },
    { client: 'LegalEdge', result: '89% reduction in CAC', desc: 'AI-powered lead qualification and SEO strategy transforming their acquisition funnel.', metric: '-89% CAC' },
    { client: 'FoodieChain', result: '4x revenue in 12 months', desc: 'Full e-commerce redesign with conversion optimization and paid media management.', metric: '4x revenue' },
  ];

  if (slug === 'success-stories') {
    return (
      <div>
        <PageHeader tag="Success Stories" title="Real Results, " highlight="Real Impact" subtitle="The numbers tell the story — but the people behind them make it meaningful." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {successStories.map((story, i) => (
              <motion.div key={i} className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-white mb-1" style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '1.2rem' }}>{story.client}</h3>
                    <p className="text-sm font-semibold" style={{ color: '#06b6d4', fontFamily: 'Satoshi, sans-serif' }}>{story.result}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)', fontFamily: 'Satoshi, sans-serif' }}>
                    {story.metric}
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Satoshi, sans-serif' }}>{story.desc}</p>
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold" style={{ color: '#818cf8', fontFamily: 'Satoshi, sans-serif', cursor: 'pointer' }}>
                  <TrendingUp size={14} /> Read full story
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Case Studies or main Portfolio
  return (
    <div>
      <PageHeader tag="Our Work" title="Projects That " highlight="Define Excellence" subtitle="A curated look at our most impactful work — spanning industries, markets, and technologies." />
      <section className="py-10 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {['All', 'Web Dev', 'Design', 'Marketing', 'SEO', 'AI'].map((filter) => (
              <button key={filter} className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={{
                  background: filter === 'All' ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)',
                  color: filter === 'All' ? '#a5b4fc' : 'rgba(255,255,255,0.5)',
                  border: `1px solid ${filter === 'All' ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  fontFamily: 'Satoshi, sans-serif',
                  cursor: 'pointer',
                }}>
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map((study, i) => (
              <motion.div
                key={i}
                className="card group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {/* Placeholder image area */}
                <div className="w-full h-44 rounded-xl mb-5 flex items-center justify-center relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${['rgba(79,70,229,0.3)','rgba(6,182,212,0.3)','rgba(139,92,246,0.3)','rgba(16,185,129,0.3)'][i]}, rgba(255,255,255,0.05))` }}>
                  <span className="text-4xl font-bold text-white/10" style={{ fontFamily: 'Clash Display, sans-serif' }}>
                    {study.client[0]}
                  </span>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={16} style={{ color: 'rgba(255,255,255,0.6)' }} />
                  </div>
                </div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full mr-2"
                      style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)', fontFamily: 'Satoshi, sans-serif' }}>
                      {study.tag}
                    </span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Satoshi, sans-serif' }}>{study.industry}</span>
                  </div>
                  <span className="text-sm font-bold" style={{ color: '#06b6d4', fontFamily: 'Satoshi, sans-serif' }}>{study.result}</span>
                </div>
                <h3 className="font-bold text-white mb-2" style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '1.15rem' }}>{study.client}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>{study.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
