import React, { useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { bookWhatsappUrl, priceLabel, type Book } from '../data/booksData';
import { Book3D } from './Book3D';
import { samplesByBookId } from './bookSpreads';

interface BookCardProps {
  book: Book;
  index?: number;
}

export const BookCard: React.FC<BookCardProps> = ({ book, index = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = book.description.length > 240;
  const prices = priceLabel(book);
  const orderUrl = bookWhatsappUrl(book.title);
  const sample = samplesByBookId[book.id];

  const details = (
    <div className="min-w-0">
      <div className="flex items-baseline gap-3">
        <span className="ref">{String(index + 1).padStart(2, '0')}</span>
        <span className="rail text-ink-soft/70">{book.format}</span>
      </div>

      <h3 className="mt-2 text-2xl text-ink transition-colors group-hover:text-oxblood">
        {book.title}
      </h3>

      <p
        className={`mt-3 max-w-[62ch] text-[0.98rem] text-ink-soft ${
          isExpanded ? '' : 'line-clamp-3'
        }`}
      >
        {book.description}
      </p>

      {isLong && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-gilt hover:text-oxblood transition-colors"
        >
          {isExpanded ? '— Recolher' : '+ Continuar lendo'}
        </button>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="lnk">
          <MessageCircle className="w-3.5 h-3.5" /> Pedir pelo WhatsApp
        </a>
        {book.samplePdfUrl && (
          <a
            href={book.samplePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft hover:text-oxblood transition-colors inline-flex items-center gap-1.5"
          >
            Trecho em PDF <ArrowRight className="w-3 h-3" />
          </a>
        )}
        {prices && (
          <span className="ml-auto font-mono text-[0.72rem] text-ink-soft">
            {prices}
          </span>
        )}
      </div>
    </div>
  );

  /* Com amostra: texto à esquerda e o livro para folhear à direita (no celular, embaixo). */
  if (sample) {
    return (
      <article className="group border-t border-ink/15 py-9 md:grid md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:items-center md:gap-10">
        {details}
        <div className="-mx-6 mt-4 md:mx-0 md:mt-0">
          <Book3D
            mode="inline"
            coverUrl={book.coverUrl}
            title={book.title}
            spreads={sample.spreads}
            theme={sample.theme}
            hint={sample.hint}
          />
        </div>
      </article>
    );
  }

  return (
    <article className="group grid grid-cols-[4rem_minmax(0,1fr)] gap-5 border-t border-ink/15 py-9 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8">
      <a
        href={orderUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block self-start"
      >
        <img
          src={book.coverUrl}
          alt={`Capa de ${book.title}`}
          className="w-full rounded-[2px] border border-ink/10 shadow-[0.3rem_0.3rem_0_rgba(38,32,26,0.10)] transition-transform duration-300 group-hover:-translate-y-0.5"
        />
      </a>
      {details}
    </article>
  );
};
