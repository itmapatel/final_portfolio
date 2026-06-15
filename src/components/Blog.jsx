import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Clock, Tag, ChevronRight, Share2, BookOpen, Calendar } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: "10 Proven SEO Strategies That Actually Work in 2026",
    slug: "seo-strategies-2026",
    date: "June 10, 2026",
    dateISO: "2026-06-10",
    readTime: "8 min read",
    category: "SEO",
    categoryColor: "#4f46e5",
    excerpt: "Discover the latest SEO strategies that top agencies use to dominate Google rankings in 2026 — from Core Web Vitals to AI-driven content optimization.",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["SEO", "Digital Marketing", "Google Rankings", "Content Strategy"],
    author: "Vikas Patel",
    authorRole: "Full-Stack Developer & Digital Marketing Expert",
    content: [
      {
        type: "intro",
        text: "Search Engine Optimization has evolved dramatically in 2026. With Google's AI Overviews now appearing on over 65% of search results, the old playbook is obsolete. Here's what actually works today — strategies I personally use to rank my clients' websites on page one."
      },
      {
        type: "h2",
        text: "1. Optimize for Google's AI Overviews (SGE)"
      },
      {
        type: "paragraph",
        text: "Google's Search Generative Experience (SGE) changed everything. Your content must now directly answer questions in the first 100 words. Use structured data markup (FAQ, HowTo, Article schema) to increase your chances of being cited in AI-generated summaries. Sites with clear, authoritative answers see a 3x increase in click-through rates."
      },
      {
        type: "h2",
        text: "2. Core Web Vitals: LCP Under 2.5 Seconds"
      },
      {
        type: "paragraph",
        text: "Google's page experience signals are now a confirmed ranking factor. Largest Contentful Paint (LCP) must be under 2.5s, Cumulative Layout Shift (CLS) under 0.1, and Interaction to Next Paint (INP) under 200ms. Use React with lazy loading, image optimization (WebP/AVIF), and a CDN. Our clients saw a 40% ranking boost after fixing Core Web Vitals alone."
      },
      {
        type: "h2",
        text: "3. E-E-A-T: Experience, Expertise, Authoritativeness, Trust"
      },
      {
        type: "paragraph",
        text: "Google's Quality Rater Guidelines emphasize E-E-A-T more than ever. Add author bios with credentials, link to authoritative sources, display client reviews, and get featured in industry publications. For service businesses, a verified Google Business Profile with consistent NAP (Name, Address, Phone) is non-negotiable."
      },
      {
        type: "h2",
        text: "4. Semantic SEO & Topic Clusters"
      },
      {
        type: "paragraph",
        text: "Stop targeting single keywords. Build topic clusters — a pillar page covering a broad topic linked to 10-15 supporting articles. This signals topical authority to Google. For a web development agency, your pillar might be 'Web Development Services' with clusters around React, Node.js, performance optimization, and more."
      },
      {
        type: "h2",
        text: "5. Video SEO: Rank on YouTube and Google Simultaneously"
      },
      {
        type: "paragraph",
        text: "Video results now appear in 62% of Google searches. Create keyword-optimized videos with transcripts, chapters, and structured data. Embed videos on your service pages — they increase time-on-page by 2.6x, which Google interprets as a positive quality signal."
      },
      {
        type: "h2",
        text: "6. Local SEO: Dominate Your City"
      },
      {
        type: "paragraph",
        text: "For local businesses, local SEO delivers the highest ROI. Optimize your Google Business Profile with regular posts, photos, and Q&A. Build local citations on Justdial, Sulekha, and IndiaMART. Earn reviews consistently — businesses with 50+ reviews rank 3x higher in local pack results."
      },
      {
        type: "h2",
        text: "7. AI-Assisted Content at Scale (But Human-Edited)"
      },
      {
        type: "paragraph",
        text: "AI content tools can produce drafts 10x faster, but Google's Helpful Content System penalizes thin, AI-generated spam. The winning formula: use AI to research and outline, then have a human expert add unique insights, personal experience, and original data. This hybrid approach beats both pure AI and slow human-only content."
      },
      {
        type: "h2",
        text: "8. Link Building: Quality Over Quantity"
      },
      {
        type: "paragraph",
        text: "Backlinks remain Google's #1 ranking factor, but link quality matters infinitely more than quantity. One contextual link from a DR70+ site beats 100 low-quality directory links. Focus on digital PR (getting featured in news sites), guest posting on industry blogs, and creating linkable assets like free tools and original research."
      },
      {
        type: "h2",
        text: "9. Mobile-First Indexing is the Only Indexing"
      },
      {
        type: "paragraph",
        text: "Google crawls and indexes the mobile version of your site. Test your mobile experience rigorously — font sizes (minimum 16px), tap target sizes (minimum 48px), no horizontal scrolling. Use Chrome DevTools and Google's Mobile-Friendly Test to audit your site monthly."
      },
      {
        type: "h2",
        text: "10. Structured Data: Your Secret Weapon"
      },
      {
        type: "paragraph",
        text: "Implement schema markup for your business type — LocalBusiness, Service, Review, FAQ, Article. Rich snippets (star ratings, FAQs in SERPs) increase CTR by 20-30% without changing your rankings. Use Google's Rich Results Test to validate your implementation. This is the single highest-impact, lowest-effort SEO tactic available."
      },
      {
        type: "conclusion",
        text: "SEO in 2026 rewards businesses that provide genuine value, fast experiences, and trustworthy content. Stop chasing algorithm tricks and start building a brand that Google trusts. Need help implementing these strategies? Let's talk."
      }
    ]
  },
  {
    id: 2,
    title: "Why React + Node.js is Still the Best Stack for Web Apps in 2026",
    slug: "react-nodejs-best-stack-2026",
    date: "June 5, 2026",
    dateISO: "2026-06-05",
    readTime: "6 min read",
    category: "Development",
    categoryColor: "#0891b2",
    excerpt: "With so many new frameworks emerging, React and Node.js remain the dominant web stack. Here's a data-driven look at why — and when to use alternatives.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Node.js", "Web Development", "JavaScript", "Full-Stack"],
    author: "Vikas Patel",
    authorRole: "Full-Stack Developer & Digital Marketing Expert",
    content: [
      {
        type: "intro",
        text: "Every year, developers ask: 'Should I still use React and Node.js?' In 2026, the answer is a resounding yes — but with important nuances. After building 50+ production applications, here's my honest assessment."
      },
      {
        type: "h2",
        text: "The Numbers Don't Lie: React's Market Dominance"
      },
      {
        type: "paragraph",
        text: "React is used by 42.6% of all developers (Stack Overflow Survey 2026) and powers over 14 million websites including Facebook, Instagram, Airbnb, and Netflix. Its component-based architecture, massive ecosystem, and React Server Components (RSC) make it the most versatile frontend choice available."
      },
      {
        type: "h2",
        text: "Node.js: The Backbone of Modern APIs"
      },
      {
        type: "paragraph",
        text: "Node.js handles 10 million+ concurrent connections at companies like LinkedIn and PayPal. Its event-driven, non-blocking I/O model makes it perfect for real-time applications, REST APIs, and microservices. With the release of Node.js 22 LTS, performance improvements include 35% faster HTTP parsing and native TypeScript support."
      },
      {
        type: "h2",
        text: "When to Use Next.js (React + Node in One)"
      },
      {
        type: "paragraph",
        text: "For most business websites and web apps, Next.js is my recommendation. It combines React for the UI with Node.js for the backend, adds automatic SEO optimization through server-side rendering, and deploys seamlessly to Vercel. The App Router in Next.js 15 enables full-stack development with React Server Components, reducing client-side JavaScript by 60%."
      },
      {
        type: "h2",
        text: "Performance Benchmarks: React vs. Competitors"
      },
      {
        type: "paragraph",
        text: "In independent benchmarks, Svelte and Vue.js are faster for initial render — but React's virtual DOM reconciliation and concurrent rendering (Concurrent Mode) make it competitive for complex, data-heavy applications. For a typical SaaS dashboard, the performance difference is negligible. React's ecosystem advantage (50,000+ packages) far outweighs any speed gap."
      },
      {
        type: "h2",
        text: "The Full-Stack JavaScript Advantage"
      },
      {
        type: "paragraph",
        text: "Using JavaScript across the entire stack (React + Node.js + MongoDB) reduces context-switching, enables code sharing between frontend and backend, and makes it easier to find developers. For small-to-medium teams, this productivity boost is worth more than any theoretical performance gain from a polyglot stack."
      },
      {
        type: "h2",
        text: "When to Choose Alternatives"
      },
      {
        type: "paragraph",
        text: "Consider Vue.js or Svelte for simple marketing sites where bundle size is critical. Use Python/Django for data science-heavy applications. Choose Go or Rust backends when you need maximum API performance at scale. But for 90% of web projects — from e-commerce to SaaS to portfolios — React + Node.js is the optimal choice."
      },
      {
        type: "conclusion",
        text: "React and Node.js aren't just popular — they're battle-tested, well-documented, and supported by massive communities. In 2026, they remain my go-to stack for delivering fast, scalable, and maintainable web applications. Ready to build yours?"
      }
    ]
  },
  {
    id: 3,
    title: "How to Build a High-Converting Landing Page (With Real Examples)",
    slug: "high-converting-landing-page-guide",
    date: "June 1, 2026",
    dateISO: "2026-06-01",
    readTime: "10 min read",
    category: "Marketing",
    categoryColor: "#16a34a",
    excerpt: "A high-converting landing page can generate 5x more leads than a generic website page. Learn the design principles, copywriting formulas, and technical optimizations that drive conversions.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["Landing Page", "Conversion Rate", "UI Design", "Digital Marketing", "CRO"],
    author: "Vikas Patel",
    authorRole: "Full-Stack Developer & Digital Marketing Expert",
    content: [
      {
        type: "intro",
        text: "I've built over 80 landing pages for clients across industries. The difference between a 1% conversion rate and a 12% conversion rate comes down to a few critical principles. Here's everything I've learned — no fluff, just what works."
      },
      {
        type: "h2",
        text: "The 5-Second Rule: Your Hero Section"
      },
      {
        type: "paragraph",
        text: "Visitors decide to stay or leave within 5 seconds. Your hero section must immediately communicate: who you are, what you do, and why it matters to them. Use a crystal-clear headline (not clever, clear), a supporting subheadline that addresses the main pain point, and a single, prominent call-to-action button. Remove everything else."
      },
      {
        type: "h2",
        text: "The AIDA Copywriting Formula"
      },
      {
        type: "paragraph",
        text: "Structure your page content using AIDA — Attention, Interest, Desire, Action. Hook them with a bold claim (Attention), explain how you solve their problem (Interest), show proof through results and testimonials (Desire), then make it easy to take the next step (Action). Every section should lead naturally to the next."
      },
      {
        type: "h2",
        text: "Social Proof: The Conversion Multiplier"
      },
      {
        type: "paragraph",
        text: "Pages with genuine testimonials convert 34% better. Include: client photos with real names, specific results ('Increased organic traffic by 312% in 4 months'), video testimonials where possible, and logos of recognizable clients or publications. Fake or vague testimonials ('Great service!' — Anonymous) destroy trust instantly."
      },
      {
        type: "h2",
        text: "Page Speed: Every Second Costs Money"
      },
      {
        type: "paragraph",
        text: "A 1-second delay in page load time reduces conversions by 7%. Optimize images with WebP format, use a CDN, minify CSS/JS, and aim for a PageSpeed score above 90 on mobile. Google's Core Web Vitals directly impact both your SEO rankings and your conversion rate — they're two sides of the same coin."
      },
      {
        type: "h2",
        text: "The CTA: One Goal Per Page"
      },
      {
        type: "paragraph",
        text: "Every landing page should have ONE primary call-to-action. Multiple competing CTAs (Book a Call, Download PDF, Watch Video, Subscribe) create decision paralysis. Remove navigation menus on landing pages — every exit link reduces conversions. Use a strong, action-oriented CTA: 'Get My Free SEO Audit' converts 40% better than 'Contact Us'."
      },
      {
        type: "h2",
        text: "Mobile-First Design is Non-Negotiable"
      },
      {
        type: "paragraph",
        text: "Over 72% of web traffic in India comes from mobile devices. Design mobile-first: thumb-friendly button sizes (minimum 48px), easy-to-read font sizes (16px minimum), click-to-call phone numbers, and forms with minimal fields (name + phone = 3x more submissions than 8-field forms)."
      },
      {
        type: "h2",
        text: "A/B Testing: Never Stop Optimizing"
      },
      {
        type: "paragraph",
        text: "The best landing page is the one being tested. Start with your headline — it has the highest impact on conversions. Then test your CTA button color and copy, hero image, social proof placement, and pricing display. Use Google Optimize or Microsoft Clarity for heatmaps. Even a 10% conversion improvement compounds massively over time."
      },
      {
        type: "h2",
        text: "Trust Signals: Reduce Friction"
      },
      {
        type: "paragraph",
        text: "Include your phone number visibly — it increases trust even if no one calls. Add an SSL certificate (HTTPS), privacy policy link, money-back guarantee, and response time promise ('Reply within 24 hours'). For e-commerce, display accepted payment logos. Every trust signal reduces the psychological friction preventing visitors from converting."
      },
      {
        type: "conclusion",
        text: "A high-converting landing page is built on clear communication, strong social proof, and relentless optimization. These principles apply whether you're selling software, services, or products. Ready to build a landing page that actually converts? Let's work together."
      }
    ]
  }
];

