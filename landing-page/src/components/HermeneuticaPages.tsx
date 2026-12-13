import { dl, words } from './bookInk';
import { EndNote, Folio, InkRule, Kicker, RunHead, Xref } from './bookParts';

/*
 * Páginas do livro 3D de "Hermenêutica Bíblica" — trechos reais da amostra
 * (amostra_hermeneutica.pdf, p. 6–15), compostos como uma Bíblia de estudo:
 * cabeço corrido, rubricas em vermelho, referências cruzadas com filete dourado
 * e grifo a lápis vermelho.
 */

const HEAD = 'Hermenêutica Bíblica';

/* ===================== 1. Interpretação da Bíblia (p. 6) ===================== */

export function InterpretarLeft() {
  const q1 = words(['Você sabe o que significa “interpretar a Bíblia”?'], 0.7);
  const q2 = words(['E qual é o propósito da hermenêutica bíblica?'], q1.end + 0.25);
  return (
    <div className="b3d-pg is-opener">
      <RunHead>{HEAD}</RunHead>
      <Kicker at={0.1}>Seção de estudo</Kicker>
      <h3 className="b3d-pg-chapter is-md b3d-fade" style={dl(0.25)}>
        Interpretação da Bíblia
      </h3>
      <InkRule at={0.45} short tone="c-ox" />
      <p className="b3d-pg-rubric">{q1.node}</p>
      <p className="b3d-pg-rubric">{q2.node}</p>
    </div>
  );
}

export function InterpretarRight() {
  const a = words(
    [
      'nterpretar a Bíblia é procurar entender corretamente a mensagem de Deus. Então,',
      { hl: 'traduza fielmente, isto é, comunique seu significado.' },
    ],
    0.5,
  );
  return (
    <div className="b3d-pg">
      <RunHead>{HEAD}</RunHead>
      <p className="b3d-pg-body">
        <span className="b3d-pg-dropcap b3d-fade" style={dl(0.3)}>
          I
        </span>
        {a.node}
      </p>
      <Xref cite="2 Pedro 1:20" at={a.end + 0.4}>
        Nenhuma profecia da Escritura é de particular interpretação.
      </Xref>
      <Folio n={6} side="r" />
    </div>
  );
}

/* ===================== 2. Consoantes e vogais (p. 7–8) ===================== */

export function HebraicoLeft() {
  const a = words(
    [
      'Sabe-se que o hebraico só escreve as consoantes. Um grupo de consoantes pode, portanto, ter',
      { hl: 'uma série de diversos significados,' },
      'de acordo com as vogais intercaladas entre as consoantes.',
    ],
    0.3,
  );
  return (
    <div className="b3d-pg">
      <RunHead>{HEAD}</RunHead>
      <p className="b3d-pg-body">{a.node}</p>
      <svg className="b3d-pg-art is-wide" viewBox="0 0 200 128" aria-hidden>
        <Consonants start={a.end + 0.3} />
      </svg>
      <Folio n={7} side="l" />
    </div>
  );
}

export function GregoRight() {
  const a = words(
    [
      'Além disso, a doutrina do Evangelho foi escrita em grego, uma língua que usa consoantes e vogais;',
      { hl: 'palavras são, portanto, explicitamente formuladas.' },
    ],
    0.5,
  );
  return (
    <div className="b3d-pg">
      <RunHead>{HEAD}</RunHead>
      <p className="b3d-pg-body">{a.node}</p>
      <svg className="b3d-pg-art is-mid" viewBox="0 0 200 96" aria-hidden>
        <Logos start={a.end + 0.3} />
      </svg>
      <Folio n={8} side="r" />
    </div>
  );
}

/* ===================== 3. O sentido original (p. 10–11) ===================== */

export function SentidoLeft() {
  const q = words(['Um texto não pode significar hoje o que nunca significou no passado!'], 0.3);
  const a = words(
    [
      'O verdadeiro significado do texto bíblico para nós é',
      { hl: 'o significado que Deus originalmente lhe deu' },
      'quando sua Palavra foi dita.',
    ],
    q.end + 0.3,
  );
  return (
    <div className="b3d-pg">
      <RunHead>{HEAD}</RunHead>
      <p className="b3d-pg-quote">{q.node}</p>
      <p className="b3d-pg-body">{a.node}</p>
      <Folio n={10} side="l" />
    </div>
  );
}

