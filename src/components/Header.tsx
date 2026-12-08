import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onRequestQuote: () => void;
}

export function Header({ onRequestQuote }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#inicio" aria-label="GS Pintura — Ir para o início">
            <BrandMark />
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {SITE_CONFIG.navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={onRequestQuote}
              className="btn btn-primary-dark btn-compact header-cta-desktop"
            >
              Solicitar orçamento
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <nav className="mobile-nav-list" aria-label="Navegação mobile">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={handleNavClick}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="btn btn-primary-dark"
              style={{ width: '100%' }}
            >
              Solicitar orçamento
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <p
              style={{
                margin: '1rem 0 0',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-muted)',
              }}
            >
              {SITE_CONFIG.company.locationLabel}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
