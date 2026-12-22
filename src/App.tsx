
import React, { useEffect, useState } from 'react';
import { MinimalNavbar } from './components/MinimalNavbar';
import { MinimalHero } from './components/MinimalHero';
import { CompanyIntro } from './components/CompanyIntro';
import { ServicesSection, ServicePlannerPreset } from './components/ServicesSection';
import { PhilosophySection } from './components/PhilosophySection';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { InteractiveBeforeAfter } from './components/InteractiveBeforeAfter';
import { ClientsSection } from './components/ClientsSection';
import { ProjectProcessSection } from './components/ProjectProcessSection';
import { LandscapeStudio } from './components/LandscapeStudio';
import { MinimalContact } from './components/MinimalContact';
import { MinimalFooter } from './components/MinimalFooter';
import { PartnershipPage } from './components/PartnershipPage';
import { GardenAssistantWidget } from './components/GardenAssistantWidget';
import { LandscapePhoto } from './data/photos';
import { sectionIdByPath } from './data/sectionRoutes';

export default function App() {
  const [selectedPhotoForModal, setSelectedPhotoForModal] =
    useState<LandscapePhoto | null>(null);
  const [studioReferencePhoto, setStudioReferencePhoto] =
    useState<LandscapePhoto | null>(null);
  const [studioPreset, setStudioPreset] =
    useState<ServicePlannerPreset | null>(null);
  const [focusedServiceIndex, setFocusedServiceIndex] = useState<string | null>(null);

  const [contactInitialNotes, setContactInitialNotes] = useState('');

  useEffect(() => {
    const scrollToCurrentRoute = () => {
      const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
      if (pathname === '/products') {
        window.history.replaceState(null, '', '/');
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const sectionId = sectionIdByPath[pathname];

      if (sectionId) {
        const scroll = () => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'instant' });
        };
        requestAnimationFrame(() => requestAnimationFrame(scroll));
      }
    };

    scrollToCurrentRoute();
    window.addEventListener('popstate', scrollToCurrentRoute);
    return () => window.removeEventListener('popstate', scrollToCurrentRoute);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestQuote = (brief: string) => {
    setContactInitialNotes(brief);
    scrollTo('inquire');
  };

  const handleSelectPhotoForStudio = (photo: LandscapePhoto) => {
    setStudioReferencePhoto(photo);
    scrollTo('studio');
  };

  const handlePlanService = (preset: ServicePlannerPreset) => {
    setStudioPreset(preset);
    scrollTo('studio');
  };

  const handleOpenAgricultureLand = () => {
    setFocusedServiceIndex('07');
    scrollTo('services');
  };

  if (window.location.pathname.replace(/\/+$/, '') === '/partnership') {
    return <PartnershipPage />;
  }

  return (
    <div className="site-app min-h-screen flex flex-col antialiased">
      <MinimalNavbar onNavigateToSection={scrollTo} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <MinimalHero
          onExploreProjects={() => scrollTo('showcase')}
          onOpenStudio={() => scrollTo('studio')}
          onOpenAgricultureLand={handleOpenAgricultureLand}
          onContact={() => scrollTo('inquire')}
        />

        <CompanyIntro />
        <ServicesSection
          onPlanService={handlePlanService}
          focusedServiceIndex={focusedServiceIndex}
        />
        <PhilosophySection />

        <InteractiveShowcase
          onSelectForStudio={handleSelectPhotoForStudio}
          selectedPhotoForModal={selectedPhotoForModal}
          onClosePhotoModal={() => setSelectedPhotoForModal(null)}
          onOpenPhotoModal={(photo) => setSelectedPhotoForModal(photo)}
        />

        <ClientsSection />
        <InteractiveBeforeAfter />
        <ProjectProcessSection />

        <LandscapeStudio
          onRequestQuote={handleRequestQuote}
          inspirationPhoto={studioReferencePhoto}
          onClearInspiration={() => setStudioReferencePhoto(null)}
          preset={studioPreset}
          onClearPreset={() => setStudioPreset(null)}
        />

        <MinimalContact initialNotes={contactInitialNotes} />
      </main>

      {/* Minimal Footer */}
      <MinimalFooter />
      <GardenAssistantWidget />
    </div>
  );
}