export function ContextoRight() {
  const a = words(
    [
      'Nosso dever é descobrir o significado claramente preciso da passagem sob exame, como determiná-lo pelo uso de',
      { hl: 'palavras, construção gramatical e contexto.' },
    ],
    0.5,
  );
  return (
    <div className="b3d-pg">
      <RunHead>{HEAD}</RunHead>
      <p className="b3d-pg-body">{a.node}</p>
      <svg className="b3d-pg-art is-mid" viewBox="0 0 200 124" aria-hidden>
        <Rings3 start={a.end + 0.3} />
      </svg>
      <Folio n={11} side="r" />
    </div>
  );
}

/* ===================== 4. Entender (p. 13–15) ===================== */

export function EntenderLeft() {
  const r = words(['Entender envolve mais do que apenas conhecimento.'], 0.35);
  const a = words(
    [
      'Compreender significa',
      { hl: 'incorporar a Palavra de Deus em nossa vida,' },
      'integrá-la em nossa concepção do mundo.',
    ],
    r.end + 0.3,
  );
  return (
    <div className="b3d-pg">
      <RunHead>{HEAD}</RunHead>
      <Kicker at={0.15}>Nota</Kicker>
      <p className="b3d-pg-rubric">{r.node}</p>
      <p className="b3d-pg-body">{a.node}</p>
      <Xref cite="Jó 23:12" at={a.end + 0.4}>
        Dei mais valor às palavras de sua boca do que ao meu pão de cada dia.
      </Xref>
      <Folio n={13} side="l" />
    </div>
  );
}

export function CandeiaRight() {
  return (
    <div className="b3d-pg is-end">
      <svg className="b3d-pg-art is-end-art" viewBox="14 30 214 106" aria-hidden>
        <Lamp start={0.3} />
      </svg>
      <p className="b3d-pg-epigraph b3d-fade" style={{ ...dl(1.9), textAlign: 'center' }}>
        “Os olhos são a candeia do corpo.”
      </p>
      <p className="b3d-pg-cite b3d-fade" style={dl(2.1)}>
        Lucas 11:34
      </p>
      <EndNote at={2.5} />
    </div>
  );
}

/* ===================== desenhos ===================== */

/** As mesmas três consoantes (d-b-r), três leituras conforme as vogais. */
function Consonants({ start }: { start: number }) {
  const s = start;
  const reads = [
    { x: 38, t: 'dāvār', m: 'palavra' },
    { x: 100, t: 'dibbēr', m: 'falou' },
    { x: 162, t: 'dever', m: 'peste' },
  ];
  return (
    <g>
      <text x="100" y="10" textAnchor="middle" className="b3d-fade b3d-svg-mono" style={dl(s)}>
        mesmas consoantes, três leituras
      </text>
      <text x="100" y="58" textAnchor="middle" direction="rtl" className="b3d-fade b3d-svg-heb" style={dl(s + 0.15)}>
        דבר
      </text>
      {reads.map((r, i) => (
        <g key={r.t}>
          <path
            className="b3d-ink c-gilt"
            pathLength={1}
            d={`M100 68 C100 78 ${r.x} 76 ${r.x} 88`}
            style={dl(s + 0.6 + i * 0.25, 0.5)}
            strokeWidth={1.2}
          />
          <text x={r.x} y="104" textAnchor="middle" className="b3d-fade b3d-svg-small is-ox" style={dl(s + 0.9 + i * 0.25)}>
            {r.t}
          </text>
          <text x={r.x} y="120" textAnchor="middle" className="b3d-fade b3d-svg-mono" style={dl(s + 1 + i * 0.25)}>
            {r.m}
          </text>
        </g>
      ))}
    </g>
  );
}

