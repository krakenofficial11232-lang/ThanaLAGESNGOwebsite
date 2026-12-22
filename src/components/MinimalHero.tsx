import React, { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Sparkles, Sprout } from 'lucide-react';

interface MinimalHeroProps {
  onExploreProjects: () => void;
  onOpenStudio: () => void;
  onOpenAgricultureLand: () => void;
  onContact: () => void;
}

const DESKTOP_HERO_VIDEO = '/videos/pixabay-lawn-mowing-361912.mp4';
const MOBILE_HERO_VIDEO = '/videos/tropical-garden-mobile-360p.mp4';
const MOBILE_HERO_VIDEO_POSTER = '/videos/tropical-garden-mobile-poster.jpeg';
const DESKTOP_HERO_VIDEO_POSTER = '/videos/pixabay-lawn-mowing-361912-poster.jpg';

export const MinimalHero: React.FC<MinimalHeroProps> = ({
  onExploreProjects,
  onOpenStudio,
  onOpenAgricultureLand,
  onContact,
}) => {
  const [isMobileViewport, setIsMobileViewport] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(max-width: 700px)').matches === true
  );
  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 700px)');
    const updateViewport = (event: MediaQueryListEvent) => {
      setIsMobileViewport(event.matches);
    };

    setIsMobileViewport(mobileViewport.matches);
    mobileViewport.addEventListener('change', updateViewport);
    return () => mobileViewport.removeEventListener('change', updateViewport);
  }, []);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-stage group relative overflow-hidden"
    >
      <video
        key={isMobileViewport ? 'mobile-hero-video' : 'desktop-hero-video'}
        className="hero-stage-video"
        aria-hidden="true"
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload={prefersReducedMotion ? 'none' : 'metadata'}
        poster={isMobileViewport ? MOBILE_HERO_VIDEO_POSTER : DESKTOP_HERO_VIDEO_POSTER}
      >
        <source
          src={isMobileViewport ? MOBILE_HERO_VIDEO : DESKTOP_HERO_VIDEO}
          type="video/mp4"
        />
      </video>
      <div className="hero-stage-shade absolute inset-0" />

      <div className="hero-stage-topline">
        <span>THANAL LANDSCAPES × AGES CONSORTIUM</span>
        <span className="hero-stage-location">
          <MapPin className="h-3.5 w-3.5" />
          KERALA
        </span>
      </div>

      <div className="hero-stage-content">
        <p className="hero-stage-kicker">
          THANAL LANDSCAPES × AGRICULTURE AND ECOSYSTEM MANAGEMENT GROUP (AGES)
        </p>
        <h1 id="hero-heading" className="hero-stage-title">
          GARDENS
          <br />
          <span className="hero-stage-tagline">
            <span className="hero-stage-tagline-protect">THAT FEEL</span>
            <br />
            <span className="hero-stage-tagline-highlight">LIKE YOURS</span>
          </span>
        </h1>
        <div className="hero-stage-bottom">
          <div>
            <p className="hero-stage-description">
              Thanal Landscapes and the AGES Consortium plan and deliver gardens,
              outdoor spaces and agricultural projects shaped by Kerala’s weather,
              land and everyday life.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExploreProjects}
                className="editorial-button editorial-button-primary"
              >
                Explore our works <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenStudio}
                className="editorial-button editorial-button-glass"
              >
                <Sparkles className="h-4 w-4" />
                Garden planner
              </button>
              <button
                type="button"
                onClick={onOpenAgricultureLand}
                className="editorial-button editorial-button-glass"
              >
                <Sprout className="h-4 w-4" />
                Agriculture land development
              </button>
              <button
                type="button"
                onClick={onContact}
                className="editorial-button editorial-button-glass"
              >
                Start project <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
