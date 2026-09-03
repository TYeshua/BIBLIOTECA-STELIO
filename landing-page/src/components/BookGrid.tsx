import React from 'react';
import type { Book } from '../data/booksData';
import { BookCard } from './BookCard';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface BookGridProps {
  books: Book[];
}

export const BookGrid: React.FC<BookGridProps> = ({ books }) => {
  const { elementRef, isVisible } = useScrollReveal(0.1);

  return (
    <section id="livros" className="bg-paper-deep border-b border-ink/12 py-20 md:py-28">
      <div ref={elementRef} className="wrap leaf">
        <aside className="rail rail-sticky flex flex-row justify-between md:flex-col md:gap-6">
          <span>§ ii — Corpus</span>
          <span className="hidden md:block text-ink-soft/70">
            {books.length} títulos
          </span>
        </aside>

        <div>
          <div
            className={`max-w-[46ch] transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <h2 className="text-3xl text-ink md:text-4xl">As obras</h2>
            <p className="mt-4 text-ink-soft">
              Cada livro conversa com os outros — a mesma busca pelas veredas antigas,
              lida da hermenêutica à sala de aula.
            </p>
          </div>

          <div className="mt-14">
            {books.map((book, index) => (
              <div
                key={book.id}
                className={`transition-all duration-700 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <BookCard book={book} index={index} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
