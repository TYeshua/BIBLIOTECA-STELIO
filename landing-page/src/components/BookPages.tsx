import { dl, words } from './bookInk';
import { Kicker, Folio } from './bookParts';

/*
 * Páginas internas do livro 3D de "Segredos do Casamento", com trechos reais da
 * amostra (amostra_segredos.pdf). Nada aqui é imagem: o texto é HTML e os
 * desenhos são SVG "escritos à tinta" (ver bookInk.tsx).
 */

/* ===================== 1. Prefácio (p. 9–10) ===================== */

export function PrefacioLeft() {
  const a = words(
    [
      'Neste livro, o prof. Stélio Thauassu une sabiamente a maturidade intelectual com uma profunda reflexão sobre uma das mais significativas experiências humanas:',
      { hl: 'as relações afetivas.' },
    ],
    0.35,
  );
  return (
    <div className="b3d-pg">
      <Kicker>Prefácio</Kicker>
      <svg className="b3d-pg-rule" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden>
        <path className="b3d-ink c-gilt" pathLength={1} d="M0 2 H100" style={dl(0.15, 0.6)} />
      </svg>
      <p className="b3d-pg-body b3d-pg-lead">{a.node}</p>
      <Folio n={9} side="l" />
    </div>
  );
}

export function PrefacioRight() {
  const a = words(
    [
      'Que este livro seja não apenas uma fonte de conhecimento, mas também',
      { hl: 'um guia inspirador' },
      'para aqueles que buscam compreender e aprimorar as complexas dinâmicas do casamento à luz da sabedoria ancestral.',
    ],
    0.6,
  );
  return (
    <div className="b3d-pg">
      <p className="b3d-pg-body">{a.node}</p>
      <p className="b3d-pg-sign b3d-fade" style={dl(a.end + 0.2)}>
        — Apóstolo Paulo Ventura
      </p>
      <svg className="b3d-pg-art is-small" viewBox="60 60 180 250" aria-hidden>
        <HeartLock start={a.end + 0.3} />
      </svg>
      <Folio n={10} side="r" />
    </div>
  );
}

/* ===================== 2. Capítulo 1 — Torah (p. 11) ===================== */

export function TorahOpenLeft() {
  const q = words(['“E ambos estavam nus, o homem e sua mulher; e não se envergonhavam.”'], 0.75);
  return (
    <div className="b3d-pg is-opener">
      <Kicker>Capítulo 1</Kicker>
      <h3 className="b3d-pg-chapter b3d-fade" style={dl(0.25)}>
        Torah
      </h3>
      <svg className="b3d-pg-rule is-short" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden>
        <path className="b3d-ink c-ox" pathLength={1} d="M0 2 H100" style={dl(0.45, 0.6)} />
      </svg>
      <p className="b3d-pg-epigraph">{q.node}</p>
      <p className="b3d-pg-cite b3d-fade" style={dl(q.end + 0.15)}>
        Gênesis 2.25
      </p>
      <svg className="b3d-pg-art is-scroll" viewBox="0 0 200 90" aria-hidden>
        <Scroll start={q.end + 0.3} />
      </svg>
    </div>
  );
}

export function TorahOpenRight() {
  const a = words(
    [
      'orah, ou Pentateuco, é a compilação dos cinco primeiros livros da Bíblia, onde se encontram o relato da criação dos céus e da nossa realidade, a Terra;',
      { hl: 'o relacionamento entre o ser humano e Deus;' },
      '(…)',
    ],
    0.5,
  );
  return (
    <div className="b3d-pg">
      <p className="b3d-pg-body has-dropcap">
        <span className="b3d-pg-dropcap b3d-fade" style={dl(0.3)}>
          T
        </span>
        {a.node}
      </p>
      <Folio n={11} side="r" />
    </div>
  );
}

/* ===================== 3. Enobrecer · tornar-se um (p. 12–13) ===================== */

export function EnobrecerLeft() {
  const q = words(['O relacionamento humano existe para enobrecer e não para diminuir o ser humano.'], 0.3);
  const a = words(
    [
      'Todas as leis relacionadas à “modéstia”, todas as regras sobre pureza familiar, todas as leis sobre noivado, existem para nos fazer',
      { hl: 'mais fortes e não mais fracos,' },
      'para expandir nossa vida e não a restringir.',
    ],
    q.end + 0.25,
  );
  return (
    <div className="b3d-pg">
      <p className="b3d-pg-quote">{q.node}</p>
      <p className="b3d-pg-body is-small">{a.node}</p>
      <Folio n={12} side="l" />
    </div>
  );
}

