/**
 * Configuração centralizada da JS Pintura.
 *
 * IMPORTANTE:
 * Nenhum dado fictício (telefone, endereço completo, e-mail ou redes sociais) foi inventado.
 * Preencha os campos `null` abaixo assim que os canais oficiais da empresa estiverem definidos.
 */

export interface SiteConfig {
  company: {
    name: string;
    shortName: string;
    city: string;
    state: string;
    locationLabel: string;
    tagline: string;
  };
  contact: {
    /**
     * Número do WhatsApp apenas com dígitos no formato internacional.
     * Exemplo futuro: "5519999999999"
     */
    whatsappNumber: string | null;
    /** Número formatado para exibição na interface */
    whatsappDisplay: string | null;
    /** Mensagem padrão preenchida automaticamente ao abrir o WhatsApp */
    whatsappDefaultMessage: string;
    /**
     * Handle ou URL completa do Instagram da empresa.
     * Exemplo futuro: "https://instagram.com/jspintura"
     */
    instagramUrl: string | null;
    instagramHandle: string | null;
    /** Endereço físico, caso a empresa deseje exibir futuramente */
    streetAddress: string | null;
    /** E-mail comercial, caso deseje exibir futuramente */
    email: string | null;
  };
  navigation: Array<{
    label: string;
    href: string;
  }>;
}

export const SITE_CONFIG: SiteConfig = {
  company: {
    name: 'JS Pintura',
    shortName: 'JS',
    city: 'Amparo',
    state: 'SP',
    locationLabel: 'Amparo — São Paulo',
    tagline: 'Transformamos espaços. Valorizamos cada detalhe.',
  },
  contact: {
    whatsappNumber: '5519998404339',
    whatsappDisplay: '(19) 99840-4339',
    whatsappDefaultMessage:
      'Olá! Gostaria de solicitar um orçamento com a JS Pintura em Amparo/SP.',
    instagramUrl: null,
    instagramHandle: null,
    streetAddress: null,
    email: null,
  },
  navigation: [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Nossos trabalhos', href: '#trabalhos' },
    { label: 'Sobre nós', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ],
};

/**
 * Monta a URL oficial do WhatsApp quando o número estiver configurado.
 * Retorna `null` enquanto o número oficial não for informado.
 */
export function getWhatsAppUrl(customMessage?: string): string | null {
  const digits = SITE_CONFIG.contact.whatsappNumber?.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    customMessage ?? SITE_CONFIG.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${text}`;
}
