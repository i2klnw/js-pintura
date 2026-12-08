export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
}

export type PortfolioFilter =
  | 'Todas'
  | 'Residencial'
  | 'Comercial'
  | 'Acabamento'
  | 'Fachadas';

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  filter: Exclude<PortfolioFilter, 'Todas'>;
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

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'Todas',
  'Residencial',
  'Comercial',
  'Acabamento',
  'Fachadas',
];

/**
 * Categorias preliminares de serviços — sujeitas à confirmação da GS Pintura.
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
    imageAlt:
      'Ambiente residencial minimalista com acabamento fosco claro (imagem ilustrativa)',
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
    imageAlt:
      'Espaço comercial contemporâneo em tons neutros (imagem ilustrativa)',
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
    imageAlt:
      'Detalhe de encontro entre parede branca fosca e acabamento escuro (imagem ilustrativa)',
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
    imageAlt:
      'Fachada arquitetônica minimalista em tons de branco e grafite (imagem ilustrativa)',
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
    imageAlt:
      'Superfície em fase anterior à preparação e pintura (imagem ilustrativa)',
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
    imageAlt:
      'Ambiente renovado com pintura fosca uniforme e rodapé escuro (imagem ilustrativa)',
  },
];

/**
 * Seção Pinturas — imagens coloridas ilustrativas claramente identificadas.
 * Substitua os caminhos de imagem e marque `isIllustrative: false` quando as fotos reais da GS Pintura forem disponibilizadas.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sala-residencial-areia',
    title: 'Sala integrada em tons naturais e fosco',
    category: 'Pintura residencial',
    filter: 'Residencial',
    description:
      'Composição acolhedora entre branco mineral, areia suave e parede de destaque em oliva queimado sob luz natural.',
    image: '/images/pintura-residencial-color.jpg',
    alt: 'Sala contemporânea colorida com paredes em tom areia e oliva fosco (imagem ilustrativa)',
    layout: 'wide',
    isIllustrative: true,
  },
  {
    id: 'espaco-comercial-moderno',
    title: 'Ambiente comercial luminoso e contemporâneo',
    category: 'Pintura comercial',
    filter: 'Comercial',
    description:
      'Paredes claras uniformes integradas à marcenaria e iluminação arquitetônica para valorizar o espaço de trabalho.',
    image: '/images/pintura-comercial-color.jpg',
    alt: 'Escritório comercial contemporâneo com paredes claras e acabamento uniforme (imagem ilustrativa)',
    layout: 'tall',
    isIllustrative: true,
  },
  {
    id: 'detalhe-recorte-color',
    title: 'Precisão em recortes, molduras e rodapés',
    category: 'Acabamento fino',
    filter: 'Acabamento',
    description:
      'Transição nítida entre parede fosca em tom sálvia-taupe e esquadria acetinada branca.',
    image: '/images/pintura-acabamento-color.jpg',
    alt: 'Close-up colorido de recorte preciso entre parede sálvia-taupe e moldura branca acetinada (imagem ilustrativa)',
    layout: 'standard',
    isIllustrative: true,
  },
  {
    id: 'fachada-contemporanea-color',
    title: 'Fachada residencial em branco mineral e grafite',
    category: 'Pintura externa e fachadas',
    filter: 'Fachadas',
    description:
      'Contraste arquitetônico de alta durabilidade valorizando volumes externos e o paisagismo ao redor.',
    image: '/images/pintura-fachada-color.jpg',
    alt: 'Fachada residencial brasileira contemporânea pintada em branco mineral e cinza grafite com paisagismo verde (imagem ilustrativa)',
    layout: 'wide',
    isIllustrative: true,
  },
];

export const BEFORE_AFTER_SHOWCASE: BeforeAfterItem = {
  id: 'renovacao-parede',
  title: 'Preparação e renovação de ambiente',
  caption:
    'Estrutura interativa preparada para receber comparativos reais de antes e depois dos projetos executados pela GS Pintura.',
  beforeImage: '/images/compare-before-color.jpg',
  beforeAlt:
    'Parede desgastada com marcas e correções antes da pintura (imagem ilustrativa)',
  afterImage: '/images/pintura-residencial-color.jpg',
  afterAlt:
    'Ambiente renovado com pintura fosca uniforme e luz natural (imagem ilustrativa)',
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
      'Escuta próxima em Amparo/SP e Região para entender o perfil do imóvel e indicar a melhor solução.',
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
