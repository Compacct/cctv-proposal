'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Parallax: Background moves slower (y: 0% to 50%)
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  // Text moves faster and fades out
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      
      {/* Parallax Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop" 
          alt="Security Camera Background" 
          className="w-full h-full object-cover scale-110" // scale up slightly to avoid white gaps
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-transparent" />
      </motion.div>

      {/* Animated Content */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-400 text-sm font-semibold mb-6 border border-blue-500/30">
              #1 Smart Security Systems
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              See Everything. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Protect Everyone.
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Next-Gen CCTV solutions with AI Motion Detection, Cloud Sync, and 
              Instant Mobile Alerts.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition flex items-center gap-2 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50">
              Book Site Visit <ArrowRight size={20} />
            </button>
            <button className="bg-white/5 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition">
              View Live Demo
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}