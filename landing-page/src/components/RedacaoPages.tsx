import { dl, words } from './bookInk';
import { EndNote, Fix, Folio, Hand, Kicker } from './bookParts';

/*
 * Páginas do livro 3D de "Redação" — trechos reais da amostra
 * (amostra_redacao.pdf, p. 5–14), compostos como uma folha de redação do Enem:
 * linhas pautadas e numeradas, margem vermelha, marca-texto amarelo e a caneta
 * vermelha do professor riscando e corrigindo.
 */

const N = ({ n }: { n: number }) => <span className="b3d-rule-n">{n} – </span>;

/* ===================== 1. Instruções gerais (p. 5) ===================== */

export function InstrucoesLeft() {
  const a = words(['Para a produção de um excelente texto, alguns cuidados são necessários.'], 0.35);
  const b = words(
    ['Seja', { hl: 'claro, preciso, direto, objetivo e conciso.' }, 'Use frases curtas e evite intercalações excessivas (…)'],
    a.end + 0.35,
  );
  return (
    <div className="b3d-pg is-sheet">
      <Kicker>Instruções gerais</Kicker>
      <p className="b3d-pg-body">{a.node}</p>
      <p className="b3d-pg-body b3d-sp">
        <span className="b3d-fade" style={dl(a.end + 0.25)}>
          <N n={1} />
        </span>
        {b.node}
      </p>
      <Folio n={5} side="l" />
    </div>
  );
}

export function ParagrafoRight() {
  const a = words(
    [
      'Construa períodos com no máximo duas ou três linhas. Os parágrafos (…) deverão ter',
      { hl: 'cinco linhas, em média, e no máximo oito.' },
    ],
    0.55,
  );
  return (
    <div className="b3d-pg is-sheet">
      <p className="b3d-pg-body">
        <span className="b3d-fade" style={dl(0.4)}>
          <N n={2} />
        </span>
        {a.node}
      </p>
      <svg className="b3d-pg-art is-wide" viewBox="0 0 214 72" aria-hidden>
        <Paragraph start={a.end + 0.3} />
      </svg>
      <Folio n={5} side="r" />
    </div>
  );
}

/* ===================== 2. A palavra mais simples (p. 6) ===================== */

export function SimplesLeft() {
  const a = words(['Em qualquer ocasião,', { hl: 'prefira a palavra mais simples:' }], 0.4);
  const pairs = [
    ['sufragar', 'votar'],
    ['objetivar', 'pretender'],
    ['regressar', 'voltar'],
    ['pleito', 'eleição'],
    ['ingressar', 'entrar'],
  ];
  const t0 = a.end + 0.5;
  return (
    <div className="b3d-pg is-sheet">
      <p className="b3d-pg-body">
        <span className="b3d-fade" style={dl(0.25)}>
          <N n={8} />
        </span>
        {a.node}
      </p>
      <ul className="b3d-fixlist">
        {pairs.map(([w, r], i) => (
          <Fix key={w} wrong={w} right={r} at={t0 + i * 0.55} />
        ))}
      </ul>
      <Folio n={6} side="l" />
    </div>
  );
}

export function LeitorRight() {
  const a = words(
    [
      'Não perca de vista o universo vocabular do leitor. Adote esta regra prática:',
      { hl: 'nunca escreva o que você não diria.' },
    ],
    0.55,
  );
  const b = words(['Assim, alguém rejeita (e não declina de) um convite, protela ou adia (e não procrastina) uma decisão.'], a.end + 0.35);
  return (
    <div className="b3d-pg is-sheet">
      <p className="b3d-pg-body">
        <span className="b3d-fade" style={dl(0.4)}>
          <N n={11} />
        </span>
        {a.node}
      </p>
      <p className="b3d-pg-body is-small">{b.node}</p>
      <p>
        <Hand at={b.end + 0.3} note>
          simples ≠ pobre
        </Hand>
      </p>
      <Folio n={6} side="r" />
    </div>
  );
}

/* ===================== 3. Tese e argumentos (p. 7) ===================== */

export function TeseLeft() {
  const a = words(
    [
      'Na redação dissertativa-argumentativa, o primeiro parágrafo deve fornecer resposta à pergunta básica: sobre o que é?',
      { hl: 'Essa resposta será a tese.' },
    ],
    0.4,
  );
  return (
    <div className="b3d-pg is-sheet">
      <p className="b3d-pg-body">
        <span className="b3d-fade" style={dl(0.25)}>
          <N n={14} />
        </span>
        {a.node}
      </p>
      <p className="b3d-sp">
        <Hand at={a.end + 0.6} note>
          1º parágrafo → tese!
        </Hand>
      </p>
      <Folio n={7} side="l" />
    </div>
  );
}

export function PiramideRight() {
  const a = words(
    ['Procure dispor os argumentos em', { hl: 'ordem decrescente de importância' }, '(princípio da pirâmide invertida).'],
    0.55,
  );
  return (
    <div className="b3d-pg is-sheet">
      <p className="b3d-pg-body">
        <span className="b3d-fade" style={dl(0.4)}>
          <N n={16} />
        </span>
        {a.node}
      </p>
      <svg className="b3d-pg-art is-wide" viewBox="0 0 230 122" aria-hidden>
        <Pyramid start={a.end + 0.3} />
      </svg>
      <Folio n={7} side="r" />
    </div>
  );
}

/* ===================== 4. Convencer e persuadir (p. 13–14) ===================== */

