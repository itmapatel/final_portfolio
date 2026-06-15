import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─── Animated counter hook ─── */
function useCounter(target, duration = 2000, trigger) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

/* ─── Stat card ─── */
const StatCard = ({ value, suffix = '', label, icon, trigger }) => {
  const count = useCounter(value, 1800, trigger);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative group"
    >
      <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm
                      hover:bg-white/10 hover:border-[#ff2a2a]/40 transition-all duration-500
                      hover:shadow-[0_0_40px_rgba(255,42,42,0.15)] overflow-hidden">
        {/* glow accent */}
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#ff2a2a]/10 rounded-full blur-2xl
                        group-hover:bg-[#ff2a2a]/20 transition-all duration-500" />
        <div className="relative z-10">
          <div className="text-[#ff2a2a] mb-3">{icon}</div>
          <div className="flex items-end gap-1 mb-1">
            <span className="text-4xl font-black text-white tabular-nums">{count}</span>
            <span className="text-2xl font-black text-[#ff2a2a] mb-0.5">{suffix}</span>
          </div>
          <p className="text-gray-400 text-sm font-medium tracking-wide">{label}</p>
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Skill bar ─── */
const SkillBar = ({ name, level, color = '#ff2a2a', delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-gray-300">{name}</span>
        <span className="text-xs font-bold text-[#ff2a2a]">{level}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, #ff6b6b)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

/* ─── Journey timeline item ─── */
const TimelineItem = ({ year, title, company, description, isLast, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="relative flex gap-6 group"
  >
    {/* line + dot */}
    <div className="flex flex-col items-center shrink-0">
      <div className="w-4 h-4 rounded-full border-2 border-[#ff2a2a] bg-black
                      group-hover:bg-[#ff2a2a] transition-colors duration-300 z-10 mt-1" />
      {!isLast && <div className="w-px flex-1 bg-gradient-to-b from-[#ff2a2a]/50 to-transparent mt-2" />}
    </div>
    {/* content */}
    <div className="pb-8">
      <span className="text-xs font-bold text-[#ff2a2a] tracking-widest uppercase">{year}</span>
      <h4 className="text-lg font-black text-white mt-0.5">{title}</h4>
      <p className="text-sm font-semibold text-gray-400 mb-2">{company}</p>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

/* ─── Tech pill ─── */
const TechPill = ({ name, icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    whileHover={{ scale: 1.08, y: -2 }}
    className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full
               hover:border-[#ff2a2a]/50 hover:bg-[#ff2a2a]/10 transition-all duration-300 cursor-default"
  >
    <span className="text-lg">{icon}</span>
    <span className="text-sm font-semibold text-gray-300">{name}</span>
  </motion.div>
);

/* ─── Main Component ─── */
const About = () => {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });

  const stats = [
    {
      value: 5,
      suffix: '+',
      label: 'Years of Experience',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    },
    {
      value: 120,
      suffix: '+',
      label: 'Projects Delivered',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      value: 98,
      suffix: '%',
      label: 'Client Satisfaction',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      value: 50,
      suffix: '+',
      label: 'Brand Identities',
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      )
    },
  ];

  const skills = [
    { name: 'React / Next.js', level: 93, delay: 0.1 },
    { name: 'Node.js / Express', level: 88, delay: 0.2 },
    { name: 'MongoDB / PostgreSQL', level: 82, delay: 0.3 },
    { name: 'UI / UX Design', level: 90, delay: 0.4 },
    { name: 'Digital Marketing & SEO', level: 95, delay: 0.5 },
    { name: 'Video Editing & Motion', level: 85, delay: 0.6 },
  ];

  const timeline = [
    {
      year: '2024 – Present',
      title: 'Lead Full-Stack Developer & Digital Strategist',
      company: 'Freelance / Remote — Indore, India',
      description: 'Architecting end-to-end web platforms, mobile apps, and data-driven marketing funnels for global clients across e-commerce, healthcare, and SaaS industries.',
    },
    {
      year: '2022 – 2024',
      title: 'Senior Web Developer & Social Media Manager',
      company: 'Creative Agency, Vijay Nagar, Indore',
      description: 'Led a team of 6 engineers to deliver 40+ production-grade projects. Implemented CI/CD pipelines, component libraries, and performance optimization frameworks.',
    },
    {
      year: '2021 – 2022',
      title: 'Frontend Developer & Content Creator',
      company: 'Digital Startup, Indore',
      description: 'Built responsive React applications and managed brand content across 10+ social channels, achieving 3× growth in organic reach within 6 months.',
    },
    {
      year: '2019 – 2021',
      title: 'Web & App Development Graduate',
      company: 'Tech Institute, Indore',
      description: 'Deep-dived into full-stack development, UI/UX principles, and digital marketing strategy — laying the foundation for a career built on data and design.',
    },
  ];

  const techStack = [
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Tailwind', icon: '🎨' },
    { name: 'Figma', icon: '🖌️' },
    { name: 'Firebase', icon: '🔥' },
    { name: 'Docker', icon: '🐳' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'AWS', icon: '☁️' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'Adobe CC', icon: '🎞️' },
  ];

  const specialisms = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: 'Full-Stack Engineering',
      desc: 'React, Node.js, and cloud-first architectures that scale from startup to enterprise.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Digital Marketing',
      desc: 'Data-driven campaigns across SEO, SEM, Meta Ads, and content ecosystems.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M15 10l4.553-2.07A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.89L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
        </svg>
      ),
      title: 'Video Production',
      desc: 'Cinematic storytelling, motion graphics, and high-conversion social content.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Brand Strategy',
      desc: 'Visual identity systems, UX research, and brand narratives that convert.',
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-[#080808] pt-28 pb-0 w-full overflow-hidden font-sans"
    >
      {/* ── Ambient background glows ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-[#ff2a2a]/6 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#ff2a2a]/4 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#ff2a2a]/5 rounded-full blur-[80px]" />
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* ══════════════════════════════════════════
            SECTION HEADER
        ══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          {/* eyebrow */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#ff2a2a]/30 bg-[#ff2a2a]/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#ff2a2a] animate-pulse" />
            <span className="text-[#ff2a2a] text-xs font-bold tracking-[0.2em] uppercase">About Me</span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
            Crafting Digital
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#ff2a2a] to-[#ff7070]">
                Experiences
              </span>
              {/* underline doodle */}
              <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 8 Q75 2 150 7 Q225 12 298 5" stroke="#ff2a2a" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
            {' '}That Convert
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            I'm <span className="text-white font-bold">Vikas Patel</span> — a full-stack developer, digital marketer
            &amp; creative strategist based in <span className="text-[#ff2a2a] font-semibold">Indore, India</span>.
            I turn bold ideas into high-performance digital products.
          </p>
        </motion.div>

        {/* ══════════════════════════════════════════
            STATS ROW
        ══════════════════════════════════════════ */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} trigger={statsInView} />
          ))}
        </div>

        {/* ══════════════════════════════════════════
            IDENTITY + SPECIALISMS
        ══════════════════════════════════════════ */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-28">

          {/* Left — identity card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* big glassy card */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm">
              {/* profile photo strip */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src="/hero_bg.png"
                  alt="Vikas Patel"
                  className="w-full h-full object-cover object-top scale-110 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />

                {/* floating badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/70 backdrop-blur-md rounded-full border border-white/20">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white text-xs font-bold">Available for projects</span>
                </div>

                {/* location badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-[#ff2a2a]/90 backdrop-blur-md rounded-full">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span className="text-white text-xs font-bold">Indore, India</span>
                </div>
              </div>

              {/* text area */}
              <div className="p-8">
                <h3 className="text-3xl font-black text-white mb-1">Vikas Patel</h3>
                <p className="text-[#ff2a2a] font-bold text-sm tracking-widest uppercase mb-5">
                  Full-Stack Developer · Digital Marketer · Video Creator
                </p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  With over 5 years of hands-on experience, I architect scalable web applications,
                  design brand identities, and craft content strategies that drive measurable growth.
                  My work sits at the intersection of technology, creativity, and data.
                </p>

                {/* social links */}
                <div className="flex gap-3">
                  {[
                    { label: 'GitHub', href: '#', icon: (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                    )},
                    { label: 'LinkedIn', href: '#', icon: (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    )},
                    { label: 'Instagram', href: '#', icon: (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                      </svg>
                    )},
                    { label: 'YouTube', href: '#', icon: (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    )},
                  ].map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10
                                 text-gray-400 hover:text-white hover:bg-[#ff2a2a] hover:border-[#ff2a2a]
                                 transition-all duration-300"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* floating achievement chip */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-4 bg-gradient-to-r from-[#ff2a2a] to-[#cc0000] text-white rounded-2xl px-5 py-3 shadow-[0_8px_30px_rgba(255,42,42,0.4)]"
            >
              <p className="text-xs font-bold opacity-80 uppercase tracking-wider">Avg. Delivery</p>
              <p className="text-2xl font-black leading-tight">7 Days</p>
            </motion.div>
          </motion.div>

          {/* Right — specialisms grid */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-5">
                <span className="text-[#ff2a2a] text-xs font-bold tracking-widest uppercase">What I Do</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
                Where Technology
                <br />Meets Creativity
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                I bridge the gap between stunning design and bulletproof engineering — delivering
                products that look world-class and perform even better.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {specialisms.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group p-5 rounded-2xl bg-white/5 border border-white/10
                             hover:bg-[#ff2a2a]/10 hover:border-[#ff2a2a]/40
                             transition-all duration-400 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#ff2a2a]/20 text-[#ff2a2a] flex items-center justify-center mb-3
                                  group-hover:bg-[#ff2a2a] group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            SKILLS
        ══════════════════════════════════════════ */}
        <div className="grid md:grid-cols-2 gap-16 mb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-6">
              <span className="text-[#ff2a2a] text-xs font-bold tracking-widest uppercase">Expertise</span>
            </div>
            <h3 className="text-3xl font-black text-white mb-8">Core Skill Set</h3>
            <div className="space-y-5">
              {skills.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </motion.div>

          {/* Tech stack cloud */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-6">
              <span className="text-[#ff2a2a] text-xs font-bold tracking-widest uppercase">Tech Stack</span>
            </div>
            <h3 className="text-3xl font-black text-white mb-8">Tools & Technologies</h3>
            <div className="flex flex-wrap gap-3">
              {techStack.map((t, i) => (
                <TechPill key={t.name} {...t} delay={i * 0.05} />
              ))}
            </div>

            {/* Philosophy quote */}
            <div className="mt-10 p-6 rounded-2xl border border-[#ff2a2a]/20 bg-[#ff2a2a]/5 relative overflow-hidden">
              <div className="absolute top-3 left-5 text-[#ff2a2a]/30 text-6xl font-serif leading-none">"</div>
              <p className="text-gray-300 italic text-sm leading-relaxed relative z-10 pl-4 pt-3">
                Great products are born where empathy for the user meets the precision of engineering.
                I build both halves of that equation.
              </p>
              <p className="text-[#ff2a2a] font-bold text-xs mt-3 pl-4">— Vikas Patel</p>
            </div>
          </motion.div>
        </div>

        {/* ══════════════════════════════════════════
            JOURNEY TIMELINE
        ══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-24"
        >
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-5">
              <span className="text-[#ff2a2a] text-xs font-bold tracking-widest uppercase">My Journey</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-white">
              5+ Years of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2a2a] to-[#ff7070]">
                Building
              </span>
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16">
            {timeline.map((item, i) => (
              <TimelineItem
                key={item.year}
                {...item}
                isLast={i === timeline.length - 1}
                delay={i * 0.15}
              />
            ))}
          </div>
        </motion.div>

        {/* ══════════════════════════════════════════
            VALUES / PILLARS
        ══════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-0"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#ff2a2a]/10 via-transparent to-transparent p-10 md:p-14">
            {/* bg texture */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative z-10">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-black text-white">
                  What Drives Every Project
                </h3>
                <p className="text-gray-400 mt-3">The non-negotiable principles behind my work</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  {
                    emoji: '⚡',
                    title: 'Speed',
                    desc: 'Fast load times, rapid delivery, and agile iteration cycles.',
                  },
                  {
                    emoji: '🎯',
                    title: 'Precision',
                    desc: 'Pixel-perfect execution with zero compromise on quality.',
                  },
                  {
                    emoji: '📈',
                    title: 'Growth',
                    desc: 'Every decision is measured against its impact on your KPIs.',
                  },
                  {
                    emoji: '🔐',
                    title: 'Reliability',
                    desc: 'Secure, tested, and production-hardened from day one.',
                  },
                ].map((v, i) => (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="text-center p-5"
                  >
                    <div className="text-4xl mb-3">{v.emoji}</div>
                    <h4 className="text-white font-black text-lg mb-2">{v.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{v.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full
                             bg-[#ff2a2a] hover:bg-[#cc0000] text-white font-bold text-sm tracking-wide
                             transition-all duration-300 hover:shadow-[0_8px_30px_rgba(255,42,42,0.45)]
                             hover:scale-105"
                >
                  Start a Project
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </a>
                <a
                  href="https://wa.me/916265901311"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full
                             border border-white/20 text-white font-bold text-sm tracking-wide
                             hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Me
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Bottom wave into next section ── */}
      <div className="relative mt-24 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-20 md:h-28 fill-white">
          <path d="M0,60 C240,100 480,0 720,60 C960,120 1200,20 1440,60 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
};

export default About;
