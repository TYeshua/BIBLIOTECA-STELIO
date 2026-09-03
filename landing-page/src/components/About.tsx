import React from 'react';
import { asset } from '../data/booksData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const About: React.FC = () => {
  const { elementRef, isVisible } = useScrollReveal(0.2);

  return (
    <section id="sobre" className="py-20 md:py-28">
      <div
        ref={elementRef}
        className={`wrap leaf transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <aside className="rail rail-sticky flex flex-row justify-between md:flex-col md:gap-6">
          <span>§ iii — O autor</span>
          <span className="ref">Salinópolis · PA</span>
        </aside>

        <div className="grid gap-10 md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[16rem_minmax(0,1fr)] md:items-start">
          <figure className="mx-auto w-44 md:mx-0 md:w-full">
            <img
              src={asset('pai.png')}
              alt="Stélio Thauassu"
              className="w-full rounded-[2px] border border-ink/10 shadow-[0.5rem_0.5rem_0_rgba(123,30,40,0.14)]"
            />
          </figure>

          <div>
            <h2 className="text-3xl text-ink md:text-4xl">Stélio Thauassu</h2>

            <p className="mt-6 border-l-2 border-gilt pl-5 font-serif text-xl italic leading-relaxed text-ink/90">
              A verdadeira sabedoria não está em inventar novos caminhos, mas em
              redescobrir as veredas antigas que conduzem à vida, à honra e ao amor
              verdadeiro.
            </p>

            <div className="mt-8 space-y-4 text-ink-soft">
              <p>
                Stélio Thauassu Rabelo Ferreira nasceu em Salinópolis, no Pará, e
                estudou toda a vida em Belém. Formado em Letras pela Unama, com
                especialização em Letras pela UFPA; mestrado em Filosofia Cristã pela
                FATECBA; mestrado e doutorado em Letras pela Universidade de Assunção,
                no Paraguai. É professor de língua inglesa há mais de 20 anos na rede
                estadual de Salinópolis.
              </p>
              <p>
                Em 2016 publicou o livro didático <em>Exercícios Suplementares da
                Língua Inglesa — Gramática sem complicação</em>. Em 2017, <em>Redação —
                o ensino da escrita dissertativa-argumentativa para o Enem</em>. Em
                2020, <em>Hermenêutica Bíblica</em>.
              </p>
              <p>
                É casado com Sheila Damasceno Ferreira, tecnóloga em gestão comercial
                pela UNINTER.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
