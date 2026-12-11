
import React, { useEffect, useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { sectionLinks, sectionPathById } from '../data/sectionRoutes';
import {
  ArrowUpRight,
  ChevronDown,
  Handshake,
  Package,
} from 'lucide-react';

interface MinimalNavbarProps {
  onNavigateToSection: (id: string) => void;
}

export const MinimalNavbar: React.FC<MinimalNavbarProps> = ({
  onNavigateToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAtTopOfPage, setIsAtTopOfPage] = useState(true);
  const exploreMenuRef = useRef<HTMLDetailsElement>(null);
  const primaryIds = new Set(['services', 'showcase', 'about']);
  const primaryLinks = sectionLinks.filter((link) => primaryIds.has(link.id));
  const exploreLinks = sectionLinks.filter((link) => !primaryIds.has(link.id));

  useEffect(() => {
    const updateHeaderState = () => setIsAtTopOfPage(window.scrollY <= 32);
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    return () => window.removeEventListener('scroll', updateHeaderState);
  }, []);

  const handleNavClick = (id: string) => {
    window.history.pushState(null, '', sectionPathById[id] ?? '/');
    onNavigateToSection(id);
    setMobileMenuOpen(false);
    if (exploreMenuRef.current) exploreMenuRef.current.open = false;
  };

  return (
    <header
      className={`site-header ${
        isAtTopOfPage ? 'site-header-over-hero' : 'site-header-scrolled'
      }`}
    >
      <div className="site-header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">

        {/* Brand Logo */}
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick('home');
          }}
          className="site-header-brand-lockup flex items-center text-left group transition-opacity hover:opacity-95 cursor-pointer"
          aria-label="Thanal and AGES Consortium home"
        >
          <BrandLogo
            emblemUrl="/images/thanal-nav-logo.png"
            light
            size="md"
            showSubtitle={false}
            showTagline={false}
            showEmblem={true}
          />
          <span className="site-header-brand-divider" aria-hidden="true" />
          <span className="site-header-ages-logo-wrap">
            <img
              src="/images/ages-logo.svg"
              alt="Agriculture and Ecosystem Management Group (AGES)"
              className="site-header-ages-logo"
            />
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="site-navigation hidden xl:flex items-center gap-5 text-xs font-medium"
        >
          {primaryLinks.map((link) => (
            <a
              key={link.id}
              href={link.path}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(link.id);
              }}
              className="site-navigation-link transition-colors py-1 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <details className="site-navigation-explore" ref={exploreMenuRef}>
            <summary>
              Explore
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </summary>
            <div className="site-navigation-menu">
              {exploreLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </details>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden xl:flex items-center gap-2">
          <a
            href="/partnership"
            target="_blank"
            rel="noopener noreferrer"
            className="site-header-partnership-action"
            aria-label="View the Thanal and AGES Consortium in a new tab"
          >
            <Handshake className="h-4 w-4" aria-hidden="true" />
            <span>Consortium</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href="/products"
            target="_blank"
            rel="noopener noreferrer"
            className="site-header-partnership-action"
            aria-label="View garden products in a new tab"
          >
            <Package className="h-4 w-4" aria-hidden="true" />
            <span>Products</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => handleNavClick('inquire')}
            className="site-header-project-cta"
          >
            Start project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="site-header-mobile-actions flex items-center gap-2 xl:hidden">
          <a
            href="/partnership"
            target="_blank"
            rel="noopener noreferrer"
            className="site-header-partnership-mobile"
            aria-label="View the Thanal and AGES Consortium in a new tab"
          >
            <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Consortium</span>
          </a>
          <a
            href="/products"
            target="_blank"
            rel="noopener noreferrer"
            className="site-header-partnership-mobile"
            aria-label="View garden products in a new tab"
          >
            <Package className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Products</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="text-xs font-semibold text-stone-700 cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="xl:hidden bg-white px-4 py-4 space-y-3">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {sectionLinks.map((link) => (
              <a
                key={link.id}
                href={link.path}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(link.id);
                }}
                className="text-left py-2 text-base font-medium text-stone-800 dark:text-stone-200 hover:text-emerald-800"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => handleNavClick('inquire')}
            className="site-header-project-cta w-full justify-between"
          >
            Start project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="pt-3 flex flex-col gap-2">
            <a
              href="tel:+919446394165"
              className="text-xs font-semibold text-stone-800 dark:text-stone-200"
            >
              <span>Call Thanal: +91 XX XXX XXXXX</span>
            </a>

            <a
              href="https://wa.me/919446394165?text=Hello%20Thanal%20and%20AGES%20Consortium%2C%20I%20would%20like%20to%20discuss%20a%20garden%20or%20agriculture%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-emerald-950 dark:text-emerald-200"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