/** ΛΟΓΟΣ: no grego as vogais estão escritas (em vermelho). */
function Logos({ start }: { start: number }) {
  const s = start;
  const letters: [string, boolean][] = [
    ['Λ', false],
    ['Ο', true],
    ['Γ', false],
    ['Ο', true],
    ['Σ', false],
  ];
  return (
    <g>
      <text x="100" y="10" textAnchor="middle" className="b3d-fade b3d-svg-mono" style={dl(s)}>
        consoantes + vogais
      </text>
      <text x="100" y="54" textAnchor="middle" className="b3d-svg-greek">
        {letters.map(([c, v], i) => (
          <tspan key={i} className={`b3d-tfade${v ? ' is-vowel' : ''}`} style={dl(s + (v ? 0.75 : 0.15) + i * 0.08)}>
            {c}
          </tspan>
        ))}
      </text>
      <path className="b3d-ink c-gilt" pathLength={1} d="M52 64 H148" style={dl(s + 1.1, 0.6)} strokeWidth={1.1} />
      <text x="100" y="84" textAnchor="middle" className="b3d-fade b3d-svg-small is-ox" style={dl(s + 1.4)}>
        lógos — “palavra”
      </text>
    </g>
  );
}

/** Palavras → gramática → contexto: círculos concêntricos com chamadas à direita. */
function Rings3({ start }: { start: number }) {
  const s = start;
  const rings = [
    { r: 14, label: 'palavras', from: [76.7, 67.9], to: [122, 94], tone: 'c-ox' },
    { r: 32, label: 'gramática', from: [94.9, 53.7], to: [122, 56], tone: 'c-ink' },
    { r: 50, label: 'contexto', from: [96.1, 23.7], to: [122, 18], tone: 'c-gilt' },
  ];
  return (
    <g>
      {rings.map((g, i) => (
        <g key={g.label}>
          <circle
            className={`b3d-ink ${g.tone}`}
            pathLength={1}
            cx="64"
            cy="62"
            r={g.r}
            transform="rotate(-90 64 62)"
            style={dl(s + i * 0.35, 0.9)}
            strokeWidth={i === 0 ? 1.8 : 1.3}
          />
          <path
            className="b3d-ink c-ox-soft"
            pathLength={1}
            d={`M${g.from[0]} ${g.from[1]} L${g.to[0]} ${g.to[1]}`}
            style={dl(s + 1.1 + i * 0.2, 0.35)}
            strokeWidth={0.9}
          />
          <text x="126" y={g.to[1] + 3} className="b3d-fade b3d-svg-mono" style={{ ...dl(s + 1.3 + i * 0.2), fontSize: 9 }}>
            {g.label}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Candeia de barro, com a chama em dourado. */
function Lamp({ start }: { start: number }) {
  const s = start;
  return (
    <g>
      <path
        className="b3d-ink c-ink"
        pathLength={1}
        d="M40 100 C40 82 68 72 100 72 C128 72 148 80 160 88 L182 91 C189 92 189 101 182 102 L160 106 C150 116 128 122 100 122 C68 122 40 116 40 100 Z"
        style={dl(s, 1.3)}
        strokeWidth={1.8}
      />
      <path className="b3d-ink c-ink" pathLength={1} d="M41 96 C26 92 24 78 36 76 C44 75 48 82 46 88" style={dl(s + 0.9, 0.5)} strokeWidth={1.6} />
      <ellipse className="b3d-ink c-ink" pathLength={1} cx="98" cy="76" rx="12" ry="3" style={dl(s + 1, 0.4)} strokeWidth={1.3} />
      <path className="b3d-ink c-ink" pathLength={1} d="M78 121 L80 130 H120 L122 121" style={dl(s + 1.1, 0.4)} strokeWidth={1.4} />
      <path className="b3d-ink c-ox-soft" pathLength={1} d="M62 104 C80 110 120 110 142 102" style={dl(s + 1.2, 0.5)} strokeWidth={1.1} />
      <path
        className="b3d-ink c-gilt"
        pathLength={1}
        d="M185 90 C178 80 181 69 190 56 C195 69 199 80 192 90 C190 93 187 93 185 90 Z"
        style={dl(s + 1.3, 0.7)}
        strokeWidth={1.8}
      />
      <path className="b3d-ink c-ox" pathLength={1} d="M188 87 C186 81 188 76 190 71 C193 77 193 82 191 87" style={dl(s + 1.6, 0.4)} strokeWidth={1.2} />
      <path
        className="b3d-ink c-gilt"
        pathLength={1}
        d="M190 46 V36 M206 54 L214 47 M174 54 L166 47 M212 72 H222 M168 72 H158"
        style={dl(s + 1.8, 0.5)}
        strokeWidth={1.3}
      />
    </g>
  );
}
