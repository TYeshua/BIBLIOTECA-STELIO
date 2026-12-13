import type { BookTheme, Spread } from './Book3D';
import {
  AnelRight,
  DoadorLeft,
  EnobrecerLeft,
  EsposoLeft,
  FimRight,
  PrefacioLeft,
  PrefacioRight,
  TorahOpenLeft,
  TorahOpenRight,
  TornarUmRight,
} from './BookPages';
import {
  CandeiaRight,
  ContextoRight,
  EntenderLeft,
  GregoRight,
  HebraicoLeft,
  InterpretarLeft,
  InterpretarRight,
  SentidoLeft,
} from './HermeneuticaPages';
import {
  CredibilidadeLeft,
  InstrucoesLeft,
  LeitorRight,
  ParagrafoRight,
  PiramideRight,
  QuadroRight,
  SimplesLeft,
  TeseLeft,
} from './RedacaoPages';

/** Ordem das páginas duplas que o leitor folheia (trechos reais de cada amostra). */
export const casamentoSpreads: Spread[] = [
  { label: 'Prefácio · p. 9–10', Left: PrefacioLeft, Right: PrefacioRight },
  { label: 'Capítulo 1 · Torah · p. 11', Left: TorahOpenLeft, Right: TorahOpenRight },
  { label: 'Torah · p. 12–13', Left: EnobrecerLeft, Right: TornarUmRight },
  { label: 'Torah · p. 17', Left: DoadorLeft, Right: AnelRight },
  { label: 'Torah · p. 18', Left: EsposoLeft, Right: FimRight },
];

export const hermeneuticaSpreads: Spread[] = [
  { label: 'Interpretação · p. 6', Left: InterpretarLeft, Right: InterpretarRight },
  { label: 'Consoantes e vogais · p. 7–8', Left: HebraicoLeft, Right: GregoRight },
  { label: 'Sentido original · p. 10–11', Left: SentidoLeft, Right: ContextoRight },
  { label: 'Entender · p. 13–15', Left: EntenderLeft, Right: CandeiaRight },
];

export const redacaoSpreads: Spread[] = [
  { label: 'Instruções gerais · p. 5', Left: InstrucoesLeft, Right: ParagrafoRight },
  { label: 'A palavra simples · p. 6', Left: SimplesLeft, Right: LeitorRight },
  { label: 'Tese e argumentos · p. 7', Left: TeseLeft, Right: PiramideRight },
  { label: 'Argumentar · p. 13–14', Left: CredibilidadeLeft, Right: QuadroRight },
];

/** Amostra folheável dos demais livros (id em booksData), cada uma com seu estilo. */
export const samplesByBookId: Record<number, { spreads: Spread[]; theme: BookTheme; hint: string }> = {
  2: { spreads: hermeneuticaSpreads, theme: 'hermeneutica', hint: 'examine-me' },
  3: { spreads: redacaoSpreads, theme: 'redacao', hint: 'leia-me' },
};
