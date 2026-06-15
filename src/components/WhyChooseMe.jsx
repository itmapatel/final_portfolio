import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, PenTool, Layout } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-8 h-8 text-[#ff2a2a]" />,
    title: "Fast & Optimized",
    description: "Lightning-fast load times and optimized code ensure your website performs brilliantly across all devices."
  },
  {
    icon: <Layout className="w-8 h-8 text-[#ff2a2a]" />,
    title: "Responsive Design",
    description: "Every pixel is carefully crafted to look perfect on mobile, tablet, and desktop screens."
  },
  {
    icon: <PenTool className="w-8 h-8 text-[#ff2a2a]" />,
    title: "Custom UI/UX",
    description: "Unique, engaging, and intuitive interfaces tailored specifically to your brand identity."
  },
  {
    icon: <Target className="w-8 h-8 text-[#ff2a2a]" />,
    title: "SEO Friendly",
    description: "Built with best practices to ensure your site ranks well on search engines right out of the box."
  }
];

const WhyChooseMe = () => {
  return (
    <section id="why-choose-me" className="py-24 md:py-32 px-6 md:px-12 bg-[#0a0a0a] text-white w-full relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="text-center mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block border border-white/10 bg-white/5 rounded-full px-5 py-1.5 text-sm text-gray-400 font-bold mb-6"
          >
            Why Choose Me
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight"
          >
            Delivering <span className="text-[#ff2a2a]">Excellence</span> <br className="hidden md:block" />
            in Every Project
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-white/5 border border-white/10 p-8 md:p-10 rounded-[2rem] hover:bg-white/10 transition-all duration-500 relative overflow-hidden backdrop-blur-sm"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ff2a2a] to-red-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              <div className="bg-black/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg border border-white/5 group-hover:scale-110 transition-transform duration-500 group-hover:border-[#ff2a2a]/50 group-hover:shadow-[0_0_20px_rgba(255,42,42,0.2)]">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#ff2a2a] transition-colors duration-300">{feature.title}</h3>
              <p className="text-gray-400 font-medium leading-relaxed text-lg">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseMe;
