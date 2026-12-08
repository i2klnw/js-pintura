import {
  CheckSquare,
  Crosshair,
  Handshake,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { DIFFERENTIALS, type DifferentialItem } from '../data/content';
import { useReveal } from '../hooks/useReveal';

function renderIcon(icon: DifferentialItem['icon']) {
  const props = { size: 19, strokeWidth: 1.6, 'aria-hidden': true as const };
  switch (icon) {
    case 'details':
      return <Crosshair {...props} />;
    case 'care':
      return <ShieldCheck {...props} />;
    case 'finish':
      return <Layers {...props} />;
    case 'personal':
      return <Handshake {...props} />;
    case 'commitment':
      return <CheckSquare {...props} />;
  }
}

export function Differentials() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="section-block differentials-section"
      aria-labelledby="differentials-heading"
    >
      <div className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="differentials-header">
          <h2 id="differentials-heading" className="section-title">
            Compromissos em cada etapa.
          </h2>
          <p className="section-lead">
            Princípios que orientam o trabalho da JS Pintura do primeiro contato
            à entrega final do ambiente.
          </p>
        </div>

        <div className="differentials-grid">
          {DIFFERENTIALS.map((item) => (
            <article key={item.id} className="differential-cell">
              <span className="differential-icon">{renderIcon(item.icon)}</span>
              <div>
                <h3 className="differential-title">{item.title}</h3>
                <p className="differential-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
