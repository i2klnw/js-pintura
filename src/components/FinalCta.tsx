import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useReveal } from '../hooks/useReveal';

interface FinalCtaProps {
  onRequestQuote: () => void;
}

export function FinalCta({ onRequestQuote }: FinalCtaProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="contato"
      ref={ref}
      className="cta-section dark-surface"
      aria-labelledby="cta-heading"
    >
      <div
        className={`container cta-inner reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div>
          <h2 id="cta-heading" className="cta-title">
            Seu próximo projeto começa aqui.
          </h2>
          <p className="cta-description">
            Quer renovar seu ambiente? Entre em contato com a JS Pintura e
            solicite seu orçamento.
          </p>
        </div>

        <div className="cta-action-col">
          <button
            type="button"
            onClick={onRequestQuote}
            className="btn btn-primary-light"
          >
            Solicitar orçamento pelo WhatsApp
            <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
          </button>

          {SITE_CONFIG.contact.whatsappDisplay ? (
            <p className="cta-config-hint">
              WhatsApp: {SITE_CONFIG.contact.whatsappDisplay} — Amparo/SP e
              Região.
            </p>
          ) : (
            <p className="cta-config-hint">
              Canal de WhatsApp preparado para ativação imediata assim que o
              número oficial for configurado.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
