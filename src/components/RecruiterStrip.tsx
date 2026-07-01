import { Download, Mail, MapPin } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export default function RecruiterStrip() {
  return (
    <div className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40 py-2 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm">
      <div className="flex items-center gap-4">
        <span className="font-bold">Devraj Prasad</span>
        <span className="hidden md:inline text-muted-foreground">| Data Analyst</span>
        <span className="hidden lg:flex items-center gap-1 text-muted-foreground"><MapPin className="w-3 h-3" /> India (Remote/Hybrid)</span>
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-2 md:mt-0">
        <span className="hidden sm:inline font-mono text-muted-foreground text-xs">Top Skills: SQL, Python, Power BI</span>
        <a href="#contact" className="hover:text-primary transition-colors flex items-center gap-1"><Mail className="w-3 h-3" /> Contact</a>
        <a href="/resume.pdf" target="_blank" className="bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 px-3 py-1 rounded-full font-medium hover:opacity-90 transition-all flex items-center gap-1">
          <Download className="w-3 h-3" /> Resume
        </a>
        <ThemeToggle />
      </div>
    </div>
  );
}
