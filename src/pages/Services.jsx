import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import { services, navLinks } from '../data/siteData';

const serviceDetails = {
  'web-development': {
    title: 'Web Development',
    desc: 'We build fast, scalable, and secure web applications using cutting-edge technologies. From simple landing pages to complex SaaS platforms.',
    features: ['React, Next.js, Vue.js', 'Node.js & Python backends', 'REST & GraphQL APIs', 'Cloud infrastructure (AWS, GCP)', 'CI/CD pipelines', 'Performance optimization'],
  },
  'web-design': {
    title: 'Web Design',
    desc: 'Beautiful, functional designs that convert visitors into customers. We combine aesthetics with psychology to craft experiences that work.',
    features: ['UX/UI Design', 'Wireframing & Prototyping', 'Design Systems', 'Responsive Design', 'Accessibility (WCAG)', 'Brand Identity'],
  },
  'automation': {
    title: 'Automation',
    desc: 'Free your team from repetitive tasks. We build intelligent automation systems that save time, reduce errors, and scale your operations.',
    features: ['Workflow automation', 'API integrations', 'Zapier & Make flows', 'CRM automation', 'Email sequences', 'Reporting dashboards'],
  },
  'seo': {
    title: 'SEO Services',
    desc: 'Data-driven search engine optimization that delivers sustainable, long-term results. We play the long game and win.',
    features: ['Technical SEO audit', 'Keyword research', 'On-page optimization', 'Link building', 'Local SEO', 'Core Web Vitals'],
  },
  'content-marketing': {
    title: 'Content Marketing',
    desc: "Strategic content that educates, engages, and converts. We create content your audience actually wants to consume.",
    features: ['Content strategy', 'Blog writing', 'Case studies', 'White papers', 'Email newsletters', 'Video scripts'],
  },
  'social-media': {
    title: 'Social Media Marketing',
    desc: 'Build engaged communities and drive real business results from social media. Every post has a purpose.',
    features: ['Platform strategy', 'Content calendar', 'Community management', 'Paid social ads', 'Influencer outreach', 'Analytics & reporting'],
  },
  'ai-marketing': {
    title: 'AI Marketing',
    desc: 'Harness the power of artificial intelligence to personalize experiences, predict behavior, and automate at scale.',
    features: ['AI content generation', 'Predictive analytics', 'Personalization engines', 'Chatbot development', 'A/B testing automation', 'Customer segmentation'],
  },
};

export default function Services() {
  const { slug } = useParams();
  const detail = slug ? serviceDetails[slug] : null;
  const serviceNav = navLinks.find(l => l.label === 'Services')?.children || [];

  if (detail) {
    return (
      <div>
        <PageHeader tag="Our Services" title={detail.title} subtitle={detail.desc} />
        <section className="py-10 px-4 pb-24">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              <div className="card">
                <h3 className="heading-md text-white mb-6">What's Included</h3>
                <ul className="space-y-3">
                  {detail.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Satoshi, sans-serif' }}>
                      <CheckCircle size={16} style={{ color: '#818cf8', flexShrink: 0 }} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card flex flex-col justify-between">
                <div>
                  <h3 className="heading-md text-white mb-4">Ready to Get Started?</h3>
                  <p className="text-sm leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Satoshi, sans-serif' }}>
                    Book a free consultation and our experts will create a custom strategy tailored to your business goals.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link to="/contact/schedule" className="btn-primary justify-center" style={{ textDecoration: 'none' }}>
                    Book Free Consultation <ArrowRight size={16} />
                  </Link>
                  <Link to="/contact/quote" className="btn-outline justify-center" style={{ textDecoration: 'none' }}>
                    Get a Quote
                  </Link>
                </div>
              </div>
            </div>

            {/* Other services */}
            <h3 className="heading-md text-white mb-8">Explore Other Services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.filter(s => s.path !== `/services/${slug}`).slice(0, 6).map((service, i) => (
                <ServiceCard key={service.title} {...service} index={i} />
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        tag="Our Services"
        title="Everything You Need to "
        highlight="Win Online"
        subtitle="A complete suite of digital services built to drive real business growth — from design to development to AI-powered marketing."
      />
      {/* Sub-nav */}
      <div className="sticky top-16 lg:top-20 z-40 py-3 px-4 overflow-x-auto" style={{ background: 'rgba(6,9,18,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto flex items-center gap-2 w-max mx-auto">
          {serviceNav.map((s) => (
            <Link key={s.path} to={s.path} className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all"
              style={{ color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.05)', textDecoration: 'none', fontFamily: 'Satoshi, sans-serif' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'white'; e.currentTarget.style.background = 'rgba(99,102,241,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
            >
              <s.icon size={13} /> {s.label}
            </Link>
          ))}
        </div>
      </div>

      <section className="py-16 px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
