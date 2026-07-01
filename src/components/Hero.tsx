"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import dynamic from 'next/dynamic';
import { useEffect, useState } from "react";

// Lazy load the 3D component
const Hero3D = dynamic(() => import('./Hero3D'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gradient-to-bl from-accent/20 to-transparent"></div>
});

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" id="hero">
      <div className="container mx-auto px-4 md:px-8 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Open to Data Analyst / Business Analyst opportunities
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-4 leading-[1.1]"
          >
            Devraj Prasad
          </motion.h1>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-2xl md:text-3xl text-primary font-medium mb-6"
          >
            Data Analyst turning raw numbers into decisions.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed"
          >
            Fresher Data Analyst with hands-on project experience across 200K+ record datasets, building dashboards and models that answer real business questions.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 px-6 py-3 rounded-md font-medium hover:opacity-90 transition-all flex items-center gap-2">
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/resume.pdf" target="_blank" className="border border-border bg-background hover:bg-accent hover:text-accent-foreground px-6 py-3 rounded-md font-medium transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* 3D Fallback / Container */}
      <div className="absolute inset-0 w-full h-full -z-20" id="hero-3d-container">
        {isClient && !prefersReducedMotion ? (
          <Hero3D />
        ) : (
          <div className="w-full h-full bg-gradient-to-bl from-accent/20 to-transparent"></div>
        )}
      </div>

      {/* Scrim layer to ensure text readability and prevent 3D clipping */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-background via-background/90 to-transparent -z-10 pointer-events-none"></div>
    </section>
  );
}
