import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

export interface FooterProps {
  onNavigate: (page: 'home' | 'thoughts') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-16">
        <span className="rail text-paper/50">Colofão</span>

        <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="max-w-[34ch] font-serif text-2xl leading-snug text-paper">
              Sabedoria judaico-cristã para fortalecer famílias e edificar vidas.
            </p>
            <nav className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
              {[
                { label: 'Início', page: 'home' as const },
                { label: 'Reflexões', page: 'thoughts' as const },
              ].map((i) => (
                <button
                  key={i.label}
                  onClick={() => onNavigate(i.page)}
                  className="font-mono text-[0.7rem] uppercase tracking-rail text-paper/60 hover:text-paper transition-colors"
                >
                  {i.label}
                </button>
              ))}
              {[
                { label: 'Lançamento', href: '#lancamento' },
                { label: 'As obras', href: '#livros' },
                { label: 'O autor', href: '#sobre' },
              ].map((i) => (
                <a
                  key={i.label}
                  href={i.href}
                  className="font-mono text-[0.7rem] uppercase tracking-rail text-paper/60 hover:text-paper transition-colors"
                >
                  {i.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex gap-3">
            <a
              href="https://wa.me/5591985390380"
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-paper/25 text-paper hover:border-paper"
              title="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="https://www.instagram.com/thauassu?igsh=MXV4cGprdHNsbnR5ag=="
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-paper/25 text-paper hover:border-paper"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" /> Instagram
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/15 pt-6 text-[0.72rem] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono">
            © {new Date().getFullYear()} Stélio Thauassu — Todos os direitos reservados
          </span>
          <a
            href="https://www.linkedin.com/in/thiagoyeshua"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono uppercase tracking-[0.14em] hover:text-gilt transition-colors"
          >
            Feito por Thiago Yeshua
          </a>
        </div>
      </div>
    </footer>
  );
};
