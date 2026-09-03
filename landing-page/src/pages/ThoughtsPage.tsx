import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { thoughts, type Thought } from '../data/thoughts';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* Hidden filter definition reused by the "modern-deep" style */
const NoiseDefs = () => (
  <svg aria-hidden className="absolute h-0 w-0">
    <filter id="noiseFilter">
      <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" stitchTiles="stitch" />
    </filter>
  </svg>
);

const EditorialDivider = () => (
  <div className="my-20 flex items-center justify-center gap-4 opacity-40 md:my-28">
    <div className="h-px w-10 bg-ink/30" />
    <span className="font-mono text-[0.6rem] tracking-[0.3em] text-gilt">✳</span>
    <div className="h-px w-10 bg-ink/30" />
  </div>
);

/* STYLE 1 — Serif editorial: an opening page, drop cap, ruled margin */
const RenderSerifEditorial = ({ text }: { text: string }) => (
  <div className="relative max-w-2xl">
    <p className="dropcap font-serif text-xl leading-[1.85] text-ink md:text-[1.3rem]">
      {text}
    </p>
  </div>
);

/* STYLE 2 — Modern deep: the immersive night page */
const RenderModernDeep = ({ text }: { text: string }) => {
  const m = text.match(/^(.+?[.!?])\s+(.*)/s);
  const first = m ? m[1] : text;
  const rest = m ? m[2] : '';

  return (
    <div className="relative my-6 overflow-hidden rounded-[3px] border border-ink/10 bg-ink px-8 py-16 text-paper md:px-16 md:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{ filter: 'url(#noiseFilter)' }}
      />
      <div className="relative mx-auto max-w-2xl">
        <p className="font-serif text-xl leading-relaxed md:text-2xl">
          <span className="mb-5 block text-2xl font-medium text-gilt md:text-[1.7rem]">
            {first}
          </span>
          {rest && <span className="text-paper/75">{rest}</span>}
        </p>
      </div>
    </div>
  );
};

/* STYLE 3 — Manuscript: a set-apart citation */
const RenderManuscriptGold = ({ text }: { text: string }) => (
  <div className="relative mx-auto max-w-2xl border-y border-double border-gilt/50 bg-paper-deep px-8 py-12 md:px-14">
    <p className="text-center font-serif text-xl italic leading-loose text-ink md:text-2xl">
      “{text}”
    </p>
  </div>
);

const ThoughtItem = ({ thought, index }: { thought: Thought; index: number }) => {
  const { elementRef, isVisible } = useScrollReveal(0.15);

  const content = () => {
    switch (thought.style) {
      case 'manuscript-gold':
        return <RenderManuscriptGold text={thought.content} />;
      case 'modern-deep':
        return <RenderModernDeep text={thought.content} />;
      default:
        return <RenderSerifEditorial text={thought.content} />;
    }
  };

  return (
    <div ref={elementRef}>
      {index > 0 && <EditorialDivider />}
      <article
        className={`leaf transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <aside className="rail rail-sticky flex flex-row justify-between md:flex-col md:gap-2">
          <span>
            Refl. {String(index + 1).padStart(2, '0')}
            <span className="text-ink-soft/50"> / {thoughts.length}</span>
          </span>
        </aside>

        <div>
          {content()}
          <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-rail text-ink-soft/70">
            — {thought.author || 'Stélio Thauassu'}
          </p>
        </div>
      </article>
    </div>
  );
};

export interface ThoughtsPageProps {
  onBack: () => void;
}

export const ThoughtsPage: React.FC<ThoughtsPageProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <NoiseDefs />

      <header className="fixed top-0 z-50 w-full">
        <div className="wrap py-5">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 border border-ink/15 bg-paper/85 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-rail text-ink-soft backdrop-blur-md transition-colors hover:text-oxblood"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            Voltar
          </button>
        </div>
      </header>

      <main className="wrap pb-40 pt-36 md:pt-44">
        <div className="mb-24 max-w-2xl animate-fade-in md:mb-32">
          <p className="rail">Anotações à margem</p>
          <h1 className="mt-4 text-[3rem] leading-none text-oxblood md:text-[5rem]">
            Reflexões
          </h1>
          <p className="mt-6 text-ink-soft">
            Fragmentos sobre casamento, gratidão e paternidade — recolhidos ao longo
            dos anos, para serem lidos devagar.
          </p>
        </div>

        <div>
          {thoughts.map((thought, index) => (
            <ThoughtItem key={thought.id} thought={thought} index={index} />
          ))}
        </div>

        <div className="mt-28 text-center">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-ink-soft/60">
            Fim da coleção
          </span>
        </div>
      </main>
    </div>
  );
};

export default ThoughtsPage;
