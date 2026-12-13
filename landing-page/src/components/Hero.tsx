import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { bookWhatsappUrl, priceLabel, type Book as BookType } from '../data/booksData';
import { Book3D } from './Book3D';
import { casamentoSpreads } from './bookSpreads';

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

        <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-x-10">
          {/* No celular: título → livro → texto. No computador: texto preso à esquerda, livro à direita. */}
          <div className="contents md:col-start-1 md:row-start-1 md:block md:sticky md:top-28 md:self-start md:pt-[8vh]">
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
            </div>

            <div className="order-3 min-w-0 md:mt-8">
              <p
                className="dropcap max-w-[42ch] text-lg text-ink/90 animate-fade-in"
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

              <p className="mt-6 border-t border-ink/15 pt-2 rail text-ink-soft/80">
                {book.format}
                <span className="mx-2 text-gilt">·</span>
                {priceLabel(book)}
              </p>
            </div>
          </div>

          <figure
            className="order-2 min-w-0 -mx-6 my-4 md:mx-0 md:my-0 md:col-start-2 md:row-start-1 animate-rise"
            style={{ animationDelay: '0.2s' }}
          >
            <Book3D coverUrl={book.coverUrl} title={book.title} spreads={casamentoSpreads} />
          </figure>
        </div>
      </div>
    </section>
  );
};
