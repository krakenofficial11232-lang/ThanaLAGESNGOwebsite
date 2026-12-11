import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const disciplines = [
  'Garden planning & annual maintenance',
  'Agricultural land development',
  'Modern agricultural technology & precision farming',
  'Farm tourism',
  'Resort & hotel landscape enhancement',
  'Vertical gardens & hydroponic systems',
  'Polyhouse cultivation',
  'Farm & agricultural project consultancy',
];

const exploreLinks = [
  { href: '#showcase', label: 'Garden ideas' },
  { href: '#clients', label: 'Clients and collaborators' },
  { href: '#transformation', label: 'Before and after' },
  { href: '#philosophy', label: 'Our approach' },
  { href: '#how-we-work', label: 'How we work' },
  { href: '#studio', label: 'Garden planner' },
  { href: '/products', label: 'Garden products' },
  { href: '/partnership', label: 'About the consortium' },
  { href: '#inquire', label: 'Contact' },
];

export const MinimalFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer redesigned-footer">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-consortium-lockup" aria-label="Thanal and AGES Consortium">
              <BrandLogo
                emblemUrl="/images/thanal-nav-logo.png"
                size="lg"
                light
                showSubtitle={false}
                showTagline={false}
              />
              <span aria-hidden="true">×</span>
              <img src="/images/ages-logo.svg" alt="AGES" loading="lazy" />
            </div>
            <p className="footer-tagline">
              Thanal Landscapes × Agriculture and Ecosystem Management Group
              (AGES) Consortium
            </p>
            <p className="footer-description">
              Thanal brings landscape planning and site delivery, while AGES
              supports outreach and project coordination. We work together on
              gardens, agricultural projects and shared spaces.
            </p>
            <p className="footer-credentials">
              The Thanal &amp; AGES Consortium works through agreed,
              project-specific collaboration across Kerala and nearby states.
            </p>
          </div>

          <div className="footer-column">
            <h2>Disciplines</h2>
            <ul>
              {disciplines.map((discipline) => (
                <li key={discipline}>
                  <a href="#services">{discipline}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h2>Explore</h2>
            <ul>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-office">
            <h2>Office addresses</h2>
            <div className="footer-address">
              <div className="footer-address-entry">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <p>
                  <span className="font-semibold">Thanal Landscapes</span>
                  <br />
                  Anra 22, Kaimanam P.O.
                  <br />
                  Thiruvananthapuram, Kerala – 695040
                </p>
              </div>
              <div className="footer-address-entry">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <p>
                  <span className="font-semibold">AGES Consortium</span>
                  <br />
                  A.14, Sanir Nivas, Pandit Colony
                  <br />
                  Kowdiar, Thiruvananthapuram, Kerala – 695003
                </p>
              </div>
            </div>
            <a href="tel:+919895397559">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call AGES: +91 XX XXX XXXXX
            </a>
            <a href="tel:+919446394165">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Thanal Landscapes: +91 XX XXX XXXXX
            </a>
            <a href="mailto:thanaltvm@gmail.com">
              <Mail className="h-4 w-4" aria-hidden="true" />
              thanaltvm@gmail.com
            </a>
            <p className="footer-service-area">
              Kerala · Karnataka · Tamil Nadu
              <br />
              www.thanaltvm.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <p>
              © {new Date().getFullYear()} Thanal Landscapes
            </p>
            <p>
              In consortium collaboration with Agriculture and Ecosystem
              Management Group (AGES).
            </p>
          </div>

          <div className="footer-tools">
            <button type="button" onClick={scrollToTop}>
              Back to top
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
