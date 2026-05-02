import { motion } from 'framer-motion';

export default function PageHeader({ tag, title, subtitle, highlight }) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <section className="relative pt-36 pb-20 px-4 text-center overflow-hidden">
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '400px',
        background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div className="max-w-4xl mx-auto relative">
        {tag && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="section-tag">{tag}</span>
          </motion.div>
        )}
        <motion.h1
          className="heading-xl text-white mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {highlight ? (
            <>
              {parts[0]}
              <span className="text-gradient">{highlight}</span>
              {parts[1]}
            </>
          ) : title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Satoshi, sans-serif' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
