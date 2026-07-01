"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold mb-6">Let's talk data</h2>
          <p className="text-lg text-muted-foreground mb-12">
            Open to Data Analyst, MIS Analyst, and Business Analyst roles across India. Reach out directly or drop a message.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-16">
            <a href="mailto:prasaddeb95@gmail.com" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <Mail className="w-5 h-5" /> prasaddeb95@gmail.com
            </a>
            <a href="tel:+916370903427" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <Phone className="w-5 h-5" /> +91 6370903427
            </a>
          </div>

          <form className="bg-background border border-border p-8 rounded-2xl text-left shadow-2xl max-w-xl mx-auto space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input type="text" id="name" className="w-full bg-accent/30 border border-border rounded-md px-4 py-2 focus:outline-none focus:border-primary/50 transition-colors" placeholder="Jane Doe" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input suppressHydrationWarning type="email" id="email" className="w-full bg-accent/30 border border-border rounded-md px-4 py-2 focus:outline-none focus:border-primary/50 transition-colors" placeholder="jane@example.com" required />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <textarea id="message" rows={4} className="w-full bg-accent/30 border border-border rounded-md px-4 py-2 focus:outline-none focus:border-primary/50 transition-colors resize-none" placeholder="How can we help you?" required></textarea>
            </div>
            {/* Honeypot */}
            <input type="text" name="_gotcha" style={{ display: 'none' }} />
            <button type="button" onClick={() => alert('Form submission is a placeholder for now!')} className="w-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 font-medium py-3 rounded-md hover:opacity-90 transition-all mt-4">
              Send Message
            </button>
          </form>

          <div className="mt-16 flex justify-center gap-6">
            <a href="https://linkedin.com/in/devraj-prasad-14909b123" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-accent hover:bg-primary/20 text-foreground hover:text-primary hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 transition-all">
              <LinkedinIcon className="w-6 h-6 drop-shadow-[0_0_5px_currentColor]" />
            </a>
            <a href="https://github.com/Devraj-prasad07" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-accent hover:bg-primary/20 text-foreground hover:text-primary hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 transition-all">
              <GithubIcon className="w-6 h-6 drop-shadow-[0_0_5px_currentColor]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
