export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  layout: 'wide' | 'tall' | 'standard';
  isIllustrative: boolean;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  caption: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  isIllustrative: boolean;
}

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
  icon: 'details' | 'care' | 'finish' | 'personal' | 'commitment';
}

/**
 * Categorias preliminares de serviços — sujeitas à confirmação da empresa.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'pintura-residencial',
    number: '01',
    title: 'Pintura residencial',
    summary:
      'Execução cuidadosa para casas e apartamentos, preservando mobiliário, pisos e a rotina do lar.',
    details:
      'Planejamento por ambiente, proteção completa das superfícies e acabamento uniforme que valoriza a iluminação natural.',
    image: '/images/hero-interior.jpg',
    imageAlt: 'Ambiente residencial minimalista com acabamento fosco claro (imagem ilustrativa)',
  },
  {
    id: 'pintura-comercial',
    number: '02',
    title: 'Pintura comercial',
    summary:
      'Acabamento limpo e alinhado à identidade visual de escritórios, lojas e espaços de atendimento.',
    details:
      'Execução organizada para renovar ambientes profissionais com precisão visual e mínima interferência na operação.',
    image: '/images/commercial-studio.jpg',
    imageAlt: 'Espaço comercial contemporâneo em tons neutros (imagem ilustrativa)',
  },
  {
    id: 'pintura-interna',
    number: '03',
    title: 'Pintura interna',
    summary:
      'Recortes precisos em cantos, tetos, rodapés e aberturas, elevando a percepção de cada cômodo.',
    details:
      'Cobertura homogênea e atenção especial à incidência de luz sobre paredes internas para eliminar marcas e irregularidades.',
    image: '/images/detail-finish.jpg',
    imageAlt: 'Detalhe de encontro entre parede branca fosca e acabamento escuro (imagem ilustrativa)',
  },
  {
    id: 'pintura-externa-fachadas',
    number: '04',
    title: 'Pintura externa e fachadas',
    summary:
      'Proteção e presença arquitetônica para áreas externas e fachadas expostas ao tempo.',
    details:
      'Avaliação do substrato e aplicação criteriosa voltada à durabilidade estética e conservação da fachada.',
    image: '/images/facade-minimal.jpg',
    imageAlt: 'Fachada arquitetônica minimalista em tons de branco e grafite (imagem ilustrativa)',
  },
  {
    id: 'preparacao-superficies',
    number: '05',
    title: 'Preparação de superfícies',
    summary:
      'Base técnica rigorosa com nivelamento, correções e lixamento antes da primeira demão.',
    details:
      'Um acabamento duradouro começa na preparação: tratamento de imperfeições para garantir aderência e lisura.',
    image: '/images/compare-before.jpg',
    imageAlt: 'Superfície em fase anterior à preparação e pintura (imagem ilustrativa)',
  },
  {
    id: 'renovacao-acabamento',
    number: '06',
    title: 'Renovação e acabamento',
    summary:
      'Atualização estética de ambientes existentes com foco em limpeza visual e refinamento.',
    details:
      'Repintura criteriosa e retoques de precisão para devolver vitalidade e sofisticação aos espaços.',
    image: '/images/compare-after.jpg',
    imageAlt: 'Ambiente renovado com pintura fosca uniforme e rodapé escuro (imagem ilustrativa)',
  },
];

/**
 * Portfólio — atualmente utilizando imagens ilustrativas claramente identificadas.
 * Substitua os caminhos de imagem e marque `isIllustrative: false` quando as fotos reais forem disponibilizadas.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sala-minimalista',
    title: 'Sala integrada em acabamento fosco',
    category: 'Pintura interna',
    description:
      'Superfícies contínuas em tom neutro claro valorizando o desenho da luz natural.',
    image: '/images/hero-interior.jpg',
    alt: 'Sala contemporânea com paredes em pintura fosca clara (imagem ilustrativa)',
    layout: 'wide',
    isIllustrative: true,
  },
  {
    id: 'galeria-comercial',
    title: 'Ambiente comercial com contraste grafite',
    category: 'Pintura comercial',
    description:
      'Encontro preciso entre parede grafite fosco e planos brancos sob iluminação direcionada.',
    image: '/images/commercial-studio.jpg',
    alt: 'Corredor de estúdio comercial em branco e cinza grafite (imagem ilustrativa)',
    layout: 'tall',
    isIllustrative: true,
  },
  {
    id: 'detalhe-recorte',
    title: 'Precisão em recortes e rodapés',
    category: 'Acabamento',
    description:
      'Linha limpa no encontro entre alvenaria, esquadrias e rodapé escuro.',
    image: '/images/detail-finish.jpg',
    alt: 'Close-up de acabamento preciso entre parede branca e rodapé preto (imagem ilustrativa)',
    layout: 'standard',
    isIllustrative: true,
  },
  {
    id: 'fachada-contemporanea',
    title: 'Fachada residencial em dois tons',
    category: 'Pintura externa e fachadas',
    description:
      'Volumes arquitetônicos definidos pelo equilíbrio entre branco mineral e cinza profundo.',
    image: '/images/facade-minimal.jpg',
    alt: 'Fachada contemporânea em branco e cinza escuro (imagem ilustrativa)',
    layout: 'wide',
    isIllustrative: true,
  },
];

export const BEFORE_AFTER_SHOWCASE: BeforeAfterItem = {
  id: 'renovacao-parede',
  title: 'Preparação e renovação de superfície',
  caption:
    'Estrutura interativa pronta para receber comparativos reais de antes e depois dos projetos executados pela JS Pintura.',
  beforeImage: '/images/compare-before.jpg',
  beforeAlt: 'Ambiente antes da preparação e pintura (imagem ilustrativa)',
  afterImage: '/images/compare-after.jpg',
  afterAlt: 'Ambiente após a preparação e acabamento final (imagem ilustrativa)',
  isIllustrative: true,
};

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'detalhes',
    title: 'Atenção aos detalhes',
    description:
      'Recortes limpos, linhas definidas e verificação cuidadosa em cada encontro de superfície.',
    icon: 'details',
  },
  {
    id: 'ambiente',
    title: 'Cuidado com o ambiente',
    description:
      'Proteção criteriosa de pisos, móveis e esquadrias, mantendo o espaço organizado do início ao fim.',
    icon: 'care',
  },
  {
    id: 'acabamento',
    title: 'Qualidade no acabamento',
    description:
      'Preparação técnica e aplicação uniforme pensadas para entregar um resultado estético duradouro.',
    icon: 'finish',
  },
  {
    id: 'atendimento',
    title: 'Atendimento personalizado',
    description:
      'Escuta próxima em Amparo/SP para entender o perfil do imóvel e indicar a melhor solução.',
    icon: 'personal',
  },
  {
    id: 'compromisso',
    title: 'Compromisso com o cliente',
    description:
      'Comunicação clara, transparência no combinado e dedicação real com a entrega final.',
    icon: 'commitment',
  },
];
