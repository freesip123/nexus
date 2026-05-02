import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ title, icon: Icon, color, desc, path, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link to={path} style={{ textDecoration: 'none' }}>
        <div className="card group h-full cursor-pointer" style={{ height: '100%' }}>
          <div className={`w-12 h-12 rounded-xl mb-5 flex items-center justify-center bg-gradient-to-br ${color}`}
            style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
            <Icon size={22} className="text-white" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors"
            style={{ fontFamily: 'Clash Display, sans-serif' }}>
            {title}
          </h3>
          <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Satoshi, sans-serif' }}>
            {desc}
          </p>
          <div className="flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: '#818cf8', fontFamily: 'Satoshi, sans-serif' }}>
            Learn more
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