export function TornarUmRight() {
  const q = words(['Qual é a fascinação entre macho e fêmea?'], 0.5);
  const a = words(
    ['Uma resposta simples: é a necessidade de ser pleno, de ser completo;', { hl: 'é a necessidade de se tornar um.' }],
    q.end + 0.25,
  );
  return (
    <div className="b3d-pg">
      <p className="b3d-pg-question">{q.node}</p>
      <p className="b3d-pg-body">{a.node}</p>
      <svg className="b3d-pg-art is-venn" viewBox="0 0 200 90" aria-hidden>
        <Venn start={a.end + 0.3} />
      </svg>
      <Folio n={13} side="r" />
    </div>
  );
}

/* ===================== 4. Doador e receptor (p. 17) ===================== */

export function DoadorLeft() {
  const a = words(
    [
      'O homem é doador, provedor, significa encontrar sua satisfação definitiva e contentamento através do',
      { hl: 'prazer de dar.' },
    ],
    0.3,
  );
  const b = words(['Eva, a mulher, é a que recebe, é a receptora, ou seja, recebe o que é lhe dado.'], a.end + 0.3);
  return (
    <div className="b3d-pg">
      <Kicker>Torah</Kicker>
      <p className="b3d-pg-body">{a.node}</p>
      <p className="b3d-pg-body">{b.node}</p>
      <Folio n={17} side="l" />
    </div>
  );
}

export function AnelRight() {
  const a = words(
    [
      'Mesmo na cerimônia do casamento, o noivo dá o anel e a noiva recebe o anel; ela não pega o anel, ela aceita, ela recebe.',
      { hl: 'Isso cria um laço.' },
    ],
    0.5,
  );
  return (
    <div className="b3d-pg">
      <p className="b3d-pg-body">{a.node}</p>
      <svg className="b3d-pg-art is-rings" viewBox="0 0 200 110" aria-hidden>
        <Rings start={a.end + 0.2} />
      </svg>
      <Folio n={17} side="r" />
    </div>
  );
}

/* ===================== 5. Esposo e esposa (p. 18) ===================== */

export function EsposoLeft() {
  const a = words(
    [
      'Por isso Deus estabeleceu o casamento, no casamento ele se torna o esposo e ela se torna a esposa (…)',
      { hl: 'esposo e esposa não podem existir sem o outro.' },
    ],
    0.3,
  );
  const b = words(
    ['O esposo não pode ser melhor sem a esposa, a esposa não pode ser melhor sem o esposo.'],
    a.end + 0.3,
  );
  return (
    <div className="b3d-pg">
      <p className="b3d-pg-body">{a.node}</p>
      <p className="b3d-pg-quote is-small">{b.node}</p>
      <Folio n={18} side="l" />
    </div>
  );
}

export function FimRight() {
  return (
    <div className="b3d-pg is-end">
      <svg className="b3d-pg-art is-lock" viewBox="60 60 180 250" aria-hidden>
        <HeartLock start={0.3} withKey />
      </svg>
      <p className="b3d-pg-end b3d-fade" style={dl(2.4)}>
        Continua no livro.
      </p>
      <p className="b3d-pg-kicker is-center b3d-fade" style={dl(2.7)}>
        Fim da amostra
      </p>
    </div>
  );
}

/* ===================== desenhos ===================== */