// ─── Article Reading View ────────────────────────────────────────────────────
const ArticleView = ({ post, onClose }) => {
  useEffect(() => {
    document.title = `${post.title} | Vikas Patel Blog`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => { document.title = 'Vikas Patel | Web Developer & Digital Marketing Expert'; };
  }, [post]);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: post.title, text: post.excerpt, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-white overflow-y-auto"
      >
        {/* Progress bar */}
        <div className="fixed top-0 left-0 w-full h-1 bg-gray-100 z-50">
          <motion.div
            className="h-full bg-[#ff2a2a]"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 30, ease: 'linear' }}
          />
        </div>

        {/* Article Header */}
        <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          
          {/* Back button */}
          <motion.button
            onClick={onClose}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-6 left-6 flex items-center gap-2 text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full font-semibold hover:bg-black/50 transition-all border border-white/20 text-sm"
          >
            ← Back to Blog
          </motion.button>

          {/* Share button */}
          <motion.button
            onClick={handleShare}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-6 right-6 flex items-center gap-2 text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full font-semibold hover:bg-black/50 transition-all border border-white/20 text-sm"
          >
            <Share2 className="w-4 h-4" />
            Share
          </motion.button>

          {/* Article meta */}
          <div className="absolute bottom-8 left-6 right-6 md:left-12 md:right-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span
                className="inline-block px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-4"
                style={{ backgroundColor: post.categoryColor }}
              >
                {post.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 max-w-3xl">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <time dateTime={post.dateISO}>{post.date}</time>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  By {post.author}
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-3xl mx-auto px-6 md:px-8 py-12 md:py-16">
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {post.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>

          {/* Schema Markup for Article */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt,
            "image": post.image,
            "author": {
              "@type": "Person",
              "name": post.author,
              "jobTitle": post.authorRole
            },
            "publisher": {
              "@type": "Person",
              "name": "Vikas Patel"
            },
            "datePublished": post.dateISO,
            "dateModified": post.dateISO,
            "keywords": post.tags.join(", ")
          })}} />

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            {post.content.map((block, idx) => {
              if (block.type === 'intro') {
                return (
                  <p key={idx} className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium mb-10 border-l-4 border-[#ff2a2a] pl-6">
                    {block.text}
                  </p>
                );
              }
              if (block.type === 'h2') {
                return (
                  <h2 key={idx} className="text-2xl md:text-3xl font-black text-gray-900 mt-10 mb-4 leading-tight">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'paragraph') {
                return (
                  <p key={idx} className="text-gray-600 leading-relaxed text-base md:text-lg mb-6">
                    {block.text}
                  </p>
                );
              }
              if (block.type === 'conclusion') {
                return (
                  <div key={idx} className="mt-12 p-8 bg-gray-900 rounded-3xl text-white">
                    <p className="text-lg font-medium leading-relaxed mb-6">{block.text}</p>
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff2a2a] rounded-full font-bold text-white hover:bg-red-600 transition-colors"
                    >
                      Let's Work Together <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                );
              }
              return null;
            })}
          </article>

          {/* Author Box */}
          <div className="mt-14 pt-10 border-t border-gray-100">
            <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl">
              <div className="w-16 h-16 rounded-full bg-[#ff2a2a] flex items-center justify-center text-white text-2xl font-black shrink-0">
                VP
              </div>
              <div>
                <p className="font-black text-gray-900 text-lg">{post.author}</p>
                <p className="text-gray-500 text-sm">{post.authorRole}</p>
                <p className="text-gray-600 text-sm mt-1">Based in Vijay Nagar, Indore · 5+ years experience</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 p-8 bg-[#ff2a2a] rounded-3xl text-center text-white">
            <h3 className="text-2xl font-black mb-2">Ready to grow your business online?</h3>
            <p className="text-red-100 mb-6">Get a free consultation and website audit — no strings attached.</p>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-[#ff2a2a] rounded-full font-black hover:bg-gray-100 transition-colors text-lg"
            >
              Book Free Consultation <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─── Blog Section ────────────────────────────────────────────────────────────
const Blog = () => {
  const [activePost, setActivePost] = useState(null);

  const openPost = (post) => {
    document.body.style.overflow = 'hidden';
    setActivePost(post);
  };

  const closePost = () => {
    document.body.style.overflow = '';
    setActivePost(null);
  };

  return (
    <>
      {activePost && <ArticleView post={activePost} onClose={closePost} />}

      <section id="blog" className="py-24 md:py-32 px-6 md:px-12 bg-white text-black w-full relative">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 border border-gray-200 bg-gray-50 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff2a2a] animate-pulse" />
                Latest Insights — June 2026
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight"
              >
                From The <span className="text-[#ff2a2a]">Blog</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-500 mt-4 max-w-lg text-base md:text-lg"
              >
                Expert guides on SEO, web development, and digital marketing — written from real-world project experience.
              </motion.p>
            </div>

            <motion.button
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={() => openPost(posts[0])}
              className="flex items-center gap-2 text-lg font-bold border-b-2 border-black pb-1 hover:text-[#ff2a2a] hover:border-[#ff2a2a] transition-colors group shrink-0"
            >
              Read All Articles
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </div>

          {/* Blog Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="group cursor-pointer"
                onClick={() => openPost(post)}
                itemScope
                itemType="https://schema.org/BlogPosting"
              >
                {/* Card Image */}
                <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl mb-6 bg-gray-100 relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    itemProp="image"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    loading="lazy"
                  />
                  {/* Category Badge */}
                  <div
                    className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-sm"
                    style={{ backgroundColor: post.categoryColor }}
                  >
                    {post.category}
                  </div>
                  {/* Read time */}
                  <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-gray-500 font-medium mb-3">
                  <time dateTime={post.dateISO} itemProp="datePublished" className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </time>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span itemProp="author">{post.author}</span>
                </div>

                {/* Title + Arrow */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3
                      itemProp="headline"
                      className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-[#ff2a2a] transition-colors line-clamp-2 leading-snug mb-2"
                    >
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed" itemProp="description">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="w-10 h-10 shrink-0 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#ff2a2a] group-hover:border-[#ff2a2a] group-hover:text-white transition-all shadow-sm mt-1">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {post.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
