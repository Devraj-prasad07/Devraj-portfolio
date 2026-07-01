export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-8 text-center border-t border-border/40 text-muted-foreground text-sm">
      <div className="container mx-auto px-4">
        <p>© {year} Devraj Prasad. Built with Next.js & Tailwind CSS.</p>
      </div>
    </footer>
  );
}
