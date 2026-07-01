"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Data Analytics & Visualization Intern",
    company: "Accenture (Forage)",
    date: "May 2026",
    bullets: [
      "Analyzed 7 datasets for a 100M+ user social media client; identified top 5 engagement-driving content categories and presented findings to C-suite stakeholders."
    ]
  },
  {
    title: "Power BI Virtual Case Experience",
    company: "PwC Switzerland (Forage)",
    date: "May 2026",
    bullets: [
      "Built HR analytics Power BI dashboard with DAX measures tracking gender KPIs; identified root causes and delivered written recommendations to engagement partner."
    ]
  },
  {
    title: "Data Analytics Virtual Intern",
    company: "Deloitte Australia (Forage)",
    date: "April 2026",
    bullets: [
      "Analyzed business datasets using Excel and Tableau; delivered actionable insights and data-driven recommendations using forensic data classification techniques."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-accent/5">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold mb-12 flex items-center gap-2"
        >
          <span className="text-primary font-mono text-xl">04.</span> Experience
        </motion.h2>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-accent group-hover:bg-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow transition-colors z-10">
                <Briefcase className="w-4 h-4 text-primary group-hover:text-primary-foreground" />
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-background p-6 rounded-2xl border border-border shadow-sm dark:shadow-none hover:border-primary/50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{exp.title}</h3>
                  <span className="font-mono text-sm text-muted-foreground whitespace-nowrap bg-accent/50 px-2.5 py-0.5 rounded-full">{exp.date}</span>
                </div>
                <h4 className="text-base font-medium text-muted-foreground mb-4">{exp.company}</h4>
                <ul className="space-y-2 text-muted-foreground">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
