import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-white/10 py-12 relative z-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold font-display tracking-tighter text-white cursor-pointer hover:opacity-80 transition-opacity">
            BW<span className="text-primary">.</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-6">
            <a href="https://github.com/bushrawaris" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Github</a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">LinkedIn</a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors text-sm font-medium">Twitter</a>
          </div>
          <p className="text-sm text-muted-foreground font-medium">
            © 2025 Bushra Waris. Built with passion and code.
          </p>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 rounded-full w-12 h-12 bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-primary/30 z-50 hidden md:flex"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      </div>
    </footer>
  );
};

export default Footer;
