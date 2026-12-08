import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  MoveHorizontal,
  X,
} from 'lucide-react';
import {
  BEFORE_AFTER_SHOWCASE,
  PORTFOLIO_ITEMS,
  type PortfolioItem,
} from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function Portfolio() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [sliderPosition, setSliderPosition] = useState<number>(52);
  const { ref, isVisible } = useReveal<HTMLElement>();

  const selectedItem: PortfolioItem | null =
    selectedIndex !== null ? PORTFOLIO_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % PORTFOLIO_ITEMS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="trabalhos"
      ref={ref}
      className="section-block portfolio-section"
      aria-labelledby="portfolio-heading"
    >
      <div className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="portfolio-header">
          <div>
            <h2 id="portfolio-heading" className="section-title">
              O resultado está nos detalhes.
            </h2>
          </div>

          <div className="illustrative-banner" role="note">
            <Info size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>
              <strong>Imagens ilustrativas:</strong> acervo demonstrativo
              enquanto as fotografias reais da JS Pintura são organizadas.
            </span>
          </div>
        </div>

        <div className="portfolio-grid">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <figure
              key={item.id}
              className={`portfolio-item portfolio-item--${item.layout}`}
            >
              <button
                type="button"
                className="portfolio-card-btn"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ampliar imagem: ${item.title} (${item.isIllustrative ? 'imagem ilustrativa' : 'trabalho realizado'})`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="portfolio-img"
                  loading="lazy"
                  decoding="async"
                />
                {item.isIllustrative && (
                  <span className="portfolio-badge">Imagem ilustrativa</span>
                )}
                <span className="portfolio-zoom-hint" aria-hidden="true">
                  <Maximize2 size={13} strokeWidth={1.75} />
                  Ampliar
                </span>
              </button>

              <figcaption className="portfolio-meta">
                <div className="portfolio-meta-top">
                  <h3 className="portfolio-title">{item.title}</h3>
                  <span className="portfolio-category">{item.category}</span>
                </div>
                <p className="portfolio-desc">{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Estrutura preparada para comparações de antes e depois */}
        <div className="compare-block" aria-labelledby="compare-heading">
          <div>
            <h3 id="compare-heading" className="compare-heading">
              Antes e depois.
            </h3>
            <p className="compare-text">{BEFORE_AFTER_SHOWCASE.caption}</p>
            <p className="compare-note">
              Arraste o controle lateral para visualizar a transição entre
              superfície sem tratamento e acabamento final.{' '}
              <strong>Exemplo ilustrativo.</strong>
            </p>
          </div>

          <div className="compare-stage">
            <img
              src={BEFORE_AFTER_SHOWCASE.beforeImage}
              alt={BEFORE_AFTER_SHOWCASE.beforeAlt}
              className="compare-img"
              loading="lazy"
              decoding="async"
            />

            <div
              className="compare-after-layer"
              style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            >
              <img
                src={BEFORE_AFTER_SHOWCASE.afterImage}
                alt={BEFORE_AFTER_SHOWCASE.afterAlt}
                className="compare-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <span className="compare-pill compare-pill--before">
              Antes (ilustrativo)
            </span>
            <span className="compare-pill compare-pill--after">
              Depois (ilustrativo)
            </span>

            <div
              className="compare-divider"
              style={{ left: `${sliderPosition}%` }}
              aria-hidden="true"
            >
              <div className="compare-handle">
                <MoveHorizontal size={18} strokeWidth={1.75} />
              </div>
            </div>

            <input
              type="range"
              min={8}
              max={92}
              value={sliderPosition}
              onChange={(event) => setSliderPosition(Number(event.target.value))}
              className="compare-range"
              aria-label="Comparar imagem ilustrativa de antes e depois"
            />
          </div>
        </div>
      </div>

      {selectedItem && selectedIndex !== null && (
        <div
          className="lightbox-backdrop dark-surface"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${selectedItem.title}`}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-topbar">
              <span
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-on-dark-muted)',
                }}
              >
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(PORTFOLIO_ITEMS.length).padStart(2, '0')}
                {selectedItem.isIllustrative ? ' — Imagem ilustrativa' : ''}
              </span>

              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  aria-label="Imagem anterior"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + PORTFOLIO_ITEMS.length) %
                        PORTFOLIO_ITEMS.length
                    )
                  }
                >
                  <ChevronLeft size={18} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  aria-label="Próxima imagem"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex + 1) % PORTFOLIO_ITEMS.length
                    )
                  }
                >
                  <ChevronRight size={18} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  aria-label="Fechar ampliação"
                  onClick={() => setSelectedIndex(null)}
                >
                  <X size={18} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="lightbox-media-frame">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="lightbox-img"
              />
            </div>

            <div className="lightbox-footer">
              <div>
                <h3 className="lightbox-caption-title">{selectedItem.title}</h3>
                <p className="lightbox-caption-text">
                  {selectedItem.description}
                </p>
              </div>
              <span
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-on-dark-muted)',
                }}
              >
                {selectedItem.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
