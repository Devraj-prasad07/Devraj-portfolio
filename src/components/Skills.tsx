"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Querying & Databases",
    skills: ["SQL (MySQL, PostgreSQL, MS SQL Server)", "Window Functions", "Query Optimization"],
  },
  {
    title: "Analysis & Scripting",
    skills: ["Python (Pandas, NumPy, Matplotlib, Seaborn)", "Jupyter Notebooks", "Statistical Analysis"],
  },
  {
    title: "BI & Visualization",
    skills: ["Power BI (DAX, Power Query)", "Tableau", "Looker Studio"],
  },
  {
    title: "Workflow",
    skills: ["Advanced Excel", "Git/GitHub", "Data Cleaning & ETL basics"],
  }
];

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-4 md:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl font-bold mb-12 flex items-center gap-2 max-w-4xl mx-auto"
        >
          <span className="text-primary font-mono text-xl">02.</span> Technical Arsenal
        </motion.h2>
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {skillCategories.map((category, i) => (
            <motion.div variants={item} key={i} className={`group p-6 rounded-2xl bg-background border border-border border-t-2 shadow-md dark:shadow-none ${i % 2 === 0 ? 'border-t-primary' : 'border-t-secondary'} hover:border-primary/50 transition-all`}>
              <h3 className="text-xl font-semibold mb-4 text-foreground group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, j) => (
                  <li key={j} className="flex items-start gap-3 text-muted-foreground">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? 'bg-primary' : 'bg-secondary'} shrink-0 shadow-[0_0_8px_currentColor]`}></span>
                    <span className="leading-snug">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