function HeartLock({ start, withKey = false }: { start: number; withKey?: boolean }) {
  const s = start;
  return (
    <g>
      <path
        className="b3d-ink c-ink"
        pathLength={1}
        d="M110 162 V120 C110 92 128 74 150 74 C172 74 190 92 190 120 V160"
        style={dl(s, 0.9)}
        strokeWidth={2.2}
      />
      <path
        className="b3d-ink c-ox"
        pathLength={1}
        d="M150 300 C95 262 70 232 70 200 C70 172 92 152 118 152 C134 152 145 161 150 172 C155 161 166 152 182 152 C208 152 230 172 230 200 C230 232 205 262 150 300 Z"
        style={dl(s + 0.3, 1.3)}
        strokeWidth={2.6}
      />
      {['M84 210 C92 234 112 256 138 278', 'M80 194 C86 222 104 246 128 266'].map((d, i) => (
        <path key={i} className="b3d-ink c-ox-soft" pathLength={1} d={d} style={dl(s + 1.2 + i * 0.12, 0.5)} strokeWidth={1.6} />
      ))}
      <circle className="b3d-ink c-ink" pathLength={1} cx="150" cy="206" r="8" style={dl(s + 1.3, 0.4)} strokeWidth={1.8} />
      <path className="b3d-ink c-ink" pathLength={1} d="M146 213 L142 234 H158 L154 213" style={dl(s + 1.4, 0.4)} strokeWidth={1.8} />
      {withKey && (
        <>
          <path className="b3d-ink c-gilt" pathLength={1} d="M155 200 L216 139" style={dl(s + 1.6, 0.5)} strokeWidth={2.8} />
          <circle className="b3d-ink c-gilt" pathLength={1} cx="226" cy="129" r="14" style={dl(s + 1.9, 0.6)} strokeWidth={2.6} />
          <circle className="b3d-ink c-gilt" pathLength={1} cx="226" cy="129" r="5" style={dl(s + 2.1, 0.3)} strokeWidth={1.8} />
        </>
      )}
    </g>
  );
}

function Scroll({ start }: { start: number }) {
  return (
    <g>
      {/* rolo da Torah: dois cilindros e o pergaminho entre eles */}
      <path className="b3d-ink c-ink" pathLength={1} d="M40 14 V76 M56 14 V76" style={dl(start, 0.5)} strokeWidth={1.6} />
      <path className="b3d-ink c-ink" pathLength={1} d="M144 14 V76 M160 14 V76" style={dl(start + 0.15, 0.5)} strokeWidth={1.6} />
      <path className="b3d-ink c-gilt" pathLength={1} d="M48 6 V14 M48 76 V84 M152 6 V14 M152 76 V84" style={dl(start + 0.3, 0.4)} strokeWidth={2.4} />
      <path className="b3d-ink c-ox" pathLength={1} d="M56 20 H144 M56 70 H144" style={dl(start + 0.45, 0.7)} strokeWidth={1.4} />
      {[32, 40, 48, 56].map((y, i) => (
        <path
          key={y}
          className="b3d-ink c-line"
          pathLength={1}
          d={`M${i % 2 ? 68 : 64} ${y} H${i === 3 ? 112 : 136}`}
          style={dl(start + 0.7 + i * 0.1, 0.4)}
        />
      ))}
    </g>
  );
}

function Venn({ start }: { start: number }) {
  return (
    <g>
      <circle className="b3d-ink c-ink" pathLength={1} cx="82" cy="45" r="34" style={dl(start, 0.9)} strokeWidth={1.6} />
      <circle className="b3d-ink c-ink" pathLength={1} cx="118" cy="45" r="34" style={dl(start + 0.2, 0.9)} strokeWidth={1.6} />
      <text x="64" y="49" textAnchor="middle" className="b3d-fade b3d-svg-small" style={dl(start + 0.8)}>
        ele
      </text>
      <text x="136" y="49" textAnchor="middle" className="b3d-fade b3d-svg-small" style={dl(start + 0.9)}>
        ela
      </text>
      <text x="100" y="49" textAnchor="middle" className="b3d-fade b3d-svg-small is-ox" style={dl(start + 1.05)}>
        um
      </text>
    </g>
  );
}

function Rings({ start }: { start: number }) {
  return (
    <g>
      <circle className="b3d-ink c-gilt" pathLength={1} cx="82" cy="58" r="30" style={dl(start, 0.9)} strokeWidth={3} />
      <circle className="b3d-ink c-gilt" pathLength={1} cx="82" cy="58" r="24" style={dl(start + 0.15, 0.8)} strokeWidth={1.2} />
      <circle className="b3d-ink c-ox" pathLength={1} cx="120" cy="52" r="30" style={dl(start + 0.35, 0.9)} strokeWidth={3} />
      <circle className="b3d-ink c-ox" pathLength={1} cx="120" cy="52" r="24" style={dl(start + 0.5, 0.8)} strokeWidth={1.2} />
      <path className="b3d-ink c-ox-soft" pathLength={1} d="M120 14 L124 6 M132 18 L139 12 M108 18 L103 11" style={dl(start + 1.1, 0.4)} strokeWidth={1.4} />
    </g>
  );
}
