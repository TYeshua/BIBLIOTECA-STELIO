import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { bookWhatsappUrl, priceLabel, type Book as BookType } from '../data/booksData';

interface HeroProps {
  book: BookType;
}

export const Hero: React.FC<HeroProps> = ({ book }) => {
  const words = book.title.split(' ');
  const orderUrl = bookWhatsappUrl(book.title);

  return (
    <section id="lancamento" className="border-b border-ink/12 pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="wrap leaf">
        <aside className="rail rail-sticky flex flex-row justify-between md:flex-col md:gap-6">
          <span>§ i — Abertura</span>
          <span className="ref">Cas.</span>
          <span className="hidden md:block text-ink-soft/70">Lançamento</span>
        </aside>

        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_17rem] md:items-start">
          <div className="order-1 min-w-0">
            <p className="rail animate-fade-in" style={{ animationDelay: '0.05s' }}>
              O novo livro
            </p>

            <h1 className="mt-4 max-w-full break-words text-[2rem] leading-[1.05] text-oxblood sm:text-[2.9rem] lg:text-[4rem]">
              {words.map((w, i) => (
                <span
                  key={i}
                  className="mr-[0.28em] inline-block animate-ink-in"
                  style={{ animationDelay: `${0.1 + i * 0.06}s` }}
                >
                  {w}
                </span>
              ))}
            </h1>

            <p
              className="dropcap mt-8 max-w-[42ch] text-lg text-ink/90 animate-fade-in"
              style={{ animationDelay: '0.34s' }}
            >
              {book.description}
            </p>

            <div
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center animate-fade-in"
              style={{ animationDelay: '0.46s' }}
            >
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn-solid">
                <MessageCircle className="w-4 h-4" /> Comprar pelo WhatsApp
              </a>
              {book.samplePdfUrl && (
                <a
                  href={book.samplePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lnk"
                >
                  Ler um trecho <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <figure
            className="order-2 mx-auto mt-4 w-40 md:mx-0 md:mt-0 md:w-full animate-rise"
            style={{ animationDelay: '0.2s' }}
          >
            <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="block">
              <img
                src={book.coverUrl}
                alt={`Capa de ${book.title}`}
                className="w-full -rotate-1 rounded-[2px] border border-ink/10 shadow-[0.5rem_0.5rem_0_rgba(38,32,26,0.12)] transition-transform duration-500 hover:rotate-0"
              />
            </a>
            <figcaption className="mt-5 border-t border-ink/15 pt-2 rail text-ink-soft/80">
              {book.format}
              <span className="mx-2 text-gilt">·</span>
              {priceLabel(book)}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
