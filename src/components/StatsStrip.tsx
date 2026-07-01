"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { Database, FolderKanban, Award } from "lucide-react";

const stats = [
  { value: 200, suffix: "K+", label: "Records Analyzed", icon: Database },
  { value: 3, suffix: "", label: "End-to-End Projects", icon: FolderKanban },
  { value: 4, suffix: "", label: "Certifications", icon: Award },
];

function AnimatedCounter({ value, suffix }: { value: number, suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      import("framer-motion").then(({ animate }) => {
        animate(0, value, {
          duration: 1.5,
          ease: "easeOut",
          onUpdate: (latest) => {
            if (ref.current) {
              ref.current.textContent = Math.round(latest).toString() + suffix;
            }
          }
        });
      });
    }
  }, [value, suffix, inView]);

  return <span ref={ref} className="font-mono tracking-tight">0{suffix}</span>;
}

export default function StatsStrip() {
  return (
    <section className="py-16 border-y border-border relative z-10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-6 bg-background rounded-2xl border border-border shadow-md dark:shadow-none hover:border-primary/30 transition-colors"
            >
              <div className="p-3 bg-accent/50 rounded-xl mb-4 text-primary">
                <stat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
