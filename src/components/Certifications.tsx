"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certs = [
  { name: "Data Analytics & Visualization Simulation", issuer: "Accenture (Forage)", date: "May 2026" },
  { name: "Power BI Virtual Case Experience", issuer: "PwC Switzerland (Forage)", date: "May 2026" },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte Australia (Forage)", date: "April 2026" },
  { name: "Data Analyst Certification", issuer: "OneRoadmap", date: "March 2026" }
];

export default function Certifications() {
  return (
    <section className="py-24 border-t border-b border-border/40 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-bold uppercase tracking-widest text-muted-foreground mb-12"
        >
          Verified Certifications
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {certs.map((cert, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-start md:items-center justify-between gap-4 bg-background p-4 md:p-6 rounded-2xl border border-border hover:border-primary/50 shadow-sm dark:shadow-none hover:shadow-md transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-accent rounded-xl text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{cert.name}</h4>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    {cert.issuer}
                    <span className="w-1 h-1 rounded-full bg-border"></span>
                    <span className="font-mono text-xs">{cert.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
