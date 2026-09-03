export interface Book {
  id: number;
  title: string;
  description: string;
  pricePhysical: string; // Valor de referência; use "R$ ----" quando não houver
  priceEbook: string;    // Valor de referência
  coverUrl: string;
  samplePdfUrl: string | null;
  format: string; // "eBook Kindle", "Capa Comum", etc
  isFeatured: boolean;
}

/** Prefixa um arquivo de /public com o base path do Vite (necessário no GitHub Pages). */
export const asset = (path: string): string => import.meta.env.BASE_URL + path;

/** Número de WhatsApp para pedidos — formato internacional, só dígitos. */
export const WHATSAPP_NUMBER = '5591985390380';

/** Indica se o livro tem edição física com preço definido. */
export const hasPhysical = (book: Book): boolean => !book.pricePhysical.includes('--');

/** Indica se o livro tem edição digital com preço definido. */
export const hasEbook = (book: Book): boolean => !book.priceEbook.includes('--');

/**
 * Rótulo curto com os preços das edições disponíveis.
 * Ex.: "Físico R$ 40,00 · Digital R$ 14,00" ou "Digital R$ 15,00".
 */
export const priceLabel = (book: Book): string => {
  const parts: string[] = [];
  if (hasPhysical(book)) parts.push(`Físico ${book.pricePhysical}`);
  if (hasEbook(book)) parts.push(`Digital ${book.priceEbook}`);
  return parts.join(' · ');
};

/** Link do WhatsApp já com a mensagem de interesse preenchida. */
export const bookWhatsappUrl = (title: string): string => {
  const message = `Olá! Tenho interesse no livro "${title}". Pode me passar mais informações sobre como adquirir?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const booksData: Book[] = [
  {
    id: 1,
    title: "Segredos do Casamento",
    description: "Entrego este livro a você para que seja lido com a leveza de um café da tarde. Meu desejo é que, preferencialmente ao lado de quem você ama, estas páginas revelem a importância sagrada do casamento diante de Deus. Aproveite cada diálogo aqui como um momento de aconchego e aprofundamento para a sua união.",
    pricePhysical: "R$ 40,00",
    priceEbook: "R$ 14,00",
    coverUrl: asset("casamento.png"),
    samplePdfUrl: asset("amostra_segredos.pdf"),
    format: "Capa Comum & Kindle",
    isFeatured: true,
  },
  {
    id: 2,
    title: "Hermenêutica Bíblica",
    description: "A hermenêutica bíblica busca compreender os princípios da interpretação das Escrituras, reconhecendo a Bíblia como uma coleção de livros sagrados e inspirados que se explicam mutuamente, revelando diferentes aspectos da verdade em harmonia. Inserida no campo da filosofia, a hermenêutica trata da teoria e da prática da interpretação, abrangendo tanto a arte quanto o treino interpretativo, e tradicionalmente se dedica ao estudo de textos escritos, especialmente nas áreas de literatura, religião e direito.",
    pricePhysical: "R$ ----",
    priceEbook: "R$ 15,00",
    coverUrl: asset("hermeneutica.png"),
    samplePdfUrl: asset("amostra_hermeneutica.pdf"),
    format: "Capa Comum",
    isFeatured: false,
  },
  {
    id: 3,
    title: "Redação",
    description: "O livro sobre redação dissertativa-argumentativa para o Enem apresenta-se como uma obra de leitura simples, mas de resultados complexos, capaz de revelar novas perspectivas a cada releitura e de transformar a forma como o estudante aprende. Ele enfatiza que a repetição é essencial para o aprendizado e que, ao se dedicar seriamente ao estudo, o aluno desenvolverá autoconfiança, motivação e estratégias eficazes, como concentração, leitura eficiente, raciocínio lógico, intuição, anotações inteligentes e técnicas de memorização, tornando-se apto a alcançar melhores resultados com menos esforço.",
    pricePhysical: "R$ ----",
    priceEbook: "R$ 15,00",
    coverUrl: asset("redacao.png"),
    samplePdfUrl: asset("amostra_redacao.pdf"),
    format: "Material Didático",
    isFeatured: false,
  },
];
