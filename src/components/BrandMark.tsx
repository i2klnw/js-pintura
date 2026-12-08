import { SITE_CONFIG } from '../config/site';

interface BrandMarkProps {
  inverted?: boolean;
  showLocation?: boolean;
}

export function BrandMark({
  inverted = false,
  showLocation = true,
}: BrandMarkProps) {
  return (
    <span className="brand-link">
      <span
        className={`brand-monogram${inverted ? ' is-inverted' : ''}`}
        aria-hidden="true"
      >
        {SITE_CONFIG.company.shortName}
      </span>
      <span className="brand-wordmark">
        <span className="brand-name">{SITE_CONFIG.company.name}</span>
        {showLocation && (
          <span
            className="brand-city"
            style={inverted ? { color: 'var(--text-on-dark-muted)' } : undefined}
          >
            {SITE_CONFIG.company.city}/{SITE_CONFIG.company.state}
          </span>
        )}
      </span>
    </span>
  );
}
