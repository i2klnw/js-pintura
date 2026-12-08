import { SITE_CONFIG } from '../config/site';

interface BrandMarkProps {
  variant?: 'header' | 'footer';
}

export function BrandMark({ variant = 'header' }: BrandMarkProps) {
  const isFooter = variant === 'footer';
  const src = isFooter
    ? '/images/brand/logo-gs-light.png'
    : '/images/brand/logo-gs-dark.png';

  return (
    <span className={`brand-link brand-link--${variant}`}>
      <img
        src={src}
        alt={`${SITE_CONFIG.company.name} — Pintura de Edifícios em Geral`}
        className={`brand-logo-img brand-logo-img--${variant}`}
        width={374}
        height={275}
        decoding="async"
      />
    </span>
  );
}
