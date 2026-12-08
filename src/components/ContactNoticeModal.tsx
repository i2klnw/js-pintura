import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export type NoticeChannel = 'whatsapp' | 'instagram' | null;

interface ContactNoticeModalProps {
  channel: NoticeChannel;
  onClose: () => void;
}

export function ContactNoticeModal({
  channel,
  onClose,
}: ContactNoticeModalProps) {
  useEffect(() => {
    if (!channel) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [channel, onClose]);

  if (!channel) return null;

  const isWhatsApp = channel === 'whatsapp';

  return (
    <div
      className="contact-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="contact-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="contact-modal-header">
          <h2 id="contact-modal-title" className="contact-modal-title">
            {isWhatsApp
              ? 'WhatsApp da JS Pintura em configuração'
              : 'Instagram da JS Pintura em configuração'}
          </h2>
          <button
            type="button"
            className="contact-modal-close"
            onClick={onClose}
            aria-label="Fechar aviso"
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <p className="contact-modal-body">
          {isWhatsApp
            ? `O número oficial de WhatsApp da ${SITE_CONFIG.company.name} (${SITE_CONFIG.company.city}/${SITE_CONFIG.company.state}) ainda não foi informado. Assim que o contato for preenchido no arquivo de configuração, este botão abrirá a conversa automaticamente com a mensagem de orçamento.`
            : `O perfil oficial do Instagram da ${SITE_CONFIG.company.name} ainda não foi informado. Assim que o endereço for preenchido no arquivo de configuração, este link direcionará diretamente para o perfil da empresa.`}
        </p>

        <div className="contact-modal-code">
          Arquivo de configuração: <strong>src/config/site.ts</strong> →{' '}
          <code>
            {isWhatsApp ? 'contact.whatsappNumber' : 'contact.instagramUrl'}
          </code>
        </div>

        <div className="contact-modal-actions">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-primary-dark btn-compact"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
