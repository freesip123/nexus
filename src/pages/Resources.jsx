import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { blogPosts } from '../data/siteData';

const guides = [
  { title: 'The Ultimate SEO Playbook 2025', pages: 82, downloads: '12.4k', category: 'SEO', color: 'from-green-600 to-emerald-400' },
  { title: 'AI Marketing Starter Kit', pages: 45, downloads: '8.7k', category: 'AI', color: 'from-violet-600 to-brand-400' },
  { title: 'Content That Converts: A Framework', pages: 60, downloads: '15.2k', category: 'Content', color: 'from-cyan-600 to-blue-400' },
  { title: 'Social Media ROI Blueprint', pages: 38, downloads: '6.1k', category: 'Social', color: 'from-rose-600 to-pink-400' },
  { title: 'Web Design for Conversion Guide', pages: 55, downloads: '9.3k', category: 'Design', color: 'from-purple-600 to-pink-400' },
  { title: 'Automation for Growing Teams', pages: 42, downloads: '7.8k', category: 'Automation', color: 'from-yellow-600 to-orange-400' },
];

export default function Resources() {
  const { slug } = useParams();

  if (slug === 'guides') {
    return (
      <div>
        <PageHeader tag="Free Resources" title="Guides & " highlight="eBooks" subtitle="Actionable, expert-written resources to help you grow faster. All free, forever." />
        <section className="py-10 pb-24 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {guides.map((guide, i) => (
              <motion.div key={i} className="card group cursor-pointer" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className={`w-full h-32 rounded-xl mb-5 flex items-center justify-center bg-gradient-to-br ${guide.color} relative overflow-hidden`}>
                  <span className="text-white text-opacity-20 text-6xl font-bold" style={{ fontFamily: 'Clash Display, sans-serif', opacity: 0.15 }}>PDF</span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Download size={32} className="text-white opacity-80" />
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full mb-3 inline-block"
                  style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)', fontFamily: 'Satoshi, sans-serif' }}>
                  {guide.category}
                </span>
                <h3 className="font-bold text-white mb-3" style={{ fontFamily: 'Clash Display, sans-serif' }}>{guide.title}</h3>
                <div className="flex items-center justify-between text-xs" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Satoshi, sans-serif' }}>
                  <span>{guide.pages} pages</span>
                  <span>{guide.downloads} downloads</span>
                </div>
                <button className="btn-primary w-full mt-5 justify-center text-sm" style={{ padding: '10px 16px' }}>
                  Download Free <Download size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Blog
  return (
    <div>
      <PageHeader tag="Insights & Ideas" title="The Nexus " highlight="Blog" subtitle="Expert insights on digital marketing, web development, AI, and business growth — delivered weekly." />
      <section className="py-10 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {['All', 'AI & Technology', 'SEO', 'Content', 'Design', 'Automation', 'Social Media'].map((cat) => (
              <button key={cat} className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={{
                  background: cat === 'All' ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)',
                  color: cat === 'All' ? '#a5b4fc' : 'rgba(255,255,255,0.5)',
                  border: `1px solid ${cat === 'All' ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  fontFamily: 'Satoshi, sans-serif',
                  cursor: 'pointer',
                }}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.map((post, i) => (
              <motion.div key={i} className="card group cursor-pointer" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className="w-full h-36 rounded-xl mb-5"
                  style={{
                    background: `linear-gradient(135deg, ${['rgba(79,70,229,0.3)','rgba(6,182,212,0.25)','rgba(139,92,246,0.25)','rgba(16,185,129,0.25)','rgba(236,72,153,0.25)','rgba(245,158,11,0.25)'][i % 6]}, rgba(255,255,255,0.03))`,
                  }} />
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full mb-3 inline-block"
                  style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)', fontFamily: 'Satoshi, sans-serif' }}>
                  {post.category}
                </span>
                <h3 className="font-bold text-white mb-3 group-hover:text-brand-300 transition-colors leading-snug"
                  style={{ fontFamily: 'Clash Display, sans-serif' }}>
                  {post.title}
                </h3>
                <div className="flex items-center justify-between text-xs" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Satoshi, sans-serif' }}>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime} read</span>
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1.5 mt-4 text-sm font-semibold" style={{ color: '#818cf8', fontFamily: 'Satoshi, sans-serif' }}>
                  Read more <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
