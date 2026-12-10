import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const projectSteps = [
  {
    number: '01',
    title: 'Start with the space',
    description:
      'Tell us where the site is, what you would like to change and how you hope to use it.',
    tip: 'Share a quick note, approximate area, or a photo of the space.',
    ctaLabel: 'Open Garden Planner',
    ctaHref: '#studio',
  },
  {
    number: '02',
    title: 'Work out what fits',
    description:
      'We discuss the site, practical needs and a possible scope before recommending a direction.',
    tip: 'We review sun, drainage, access, and low-maintenance plant options together.',
    ctaLabel: 'Explore garden ideas',
    ctaHref: '#showcase',
  },
  {
    number: '03',
    title: 'Agree the next steps',
    description:
      'For each project, the scope, timing and responsibilities are agreed before work begins.',
    tip: 'Clear roles across Thanal site delivery and AGES coordination before starting.',
    ctaLabel: 'Start an enquiry',
    ctaHref: '#inquire',
  },
];

export const ProjectProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('01');

  return (
    <section
      id="how-we-work"
      aria-labelledby="project-process-heading"
      className="project-process-section"
    >
      <div className="section-shell">
        <div className="project-process-heading">
          <p className="section-eyebrow">
            <span>A straightforward start</span>
            <span aria-hidden="true">·</span>
            <span>Thanal &amp; AGES Consortium</span>
          </p>
          <h2 id="project-process-heading">Good work starts with a clear conversation.</h2>
          <p>
            Thanal brings landscape planning and site delivery, while AGES
            helps with outreach and project coordination. We agree who is
            responsible for what before a project moves ahead.
          </p>
        </div>

        <ol className="project-process-grid">
          {projectSteps.map((step) => {
            const isSelected = activeStep === step.number;
            return (
              <li
                key={step.number}
                className={`project-process-card ${isSelected ? 'is-active' : ''}`}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveStep(step.number)}
                  className="w-full text-left cursor-pointer"
                >
                  <span className="process-step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </button>
                {isSelected && (
                  <div className="mt-4 border-t border-[#e2dccf] pt-3">
                    <p className="text-xs leading-5 text-[#294a34] font-medium">
                      {step.tip}
                    </p>
                    <a
                      href={step.ctaHref}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#904b33] hover:text-[#1f3a2c] transition-colors"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{step.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <a className="project-process-link" href="#inquire">
          Tell us about your project
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
