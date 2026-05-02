import {
  Code2, Palette, Zap, Search, FileText, Share2, Brain,
  BookOpen, Users, Briefcase, Star,
  FolderOpen, Trophy,
  BookMarked, Download,
  HelpCircle, MessageSquare, Calendar
} from 'lucide-react';

export const navLinks = [
  { label: 'Home', path: '/' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'Web Development', path: '/services/web-development', icon: Code2, desc: 'Full-stack solutions built to scale' },
      { label: 'Web Design', path: '/services/web-design', icon: Palette, desc: 'Stunning, conversion-first designs' },
      { label: 'Automation', path: '/services/automation', icon: Zap, desc: 'Streamline workflows with AI power' },
      { label: 'SEO Services', path: '/services/seo', icon: Search, desc: 'Dominate search rankings organically' },
      { label: 'Content Marketing', path: '/services/content-marketing', icon: FileText, desc: 'Stories that convert and inspire' },
      { label: 'Social Media Marketing', path: '/services/social-media', icon: Share2, desc: 'Build communities that drive growth' },
      { label: 'AI Marketing', path: '/services/ai-marketing', icon: Brain, desc: 'Next-gen marketing powered by AI' },
    ]
  },
  {
    label: 'About Us',
    path: '/about',
    children: [
      { label: 'Our Story', path: '/about/story', icon: BookOpen, desc: 'How we became industry leaders' },
      { label: 'Team', path: '/about/team', icon: Users, desc: 'Meet the minds behind the magic' },
      { label: 'Careers', path: '/about/careers', icon: Briefcase, desc: 'Join our growing team' },
      { label: 'Testimonials', path: '/about/testimonials', icon: Star, desc: 'What our clients say about us' },
    ]
  },
  {
    label: 'Portfolio',
    path: '/portfolio',
    children: [
      { label: 'Case Studies', path: '/portfolio/case-studies', icon: FolderOpen, desc: 'Deep dives into our best work' },
      { label: 'Client Success Stories', path: '/portfolio/success-stories', icon: Trophy, desc: 'Real results, real impact' },
    ]
  },
  {
    label: 'Resources',
    path: '/resources',
    children: [
      { label: 'Blog', path: '/resources/blog', icon: BookMarked, desc: 'Insights from our experts' },
      { label: 'Guides & eBooks', path: '/resources/guides', icon: Download, desc: 'Free resources to grow faster' },
    ]
  },
  {
    label: 'Contact',
    path: '/contact',
    children: [
      { label: 'FAQ', path: '/contact/faq', icon: HelpCircle, desc: 'Answers to common questions' },
      { label: 'Get a Quote', path: '/contact/quote', icon: MessageSquare, desc: 'Start your project today' },
      { label: 'Schedule Consultation', path: '/contact/schedule', icon: Calendar, desc: 'Book a free strategy call' },
    ]
  },
];

export const services = [
  { title: 'Web Development', icon: Code2, color: 'from-brand-600 to-brand-400', desc: 'Scalable, performant web apps built with modern tech stacks. From MVPs to enterprise platforms.', path: '/services/web-development' },
  { title: 'Web Design', icon: Palette, color: 'from-purple-600 to-pink-400', desc: 'Beautiful, conversion-optimized designs that captivate users and drive business results.', path: '/services/web-design' },
  { title: 'Automation', icon: Zap, color: 'from-yellow-600 to-orange-400', desc: 'Eliminate repetitive tasks with smart automation. Save time, reduce errors, scale operations.', path: '/services/automation' },
  { title: 'SEO Services', icon: Search, color: 'from-green-600 to-emerald-400', desc: 'Data-driven SEO strategies that put you at the top of search results and keep you there.', path: '/services/seo' },
  { title: 'Content Marketing', icon: FileText, color: 'from-cyan-600 to-blue-400', desc: 'Compelling content that educates, engages, and converts your target audience.', path: '/services/content-marketing' },
  { title: 'Social Media Marketing', icon: Share2, color: 'from-rose-600 to-pink-400', desc: 'Strategic social presence that builds communities and drives measurable growth.', path: '/services/social-media' },
  { title: 'AI Marketing', icon: Brain, color: 'from-violet-600 to-brand-400', desc: 'Harness artificial intelligence to personalize campaigns and predict customer behavior.', path: '/services/ai-marketing' },
];

