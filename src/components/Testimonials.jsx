import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/* ─────────────────────────────────────────────
   DATA — Authentic Indore local client reviews
───────────────────────────────────────────── */
const reviews = [
  {
    name: 'Rahul Sharma',
    role: 'Owner, Sharma Sweets & Bakery',
    location: 'Vijay Nagar, Indore',
    avatar: '/avatar_m1.png',
    rating: 5,
    platform: 'google',
    date: '2 weeks ago',
    service: 'Website + Social Media',
    text: 'Vikas bhai ne humari bakery ki website aur Instagram page dono sambhal liye. Pehle sirf word of mouth se customers aate the, ab online orders bhi aane lage hain. Bahut professional kaam kiya, sach mein impressed ho gaya. Indore mein itna achha digital work dekhne ko nahi milta.',
    highlight: 'Online orders started within 3 weeks',
  },
  {
    name: 'Priya Malviya',
    role: 'Director, Malviya Fashion House',
    location: 'Sapna Sangeeta, Indore',
    avatar: '/avatar_f1.png',
    rating: 5,
    platform: 'google',
    date: '1 month ago',
    service: 'E-commerce Website',
    text: 'Our boutique needed a proper online store before the wedding season. Vikas delivered a stunning website in just 10 days. The product pages look gorgeous and our customers keep saying it feels like a big brand. Sales on our website doubled this season compared to last year. Very happy!',
    highlight: 'Website delivered in 10 days',
  },
  {
    name: 'Deepak Verma',
    role: 'Proprietor, DV Real Estate',
    location: 'Scheme 54, Indore',
    avatar: '/avatar_m2.png',
    rating: 5,
    platform: 'instagram',
    date: '3 weeks ago',
    service: 'Lead Generation + Website',
    text: 'Real estate mein competition bahut zyada hai Indore mein. Vikas ne meri website aisi banayi ki clients seedha WhatsApp karne lagte hain. Ek mahine mein 20+ genuine leads mili jo pehle sirf 4-5 aati thi. Insta Reels bhi bahut branded lag rahi hain. Best investment meine ki!',
    highlight: '5× more leads in first month',
  },
  {
    name: 'Sneha Rathore',
    role: 'Founder, SnehaCares Clinic',
    location: 'Palasia, Indore',
    avatar: '/avatar_f2.png',
    rating: 5,
    platform: 'google',
    date: '5 days ago',
    service: 'Website + Booking System',
    text: "Our clinic's online presence was zero. Vikas not only built the website but also set up an online appointment system. Now patients can book directly. The design is very clean and professional — exactly what a health clinic needs. Response from patients has been overwhelming. Highly recommend to all Indore businesses.",
    highlight: 'Online bookings up 40% in first month',
  },
  {
    name: 'Ankit Patidar',
    role: 'Co-founder, TechZone Computers',
    location: 'Geeta Bhawan, Indore',
    avatar: '/avatar_m3.png',
    rating: 5,
    platform: 'whatsapp',
    date: '2 months ago',
    service: 'Full-Stack Web App',
    text: 'We needed a custom inventory management + billing system for our shop. Vikas built a complete web app with login, stock tracking and invoice generation. Jo cheez hum soch rahe the woh exactly bana di aur budget mein bhi tha. Indore mein aise skilled developer milna mushkil hai. 100% recommend.',
    highlight: 'Custom app built within budget',
  },
  {
    name: 'Rajesh Chouhan',
    role: 'Manager, Chouhan Motors',
    location: 'AB Road, Indore',
    avatar: '/avatar_m4.png',
    rating: 5,
    platform: 'google',
    date: '3 months ago',
    service: 'Video + Social Media',
    text: 'Humari showroom ke liye promotional videos aur reels banayi Vikas ne. Quality dekh ke lagta hai koi badi agency ka kaam hai. Facebook aur Instagram par views aur enquiries dono badhiye. Diwali campaign mein record sales aayi. Bahut reasonable price mein top quality. Agar Indore mein ho toh isse hi contact karo.',
    highlight: 'Record Diwali sales after campaign',
  },
];

