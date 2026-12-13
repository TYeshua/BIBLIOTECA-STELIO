# Tutorial: livro 3D que se folheia com a rolagem

Este guia explica, passo a passo, como foi feito o livro em destaque da landing page de **Segredos do casamento que os casais deveriam saber**: o livro 3D que abre, vira as páginas conforme a rolagem e, quando o leitor para, escreve à tinta um trecho real da amostra.

Tudo foi feito com **React + TypeScript + Tailwind** (o que o projeto já usava), **CSS 3D** e **SVG**. Não foi preciso instalar nenhuma biblioteca nem criar imagens novas: a única imagem é a capa que já existia (`public/casamento.png`).

---

## Sumário

1. [Estudar a referência](#1-estudar-a-referência)
2. [Escolher a técnica: CSS 3D em vez de Three.js](#2-escolher-a-técnica-css-3d-em-vez-de-threejs)
3. [Montar o livro em 3D](#3-montar-o-livro-em-3d)
4. [Fazer as folhas virarem e curvarem](#4-fazer-as-folhas-virarem-e-curvarem)
5. [O laço de animação](#5-o-laço-de-animação)
6. [O "abra-me" manuscrito](#6-o-abra-me-manuscrito)
7. [Desenhos "escritos à tinta" com SVG](#7-desenhos-escritos-à-tinta-com-svg)
8. [Tirar o texto real do PDF](#8-tirar-o-texto-real-do-pdf)
9. [Páginas com texto que se escreve palavra por palavra](#9-páginas-com-texto-que-se-escreve-palavra-por-palavra)
10. [Folhear com a rolagem (scroll-driven)](#10-folhear-com-a-rolagem-scroll-driven)
11. [Mostrar o texto só quando a rolagem para](#11-mostrar-o-texto-só-quando-a-rolagem-para)
12. [O bug do `overflow-x: hidden` que quebra o sticky](#12-o-bug-do-overflow-x-hidden-que-quebra-o-sticky)
13. [Encaixar no Hero](#13-encaixar-no-hero)
14. [Celular, acessibilidade e movimento reduzido](#14-celular-acessibilidade-e-movimento-reduzido)
15. [Testar com capturas automáticas](#15-testar-com-capturas-automáticas)
16. [Como personalizar](#16-como-personalizar)
17. [Atualização: celular em pé, temas e modo inline](#17-atualização-celular-em-pé-temas-e-modo-inline)

**Arquivos envolvidos**

| Arquivo | O que faz |
|---|---|
| `src/components/Book3D.tsx` | O livro 3D, a rolagem e a lógica de "parou → escreve" |
| `src/components/book3d.css` | Todos os estilos do livro, das páginas e das animações |
| `src/components/BookPages.tsx` | Páginas de *Segredos do Casamento* (trechos reais + desenhos SVG) |
| `src/components/HermeneuticaPages.tsx` | Páginas de *Hermenêutica Bíblica* (estilo Bíblia de estudo) |
| `src/components/RedacaoPages.tsx` | Páginas de *Redação* (estilo folha de redação do Enem) |
| `src/components/bookInk.tsx` / `bookParts.tsx` | `words()`, `dl()` e peças comuns (Kicker, Folio, Xref, Fix…) |
| `src/components/bookSpreads.ts` | A ordem das páginas duplas de cada livro |
| `src/components/BookCard.tsx` | Onde os demais livros entram, no modo inline |
| `src/components/Hero.tsx` | Onde o livro entra na página |
| `src/index.css` e `src/App.tsx` | Fonte Caveat e a correção do `overflow-x` |

---

## 1. Estudar a referência

A gravação de tela do site de referência foi quebrada em quadros com o **ffmpeg**, para ver a animação parada, quadro a quadro:

```bash
# 1 quadro por segundo, reduzido, para uma visão geral
ffmpeg -i gravacao.mp4 -vf "fps=1,scale=403:-1" -q:v 4 f_%02d.jpg

# 4 quadros por segundo só no trecho da abertura (3,5 s a 9,5 s)
ffmpeg -ss 3.5 -t 6 -i gravacao.mp4 -vf "fps=4,crop=1206:1100:0:500,scale=302:-1" g_%02d.jpg
```

Depois, os quadros foram juntados numa "folha de contato" (uma grade de miniaturas) com Python/Pillow. Assim deu para anotar a linha do tempo:

1. Capa fechada, com "ábreme" escrito à mão e uma seta.
2. A capa gira na lombada e várias folhas abanam.
3. O livro aberto cresce e fica centralizado.
4. Páginas em branco, depois desenhos de linha branca vão sendo traçados.
5. Ao rolar, o livro fecha de novo.

Dessa análise saíram as ideias principais: **giro na lombada**, **folhas em leque**, **halo atrás do livro** e **desenho progressivo**.

---

## 2. Escolher a técnica: CSS 3D em vez de Three.js

| | Three.js (WebGL) | CSS 3D + SVG |
|---|---|---|
| Peso | ~150 KB a mais | 0 KB (nada a instalar) |
| Texto | Vira textura, fica borrado | HTML de verdade, nítido e selecionável |
| Desenho que se traça | Precisa de shader ou canvas | `stroke-dashoffset` resolve |
| Integração com React | Uma cena à parte | Componentes normais |

Como o livro é basicamente um conjunto de **planos** (capa, folhas, bordas) e o conteúdo é **texto**, CSS 3D foi a escolha certa.

Três propriedades fazem tudo funcionar:

- `perspective` no palco: dá profundidade.
- `transform-style: preserve-3d` em cada nível: mantém os filhos no mesmo espaço 3D.
- `backface-visibility: hidden` em cada face: mostra só o lado virado para quem olha.

---

## 3. Montar o livro em 3D

### Coordenadas

O livro fechado ocupa um retângulo de largura `W` e altura `H = 1,5 × W` (a proporção da capa, 1024×1536).

- **x** vai da lombada (0) até a borda direita (W).
- **z** positivo aponta para quem está olhando.
- O plano da página da direita fica em `z = 0`.
- A pilha de folhas fica acima dela (z > 0), e a contracapa atrás (z = −espessura).

### Peças

```
.b3d-stage            (perspective)
 └ .b3d-scene         (centralizado, W × H)
    └ .b3d-book       (preserve-3d; inclinação, escala e deslocamento)
       ├ .b3d-page-right     página da direita, em z = 0
       ├ .b3d-edge-right     borda das folhas (lado direito)
       ├ .b3d-edge-top       borda de cima
       ├ .b3d-edge-bottom    borda de baixo
       ├ .b3d-spine          lombada
       ├ .b3d-backcover      contracapa
       ├ .b3d-leaf × 12      capa + folhas que viram
       └ .b3d-content × 2    texto real (esquerda e direita)
```

### As bordas (o "volume" do livro)

Cada borda é um retângulo girado 90°. Por exemplo, a borda direita:

```tsx
<div
  className="b3d-edge b3d-edge-right"   /* left: 100%; transform-origin: 0 50% */
  style={{
    width: espessura,
    transform: `translateZ(${topoDaPilha}px) rotateY(90deg)`,
  }}
/>
```

`rotateY(90deg)` com origem na borda esquerda do elemento "dobra" o retângulo para trás, perpendicular à página. O `translateZ` acerta a altura. Com `backface-visibility: hidden`, a borda só aparece quando o livro está inclinado para mostrá-la.

O efeito de "folhas empilhadas" na borda é só um gradiente repetido:

```css
background: repeating-linear-gradient(90deg, #f7f0e2 0 1px, #e3d6bf 1px 2px);
```

### A capa

A capa é a imagem real, usada como fundo da face frontal da primeira folha, com um brilho de laminação e um vinco de lombada feitos com gradientes:

```css
/* vinco da lombada */
background: linear-gradient(90deg,
  rgba(0,0,0,.32) 0, rgba(255,255,255,.2) 1.3%,
  rgba(0,0,0,.12) 3%, transparent 6%);
```

> **Lição aprendida:** no começo a capa estava dividida em duas metades (como as folhas, para poder curvar), e no celular aparecia uma emenda branca no meio. Como capa é rígida, ela passou a ser uma peça única.

---

## 4. Fazer as folhas virarem e curvarem

### O giro

Cada folha gira em torno da lombada (`transform-origin: 0 50%`):

```ts
leaf.style.transform = `rotateY(${-180 * t}deg) translateZ(${z}px)`;
```

O **segredo da ordem** é este: escrevendo `rotateY(...) translateZ(z)`, o ponto primeiro sobe `z` e depois gira. Uma folha que estava em `+z` (em cima da pilha) termina em `−z` do outro lado. Por isso a **ordem da pilha se inverte sozinha**: a capa, que era a de cima, vira a de baixo do lado esquerdo, exatamente como num livro real.

### A curva

Cada folha de papel tem duas metades (`.b3d-seg-a` e `.b3d-seg-b`). A metade de fora gira um pouco a mais **durante** a virada, e isso imita o papel curvando:

```ts
const arco = Math.sin(Math.PI * t);         // 0 no começo e no fim, 1 no meio
dobra.style.transform = `rotateY(${arco * 30 * direcao}deg)`;
```

`direcao` é +1 ao avançar e −1 ao voltar, para a curva acompanhar o movimento.

### A sombra

Uma camada escura sobre cada face fica mais opaca no meio da virada, quando a folha está "de lado" para a luz:

```ts
leaf.style.setProperty('--sh', (arco * 0.26).toFixed(3));
```

```css
.b3d-shade { background: #2a1a12; opacity: var(--sh, 0); }
```

### O leque

As folhas não viram todas juntas. Cada uma tem um pequeno atraso (`offset`) dentro da virada:

```ts
// capa + 3 folhas ao abrir; depois 2 folhas por virada
const l = [0, 0.08, 0.16, 0.24].map((offset) => ({ unit: 1, offset }));
for (let u = 2; u <= n; u++) l.push({ unit: u, offset: 0 }, { unit: u, offset: 0.12 });
```

### Abrir e centralizar

Na primeira virada, o livro todo também se endireita, muda de escala e desliza meia largura para que a página dupla fique no centro:

```ts
const escala = lerp(1, escalaAberto, e);
book.style.transform =
  `translate3d(${(W / 2) * e * escala}px, ${flutuacao}px, 0) scale(${escala}) ` +
  `rotateX(${lerp(-8, 5, e)}deg) rotateY(${lerp(-17, 0, e)}deg)`;
```

> **Lição aprendida:** o deslocamento precisa ser multiplicado pela escala. Sem isso, quando o livro diminuía, a página dupla escorregava para a direita e ficava cortada.

---

## 5. O laço de animação

As posições **não** passam pelo estado do React a cada quadro (isso faria o componente renderizar 60 vezes por segundo). Elas ficam num `useRef`, e um laço com `requestAnimationFrame` escreve direto no `style` dos elementos.

```ts
loopRef.current = (now) => {
  const diff = st.pt - st.pd;                       // pt = alvo, pd = exibido
  st.pd += diff * (1 - Math.exp(-dt / 110));        // suavização por tempo
  paint(st.pd, now);                                 // escreve os transforms
  if (ainda_mexendo || flutuando) requestAnimationFrame(loop);
};
```

- A suavização exponencial dá "inércia": mesmo com uma rolagem aos trancos, as folhas se movem macias.
- O laço **para sozinho** quando nada está mexendo, e só volta quando há rolagem. Assim não gasta bateria à toa.
- O livro fechado "flutua" de leve (`Math.sin(now / 900) * 4`) apenas enquanto está visível na tela, o que é verificado com um `IntersectionObserver`.

---

## 6. O "abra-me" manuscrito

São um texto na fonte **Caveat** (do Google Fonts, adicionada ao `@import` do `index.css`) e uma seta em SVG.

- O texto se "escreve" com um `clip-path` que vai abrindo da esquerda para a direita.
- A seta se desenha com a técnica do item 7.
- Tudo repete num ciclo de 3,8 s: escreve, segura, apaga.

```css
@keyframes b3d-write {
  0%       { clip-path: inset(0 100% 0 0); opacity: 1; }
  28%, 80% { clip-path: inset(0 0 0 0);    opacity: 1; }
  94%,100% { clip-path: inset(0 0 0 0);    opacity: 0; }
}
```

Quando o livro abre, a dica some (`.is-open .b3d-hint { opacity: 0 }`).

---

## 7. Desenhos "escritos à tinta" com SVG

É a técnica clássica de "desenhar a linha":

1. Dê `pathLength={1}` a cada `<path>` ou `<circle>`. Assim, o comprimento da linha passa a valer 1, seja qual for o tamanho real.
2. Use um tracejado do tamanho da linha toda e empurre-o para fora com `stroke-dashoffset: 1`. A linha fica invisível.
3. Para desenhar, anime `stroke-dashoffset` de 1 até 0.

```tsx
<path className="b3d-ink c-ox" pathLength={1}
      d="M150 300 C95 262 70 232 70 200 …"
      style={{ '--dl': '0.7s', '--du': '1.3s' }} />
```

```css
.b3d-ink { fill: none; stroke-dasharray: 1; stroke-dashoffset: 1; }

.b3d-stage.is-drawn .b3d-ink {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset var(--du, 1s) cubic-bezier(.5,.05,.25,1) var(--dl, 0s);
}
```

Cada traço tem seu atraso (`--dl`) e duração (`--du`), e é isso que cria a sensação de alguém desenhando um traço depois do outro.

Os desenhos foram feitos à mão em coordenadas SVG:

- o **cadeado-coração com a chave** (o mesmo tema da capa);
- o **rolo da Torah**;
- os **círculos ele / ela / um**;
- os **dois anéis entrelaçados**.

---

## 8. Tirar o texto real do PDF

O texto da amostra (`public/amostra_segredos.pdf`, 11 páginas) foi extraído com o **pdftotext** (do pacote poppler):

```bash
pdfinfo  amostra_segredos.pdf     # quantas páginas, tamanho
pdftotext amostra_segredos.pdf amostra.txt
```

Com o texto em mãos, foram escolhidos trechos **curtos** (de 25 a 45 palavras por página). Em tamanho de livro, um parágrafo longo ficaria ilegível, principalmente no celular. Cada página dupla ganhou um rótulo com o número real da página de onde o trecho saiu:

| Página dupla | Origem | Esquerda | Direita |
|---|---|---|---|
| 1 | Prefácio, p. 9–10 | "…as relações afetivas." | "…um guia inspirador…" |
| 2 | Cap. 1, p. 11 | Título "Torah" + Gênesis 2.25 | "Torah, ou Pentateuco…" |
| 3 | p. 12–13 | "O relacionamento humano existe para enobrecer…" | "Qual é a fascinação…?" |
| 4 | p. 17 | O homem como doador | O anel: "Isso cria um laço." |
| 5 | p. 18 | Esposo e esposa | "Continua no livro." |

Cortes no meio de uma frase são marcados com "(…)". Um erro de digitação do PDF foi corrigido: "ser tornar um" virou "se tornar um".

---

## 9. Páginas com texto que se escreve palavra por palavra

### Texto em HTML, não em SVG

SVG não quebra linha sozinho. Por isso o texto das páginas é HTML comum, posicionado em cima da folha. O tamanho da letra acompanha a largura da página por meio de uma variável CSS:

```css
.b3d-pg { font-size: calc(var(--pw) * 0.062); }  /* --pw = largura da página em px */
```

Todos os outros tamanhos usam `em`, então a página inteira escala junto.

### Palavra por palavra

Uma função pura divide o texto em `<span>`s, cada um com um atraso um pouco maior, e devolve onde a sequência terminou. Assim o próximo bloco começa depois:

```tsx
function words(segs: Seg[], start: number) {
  let t = start;
  // para cada palavra: <span className="b3d-w" style={{'--dl': `${t}s`}}>palavra </span>; t += 0.032
  return { node, end: t };
}

const q = words(['O relacionamento humano existe…'], 0.3);
const a = words(['Todas as leis…', { hl: 'mais fortes e não mais fracos,' }], q.end + 0.25);
```

```css
.b3d-w { opacity: 0; transition: opacity .2s; }                 /* apaga rápido */
.b3d-stage.is-drawn .b3d-w {
  opacity: 1; transition: opacity .45s ease var(--dl, 0s);      /* escreve em sequência */
}
```

Repare que a transição de **apagar** (rápida, sem atraso) é diferente da de **escrever** (lenta, com atraso). Isso é possível porque cada estado declara a sua própria `transition`.

### O grifo

A frase principal recebe um "marca-texto" dourado que corre por cima dela. É um gradiente de fundo cuja largura vai de 0% a 100%. Como o fundo de um elemento em linha continua de uma linha para a outra, o grifo atravessa a quebra de linha naturalmente:

```css
.b3d-hl {
  background: linear-gradient(rgba(176,133,66,.34), rgba(176,133,66,.34))
              no-repeat 0 88% / 0% .5em;
}
.b3d-stage.is-drawn .b3d-hl { background-size: 100% .5em; }
```

### Onde o texto fica

O texto não está "impresso" nas folhas que viram. Ele fica em duas camadas (`.b3d-content`) colocadas **logo acima** do topo de cada pilha. A altura delas é recalculada conforme quantas folhas já viraram:

```ts
const m = folhasJaViradas;
esquerda.style.transform = `translateX(${-W}px) translateZ(${-(L + 2 - m) * passo + 0.5}px)`;
direita.style.transform  = `translateZ(${(L + 1 - m) * passo + 0.5}px)`;
```

Isso desacopla o conteúdo da física das folhas. As folhas são sempre papel em branco, e o texto aparece só quando o livro está parado.

---

## 10. Folhear com a rolagem (scroll-driven)

### Trilha alta + palco preso

```
.b3d-track    altura = 1 tela + (n + 0,3) × 72% de tela
 └ .b3d-sticky   position: sticky; top: 4rem; height: 100svh − 4rem
    ├ .b3d-stage    o livro
    └ .b3d-meta     "Role para folhear" / rótulo + bolinhas
```

Enquanto a trilha passa pela tela, o palco fica parado (sticky) e só o **quanto se rolou** muda.

### De rolagem para posição

```ts
// s = fração rolada dentro da trilha (0 → 1)
const s = clamp01((topoSticky - trilha.getBoundingClientRect().top) / (alturaTrilha - alturaSticky));
```

Esse `s` vira uma posição `P`:

- `P = 0`: livro fechado.
- `P = 1 … n`: parado na página dupla correspondente.

Cada "unidade" de rolagem usa **50% para virar** e **50% de pausa**. Assim o livro descansa aberto entre uma virada e outra:

```ts
const DWELL0 = 0.3, TURN = 0.5;
const posFromS = (s, n) => {
  const r = s * (n + DWELL0) - DWELL0;   // 0,3 de pausa inicial com o livro fechado
  if (r <= 0) return 0;
  const k = Math.floor(r);
  return Math.min(n, k + clamp01((r - k) / TURN));
};
```

Cada folha calcula o próprio progresso a partir de `P`:

```ts
const tu = clamp01(P - (spec.unit - 1));                        // progresso da virada dela
const t  = easeInOut(clamp01((tu - spec.offset) / 0.76));       // com o atraso do leque
```

---

## 11. Mostrar o texto só quando a rolagem para

### Detectar que parou

Cada evento de rolagem reinicia um temporizador de 150 ms. Se ele chega ao fim, a rolagem parou:

```ts
const onScroll = () => {
  update();                                   // recalcula P
  clearTimeout(st.idle);
  st.idle = setTimeout(onIdle, 150);
};
```

No celular, enquanto o dedo está na tela nada é decidido (`touchstart` / `touchend`).

### O que acontece quando para

```ts
const onIdle = () => {
  if (Math.abs(st.pt - st.pd) > 0.01) return tentarDeNovoLogo(); // folha ainda assentando
  const frac = P - Math.floor(P);
  if (frac > 0.001 && frac < 0.999) {
    // parou no meio de uma virada: acomoda na página para onde o leitor ia
    const avancar = descendo ? frac > 0.3 : frac > 0.7;
    rolarPara(avancar ? Math.ceil(P) : Math.floor(P));   // window.scrollTo suave
    return;
  }
  mostrar(Math.round(P));                                // está numa página: escreve
};
```

### Escrever do zero a cada página

Para a animação recomeçar de verdade, a página nova é **montada sem tinta** e só no quadro seguinte recebe a classe `is-drawn`:

```ts
setShown(k);                                   // monta o conteúdo da página k
requestAnimationFrame(() => requestAnimationFrame(() => setDrawn(true)));
```

Quando a rolagem volta e `P` sai do número inteiro, `is-drawn` é removida e o texto se apaga rápido antes da folha virar.

### Clique

Tocar ou clicar no livro rola até a próxima página. Na última, rola para depois do livro.

---

## 12. O bug do `overflow-x: hidden` que quebra o sticky

No primeiro teste, o livro **não ficava preso** na tela: o `sticky` subia junto com a página (o topo medido foi de −570 px).

A causa: `html, body { overflow-x: hidden }` no `index.css` e `overflow-x-hidden` no `App.tsx`. Quando um ancestral tem `overflow: hidden`, ele vira um "contêiner de rolagem", e o `position: sticky` passa a grudar nele, que não rola, em vez de grudar na janela.

A correção foi usar `clip`, que corta o excesso lateral do mesmo jeito mas **não** cria contêiner de rolagem:

```css
html, body {
  overflow-x: hidden;  /* navegadores antigos */
  overflow-x: clip;    /* os demais: corta sem quebrar o sticky */
}
```

```tsx
<div className="min-h-screen overflow-x-clip …">   {/* era overflow-x-hidden */}
```

> **Dica:** sempre que um `position: sticky` "não funcionar", procure `overflow` nos ancestrais.

---

## 13. Encaixar no Hero

A ordem precisava mudar conforme a tela:

- **Celular:** título → livro → texto e botões.
- **Computador:** texto preso à esquerda, livro folheando à direita.

O truque é `display: contents` no celular, que faz os filhos participarem direto da grade e permite reordenar com `order`. No computador, a mesma `div` vira um bloco `sticky`:

```tsx
<div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-x-10">
  <div className="contents md:block md:sticky md:top-28 md:self-start">
    <div className="order-1">…título…</div>
    <div className="order-3">…descrição, botões, preço…</div>
  </div>
  <figure className="order-2 md:col-start-2 md:row-start-1">
    <Book3D coverUrl={book.coverUrl} title={book.title} spreads={casamentoSpreads} />
  </figure>
</div>
```

---

## 14. Celular, acessibilidade e movimento reduzido

### Tamanho responsivo

Um `ResizeObserver` mede o palco e calcula a largura do livro (`W`), limitada pela largura **e** pela altura disponíveis. Calcula também a escala do livro aberto, para a página dupla caber em 97% da largura:

```ts
const w = Math.min(larg * 0.56, (alt * 0.66) / 1.5, 290);
const escalaAberto = Math.min(1.12, (larg * 0.97) / (2 * w), (alt * 0.86) / (w * 1.5));
```

Em telas estreitas (`W < 240`), a classe `is-narrow` aumenta a letra de 6,2% para 7% da largura da página, para o texto continuar legível.

### Acessibilidade

- O palco é `role="button"` com `tabIndex={0}` e responde a **Enter** e **Espaço**.
- O `aria-label` diz o que o clique faz ("Folhear o livro: próxima página").
- A legenda com o nome da seção usa `aria-live="polite"`.
- As folhas decorativas têm `aria-hidden`.
- O texto das páginas é HTML real, com `lang="pt-BR"` e hifenização.

### Movimento reduzido

Com `prefers-reduced-motion: reduce`:

- não há flutuação nem suavização;
- a rolagem até a página é instantânea;
- o texto aparece sem a animação de escrita;
- a dica "abra-me" fica parada.

---

## 15. Testar com capturas automáticas

Como as animações dependem de tempo e rolagem, os testes foram feitos com o **Playwright** (um navegador controlado por script). O script:

1. Gera o site (`npm run build`) e serve com `npx vite preview`.
2. Abre em 1280×800 (computador) e 390×844 (celular).
3. Calcula a posição de rolagem de cada página e rola até lá.
4. Espera a escrita terminar e tira uma foto só do livro.
5. Confere o estado: a classe `is-drawn`, o rótulo e se o sticky está em 64 px.

```python
y = await pg.evaluate(JS_POSICAO, r)                       # r = 0.8 → página 1 parada
await pg.evaluate("y=>scrollTo({top:y,behavior:'instant'})", y)
await pg.wait_for_timeout(5200)                            # deixa escrever
await pg.locator(".b3d-stage").screenshot(path="pagina1.png")
```

Rolar para `r = 0.35` (meio da virada) e verificar que a página voltava sozinha para `r = 0.8` confirmou a acomodação.

Esses testes pegaram os problemas corrigidos ao longo do caminho:

- a emenda na capa;
- a linha fina na lombada;
- a sombra escura demais nas folhas;
- o sticky quebrado;
- o livro descentralizado;
- a letra pequena no celular.

Também foram rodados `npx eslint src/` e `npm run build`, que inclui a checagem de tipos do TypeScript.

---

## 16. Como personalizar

**Trocar ou acrescentar trechos.** Em `BookPages.tsx`, crie um par de componentes no mesmo formato:

```tsx
export function MinhaPaginaLeft() {
  const a = words(['Texto normal…', { hl: 'frase grifada.' }], 0.3);
  return (
    <div className="b3d-pg">
      <Kicker>Capítulo 2</Kicker>
      <p className="b3d-pg-body">{a.node}</p>
      <Folio n={21} side="l" />
    </div>
  );
}
```

Depois, coloque o par na lista de `bookSpreads.ts`:

```ts
{ label: 'Capítulo 2 · p. 21', Left: MinhaPaginaLeft, Right: MinhaPaginaRight },
```

O número de páginas, a altura da trilha, as folhas extras e as bolinhas se ajustam sozinhos.

**Classes prontas para as páginas:** `b3d-pg-body`, `b3d-pg-lead`, `b3d-pg-quote`, `b3d-pg-question`, `b3d-pg-epigraph`, `b3d-pg-chapter`, `b3d-pg-sign`, `b3d-pg-cite` e `b3d-pg-dropcap`.

**Ajustes rápidos** (em `Book3D.tsx`):

| Constante | Efeito |
|---|---|
| `TURN` (0,5) | Fração da rolagem usada para virar; o resto é pausa |
| `IDLE_MS` (150) | Quanto tempo sem rolar conta como "parou" |
| `DWELL0` (0,3) | Pausa com o livro fechado antes de abrir |
| `72svh` no `book3d.css` | Quanto se rola por página (maior = mais lento) |
| `PACE` em `bookInk.tsx` (0,35) | Ritmo geral da escrita (multiplica todos os atrasos e durações) |
| `QUICK` em `Book3D.tsx` (0,3) | Ritmo extra quando o leitor ainda está rolando |

**Usar com outro livro.** Basta passar outra capa e outra lista de páginas:

```tsx
<Book3D coverUrl={asset('hermeneutica.png')} title="Hermenêutica Bíblica" spreads={hermeneuticaSpreads} />
```

---

## 17. Atualização: celular em pé, temas e modo inline

### O problema no iPhone

Num iPhone 16 Pro (402 × ~680 px visíveis no Safari), a página dupla aberta ocupava só ~270 px de altura e a letra ficava com ~12,6 px na tela: pequena demais para ler. Além disso, o texto era **ampliado** por `scale()`, o que pode borrar no Safari.

### Modo foco: uma página por vez

Quando o palco é estreito e alto (`largura < 640`, `altura > largura × 1,05`) e a janela tem menos de 900 px, o livro entra no **modo foco**:

- Cada página dupla vira **duas paradas**: página esquerda e página direita.
- A rolagem primeiro desliza a câmera da esquerda para a direita. Na virada, a câmera acompanha a folha de volta para a esquerda, com um leve recuo para mostrar o livro inteiro.
- A página ocupa ~84% da largura da tela e a letra vai para ~17 px.
- A página vizinha, que aparece na borda, fica apagada (`opacity: .15`).
- A página direita só é "escrita" quando a câmera chega nela.

Tudo isso sai de uma única função pura:

```ts
pose(q, focus) → { p, cam, dip }
// p   = quantas viradas de folha
// cam = 1 página esquerda · 0,5 lombada · 0 página direita
// dip = recuo da câmera durante a virada
```

O deslocamento do livro passa a ser `cam × e × W × escala`. Com `cam = 0,5`, é exatamente o comportamento antigo (página dupla centralizada).

### O livro é montado no tamanho aberto

Em vez de montar o livro no tamanho fechado e ampliá-lo ao abrir, ele é montado no **tamanho aberto** e reduzido quando fechado (`escala ≤ 1`). Assim o texto nunca é ampliado e continua nítido.

### Outras correções

- **Sombra:** estava deslocada para a direita. Agora acompanha a pegada do livro (`translateX(calc(-50% + x))`).
- **Legenda:** tem altura fixa, para o palco não mudar de tamanho (e o livro não "pular") ao abrir.
- **"Pular amostra ↓":** no celular, a amostra ocupa várias telas antes do botão de compra.
- **`:hover` só com `@media (hover: hover)`:** no iPhone, o hover ficava "preso" depois do toque.
- **Faces das folhas:** o JS marca `data-side="f|b"` em cada folha e o CSS esconde a face de baixo. Assim o livro não depende só de `backface-visibility`. Isso foi descoberto no WebKit do Playwright, que mostrava o verso da capa no lugar da capa.

### Temas

Todas as cores do livro viraram variáveis (`--b3d-band`, `--b3d-paper`, `--b3d-accent`, `--b3d-hl`…), definidas por `.b3d-theme-*`:

| Tema | Ideia | Detalhes |
|---|---|---|
| `casamento` | O original | Papel creme, vinho e dourado |
| `hermeneutica` | Bíblia de estudo | Bordas douradas, cabeço corrido, rubricas em vermelho, referências cruzadas com filete dourado, grifo a lápis vermelho, hebraico sem vogais (דבר) × grego com vogais (ΛΟΓΟΣ), candeia |
| `redacao` | Folha de redação do Enem | Linhas pautadas e numeradas, margem vermelha, marca-texto amarelo (a cor da capa), caneta do professor riscando "sufragar" e escrevendo "votar", pirâmide invertida, quadro convencer × persuadir |

### Modo inline (os demais livros)

`<Book3D mode="inline" …/>` usa o mesmo motor, mas **não prende a rolagem**:

- Folheia por toque, arrasto lateral (`touch-action: pan-y`), botões ‹ › (44 px) e setas do teclado.
- Cada clique percorre a parada seguinte com duração fixa.
- No fim, ↺ fecha o livro.

A hierarquia se mantém: o lançamento é o único livro com rolagem imersiva. Os demais ficam na lista "As obras", menores, ao lado do texto.

```tsx
<Book3D mode="inline" theme="redacao" hint="leia-me"
        coverUrl={book.coverUrl} title={book.title} spreads={redacaoSpreads} />
```

Para dar amostra a um novo livro, crie as páginas, monte a lista em `bookSpreads.ts` e registre-a em `samplesByBookId` (pelo `id` de `booksData.ts`).

### Texto sem espera (atualização)

Antes, o texto só começava a ser escrito quando a rolagem **parava** por 150 ms, e a escrita levava 2–4 s por página. Quem descia a tela sem parar via só páginas em branco. Agora:

- **O texto aparece quando a folha assenta.** O laço de animação escreve a página quando a posição exibida chega a menos de 0,05 de uma parada (`LAND`), mesmo com a rolagem em andamento.
- **O texto só se apaga quando as folhas de fato se mexem**, e não quando a rolagem pede a próxima virada. Por causa da suavização, a folha só sai do lugar um pouco depois.
- **O ritmo é adaptativo.** A variável CSS `--k` multiplica todos os atrasos e durações: vale 1 quando o leitor parou e 0,3 quando ainda está rolando.
- **A escrita ficou mais rápida no geral** (`PACE` = 0,35 em `dl()`). As páginas continuam compostas na escala antiga, e a compressão acontece num único lugar.
- **No celular, as duas páginas são escritas juntas.** A da direita já está pronta quando a câmera chega nela.
- **A pausa entre viradas cresceu** de 40% para 50% da rolagem, e a suavização caiu de 110 ms para 80 ms.

Medido com rolagem contínua no iPhone 16 Pro a 500 px/s: o texto completo fica visível em 65% do tempo com o livro aberto (antes, 0% sem parar). O restante é a própria virada das folhas.

