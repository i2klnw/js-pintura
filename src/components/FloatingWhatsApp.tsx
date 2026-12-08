import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export function FloatingWhatsApp({ onClick }: FloatingWhatsAppProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="whatsapp-fab dark-surface"
      aria-label="Solicitar orçamento pelo WhatsApp"
    >
      <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
      <span className="whatsapp-fab-label">WhatsApp</span>
    </button>
  );
}