/* ─── Platform badge ─── */
const PlatformBadge = ({ platform }) => {
  const config = {
    google: {
      bg: 'bg-white border border-gray-200',
      label: 'Google Review',
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      ),
    },
    instagram: {
      bg: 'bg-gradient-to-br from-purple-500 to-pink-500',
      label: 'Instagram DM',
      icon: (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      ),
    },
    whatsapp: {
      bg: 'bg-[#25D366]',
      label: 'WhatsApp',
      icon: (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
    },
  };
  const { bg, label, icon } = config[platform] || config.google;
  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${bg} ${platform === 'google' ? 'text-gray-700' : 'text-white'}`}>
      {icon}
      <span>{label}</span>
    </div>
  );
};

/* ─── Star rating ─── */
const Stars = ({ rating }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-gray-600'}`}
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </div>
);

/* ─── Single Review Card ─── */
const ReviewCard = ({ review, featured = false }) => (
  <div
    className={`relative flex flex-col rounded-3xl p-6 md:p-7 transition-all duration-300 group shrink-0
      ${featured
        ? 'bg-gradient-to-br from-[#ff2a2a] to-[#cc0000] text-white shadow-[0_20px_60px_rgba(255,42,42,0.35)]'
        : 'bg-[#111111] border border-white/8 hover:border-[#ff2a2a]/30 hover:shadow-[0_10px_40px_rgba(255,42,42,0.1)]'
      }`}
    style={{ width: '340px' }}
  >
    {/* quote icon */}
    <svg
      className={`absolute top-5 right-6 w-10 h-10 opacity-15 ${featured ? 'text-white' : 'text-[#ff2a2a]'}`}
      fill="currentColor" viewBox="0 0 24 24"
    >
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
    </svg>

    {/* header */}
    <div className="flex items-start gap-3 mb-4">
      <div className="relative shrink-0">
        <img
          src={review.avatar}
          alt={review.name}
          className={`w-12 h-12 rounded-2xl object-cover ${featured ? 'ring-2 ring-white/40' : 'ring-2 ring-white/10'}`}
        />
        {/* verified tick */}
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow">
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/>
          </svg>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`font-black text-sm leading-tight ${featured ? 'text-white' : 'text-white'}`}>{review.name}</h4>
        <p className={`text-xs font-medium truncate ${featured ? 'text-red-100' : 'text-gray-400'}`}>{review.role}</p>
        <div className={`flex items-center gap-1 mt-0.5 text-xs ${featured ? 'text-red-200' : 'text-gray-500'}`}>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <span>{review.location}</span>
        </div>
      </div>
    </div>

    {/* stars + platform */}
    <div className="flex items-center justify-between mb-4">
      <Stars rating={review.rating} />
      <PlatformBadge platform={review.platform} />
    </div>

    {/* review text */}
    <p className={`text-sm leading-relaxed flex-1 mb-4 ${featured ? 'text-red-50' : 'text-gray-400'}`}>
      "{review.text}"
    </p>

    {/* highlight pill */}
    <div className={`flex items-center gap-2 p-3 rounded-xl text-xs font-bold
      ${featured ? 'bg-white/15 text-white' : 'bg-[#ff2a2a]/10 text-[#ff2a2a] border border-[#ff2a2a]/20'}`}>
      <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>
      {review.highlight}
    </div>

    {/* footer */}
    <div className={`flex items-center justify-between mt-4 pt-4 border-t text-xs font-medium
      ${featured ? 'border-white/20 text-red-200' : 'border-white/8 text-gray-600'}`}>
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold
        ${featured ? 'bg-white/20 text-white' : 'bg-white/5 text-gray-400'}`}>
        {review.service}
      </span>
      <span>{review.date}</span>
    </div>
  </div>
);

/* ─── Infinite marquee row ─── */
const MarqueeRow = ({ items, speed = 35, reverse = false }) => {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden w-full">
      <motion.div
        className="flex gap-5"
        animate={{ x: reverse ? ['0%', '50%'] : ['0%', '-50%'] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        style={{ width: 'max-content' }}
      >
        {doubled.map((review, i) => (
          <ReviewCard key={`${review.name}-${i}`} review={review} featured={i === 1} />
        ))}
      </motion.div>
    </div>
  );
};

/* ─── Trust bar item ─── */
const TrustItem = ({ icon, value, label }) => (
  <div className="flex flex-col items-center gap-1 px-6 py-4">
    <div className="text-[#ff2a2a] mb-1">{icon}</div>
    <span className="text-2xl font-black text-white">{value}</span>
    <span className="text-xs text-gray-500 font-medium text-center">{label}</span>
  </div>
);

/* ═══════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════ */
const Testimonials = () => {
  const row1 = reviews.slice(0, 3);
  const row2 = reviews.slice(3);

  return (
    <section id="testimonials" className="relative bg-[#0a0a0a] py-28 w-full overflow-hidden font-sans">

      {/* ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#ff2a2a]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#ff2a2a]/4 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#ff2a2a]/30 bg-[#ff2a2a]/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#ff2a2a] animate-pulse" />
            <span className="text-[#ff2a2a] text-xs font-bold tracking-[0.2em] uppercase">Client Feedback</span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight mb-5">
            Real Words From
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2a2a] to-[#ff7070]">
              Real Indore Clients
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            These aren't stock photos or made-up names. These are actual businesses in Indore who trusted me with their digital growth — and got results.
          </p>
        </motion.div>

        {/* ── Trust bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-0 mb-16"
        >
          <div className="flex flex-wrap justify-center divide-x divide-white/10 bg-white/4 border border-white/10 rounded-2xl overflow-hidden">
            {[
              {
                value: '4.9★',
                label: 'Google Rating',
                icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                ),
              },
              {
                value: '120+',
                label: 'Projects Completed',
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                ),
              },
              {
                value: '98%',
                label: 'Repeat Clients',
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                ),
              },
              {
                value: '5 Yrs',
                label: 'Serving Indore',
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                ),
              },
            ].map((t) => (
              <TrustItem key={t.label} {...t} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Marquee rows ── */}
      <div className="space-y-5 w-full mb-0">
        <MarqueeRow items={row1} speed={40} reverse={false} />
        <MarqueeRow items={row2} speed={32} reverse={true} />
      </div>

      {/* ── Bottom CTA ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 p-10 md:p-14 text-center"
          style={{ background: 'linear-gradient(135deg, #111 0%, #1a0a0a 100%)' }}
        >
          {/* subtle dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#ff2a2a]/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* avatar stack */}
            <div className="flex justify-center -space-x-3 mb-5">
              {['/avatar_m1.png', '/avatar_f1.png', '/avatar_m2.png', '/avatar_f2.png', '/avatar_m3.png'].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="client"
                  className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] object-cover"
                />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-[#ff2a2a] flex items-center justify-center text-white text-xs font-black">
                +115
              </div>
            </div>

            <h3 className="text-3xl md:text-4xl font-black text-white mb-3">
              Join 120+ Happy Clients Across Indore
            </h3>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              From Vijay Nagar to AB Road — local businesses trust me to deliver real, measurable results. Let's build yours next.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/916265901311"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full
                           bg-[#25D366] hover:bg-[#1da851] text-white font-bold text-sm
                           transition-all duration-300 hover:shadow-[0_8px_30px_rgba(37,211,102,0.35)] hover:scale-105"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full
                           border border-[#ff2a2a]/40 text-[#ff2a2a] font-bold text-sm
                           hover:bg-[#ff2a2a] hover:text-white hover:border-[#ff2a2a]
                           transition-all duration-300 hover:scale-105"
              >
                Get a Free Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
