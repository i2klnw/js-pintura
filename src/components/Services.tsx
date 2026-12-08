import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SERVICES } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function Services() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const { ref, isVisible } = useReveal<HTMLElement>();

  const activeService =
    SERVICES.find((service) => service.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="servicos"
      ref={ref}
      className="section-block services-section"
      aria-labelledby="services-heading"
    >
      <div className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="services-header">
          <h2 id="services-heading" className="section-title">
            Mais do que pintura.
            <br />
            Transformação.
          </h2>
          <p className="services-prelim-note">
            Categorias preliminares de atendimento em Amparo/SP e Região —
            sujeitas à confirmação final pela GS Pintura conforme o escopo de
            cada projeto.
          </p>
        </div>

        <div className="services-layout">
          <div className="services-visual-col">
            <div className="services-frame">
              <img
                key={activeService.id}
                src={activeService.image}
                alt={activeService.imageAlt}
                className="services-frame-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="services-frame-caption">
              <span>
                <span className="services-frame-index">
                  {activeService.number}
                </span>{' '}
                — {activeService.title}
              </span>
              <span>Imagem ilustrativa</span>
            </div>
          </div>

          <div className="services-list" role="list">
            {SERVICES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <article
                  key={service.id}
                  role="listitem"
                  className={`service-row${isActive ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveId(service.id)}
                >
                  <button
                    type="button"
                    className="service-trigger"
                    aria-expanded={isActive}
                    onClick={() => setActiveId(service.id)}
                  >
                    <span className="service-number">{service.number}</span>
                    <div>
                      <h3 className="service-title">{service.title}</h3>
                      <p className="service-summary">{service.summary}</p>
                      {isActive && (
                        <p className="service-details">{service.details}</p>
                      )}
                    </div>
                    <span className="service-icon-wrap" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.6} />
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
