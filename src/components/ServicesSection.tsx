import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  ClipboardList,
  Compass,
  Cpu,
  Crosshair,
  Droplets,
  FlaskConical,
  Flower2,
  Hammer,
  Layers,
  Sprout,
  SunMedium,
  Tractor,
  Trees,
  Warehouse,
} from 'lucide-react';

export interface ServicePlannerPreset {
  space: 'home-garden' | 'courtyard' | 'terrace' | 'commercial';
  features: ('lawn' | 'pathway' | 'seating' | 'water' | 'lighting' | 'irrigation')[];
  label: string;
}

interface ServicesSectionProps {
  onPlanService?: (preset: ServicePlannerPreset) => void;
  focusedServiceIndex?: string | null;
}

const services: Array<{
  index: string;
  title: string;
  icon: typeof Compass;
  tag: string;
  description: string;
  deliverables: string[];
  preset: ServicePlannerPreset;
}> = [
  {
    index: '01',
    title: 'Garden planning',
    icon: Compass,
    tag: 'Start with the site',
    description:
      'We assess slope, soil, sunlight and daily movement before proposing a practical garden layout.',
    deliverables: [
      'On-site inspection and requirement discussion',
      'Practical layout for planting and walkways',
      'Plant and material recommendations',
      'Clear estimate matched to agreed scope',
    ],
    preset: {
      space: 'home-garden',
      features: ['lawn', 'pathway', 'irrigation'],
      label: 'Garden planning',
    },
  },
  {
    index: '02',
    title: 'Paths, steps & walls',
    icon: Hammer,
    tag: 'Built for everyday use',
    description:
      'Pathways and level changes are shaped to feel natural underfoot and handle monsoon runoff reliably.',
    deliverables: [
      'Walkway and step alignment',
      'Natural stone and paving options',
      'Drainage and border detailing',
      'Supervised execution with the site team',
    ],
    preset: {
      space: 'home-garden',
      features: ['pathway', 'lighting'],
      label: 'Paths, steps & walls',
    },
  },
  {
    index: '03',
    title: 'Water features',
    icon: Droplets,
    tag: 'A quieter corner',
    description:
      'From courtyard basins to lotus ponds, we design water elements suited to the space and upkeep routine.',
    deliverables: [
      'Feature sizing and placement options',
      'Stone, liner and aquatic planting choices',
      'Circulation and overflow drainage plan',
      'Routine water care guidance',
    ],
    preset: {
      space: 'courtyard',
      features: ['water', 'seating', 'lighting'],
      label: 'Water features',
    },
  },
  {
    index: '04',
    title: 'Courtyards & small gardens',
    icon: SunMedium,
    tag: 'Make room for green',
    description:
      'Courtyards bring light, air and greenery into compact homes through careful plant and material selection.',
    deliverables: [
      'Planting scheme tuned to available light',
      'Planters, pebbles and seating ideas',
      'Clean drainage and watering layout',
      'Phased installation options where needed',
    ],
    preset: {
      space: 'courtyard',
      features: ['pathway', 'seating', 'lighting'],
      label: 'Courtyards & small gardens',
    },
  },
  {
    index: '05',
    title: 'Terraces & rooftops',
    icon: Layers,
    tag: 'Plan before planting',
    description:
      'Rooftop gardens balance sun exposure, access, waterproofing and container weight with durable planting.',
    deliverables: [
      'Layout aligned with roof load and access',
      'Lightweight planter and soil mix guidance',
      'Drainage and drip watering setup',
      'Coordination with the building team',
    ],
    preset: {
      space: 'terrace',
      features: ['seating', 'irrigation', 'lighting'],
      label: 'Terraces & rooftops',
    },
  },
  {
    index: '06',
    title: 'Planting & garden care',
    icon: Sprout,
    tag: 'Keep it growing',
    description:
      'Healthy planting paired with steady watering makes residential and shared gardens easier to maintain.',
    deliverables: [
      'Climate-suited native and ornamental plants',
      'Manual or automated watering options',
      'Seasonal pruning and soil care guidance',
      'Follow-up visits by arrangement',
    ],
    preset: {
      space: 'home-garden',
      features: ['lawn', 'irrigation'],
      label: 'Planting & garden care',
    },
  },
  {
    index: '07',
    title: 'Agricultural land development',
    icon: Tractor,
    tag: 'Productive land preparation',
    description:
      'We shape open or fallow acreage into structured farmland with proper grading, drainage and crop zoning.',
    deliverables: [
      'Land survey, clearing and contour planning',
      'Soil conditioning and organic enrichment',
      'Farm road, bund and irrigation layout',
      'Phased crop block establishment',
    ],
    preset: {
      space: 'commercial',
      features: ['irrigation', 'pathway'],
      label: 'Agricultural land development',
    },
  },
  {
    index: '08',
    title: 'Modern agricultural technology for farms',
    icon: Cpu,
    tag: 'Smart farm operations',
    description:
      'We integrate practical farm automation, moisture sensors and fertigation tools to cut labour and water waste.',
    deliverables: [
      'Automated drip and fertigation controls',
      'Soil moisture and climate monitoring tools',
      'Modern mechanisation and tool selection',
      'Hands-on training for farm staff',
    ],
    preset: {
      space: 'commercial',
      features: ['irrigation'],
      label: 'Modern agricultural technology for farms',
    },
  },
  {
    index: '09',
    title: 'Farm tourism',
    icon: Trees,
    tag: 'Experiential green spaces',
    description:
      'We transform working farms into welcoming rural destinations with trails, orchards and interactive visitor zones.',
    deliverables: [
      'Master plan linking crops and guest trails',
      'Shaded walkways, pavilions and seating spots',
      'Demonstration beds, spice and fruit corners',
      'Signage and visitor-friendly upkeep plan',
    ],
    preset: {
      space: 'commercial',
      features: ['pathway', 'seating', 'water'],
      label: 'Farm tourism',
    },
  },
  {
    index: '10',
    title: 'Resort & hotel landscape enhancement',
    icon: Building2,
    tag: 'Hospitality landscapes',
    description:
      'We elevate resorts and hotels with lush arrival courts, poolside planting, pathways and ambient evening lighting.',
    deliverables: [
      'Arrival court, lobby and pool planting',
      'Pathways, water features and lounge pockets',
      'Warm architectural and pathway lighting',
      'Guest-ready maintenance scheduling',
    ],
    preset: {
      space: 'commercial',
      features: ['lawn', 'water', 'lighting', 'seating'],
      label: 'Resort & hotel landscape enhancement',
    },
  },
  {
    index: '11',
    title: 'Annual garden maintenance',
    icon: CalendarCheck,
    tag: 'Year-round care contracts',
    description:
      'Scheduled seasonal visits keep lawns, borders, irrigation lines and mature trees thriving throughout the year.',
    deliverables: [
      'Regular mowing, pruning and weeding rounds',
      'Organic manuring and pest monitoring',
      'Irrigation checkups and seasonal replanting',
      'Dedicated team schedule across monsoon and summer',
    ],
    preset: {
      space: 'home-garden',
      features: ['lawn', 'irrigation'],
      label: 'Annual garden maintenance',
    },
  },
  {
    index: '12',
    title: 'Vertical gardens',
    icon: Flower2,
    tag: 'Living green walls',
    description:
      'Modular vertical planting brings cooling foliage and visual impact to compound walls, facades and compact balconies.',
    deliverables: [
      'Wall structure and waterproof backing setup',
      'Custom modular pockets and light media',
      'Shade or sun-tolerant foliage palette',
      'Automated drip line with timer control',
    ],
    preset: {
      space: 'terrace',
      features: ['irrigation', 'lighting'],
      label: 'Vertical gardens',
    },
  },
  {
    index: '13',
    title: 'Hydroponic systems',
    icon: FlaskConical,
    tag: 'Soilless clean growing',
    description:
      'We set up compact NFT and media-bed hydroponic units for clean, high-yield leafy greens and herbs at homes or farms.',
    deliverables: [
      'System sizing for terrace, yard or unit',
      'Channels, reservoir and circulation pumps',
      'Nutrient dosing and EC/pH monitoring guide',
      'Starter crop cycle and training support',
    ],
    preset: {
      space: 'terrace',
      features: ['irrigation'],
      label: 'Hydroponic systems',
    },
  },
  {
    index: '14',
    title: 'Precision farming',
    icon: Crosshair,
    tag: 'Targeted yield & nutrition',
    description:
      'Data-guided spacing, mulching and scheduled fertigation help maximise output per square metre with lower input cost.',
    deliverables: [
      'Bed preparation, mulching and crop spacing',
      'Precision drip and nutrient delivery schedule',
      'Soil and water testing coordination',
      'Yield tracking and crop rotation plan',
    ],
    preset: {
      space: 'commercial',
      features: ['irrigation'],
      label: 'Precision farming',
    },
  },
  {
    index: '15',
    title: 'Polyhouse cultivation',
    icon: Warehouse,
    tag: 'Protected crop environments',
    description:
      'Ventilated polyhouse and rain-shelter structures protect high-value vegetables and ornamentals from heavy monsoon rain.',
    deliverables: [
      'Structure orientation and cladding specification',
      'Micro-irrigation, fogging and shade net setup',
      'Raised bed and trellis crop layout',
      'Climate and pest management guidance',
    ],
    preset: {
      space: 'commercial',
      features: ['irrigation'],
      label: 'Polyhouse cultivation',
    },
  },
  {
    index: '16',
    title: 'Farm consultancy',
    icon: ClipboardList,
    tag: 'Advisory for farm owners',
    description:
      'Practical technical advisory for new and existing farms covering crop selection, soil recovery, water planning and cost control.',
    deliverables: [
      'Comprehensive farm diagnostic visit',
      'Crop suitability and intercropping roadmap',
      'Soil health, irrigation and labour planning',
      'Ongoing periodic advisory reviews',
    ],
    preset: {
      space: 'commercial',
      features: ['irrigation'],
      label: 'Farm consultancy',
    },
  },
  {
    index: '17',
    title: 'Agricultural project consultancy',
    icon: Briefcase,
    tag: 'Project feasibility & planning',
    description:
      'End-to-end project consulting for institutions, CSR initiatives and entrepreneurs planning viable agricultural ventures.',
    deliverables: [
      'Project concept note and site feasibility',
      'Technical scope, bill of quantities and phasing',
      'Consortium coordination between Thanal and AGES',
      'Implementation oversight and training support',
    ],
    preset: {
      space: 'commercial',
      features: ['pathway', 'irrigation'],
      label: 'Agricultural project consultancy',
    },
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onPlanService,
  focusedServiceIndex,
}) => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    if (!focusedServiceIndex) return;
    setSelectedService(focusedServiceIndex);
    const el = document.getElementById(`service-item-${focusedServiceIndex}`);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
    }
  }, [focusedServiceIndex]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="services-section"
    >
      <div className="section-shell">
        <div className="services-heading">
          <div>
            <p className="section-eyebrow">
              <span>What we can work on together</span>
              <span aria-hidden="true">·</span>
              <span>Homes, farms &amp; shared spaces</span>
            </p>
            <h2 id="services-heading">
              From the first idea to work on site
            </h2>
          </div>
          <p>
            Thanal brings landscape planning and site delivery, while AGES
            supports outreach and project coordination. We agree on the scope
            and responsibilities before work begins.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            const isExpanded = selectedService === service.index;
            const detailsId = `service-deliverables-${service.index}`;

            return (
              <article
                id={`service-item-${service.index}`}
                className={`service-item ${isExpanded ? 'is-open' : ''}`}
                key={service.index}
              >
                <div className="service-item-top">
                  <span>{service.index}</span>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="service-item-tag">{service.tag}</p>
                <h3>{service.title}</h3>
                <p className="service-item-description">{service.description}</p>

                <button
                  type="button"
                  className="service-disclosure"
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  onClick={() =>
                    setSelectedService(isExpanded ? null : service.index)
                  }
                >
                  <span>
                    {isExpanded
                      ? 'Show less'
                      : 'What this can include'}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform ${
                      isExpanded ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={detailsId}
                  className="service-deliverables"
                  hidden={!isExpanded}
                >
                  <p className="service-item-mobile-description">
                    {service.description}
                  </p>
                  <p className="service-deliverables-heading">Possible next steps</p>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {onPlanService && (
                    <button
                      type="button"
                      onClick={() => onPlanService(service.preset)}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1f3a2c] px-4 py-2 text-[11px] font-bold text-[#f7f3e8] transition hover:bg-[#294a34]"
                    >
                      <span>Plan this in Garden Planner</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="services-note">
          Scope, timing and responsibilities are agreed after an initial
          conversation.
        </p>
      </div>
    </section>
  );
};
