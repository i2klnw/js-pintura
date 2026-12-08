import { SITE_CONFIG } from '../config/site';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="sobre"
      ref={ref}
      className="section-block about-section"
      aria-labelledby="about-heading"
    >
      <div className={`container about-grid reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="about-copy">
          <h2 id="about-heading" className="section-title">
            Cada espaço merece um acabamento à altura.
          </h2>

          <div className="about-paragraphs">
            <p>
              A JS Pintura tem como propósito transformar ambientes por meio da
              pintura, valorizando cada espaço com cuidado, atenção aos detalhes
              e compromisso com o resultado.
            </p>
            <p>
              Localizada em Amparo/SP, buscamos oferecer um atendimento próximo
              e soluções adequadas às necessidades de cada cliente.
            </p>
          </div>

          <div className="about-location-strip">
            <div>
              <div className="about-location-value">
                {SITE_CONFIG.company.locationLabel}
              </div>
              <div className="about-location-sub">
                Atendimento local com foco em precisão e acabamento
              </div>
            </div>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-photo-main">
            <img
              src="/images/commercial-studio.jpg"
              alt="Ambiente arquitetônico com pintura fosca de alta precisão (imagem ilustrativa)"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-photo-secondary">
            <img
              src="/images/detail-finish.jpg"
              alt="Detalhe de recorte limpo entre parede clara e rodapé escuro (imagem ilustrativa)"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
