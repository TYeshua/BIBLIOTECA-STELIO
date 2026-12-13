import type { CSSProperties, ReactNode } from 'react';

/*
 * Ferramentas de "escrita à tinta" usadas pelas páginas dos livros 3D.
 * Quando o livro para numa página, a camada de texto ganha a classe .is-drawn e:
 *  - cada palavra (.b3d-w) aparece em sequência, como se fosse escrita;
 *  - cada traço (.b3d-ink) é desenhado (stroke-dashoffset 1 → 0);
 *  - o grifo (.b3d-hl) passa por cima da frase-chave.
 * --dl = atraso (s), --du = duração (s).
 */

export const STEP = 0.032; // intervalo entre palavras (s)

export const dl = (s: number, du?: number) =>
  ({ '--dl': `${s.toFixed(2)}s`, ...(du ? { '--du': `${du}s` } : {}) }) as CSSProperties;

export type Seg = string | { hl: string };

/** Quebra o texto em palavras com atrasos crescentes. Devolve os nós e o fim da sequência. */
export function words(segs: Seg[], start: number): { node: ReactNode; end: number } {
  let t = start;
  const out: ReactNode[] = [];
  segs.forEach((seg, si) => {
    const text = typeof seg === 'string' ? seg : seg.hl;
    const ws = text
      .split(' ')
      .filter(Boolean)
      .map((w, wi) => {
        const span = (
          <span key={wi} className="b3d-w" style={dl(t)}>
            {w}{' '}
          </span>
        );
        t += STEP;
        return span;
      });
    out.push(
      typeof seg === 'string' ? (
        <span key={si}>{ws}</span>
      ) : (
        <mark key={si} className="b3d-hl" style={dl(t + 0.15, 0.9)}>
          {ws}
        </mark>
      ),
    );
  });
  return { node: out, end: t };
}
