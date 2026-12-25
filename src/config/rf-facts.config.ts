/**
 * Fonte única de verdade factual da RF Turismo Ubatuba.
 * Todos os textos comerciais, valores, paradas do roteiro e FAQs do site
 * derivam exclusivamente dos fatos confirmados em:
 * PROJETOS/rf-turismo/01-estrategia/tabela-afirmacoes-factuais.md
 */

/**
 * Flag única para controlar o status informativo do desembarque na Ilha das Couves.
 * Altere aqui quando as novas regras de acesso (a partir de 4 de janeiro) forem definidas.
 */
export const COUVES_DESEMBARQUE_ATIVO = false;

export const RF_CONTACT = {
  brandName: "RF Turismo",
  city: "Ubatuba, SP",
  embarqueCurto: "Praia do Itaguá · Ubatuba",
  endereco: "Av. Leovigildo Dias Vieira, 810 — Itaguá, Ubatuba/SP, 11688-600",
  whatsappNumber: "5512996125606",
  whatsappDisplay: "(12) 99612-5606",
  instagramHandle: "@rfturismoubatuba",
  instagramUrl: "https://instagram.com/rfturismoubatuba",
  siteUrl: "https://rfpasseiosdelanchaubatuba.com.br",
} as const;

export function buildWhatsAppHref(message: string, origin: string): string {
  const text = `${message} [Origem: ${origin}]`;
  return `https://wa.me/${RF_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function trackWhatsAppClick(origin: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: "whatsapp_click", cta_origin: origin });
  }
  if (typeof w.gtag === "function") {
    w.gtag("event", "whatsapp_click", {
      event_category: "engagement",
      event_label: origin,
    });
  }
}

export const HERO_DATA = {
  eyebrow: "Praia do Itaguá · Ubatuba · Até 11 passageiros",
  h1: "Passeio de lancha em Ubatuba com operação regularizada",
  subtitle:
    "Navegue pelas ilhas e piscinas naturais de Ubatuba a bordo da lancha Triton 26 para até 11 pessoas. Operação regularizada com alvará, embarcação homologada e marinheiros habilitados MAC e ESEP.",
  ctaPrimary: "Reservar pelo WhatsApp",
  ctaSecondary: "Ver roteiro",
  footerLine: "Ilha dos Porcos · Praia da Almada · Ilha do Prumirim · Compartilhado ou Privativo",
  marqueeDestinations: [
    "Ilha dos Porcos",
    "Praia da Almada",
    "Ilha do Prumirim",
    "Ilha Rachada",
    "Piscinas Naturais",
    "Praia do Itaguá",
  ],
} as const;

export const REGULARIDADE_ITENS = [
  {
    id: "alvara",
    icon: "certificado-alvara" as const,
    title: "Alvará da Prefeitura",
    description: "Empresa formalizada e com funcionamento regularizado em Ubatuba.",
  },
  {
    id: "embarcacao",
    icon: "escudo-ancora" as const,
    title: "Embarcação regularizada",
    description: "Lancha Triton 26 regularizada para transporte de passageiros.",
  },
  {
    id: "marinheiros",
    icon: "bone-capitao" as const,
    title: "Marinheiros MAC e ESEP",
    description: "Tripulação com habilitação profissional MAC e ESEP confirmada.",
  },
  {
    id: "credenciamento",
    icon: "selo-credenciamento" as const,
    title: "Credenciamento oficial",
    description: "Operadora credenciada para atuar na Ilha das Couves conforme as regras vigentes.",
  },
  {
    id: "transparencia",
    icon: "carta-nautica" as const,
    title: "Roteiro e fotos antes",
    description: "Você recebe o roteiro, fotos reais da lancha e orientações pelo WhatsApp.",
  },
] as const;

export const GUIA_SEGURANCA_PERGUNTAS = [
  {
    numero: "01",
    pergunta: "A embarcação tem autorização para transportar passageiros?",
    respostaRF: "Sim. Nossa lancha Triton 26 é regularizada para transporte de passageiros, com lotação de até 11 pessoas.",
  },
  {
    numero: "02",
    pergunta: "Os marinheiros têm habilitação profissional?",
    respostaRF: "Sim. Nossos marinheiros possuem habilitação MAC e ESEP confirmada.",
  },
  {
    numero: "03",
    pergunta: "A empresa possui alvará de funcionamento?",
    respostaRF: "Sim. Operamos de forma legalizada com alvará de funcionamento da Prefeitura.",
  },
  {
    numero: "04",
    pergunta: "Há coletes salva-vidas para todos a bordo?",
    respostaRF: "Sim. Equipamentos de salvatagem disponíveis para toda a capacidade de passageiros.",
  },
  {
    numero: "05",
    pergunta: "O operador envia fotos da lancha e comprova os documentos?",
    respostaRF: "Sim. Enviamos fotos reais, roteiro completo e disponibilizamos a documentação para consulta no WhatsApp.",
  },
] as const;

export interface RoteiroParada {
  ordem: string;
  slug: string;
  nome: string;
  tag: string;
  tagDestaque?: "alerta" | "opcional" | "padrao";
  icon:
    | "mascara-mergulho"
    | "camera"
    | "ilha-palmeira"
    | "mesa-almoco"
    | "onda";
  resumo: string;
  detalhe: string;
  image: string | null;
  alt: string;
}

export const ROTEIRO_PARADAS: RoteiroParada[] = [
  {
    ordem: "01",
    slug: "ilha-das-couves",
    nome: "Ilha das Couves",
    tag: "Sujeito a autorização",
    tagDestaque: "alerta",
    icon: "mascara-mergulho",
    resumo: "Banho e mergulho em águas cristalinas conhecidas como aquário natural.",
    detalhe:
      "Parada para banho e mergulho. O desembarque está sujeito à autorização e ao rodízio da data, com taxa de preservação de R$ 10/pessoa paga à parte.",
    image: "/images/galeria/ilhas/ilha-das-couves.webp",
    alt: "Águas cristalinas na região da Ilha das Couves em Ubatuba",
  },
  {
    ordem: "02",
    slug: "ilha-rachada",
    nome: "Ilha Rachada",
    tag: "Passagem panorâmica",
    tagDestaque: "padrao",
    icon: "camera",
    resumo: "Aproximação segura da ilha para fotos e contemplação, sem entrar na fenda.",
    detalhe:
      "Não entramos na fenda: apenas nos aproximamos da Ilha Rachada para fotos e contemplação, mantendo sempre a distância segura para a navegação.",
    image: "/images/galeria/ilhas/ilha-rachada-rapada.avif",
    alt: "Formação rochosa da Ilha Rachada vista do mar em Ubatuba",
  },
  {
    ordem: "03",
    slug: "ilha-dos-porcos",
    nome: "Ilha dos Porcos",
    tag: "Desembarque",
    tagDestaque: "padrao",
    icon: "ilha-palmeira",
    resumo: "Desembarque em ilha cercada pela Mata Atlântica e águas calmas.",
    detalhe:
      "Parada com desembarque na areia, cercada pela Mata Atlântica preservada, ótima para banho e descanso tranquilo.",
    image: "/images/galeria/ilhas/ilha-dos-porcos.avif",
    alt: "Praia e águas calmas na Ilha dos Porcos cercada pela Mata Atlântica em Ubatuba",
  },
  {
    ordem: "04",
    slug: "praia-da-almada",
    nome: "Praia da Almada",
    tag: "Almoço opcional",
    tagDestaque: "opcional",
    icon: "mesa-almoco",
    resumo: "Pausa maior pé na areia com estrutura e gastronomia local.",
    detalhe:
      "Parada estendida para almoço à beira-mar com opções de restaurantes locais. Almoço opcional, com consumo por conta do cliente.",
    image: "/images/galeria/ilhas/praia-da-almada.jpg",
    alt: "Vista panorâmica da Praia da Almada em Ubatuba com mar calmo e Serra do Mar",
  },
  {
    ordem: "05",
    slug: "ilha-do-prumirim",
    nome: "Ilha do Prumirim",
    tag: "Desembarque",
    tagDestaque: "padrao",
    icon: "onda",
    resumo: "Águas em tom verde-esmeralda para relaxar e encerrar o dia no mar.",
    detalhe:
      "Desembarque em enseada de águas claras e tom verde-esmeralda, perfeita para fechar o roteiro com calma antes do retorno.",
    image: "/images/galeria/ilhas/ilha-do-prumirim.webp",
    alt: "Águas em tom verde-esmeralda na Ilha do Prumirim em Ubatuba",
  },
];

export const VALORES_DATA = {
  avisoReferencia:
    "Valores de referência; variam conforme data, número de passageiros e condições. Confirme disponibilidade e valores atualizados pelo WhatsApp.",
  compartilhado: {
    titulo: "Passeio Compartilhado",
    subtitulo: "Reserva por assento na lancha Triton 26",
    faixaPrincipal: "R$ 250 a R$ 300",
    unidade: "por pessoa (referência média R$ 250)",
    itens: [
      "Indicado para quem viaja só, em casal ou em grupo pequeno",
      "Mesma lancha regularizada e marinheiros habilitados MAC e ESEP",
      "Roteiro completo enviado antes do embarque pelo WhatsApp",
    ],
    observacao:
      "Churrasco a bordo não disponível nesta modalidade (somente para passeios privativos).",
  },
  privativo: {
    titulo: "Passeio Privativo",
    subtitulo: "Lancha Triton 26 fechada só para o seu grupo (até 11 passageiros)",
    faixas: [
      { grupo: "Até 4 pessoas", valor: "R$ 1.800 a R$ 2.000" },
      { grupo: "De 5 a 9 pessoas", valor: "Consulte no WhatsApp" },
      { grupo: "10 a 11 pessoas", valor: "R$ 2.500 a R$ 2.700" },
    ],
    itens: [
      "Lancha fechada para sua família ou grupo de amigos",
      "Ritmo das paradas combinado com o marinheiro conforme o mar",
      "Churrasco a bordo opcional (exclusivo para passeios privativos) — + R$ 200 pelo preparo",
    ],
  },
  adicionais: [
    {
      icon: "churrasqueira" as const,
      titulo: "Churrasco a bordo (somente privativo)",
      texto:
        "Opção disponível apenas para passeios privativos (não disponível nos compartilhados). Adicional de R$ 200 pelo preparo; combine previamente pelo WhatsApp.",
    },
    {
      icon: "ilha-palmeira" as const,
      titulo: "Taxa Ilha das Couves (à parte)",
      texto: "Taxa de preservação de R$ 10 por pessoa quando houver desembarque autorizado.",
    },
    {
      icon: "grupo" as const,
      titulo: "Política para crianças",
      texto: "0 a 3 anos geralmente cortesia · 4 a 6 anos meia tarifa · 7+ integral (consulte).",
    },
  ],
} as const;

export const FAQ_ITEMS = [
  {
    question: "Qual a diferença entre o passeio compartilhado e o privativo?",
    answer:
      "No passeio compartilhado você reserva por assento e divide a lancha Triton 26 com outros passageiros. No passeio privativo a lancha fica fechada apenas para o seu grupo (até 11 pessoas), com mais liberdade no ritmo das paradas.",
  },
  {
    question: "Quais são os valores de referência do passeio?",
    answer:
      "No compartilhado, os valores atuais de referência ficam entre R$ 250 e R$ 300 por pessoa (média de R$ 250). No privativo, a referência é de R$ 1.800 a R$ 2.000 para até 4 pessoas e de R$ 2.500 a R$ 2.700 para 10 a 11 pessoas. Para grupos de 5 a 9 pessoas, consulte o valor exato pelo WhatsApp. Todos os valores são de referência e variam conforme data, número de passageiros e condições.",
  },
  {
    question: "A RF Turismo é uma empresa regularizada? Os marinheiros são habilitados?",
    answer:
      "Sim. Operamos de forma legalizada com alvará de funcionamento da Prefeitura, embarcação regularizada para transporte de passageiros, credenciamento para a Ilha das Couves e marinheiros habilitados MAC e ESEP. Se quiser, pode solicitar a comprovação pelo WhatsApp antes de reservar.",
  },
  {
    question: "Como funciona a parada e o desembarque na Ilha das Couves?",
    answer:
      "A RF Turismo é credenciada para operar na Ilha das Couves. O desembarque está sempre sujeito à autorização e ao rodízio da data, com taxa de preservação de R$ 10 por pessoa paga à parte. Como as regras de acesso passam por atualizações a partir de 4 de janeiro, o roteiro prioriza também as piscinas naturais e as demais ilhas da região — consulte a situação da sua data no WhatsApp.",
  },
  {
    question: "Quais são as paradas do roteiro de lancha?",
    answer:
      "O roteiro reúne cinco pontos marcantes: Ilha das Couves (banho e mergulho, desembarque sujeito a autorização), Ilha Rachada (aproximação para fotos e contemplação, mantendo distância segura para a navegação, sem entrar na fenda), Ilha dos Porcos (desembarque cercado pela Mata Atlântica), Praia da Almada (pausa maior para almoço pé na areia) e Ilha do Prumirim (desembarque em águas verde-esmeralda). A ordem exata é confirmada no WhatsApp conforme maré e condições do dia.",
  },
  {
    question: "Como funciona o almoço na Praia da Almada?",
    answer:
      "Fazemos uma pausa maior na Praia da Almada, que conta com estrutura pé na areia e gastronomia local. O almoço é totalmente opcional e o consumo é pago diretamente no restaurante escolhido pelo cliente.",
  },
  {
    question: "É possível fazer churrasco a bordo da lancha?",
    answer:
      "Sim, somente nos passeios privativos (não está disponível nos passeios compartilhados). O churrasco a bordo é um serviço opcional com adicional de R$ 200 pelo preparo. Basta avisar na reserva pelo WhatsApp para organizarmos tudo antes do embarque.",
  },
  {
    question: "Posso levar crianças? Como funcionam os valores?",
    answer:
      "Crianças são bem-vindas a bordo. De 0 a 3 anos geralmente é cortesia; de 4 a 6 anos aplica-se meia tarifa; a partir de 7 anos, tarifa integral. Essas condições podem ser conversadas diretamente pelo WhatsApp conforme o formato do passeio.",
  },
  {
    question: "O passeio acontece com chuva ou mar agitado?",
    answer:
      "A navegação depende sempre de condições seguras de tempo e mar. Em caso de condições desfavoráveis, nossa equipe orienta e combina a remarcação diretamente pelo WhatsApp.",
  },
  {
    question: "Como faço para reservar e o que recebo antes do passeio?",
    answer:
      "Basta chamar nossa equipe no WhatsApp (12) 99612-5606 informando a data desejada e o número de passageiros. Enviamos o roteiro completo, fotos reais da lancha Triton 26, valores para a sua data e todas as orientações de embarque.",
  },
] as const;
