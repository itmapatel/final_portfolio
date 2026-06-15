import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter = ({ end, suffix = "", duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const endVal = parseInt(end, 10);
      if (start === endVal) {
        setCount(endVal);
        return;
      }
      
      let incrementTime = (duration * 1000) / endVal;
      // Cap at 30ms per tick minimum for performance
      if (incrementTime < 30) incrementTime = 30;
      
      const step = Math.ceil(endVal / (duration * 1000 / incrementTime));

      let timer = setInterval(() => {
        start += step;
        if (start >= endVal) {
          setCount(endVal);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

const Results = () => {
  const stats = [
    { num: 50, suffix: "+", label: "Projects Completed" },
    { num: 5, suffix: "+", label: "Years Experience" },
    { num: 40, suffix: "+", label: "Happy Clients" },
    { num: 100, suffix: "%", label: "Satisfaction" }
  ];

  return (
    <section className="bg-[#ff2a2a] py-20 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      {/* Abstract geometric background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="diagonal-stripes" width="40" height="40" patternTransform="rotate(45)">
              <rect width="20" height="40" fill="#000" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal-stripes)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 divide-x-0 md:divide-x divide-black/10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <div className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-2 font-mono tracking-tighter drop-shadow-lg">
                <Counter end={stat.num} suffix={stat.suffix} />
              </div>
              <div className="text-sm md:text-base font-bold text-white uppercase tracking-widest leading-snug max-w-[150px]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
