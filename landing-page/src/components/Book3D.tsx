import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type TouchEvent as ReactTouchEvent,
} from 'react';
import './book3d.css';

/** Uma página dupla: o que aparece à esquerda e à direita quando o livro para nela. */
export interface Spread {
  label: string;
  Left: ComponentType;
  Right: ComponentType;
}

export type BookTheme = 'casamento' | 'hermeneutica' | 'redacao';

interface Book3DProps {
  coverUrl: string;
  title: string;
  spreads: Spread[];
  /** Paleta, papel e tipografia das páginas (ver book3d.css). */
  theme?: BookTheme;
  /**
   * scroll: a rolagem da página folheia o livro (palco preso na tela) — o destaque.
   * inline: o livro fica no fluxo e é folheado por toque, arrasto, botões ou teclado.
   */
  mode?: 'scroll' | 'inline';
  /** Bilhete manuscrito ao lado do livro fechado. */
  hint?: string;
}

/*
 * Paradas e posições
 * ------------------
 * O livro anda por "paradas" (q inteiro):
 *   q = 0         livro fechado
 *   layout duplo  q = 1..N      página dupla N inteira na tela
 *   layout foco   q = 1..2N     no celular em pé, uma página por vez:
 *                               ímpar = página esquerda, par = página direita
 * pose(q) traduz a parada em P (quantas viradas de folha) + câmera (qual página
 * está centralizada). No modo foco a câmera passeia da esquerda para a direita
 * e, na virada, acompanha a folha de volta para a esquerda.
 *
 * No modo scroll, a fração rolada na trilha vira q: cada unidade tem 50% de
 * movimento e 50% de pausa. Quando a rolagem para no meio de um movimento, o
 * livro se acomoda na parada mais próxima; quando para numa parada, o texto
 * real da página é escrito à tinta — já quando a folha assenta, sem esperar a
 * rolagem parar.
 */
const DWELL0 = 0.3; // pausa inicial com o livro fechado (em unidades)
const TURN = 0.5; // fração de cada unidade usada para mover (o resto é pausa, com o texto escrito)
const IDLE_MS = 150; // "parou de rolar" depois deste tempo sem eventos
const SPAN = 0.76; // duração de cada folha dentro da virada (o resto é escalonamento)
const LAND = 0.05; // a página "assentou" quando falta menos que isto para a parada
const QUICK = 0.3; // ritmo da escrita quando o leitor ainda está rolando (1 = normal)

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const posFromS = (s: number, stops: number) => {
  const r = s * (stops + DWELL0) - DWELL0;
  if (r <= 0) return 0;
  const k = Math.floor(r);
  return Math.min(stops, k + clamp01((r - k) / TURN));
};
const sForStop = (j: number, stops: number) => (j + 0.1) / (stops + DWELL0);

/** P = viradas de folha, cam = 1 página esquerda · 0,5 página dupla · 0 página direita, dip = recuo da câmera. */
const pose = (q: number, focus: boolean) => {
  if (!focus) return { p: q, cam: 0.5, dip: 0 };
  if (q <= 1) return { p: q, cam: 1, dip: 0 };
  const j = Math.floor(q);
  const f = q - j;
  if (j % 2 === 1) return { p: (j + 1) / 2, cam: 1 - easeInOut(f), dip: 0.03 * Math.sin(Math.PI * f) };
  return { p: j / 2 + f, cam: easeInOut(f), dip: 0.13 * Math.sin(Math.PI * f) };
};
const spreadOf = (j: number, focus: boolean) => (focus ? Math.ceil(j / 2) : j);

interface LeafSpec {
  unit: number; // em qual virada a folha passa (1 = abrir a capa)
  offset: number; // atraso dentro da virada
}
/* Capa + 3 folhas soltas ao abrir; depois 2 folhas por virada. */
const buildLeaves = (n: number): LeafSpec[] => {
  const l: LeafSpec[] = [0, 0.08, 0.16, 0.24].map((offset) => ({ unit: 1, offset }));
  for (let u = 2; u <= n; u++) l.push({ unit: u, offset: 0 }, { unit: u, offset: 0.12 });
  return l;
};

