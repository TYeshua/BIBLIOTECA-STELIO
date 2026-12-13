import type { ReactNode } from 'react';
import { dl } from './bookInk';

/* Peças pequenas que se repetem nas páginas dos livros 3D. */

export const Kicker = ({ children, at = 0, center = false }: { children: ReactNode; at?: number; center?: boolean }) => (
  <p className={`b3d-pg-kicker b3d-fade${center ? ' is-center' : ''}`} style={dl(at)}>
    {children}
  </p>
);

export const Folio = ({ n, side }: { n: number; side: 'l' | 'r' }) => (
  <span className={`b3d-pg-folio is-${side} b3d-fade`} style={dl(0.1)}>
    {n}
  </span>
);

/** Filete que se desenha (abaixo de títulos). */
export const InkRule = ({ at, short = false, tone = 'c-gilt' }: { at: number; short?: boolean; tone?: string }) => (
  <svg className={`b3d-pg-rule${short ? ' is-short' : ''}`} viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden>
    <path className={`b3d-ink ${tone}`} pathLength={1} d="M0 2 H100" style={dl(at, 0.6)} />
  </svg>
);

/** Fim da amostra: desenho + "Continua no livro." */
export const EndNote = ({ at }: { at: number }) => (
  <>
    <p className="b3d-pg-end b3d-fade" style={dl(at)}>
      Continua no livro.
    </p>
    <Kicker at={at + 0.3} center>
      Fim da amostra
    </Kicker>
  </>
);

/* ---------- Hermenêutica ---------- */

/** Cabeço corrido no alto da página, como no livro. */
export const RunHead = ({ children }: { children: ReactNode }) => (
  <span className="b3d-runhead b3d-fade" style={dl(0.05)}>
    {children}
  </span>
);

/** Referência cruzada: a citação bíblica que o texto evoca. */
export const Xref = ({ cite, at, children }: { cite: string; at: number; children: ReactNode }) => (
  <p className="b3d-xref b3d-fade" style={dl(at)}>
    <span className="b3d-xref-cite">{cite}</span>
    {children}
  </p>
);

/* ---------- Redação ---------- */

/** Caneta vermelha: risca a palavra difícil e escreve a simples ao lado. */
export const Fix = ({ wrong, right, at }: { wrong: string; right: string; at: number }) => (
  <li>
    <span className="b3d-fix-wrong b3d-fade" style={dl(at)}>
      {wrong}
      <i className="b3d-strike" style={dl(at + 0.3, 0.35)} aria-hidden />
    </span>
    <span className="b3d-arrow-r b3d-fade" style={dl(at + 0.55)} aria-hidden>
      →
    </span>
    <span className="b3d-handw" style={dl(at + 0.65, 0.55)}>
      {right}
    </span>
  </li>
);

/** Bilhete manuscrito do professor. */
export const Hand = ({ at, du = 0.7, note = false, children }: { at: number; du?: number; note?: boolean; children: ReactNode }) => (
  <span className={`b3d-handw${note ? ' is-note' : ''}`} style={dl(at, du)}>
    {children}
  </span>
);
