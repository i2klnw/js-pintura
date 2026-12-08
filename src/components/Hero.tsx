import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section
      id="inicio"
      className="hero-section dark-surface"
      aria-labelledby="hero-heading"
    >
      <div className="hero-media" aria-hidden="true">
        <img
          src="/images/pintura-residencial-color.jpg"
          alt="Ambiente residencial contemporâneo com acabamento de pintura fosca impecável sob luz natural"
          className="hero-image"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-scrim" />
        <div className="hero-scrim-bottom" />
      </div>

      <div className="container hero-content-wrap">
        <div className="hero-primary-col">
          <h1 id="hero-heading" className="hero-headline">
            <span className="hero-headline-line">Transformamos espaços.</span>
            <span className="hero-headline-line">Valorizamos cada detalhe.</span>
          </h1>

          <p className="hero-subtitle">
            Serviços de pintura em Amparo/SP e Região, com atenção aos detalhes
            e compromisso com a qualidade do acabamento.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              onClick={onRequestQuote}
              className="btn btn-primary-light btn-hero-primary"
            >
              <span>Solicitar orçamento</span>
              <ArrowUpRight
                size={17}
                strokeWidth={1.9}
                className="btn-arrow"
                aria-hidden="true"
              />
            </button>

            <a href="#pinturas" className="btn btn-outline-light">
              <span>Ver nossas pinturas</span>
              <ArrowDownRight
                size={17}
                strokeWidth={1.75}
                className="btn-arrow-down"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <aside className="hero-aside" aria-label="Localização e posicionamento">
          <p className="hero-aside-location">
            {SITE_CONFIG.company.locationLabel}
          </p>
          <p className="hero-aside-note">
            Pintura residencial, comercial e fachadas com execução limpa e foco
            em cada superfície.
          </p>
          {SITE_CONFIG.contact.whatsappDisplay && (
            <button
              type="button"
              onClick={onRequestQuote}
              className="hero-aside-phone"
            >
              WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}
