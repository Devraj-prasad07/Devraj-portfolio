"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-accent/10">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row gap-12 items-center md:items-start max-w-5xl mx-auto"
        >
          <div className="md:w-2/3">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <span className="text-primary font-mono text-xl">01.</span> About Me
            </h2>
            <div className="prose dark:prose-invert prose-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a Data Analyst who likes numbers with a purpose. My work starts with a business question, not a dataset — whether that's why customers churn, which regions are underperforming, or what's driving delivery delays.
              </p>
              <p>
                Fresher Data Analyst with hands-on project experience across <span className="font-mono text-foreground font-semibold">200K+</span> record datasets, building dashboards and models that answer real business questions.
              </p>
              <p>
                When I'm not writing SQL queries or building Power BI dashboards, I'm usually keeping up with the latest in data tech or optimizing my own personal workflows.
              </p>
              <p className="mt-4 text-primary font-medium">
                I'm looking for a fresher Data Analyst role where I can keep doing exactly that.
              </p>
            </div>
          </div>
          
          <div className="md:w-1/3 w-3/4 max-w-xs relative group mt-8 md:mt-16">
            <div className="absolute -inset-3 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
            <div className="relative rounded-2xl overflow-hidden border border-border/50 aspect-[4/5] bg-muted shadow-2xl group-hover:-translate-y-2 group-hover:rotate-2 transition-transform duration-500">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile.jpeg" alt="Devraj Prasad" className="w-full h-full object-cover transition-all duration-500" />
            </div>
            <div className="absolute -inset-0 border-2 border-primary/20 rounded-2xl translate-x-4 translate-y-4 -z-10 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