export const stats = [
  { value: '350+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '12x', label: 'Average ROI' },
  { value: '40+', label: 'Team Members' },
];

export const testimonials = [
  { name: 'Sarah Chen', role: 'CEO, TechFlow Inc.', avatar: 'SC', text: 'Nexus transformed our digital presence completely. Revenue up 340% in just 8 months. Truly exceptional work.', rating: 5 },
  { name: 'Marcus Rodriguez', role: 'CMO, GrowthBase', avatar: 'MR', text: 'Their AI marketing strategies are unlike anything we\'ve seen. Our CAC dropped by 60% while conversions tripled.', rating: 5 },
  { name: 'Emily Watson', role: 'Founder, Bloom Studio', avatar: 'EW', text: 'The design team is world-class. They understood our brand instantly and built something we\'re genuinely proud of.', rating: 5 },
];

export const team = [
  { name: 'Alex Rivera', role: 'CEO & Founder', avatar: 'AR', bio: 'Serial entrepreneur with 15+ years building digital businesses across 3 continents.' },
  { name: 'Priya Sharma', role: 'Head of Design', avatar: 'PS', bio: 'Former lead designer at top Silicon Valley firms, bringing world-class aesthetics to every project.' },
  { name: 'James Liu', role: 'CTO', avatar: 'JL', bio: 'Full-stack architect specializing in scalable systems and cutting-edge AI integrations.' },
  { name: 'Sofia Müller', role: 'Head of Growth', avatar: 'SM', bio: 'Growth strategist who has scaled 20+ companies from zero to millions in revenue.' },
  { name: 'Raj Patel', role: 'AI Lead', avatar: 'RP', bio: 'PhD in Machine Learning, pioneering next-generation AI marketing solutions.' },
  { name: 'Camille Dubois', role: 'Content Director', avatar: 'CD', bio: 'Award-winning content strategist with a knack for stories that convert.' },
];

export const caseStudies = [
  { client: 'FinanceForward', industry: 'FinTech', result: '+420% revenue', tag: 'Web Dev + SEO', desc: 'Complete digital transformation for a fintech startup, from MVP to market leader in 14 months.' },
  { client: 'RetailNova', industry: 'E-Commerce', result: '+280% conversions', tag: 'Design + Marketing', desc: 'Redesigned UX and implemented AI-driven personalization, tripling conversion rates.' },
  { client: 'HealthPath', industry: 'HealthTech', result: '12M users acquired', tag: 'Growth + Automation', desc: 'Growth strategy and marketing automation that drove exponential user acquisition.' },
  { client: 'EduLeap', industry: 'EdTech', result: '+650% organic traffic', tag: 'SEO + Content', desc: 'Comprehensive content strategy that made EduLeap the go-to resource in their niche.' },
];

export const blogPosts = [
  { title: 'The Future of AI Marketing in 2025', category: 'AI & Technology', readTime: '8 min', date: 'Dec 15, 2024' },
  { title: 'Why 90% of SaaS Companies Fail at SEO (And How to Fix It)', category: 'SEO', readTime: '12 min', date: 'Dec 10, 2024' },
  { title: 'Building a $10M Business with Content Marketing Alone', category: 'Content', readTime: '10 min', date: 'Dec 5, 2024' },
  { title: 'Automation Workflows That Will 10x Your Team\'s Productivity', category: 'Automation', readTime: '7 min', date: 'Nov 28, 2024' },
  { title: 'Web Design Trends Dominating 2025', category: 'Design', readTime: '6 min', date: 'Nov 20, 2024' },
  { title: 'The Complete Guide to Social Media ROI Measurement', category: 'Social Media', readTime: '15 min', date: 'Nov 15, 2024' },
];

export const faqs = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary by scope. A website redesign takes 4-8 weeks, while full digital transformation projects run 3-6 months. We\'ll give you a precise timeline after our initial discovery call.' },
  { q: 'What industries do you specialize in?', a: 'We work across SaaS, FinTech, E-Commerce, HealthTech, and EdTech primarily, but our methodologies apply to any digital-first business.' },
  { q: 'Do you offer ongoing retainer services?', a: 'Absolutely. Most clients engage us on a retainer basis for continuous growth marketing, SEO maintenance, and development support.' },
  { q: 'What does your pricing look like?', a: 'Pricing is project-based and depends on scope and complexity. Projects start from $5,000 for focused engagements. Use our Get a Quote form for a precise estimate.' },
  { q: 'Can you work with our existing tech stack?', a: 'Yes. Our team is proficient in all major frameworks and platforms. We assess your existing infrastructure and integrate seamlessly.' },
];
