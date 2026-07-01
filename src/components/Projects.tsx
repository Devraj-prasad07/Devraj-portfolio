"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";

// ... previous code for GithubIcon and projects array ...
const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4" />
  </svg>
);

const projects = [
  {
    title: "Zomato Food Delivery Dashboard",
    dataset: "200K+ records",
    problem: "Understand delivery performance and customer ordering patterns to surface where operations were breaking down.",
    approach: "Cleaned and structured raw order-level data, built KPIs for delivery time, order volume, and cancellation trends, then designed an interactive Power BI dashboard for drill-down by region and time period.",
    tools: ["Power BI", "DAX", "Power Query", "SQL"],
    impact: "Delivered a single dashboard replacing manual reporting, surfacing peak-hour delivery delays and underperforming zones at a glance.",
    githubUrl: "https://github.com/Devraj-prasad07",
  },
  {
    title: "Customer Churn Analysis",
    dataset: "7,043 telecom records",
    problem: "Identify which telecom customers were likely to churn and why.",
    approach: "Performed exploratory data analysis to find churn drivers (contract type, tenure, service usage), engineered features, and built a churn-segmentation view to prioritize retention efforts.",
    tools: ["Python (Pandas, Seaborn, Matplotlib)", "SQL"],
    impact: "Pinpointed the top 3 factors correlated with churn, giving a clear, prioritized list for a retention strategy instead of a blanket approach.",
    githubUrl: "https://github.com/Devraj-prasad07",
  },
  {
    title: "Regional Sales Dashboard",
    dataset: "25K+ rows",
    problem: "Give sales leadership a real-time view of performance across regions from transactional data.",
    approach: "Built a star-schema data model, wrote DAX measures for YoY growth and regional contribution, and designed a dashboard for both executive summary and rep-level drill-down.",
    tools: ["Power BI", "DAX", "SQL"],
    impact: "Converted static spreadsheet reporting into a live dashboard, cutting manual report prep time and giving leadership same-day visibility into regional trends.",
    githubUrl: "https://github.com/Devraj-prasad07",
  }
];

function ProjectCard({ project, idx }: { project: any, idx: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        delay: idx * 0.15, 
        staggerChildren: 0.1,
        delayChildren: idx * 0.15 + 0.3
      } 
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`bg-background border border-border p-6 md:p-10 rounded-3xl relative overflow-hidden group hover:border-primary/50 transition-colors shadow-md dark:shadow-none hover:shadow-2xl hover:shadow-primary/5 ${idx % 2 !== 0 ? 'lg:ml-12' : 'lg:mr-12'}`}
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6" style={{ transform: "translateZ(30px)" }}>
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <div className="text-sm font-mono text-muted-foreground bg-accent/50 inline-block px-3 py-1 rounded-full">
            Dataset: {project.dataset}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <GithubIcon className="w-5 h-5" />
            </a>
          )}
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </motion.div>
      
      <motion.div variants={itemVariants} className="space-y-4 text-muted-foreground leading-relaxed" style={{ transform: "translateZ(20px)" }}>
        <div><strong className="text-foreground font-semibold">Problem:</strong> {project.problem}</div>
        <div><strong className="text-foreground font-semibold">Approach:</strong> {project.approach}</div>
        <div><strong className="text-foreground font-semibold">Impact:</strong> {project.impact}</div>
      </motion.div>
      
      <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-border flex flex-wrap gap-2" style={{ transform: "translateZ(25px)" }}>
        {project.tools.map((tool: string, j: number) => (
          <span key={j} className={`text-xs font-mono px-2.5 py-1 rounded-md border ${j % 2 === 0 ? 'text-primary bg-primary/5 border-primary/20' : 'text-secondary bg-secondary/5 border-secondary/20'}`}>
            {tool}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-accent/5">
      <div className="container mx-auto px-4 md:px-8" style={{ perspective: "1000px" }}>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 max-w-6xl mx-auto">
          {/* Left Column - Sticky */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit mb-8 lg:mb-0">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-5xl lg:text-7xl font-bold tracking-tighter"
            >
              <span className="text-primary block font-mono text-xl md:text-2xl mb-4 tracking-normal">03.</span> 
              Case<br/>Studies
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg mt-6 hidden lg:block leading-relaxed"
            >
              Deep dives into complex datasets, from telecom churn to food delivery operations. Turning raw rows into revenue-driving insights.
            </motion.p>
          </div>
          
          {/* Right Column - Scrolling */}
          <div className="lg:w-2/3 space-y-16">
            {projects.map((project, idx) => (
              <ProjectCard key={idx} project={project} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
