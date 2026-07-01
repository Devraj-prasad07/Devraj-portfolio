"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold mb-12 flex items-center gap-2"
        >
          <span className="text-primary font-mono text-xl">05.</span> Education
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="bg-background border border-border p-8 rounded-3xl shadow-md dark:shadow-none hover:border-primary/50 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 md:opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-700">
            <GraduationCap className="w-48 h-48 -mr-12 -mt-12 text-primary" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-accent/50 rounded-xl text-primary">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Bachelor of Computer Applications (BCA)</h3>
            </div>
            <p className="text-muted-foreground text-lg ml-2 md:ml-12">Lovely Professional University, Phagwara, Punjab</p>
          </div>
          
          <div className="relative z-10 font-mono text-primary font-bold bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 shrink-0">
            2023 – 2026
          </div>
        </motion.div>
      </div>
    </section>
  );
}
