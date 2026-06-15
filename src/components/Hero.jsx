import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Send } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-end pb-32">
      {/* Background Image — shifted down slightly so hero text clears the navbar */}
      <div className="absolute inset-0 z-0 pt-16">
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="/hero_bg.png" 
          alt="Hero Background" 
          className="w-full h-full object-cover object-top" 
        />
        {/* Subtle gradient to ensure text readability and smooth transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none"></div>
      </div>

      {/* Prominent Contact Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative z-20 flex flex-col sm:flex-row gap-4 md:gap-6 px-6 w-full max-w-4xl justify-center"
      >
        <a 
          href="https://wa.me/916265901311" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#25D366]/90 hover:bg-[#25D366] text-white font-bold text-lg backdrop-blur-md transition-all duration-300 transform hover:scale-105 shadow-[0_10px_30px_rgba(37,211,102,0.3)] border border-white/10"
        >
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span>WhatsApp</span>
        </a>

        <a 
          href="mailto:itmapatelme2000@gmail.com" 
          className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-lg backdrop-blur-md transition-all duration-300 transform hover:scale-105 shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-white/20 hover:border-white/40"
        >
          <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span>Email</span>
        </a>

        <a 
          href="#contact" 
          className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#ff2a2a]/90 hover:bg-[#ff2a2a] text-white font-bold text-lg backdrop-blur-md transition-all duration-300 transform hover:scale-105 shadow-[0_10px_30px_rgba(255,42,42,0.3)] border border-white/10"
        >
          <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          <span>Contact</span>
        </a>
      </motion.div>

      {/* Elegant minimalist scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
      >
        <p className="text-white/70 text-[10px] md:text-xs tracking-[0.5em] uppercase font-light drop-shadow-sm">
          Scroll To Explore
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;