export function CredibilidadeLeft() {
  const a = words(
    [
      'Argumentar é agir com honestidade, o que confere outra importante característica a um processo argumentativo:',
      { hl: 'a credibilidade.' },
    ],
    0.35,
  );
  const b = words(['(…) o que implica dois campos: o do convencer e do persuadir.'], a.end + 0.35);
  return (
    <div className="b3d-pg is-sheet">
      <Kicker>O que é argumentar?</Kicker>
      <p className="b3d-pg-body">{a.node}</p>
      <p className="b3d-pg-body b3d-sp">{b.node}</p>
      <Folio n={13} side="l" />
    </div>
  );
}

export function QuadroRight() {
  return (
    <div className="b3d-pg is-sheet is-end">
      <svg className="b3d-pg-art" viewBox="0 0 220 112" aria-hidden style={{ margin: 0, width: '100%' }}>
        <Quadro start={0.4} />
      </svg>
      <EndNote at={2.6} />
    </div>
  );
}

/* ===================== desenhos ===================== */

/** Um parágrafo de cinco linhas, com a chave do professor. */
function Paragraph({ start }: { start: number }) {
  const s = start;
  const ys = [8, 22, 36, 50, 64];
  return (
    <g>
      {ys.map((y, i) => (
        <path
          key={y}
          className="b3d-ink c-line"
          pathLength={1}
          d={`M${i === 0 ? 22 : 8} ${y} H${i === 4 ? 96 : 150}`}
          style={dl(s + i * 0.12, 0.4)}
        />
      ))}
      <path
        className="b3d-ink c-ox"
        pathLength={1}
        d="M160 4 Q168 4 168 12 V28 Q168 36 176 36 Q168 36 168 44 V60 Q168 68 160 68"
        style={dl(s + 0.8, 0.6)}
        strokeWidth={1.8}
      />
      <text x="180" y="36" className="b3d-fade b3d-svg-hand" style={{ ...dl(s + 1.3), fontSize: 21 }}>
        ≈ 5
      </text>
      <text x="178" y="56" className="b3d-fade b3d-svg-hand" style={{ ...dl(s + 1.5), fontSize: 16 }}>
        máx. 8
      </text>
    </g>
  );
}

/** Pirâmide invertida: o argumento mais forte em cima; se faltar espaço, corta-se de baixo. */
function Pyramid({ start }: { start: number }) {
  const s = start;
  return (
    <g>
      <path className="b3d-ink c-ink" pathLength={1} d="M16 6 H160 L88 114 Z" style={dl(s, 1.1)} strokeWidth={1.6} />
      <path className="b3d-ink c-ink" pathLength={1} d="M39 41 H137 M62 76 H114" style={dl(s + 0.8, 0.5)} strokeWidth={1.1} />
      <text x="88" y="27" textAnchor="middle" className="b3d-fade b3d-svg-small" style={{ ...dl(s + 1), fontSize: 12 }}>
        argumento 1
      </text>
      <text x="88" y="62" textAnchor="middle" className="b3d-fade b3d-svg-small" style={{ ...dl(s + 1.15), fontSize: 11 }}>
        argumento 2
      </text>
      <text x="88" y="94" textAnchor="middle" className="b3d-fade b3d-svg-small" style={{ ...dl(s + 1.3), fontSize: 10 }}>
        3
      </text>
      <path className="b3d-ink c-ox" pathLength={1} d="M168 72 C164 92 138 98 108 96 M116 90 L107 96 L116 101" style={dl(s + 1.6, 0.6)} strokeWidth={1.6} />
      <text x="142" y="50" className="b3d-fade b3d-svg-hand" style={{ ...dl(s + 2), fontSize: 15 }}>
        se faltar
      </text>
      <text x="142" y="66" className="b3d-fade b3d-svg-hand" style={{ ...dl(s + 2.15), fontSize: 15 }}>
        espaço, corte
      </text>
    </g>
  );
}

/** O quadro da p. 14: convencer × persuadir. */
function Quadro({ start }: { start: number }) {
  const s = start;
  const cols = [
    { x: 55, head: 'convincente', items: ['evidências', 'dados', 'provas'], base: 'argumentação' },
    { x: 165, head: 'persuasivo', items: ['emoções', 'desejos', 'interesses'], base: 'propaganda' },
  ];
  return (
    <g>
      <path className="b3d-ink c-ox-soft" pathLength={1} d="M110 4 V108" style={dl(s, 0.6)} strokeWidth={1} />
      {cols.map((c, ci) => {
        const t = s + 0.3 + ci * 0.7;
        return (
          <g key={c.head}>
            <text x={c.x} y="16" textAnchor="middle" className="b3d-fade b3d-svg-small is-ox" style={dl(t)}>
              {c.head}
            </text>
            {c.items.map((it, i) => (
              <text key={it} x={c.x} y={38 + i * 14} textAnchor="middle" className="b3d-fade b3d-svg-mono" style={{ ...dl(t + 0.15 + i * 0.1), fontSize: 10 }}>
                {it}
              </text>
            ))}
            <path className="b3d-ink c-ink" pathLength={1} d={`M${c.x} 76 V88 M${c.x - 4} 84 L${c.x} 89 L${c.x + 4} 84`} style={dl(t + 0.5, 0.35)} strokeWidth={1.2} />
            <text x={c.x} y="104" textAnchor="middle" className="b3d-fade b3d-svg-small" style={{ ...dl(t + 0.65), fontStyle: 'italic', fontSize: 13 }}>
              {c.base}
            </text>
          </g>
        );
      })}
    </g>
  );
}