interface Dims {
  w: number; // largura de uma página no espaço do livro (= tamanho máximo na tela)
  h: number;
  wc: number; // largura do livro fechado, na tela
  cs: number; // escala do livro fechado
  os: number; // escala do livro aberto
  step: number;
  depth: number;
  focus: boolean; // uma página por vez (celular em pé)
  narrow: boolean; // página dupla estreita: letra relativamente maior
}

/*
 * O livro é montado no tamanho em que fica ABERTO e é reduzido quando fechado
 * (escala ≤ 1). Assim o texto nunca é ampliado e continua nítido no iPhone.
 */
function measureDims(sw: number, sh: number, inline: boolean, vw: number): Dims {
  // celular/tablet em pé; no computador o palco também é alto, mas lá a página dupla cabe
  const focus = vw < 900 && sw < 640 && sh > sw * 1.05;
  let wc: number;
  let wo: number;
  if (focus) {
    wo = Math.min(sw * 0.84, (sh * 0.9) / 1.5);
    wc = Math.min(sw * (inline ? 0.5 : 0.62), (sh * (inline ? 0.62 : 0.7)) / 1.5, 300);
  } else {
    wc = Math.min(sw * (inline ? 0.48 : 0.56), (sh * 0.66) / 1.5, 290);
    wo = Math.min(wc * 1.12, (sw * 0.97) / 2, (sh * 0.86) / 1.5);
  }
  const w = Math.round(Math.max(wc, wo));
  const cs = wc / w;
  return {
    w,
    h: Math.round(w * 1.5),
    wc,
    cs,
    os: wo / w,
    step: Math.max(0.7, wc * 0.003) / cs,
    depth: Math.max(8, wc * 0.06) / cs,
    focus,
    narrow: !focus && wo < 240,
  };
}

