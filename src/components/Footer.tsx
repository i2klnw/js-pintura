import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onRequestQuote: () => void;
  onOpenInstagramNotice: () => void;
}

export function Footer({
  onRequestQuote,
  onOpenInstagramNotice,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl();
  const instagramUrl = SITE_CONFIG.contact.instagramUrl;

  return (
    <footer className="site-footer dark-surface">
      <div className="container">
        <div className="footer-top">
          <div>
            <a href="#inicio" aria-label="JS Pintura — Voltar ao topo">
              <BrandMark inverted showLocation={false} />
            </a>
            <p className="footer-location">
              {SITE_CONFIG.company.locationLabel}
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Navegação</h2>
            <ul className="footer-links">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Canais</h2>
            <ul className="footer-links">
              <li>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>
                      WhatsApp
                      {SITE_CONFIG.contact.whatsappDisplay
                        ? ` — ${SITE_CONFIG.contact.whatsappDisplay}`
                        : ''}
                    </span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onRequestQuote}
                    className="footer-link footer-link-btn"
                  >
                    <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>WhatsApp</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
              </li>

              <li>
                {instagramUrl ? (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    <Instagram size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>
                      {SITE_CONFIG.contact.instagramHandle ?? 'Instagram'}
                    </span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenInstagramNotice}
                    className="footer-link footer-link-btn"
                  >
                    <Instagram size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>Instagram</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {currentYear} {SITE_CONFIG.company.name}. Todos os direitos
            reservados.
          </span>
          <span>{SITE_CONFIG.company.locationLabel}</span>
        </div>
      </div>
    </footer>
  );
}
