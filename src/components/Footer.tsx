
import React from 'react';
import { MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigate?: (route: any) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="w-full py-8 px-4 border-t border-white/5 mt-16 bg-black/40">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-5 text-center">
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/917873426556"
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp Contact Support"
            aria-label="WhatsApp Contact Support"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary-text hover:text-accent hover:border-accent/50 transition-all duration-300 hover:scale-110"
          >
            <MessageCircle size={18} />
          </a>
        </div>
        <div>
          <p className="text-secondary-text text-xs font-medium text-center">
            © {new Date().getFullYear()} INSANE. All Rights Reserved. Not affiliated with game developers.
          </p>
        </div>
      </div>
    </footer>
  );
};