export function Book3D({ coverUrl, title, spreads, theme = 'casamento', mode = 'scroll', hint = 'abra-me' }: Book3DProps) {
  const inline = mode === 'inline';
  const n = spreads.length;
  const leaves = useMemo(() => buildLeaves(n), [n]);
  const L = leaves.length;

  const rootRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bendRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [dims, setDims] = useState<Dims | null>(null);
  const [shown, setShown] = useState(0); // página dupla montada nas sobreposições (0 = nenhuma)
  const [drawn, setDrawn] = useState(0); // 0 nada escrito · 1 só a esquerda · 2 as duas
  const [stop, setStop] = useState(0); // parada mais próxima (legenda e botões)

  const focus = dims?.focus ?? false;
  const stops = focus ? 2 * n : n;

  const dimsRef = useRef<Dims | null>(null);
  const a = useRef({
    pt: 0, // parada pedida (rolagem ou botões)
    pd: 0, // posição exibida (suavizada)
    dir: 1,
    last: 0,
    raf: 0,
    idle: 0 as number | undefined,
    tween: null as null | { from: number; t0: number; dur: number },
    lastScrollY: 0,
    scrollDir: 1,
    touching: false,
    visible: false,
    reduced: false,
    shown: 0,
    drawn: 0,
    pending: false, // página nova montando; a tinta entra no próximo quadro
    scrolling: false, // houve rolagem há menos de IDLE_MS
    stop: 0,
    swipeX: 0,
    swipeY: 0,
    swiped: false,
  });

  /* ---------- medidas ---------- */
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const sw = el.clientWidth;
      const sh = el.clientHeight;
      if (!sw || !sh) return;
      const next = measureDims(sw, sh, inline, window.innerWidth);
      const prev = dimsRef.current;
      if (prev && prev.w === next.w && prev.wc === next.wc && prev.os === next.os && prev.focus === next.focus) return;
      // ao trocar de layout (ex.: girar o celular), mantém a mesma página dupla
      if (prev && prev.focus !== next.focus) {
        const st = a.current;
        const k = spreadOf(Math.round(st.pt), prev.focus);
        const j = next.focus ? (k > 0 ? 2 * k - 1 : 0) : k;
        st.pt = st.pd = j;
        st.tween = null;
      }
      dimsRef.current = next;
      setDims(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [inline]);

  /* ---------- desenha um quadro para a posição q ---------- */
  const paintRef = useRef<(q: number, now: number) => void>(() => {});
  useEffect(() => {
    paintRef.current = (q: number, now: number) => {
      const d = dimsRef.current;
      const st = a.current;
      if (!d || !bookRef.current) return;
      const { p, cam, dip } = pose(q, d.focus);

      const e = easeInOut(clamp01(p)); // só a primeira virada abre e centraliza o livro
      const float = st.reduced ? 0 : Math.sin(now / 900) * 4 * (1 - e);
      const scale = lerp(d.cs, d.os, e) * (1 - dip);
      // cam 1 → página esquerda no centro; 0,5 → lombada no centro; 0 → página direita
      const tx = cam * e * d.w * scale;
      bookRef.current.style.transform =
        `translate3d(${tx}px, ${float}px, 0) scale(${scale}) ` +
        `rotateX(${lerp(-8, d.focus ? 3 : 5, e)}deg) rotateY(${lerp(-17, 0, e)}deg)`;

      if (shadowRef.current) {
        const sx = tx - (d.w / 2) * scale * e; // centro da pegada do livro
        shadowRef.current.style.width = `${lerp(d.wc * 1.05, 2 * d.w * scale, e)}px`;
        shadowRef.current.style.top = `calc(50% + ${lerp(d.wc * 1.5 * 0.47, d.h * scale * 0.5, e)}px)`;
        shadowRef.current.style.transform = `translateX(calc(-50% + ${sx}px))`;
      }
      if (spineRef.current) spineRef.current.style.opacity = String(1 - e);

      for (let i = 0; i < L; i++) {
        const leaf = leafRefs.current[i];
        if (!leaf) continue;
        const spec = leaves[i];
        const tu = clamp01(p - (spec.unit - 1));
        const le = easeInOut(clamp01((tu - spec.offset) / SPAN));
        const arc = Math.sin(Math.PI * le);
        leaf.style.transform = `rotateY(${-180 * le}deg) translateZ(${(L + 1 - i) * d.step}px)`;
        leaf.style.setProperty('--sh', (arc * 0.26).toFixed(3));
        // qual face está para cima: não depende só de backface-visibility (falha em alguns WebKit)
        const side = le >= 0.5 ? 'b' : 'f';
        if (leaf.dataset.side !== side) leaf.dataset.side = side;
        const bend = bendRefs.current[i];
        if (bend) bend.style.transform = `rotateY(${arc * 30 * st.dir}deg)`;
      }

      // as páginas com texto ficam por cima das pilhas da página atual
      const k = Math.round(p);
      const m = leaves.filter((s) => s.unit <= k).length; // folhas já viradas
      if (leftRef.current) {
        const zl = m > 0 ? -(L + 2 - m) * d.step + 0.5 : 0;
        leftRef.current.style.transform = `translateX(${-d.w}px) translateZ(${zl}px)`;
      }
      if (rightRef.current) {
        const zr = m < L ? (L + 1 - m) * d.step + 0.5 : 0.5;
        rightRef.current.style.transform = `translateZ(${zr}px)`;
      }
    };
  }, [L, leaves]);

  /* ---------- escrever / apagar o texto ---------- */
  const settleRef = useRef<(j: number) => void>(() => {});
  const hideRef = useRef<() => void>(() => {});
  useEffect(() => {
    const st = a.current;
    hideRef.current = () => {
      if (st.drawn) {
        st.drawn = 0;
        setDrawn(0);
      }
    };
    // a página está parada na parada j: monta (se preciso) e escreve
    settleRef.current = (j: number) => {
      const k = spreadOf(j, dimsRef.current?.focus ?? false);
      if (k < 1) return;
      // rolando sem parar: o texto aparece quase de uma vez; parado: escrita no ritmo normal
      if (!st.drawn) stageRef.current?.style.setProperty('--k', st.scrolling ? String(QUICK) : '1');
      // as duas páginas de uma vez: no foco, a direita já está escrita quando a câmera chega
      const want = 2;
      if (st.shown !== k) {
        st.shown = k;
        setShown(k);
        st.pending = true;
        // monta a página nova sem tinta e só então "escreve"
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            st.pending = false;
            if (st.shown === k && st.pt === j && Math.abs(st.pd - st.pt) < LAND) {
              st.drawn = want;
              setDrawn(want);
            }
          }),
        );
      } else if (st.drawn < want) {
        st.drawn = want;
        setDrawn(want);
      }
    };
  }, []);

  /* ---------- laço: suaviza q, avisa quando chega ---------- */
  const loopRef = useRef<FrameRequestCallback>(() => {});
  const kick = () => {
    if (!a.current.raf) a.current.raf = requestAnimationFrame((t) => loopRef.current(t));
  };

  useEffect(() => {
    loopRef.current = (now: number) => {
      const st = a.current;
      const dt = st.last ? Math.min(64, now - st.last) : 16;
      st.last = now;
      const diff = st.pt - st.pd;
      if (Math.abs(diff) > 0.0004) st.dir = diff > 0 ? 1 : -1;
      if (st.tween) {
        // botões/toque: percurso com duração fixa (cada folha tem a própria curva)
        const t = st.reduced ? 1 : clamp01((now - st.tween.t0) / st.tween.dur);
        st.pd = lerp(st.tween.from, st.pt, t);
        if (t >= 1) st.tween = null;
      } else {
        // rolagem: suavização exponencial, dá inércia mesmo com rolagem aos trancos
        st.pd = st.reduced || Math.abs(diff) < 0.0004 ? st.pt : st.pd + diff * (1 - Math.exp(-dt / 80));
      }
      paintRef.current(st.pd, now);

      // apaga o texto só quando as folhas de fato saem do lugar (não quando a rolagem pede):
      // assim a página continua escrita durante toda a pausa
      if (st.drawn) {
        const { p } = pose(st.pd, dimsRef.current?.focus ?? false);
        const k = Math.round(p);
        if (Math.abs(p - k) > LAND || k !== st.shown) hideRef.current();
      }

      const nearest = Math.round(st.pd);
      if (nearest !== st.stop) {
        st.stop = nearest;
        setStop(nearest);
      }

      const moving = st.pd !== st.pt;
      // escreve assim que a folha assenta numa parada, sem esperar a rolagem parar
      if (Number.isInteger(st.pt) && Math.abs(st.pd - st.pt) < LAND && st.drawn < 2) {
        if (st.pt > 0 && !st.pending) settleRef.current(st.pt);
      }
      const floating = st.visible && !st.reduced && st.pd < 1;
      if (moving || floating) st.raf = requestAnimationFrame((t) => loopRef.current(t));
      else {
        st.raf = 0;
        st.last = 0;
      }
    };
  }, []);

  /* ---------- visibilidade, movimento reduzido ---------- */
  useEffect(() => {
    const st = a.current;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    st.reduced = mq.matches;
    const onMq = () => (st.reduced = mq.matches);
    mq.addEventListener('change', onMq);
    const io = new IntersectionObserver(([entry]) => {
      st.visible = entry.isIntersecting;
      if (st.visible) kick();
    });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      mq.removeEventListener('change', onMq);
      io.disconnect();
      cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, []);

  /* ---------- modo scroll: a rolagem folheia ---------- */
  const scrollApi = useRef<{ toStop: (j: number) => void; past: () => void } | null>(null);
  useEffect(() => {
    if (inline) return;
    const st = a.current;

    const metrics = () => {
      const track = rootRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky) return null;
      const r = track.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const len = r.height - sticky.offsetHeight;
      return { r, top, len };
    };

    const toStop = (j: number) => {
      const m = metrics();
      if (!m) return;
      const y = window.scrollY + m.r.top - m.top + sForStop(j, stops) * m.len;
      window.scrollTo({ top: Math.round(y), behavior: st.reduced ? 'auto' : 'smooth' });
    };
    const past = () => {
      const m = metrics();
      if (m) window.scrollTo({ top: window.scrollY + m.r.bottom - m.top, behavior: st.reduced ? 'auto' : 'smooth' });
    };
    scrollApi.current = { toStop, past };

    const onIdle = () => {
      st.scrolling = false;
      if (st.touching) return;
      if (Math.abs(st.pt - st.pd) > 0.01) {
        // a folha ainda está assentando: espera um pouco
        window.clearTimeout(st.idle);
        st.idle = window.setTimeout(onIdle, 120);
        return;
      }
      const q = st.pt;
      const frac = q - Math.floor(q);
      if (frac > 0.001 && frac < 0.999) {
        // parou no meio de um movimento: acomoda na parada para onde o leitor ia
        const forward = st.scrollDir > 0 ? frac > 0.3 : frac > 0.7;
        toStop(forward ? Math.ceil(q) : Math.floor(q));
        return;
      }
      settleRef.current(Math.round(q));
    };

    const update = () => {
      const m = metrics();
      if (!m || m.len <= 0) return;
      const s = clamp01((m.top - m.r.top) / m.len);
      const q = posFromS(s, stops);
      if (q !== st.pt) {
        st.pt = q;
        st.tween = null;
        kick();
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y !== st.lastScrollY) st.scrollDir = y > st.lastScrollY ? 1 : -1;
      st.lastScrollY = y;
      st.scrolling = true;
      update();
      window.clearTimeout(st.idle);
      st.idle = window.setTimeout(onIdle, IDLE_MS);
    };
    const onTouchStart = () => (st.touching = true);
    const onTouchEnd = () => {
      st.touching = false;
      window.clearTimeout(st.idle);
      st.idle = window.setTimeout(onIdle, IDLE_MS * 2);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    update();
    onIdle();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.clearTimeout(st.idle);
      scrollApi.current = null;
    };
  }, [inline, stops]);

  /* redesenha quando o tamanho muda */
  useLayoutEffect(() => {
    if (dims) paintRef.current(a.current.pd, performance.now());
  }, [dims]);

  /* ---------- modo inline: vai até a parada j com duração fixa ---------- */
  const goTo = (j: number) => {
    const st = a.current;
    const target = Math.max(0, Math.min(stops, j));
    if (target === st.pt && !st.tween) return;
    const span = Math.abs(target - st.pd);
    const panOnly = focus && pose(target, true).p === pose(st.pd, true).p;
    st.tween = { from: st.pd, t0: performance.now(), dur: panOnly ? 620 : Math.min(2200, 1050 * Math.pow(span, 0.55)) };
    st.pt = target;
    kick();
  };

  const next = () => {
    const cur = Math.round(a.current.pt);
    if (inline) goTo(cur < stops ? cur + 1 : 0); // no fim, fecha o livro
    else if (cur < stops) scrollApi.current?.toStop(cur + 1);
    else scrollApi.current?.past();
  };
  const prev = () => {
    const cur = Math.round(a.current.pt);
    if (inline) goTo(cur - 1);
    else if (cur > 0) scrollApi.current?.toStop(cur - 1);
  };

  const onTouchStart = (e: ReactTouchEvent) => {
    const t = e.touches[0];
    a.current.swipeX = t.clientX;
    a.current.swipeY = t.clientY;
  };
  const onTouchEnd = (e: ReactTouchEvent) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - a.current.swipeX;
    const dy = t.clientY - a.current.swipeY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      a.current.swiped = true; // o clique que vem depois do toque não conta
      if (dx < 0) next();
      else prev();
    }
  };

  const d = dims;
  const stackTop = d ? (L + 1) * d.step : 0;
  const Cur = shown > 0 ? spreads[shown - 1] : null;
  const k = spreadOf(stop, focus);
  const label = k > 0 ? spreads[k - 1].label : '';
  const side = focus && k > 0 ? (stop % 2 === 1 ? 'esq.' : 'dir.') : '';
  const atEnd = stop >= stops;

  const stage = (
    <div
      ref={stageRef}
      role="button"
      tabIndex={0}
      aria-label={
        atEnd
          ? inline
            ? `Fechar o livro ${title}`
            : `Fim da amostra de ${title}`
          : `Folhear o livro ${title}: ${stop === 0 ? 'abrir' : 'próxima página'}`
      }
      className={
        `b3d-stage${stop > 0 ? ' is-open' : ''}${d?.narrow ? ' is-narrow' : ''}` +
        (focus ? ` is-focus${stop > 0 ? (stop % 2 === 1 ? ' is-at-l' : ' is-at-r') : ''}` : '')
      }
      style={d ? ({ perspective: `${d.wc * 5}px`, '--pw': `${d.w}px` } as CSSProperties) : undefined}
      onClick={() => {
        if (a.current.swiped) {
          a.current.swiped = false;
          return;
        }
        next();
      }}
      onTouchStart={inline ? onTouchStart : undefined}
      onTouchEnd={inline ? onTouchEnd : undefined}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || (inline && e.key === 'ArrowRight')) {
          e.preventDefault();
          next();
        } else if (inline && e.key === 'ArrowLeft') {
          e.preventDefault();
          prev();
        }
      }}
    >
      <div className="b3d-glow" aria-hidden />
      {d && (
        <>
          <div ref={shadowRef} className="b3d-shadow" aria-hidden />

          <div className="b3d-scene" style={{ width: d.w, height: d.h, marginLeft: -d.w / 2, marginTop: -d.h / 2 }}>
            <div ref={bookRef} className="b3d-book">
              {/* miolo */}
              <div className="b3d-face b3d-page-right" aria-hidden />
              <div
                className="b3d-edge b3d-edge-right"
                aria-hidden
                style={{ width: d.depth + stackTop, transform: `translateZ(${stackTop}px) rotateY(90deg)` }}
              />
              <div
                className="b3d-edge b3d-edge-top"
                aria-hidden
                style={{ height: d.depth + stackTop, transform: `translateZ(${-d.depth}px) rotateX(90deg)` }}
              />
              <div
                className="b3d-edge b3d-edge-bottom"
                aria-hidden
                style={{ height: d.depth + stackTop, transform: `translateZ(${stackTop}px) rotateX(-90deg)` }}
              />
              <div
                ref={spineRef}
                className="b3d-edge b3d-spine"
                aria-hidden
                style={{ width: d.depth + stackTop, transform: `translateZ(${-d.depth}px) rotateY(-90deg)` }}
              />
              <div
                className="b3d-face b3d-backcover"
                aria-hidden
                style={{ transform: `translateZ(${-d.depth}px) rotateY(180deg)` }}
              />

              {/* folhas: da última (junto ao miolo) até a capa */}
              {leaves
                .map((_, i) => i)
                .reverse()
                .map((i) => {
                  const isCover = i === 0;
                  return (
                    <div
                      key={i}
                      ref={(el) => {
                        leafRefs.current[i] = el;
                      }}
                      className={`b3d-leaf${isCover ? ' is-cover' : ''}`}
                      aria-hidden
                    >
                      <div className="b3d-seg b3d-seg-a">
                        <div
                          className="b3d-face b3d-front"
                          style={isCover ? { backgroundImage: `url("${coverUrl}")` } : undefined}
                        >
                          <i className="b3d-shade" />
                        </div>
                        <div className="b3d-face b3d-back">
                          <i className="b3d-shade" />
                        </div>
                        {!isCover && (
                          <div
                            ref={(el) => {
                              bendRefs.current[i] = el;
                            }}
                            className="b3d-seg b3d-seg-b"
                          >
                            <div className="b3d-face b3d-front">
                              <i className="b3d-shade" />
                            </div>
                            <div className="b3d-face b3d-back">
                              <i className="b3d-shade" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

              {/* texto real da página dupla atual */}
              <div
                ref={leftRef}
                className={`b3d-face b3d-content is-left${drawn >= 1 ? ' is-drawn' : ''}`}
                lang="pt-BR"
              >
                {Cur && <Cur.Left key={`l${shown}`} />}
              </div>
              <div
                ref={rightRef}
                className={`b3d-face b3d-content is-right${drawn >= 2 ? ' is-drawn' : ''}`}
                lang="pt-BR"
              >
                {Cur && <Cur.Right key={`r${shown}`} />}
              </div>
            </div>
          </div>

          <div
            className="b3d-hint"
            aria-hidden
            style={{
              left: `calc(50% + ${d.wc * 0.2}px)`,
              top: `calc(50% - ${d.wc * 0.75 + 46}px)`,
              fontSize: Math.max(22, Math.min(34, d.wc * 0.13)),
            }}
          >
            <span className="b3d-hint-text">{hint}</span>
            <svg className="b3d-hint-arrow" viewBox="0 0 60 70" fill="none">
              <path pathLength={1} d="M30 4 C 56 14, 58 42, 26 58" />
              <path pathLength={1} className="b3d-hint-head" d="M38 52 L 25 59 L 35 68" />
            </svg>
          </div>
        </>
      )}
    </div>
  );

  const dots = (
    <span className="b3d-dots" aria-hidden>
      {spreads.map((_, i) => (
        <i key={i} className={i + 1 === k ? 'is-on' : ''} />
      ))}
    </span>
  );

  if (inline) {
    return (
      <div ref={rootRef} className={`b3d b3d-inline b3d-theme-${theme}`}>
        {stage}
        <div className="b3d-meta">
          <button type="button" className="b3d-nav" onClick={prev} disabled={stop === 0} aria-label="Página anterior">
            ‹
          </button>
          <div className="b3d-meta-mid" aria-live="polite">
            {stop === 0 ? (
              <span className="b3d-cue">Toque para abrir</span>
            ) : (
              <>
                <span className="b3d-label">
                  {label}
                  {side && <span className="b3d-side"> · {side}</span>}
                </span>
                {dots}
              </>
            )}
          </div>
          <button
            type="button"
            className="b3d-nav"
            onClick={next}
            aria-label={atEnd ? 'Fechar o livro' : 'Próxima página'}
          >
            {atEnd ? '↺' : '›'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`b3d b3d-track b3d-theme-${theme}${focus ? ' is-focus' : ''}`}
      style={{ '--units': stops + DWELL0 } as CSSProperties}
    >
      <div ref={stickyRef} className="b3d-sticky">
        {stage}

        {/* legenda: dica de rolagem / página atual + progresso */}
        <div className="b3d-meta">
          <div className="b3d-meta-mid" aria-live="polite">
            {stop === 0 ? (
              <span className="b3d-cue">
                Role para folhear <span aria-hidden>↓</span>
              </span>
            ) : (
              <>
                <span className="b3d-label">
                  {label}
                  {side && <span className="b3d-side"> · {side}</span>}
                </span>
                {dots}
              </>
            )}
          </div>
          {/* sempre no layout (só some), para o palco não mudar de altura ao abrir */}
          <button
            type="button"
            className="b3d-skip"
            onClick={() => scrollApi.current?.past()}
            tabIndex={stop > 0 ? 0 : -1}
            aria-hidden={stop === 0}
            style={stop === 0 ? { visibility: 'hidden' } : undefined}
          >
            Pular amostra ↓
          </button>
        </div>
      </div>
    </div>
  );
}
