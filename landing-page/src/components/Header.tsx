import React, { useState } from 'react';
import { X, Instagram, MessageCircle, Menu, ArrowUpRight } from 'lucide-react';

export interface HeaderProps {
  onNavigate: (page: 'home' | 'thoughts') => void;
}

const NAV: { label: string; href?: string; page?: 'home' | 'thoughts' }[] = [
  { label: 'Início', page: 'home' },
  { label: 'Lançamento', href: '#lancamento' },
  { label: 'As obras', href: '#livros' },
  { label: 'O autor', href: '#sobre' },
  { label: 'Reflexões', page: 'thoughts' },
];

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleContact = () => setIsContactOpen(!isContactOpen);

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-ink/12 bg-paper/85 backdrop-blur-md">
        <div className="wrap flex items-center justify-between py-4">
          <button
            onClick={() => onNavigate('home')}
            className="group flex items-baseline gap-3 text-left"
          >
            <span className="font-serif text-xl font-medium tracking-tight text-ink group-hover:text-oxblood transition-colors">
              Stélio Thauassu
            </span>
            <span className="hidden sm:inline rail text-[0.62rem]">Livros &amp; Reflexões</span>
          </button>

          <nav className="hidden md:flex items-center gap-7">
            {NAV.map((item) => (
              <button
                key={item.label}
                onClick={() =>
                  item.page ? onNavigate(item.page) : (window.location.hash = item.href!)
                }
                className="font-mono text-[0.7rem] uppercase tracking-rail text-ink-soft hover:text-oxblood transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button onClick={toggleContact} className="lnk">
              Palestras <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 -mr-2 text-ink hover:text-oxblood transition-colors"
            aria-label="Abrir menu"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col border-l border-ink/15 bg-paper p-6 shadow-2xl animate-slide-left">
            <div className="mb-10 flex items-center justify-between">
              <span className="rail">Índice</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 -mr-2 text-ink hover:text-oxblood transition-colors"
                aria-label="Fechar menu"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex flex-col">
              {NAV.map((item, i) => (
                <button
                  key={item.label}
                  onClick={() => {
                    if (item.page) onNavigate(item.page);
                    else window.location.hash = item.href!;
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-baseline gap-4 border-b border-ink/12 py-4 text-left text-2xl font-serif text-ink hover:text-oxblood transition-colors"
                >
                  <span className="ref">{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  toggleContact();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-baseline gap-4 border-b border-ink/12 py-4 text-left text-2xl font-serif text-oxblood transition-colors"
              >
                <span className="ref">→</span>
                Contato para palestras
              </button>
            </nav>

            <div className="mt-auto flex gap-3 pt-8">
              <a
                href="https://wa.me/5591985390380"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet flex-1"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href="https://www.instagram.com/thauassu?igsh=MXV4cGprdHNsbnR5ag=="
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet flex-1"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </div>
          </div>
        </div>
      )}

      {isContactOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-sm border border-ink/15 bg-paper p-8 shadow-2xl animate-scale-up">
            <button
              onClick={toggleContact}
              className="absolute right-4 top-4 text-ink-soft hover:text-ink transition-colors"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="ref">Agenda</span>
            <h3 className="mt-2 font-serif text-2xl text-ink">Contato para palestras</h3>
            <p className="mt-2 text-sm text-ink-soft">
              Convites para igrejas, encontros de casais e escolas. Escolha o canal.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href="https://wa.me/5591985390380"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet w-full"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href="https://www.instagram.com/thauassu?igsh=MXV4cGprdHNsbnR5ag=="
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet w-full"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
