import React, { useEffect, useRef, useState } from 'react';
import { Phone, MessageCircle, MapPin, Check, CheckCircle, ArrowRight, ChevronDown, Mail, Copy, ExternalLink } from 'lucide-react';

interface MinimalContactProps {
  initialNotes?: string;
}

const districtOptions = [
  { value: 'Thiruvananthapuram', label: 'Thiruvananthapuram' },
  { value: 'Kollam', label: 'Kollam' },
  { value: 'Pathanamthitta', label: 'Pathanamthitta' },
  { value: 'Alappuzha', label: 'Alappuzha' },
  { value: 'Kottayam', label: 'Kottayam' },
  { value: 'Idukki', label: 'Idukki' },
  { value: 'Ernakulam / Kochi', label: 'Ernakulam / Kochi' },
  { value: 'Thrissur', label: 'Thrissur' },
  { value: 'Palakkad', label: 'Palakkad' },
  { value: 'Malappuram', label: 'Malappuram' },
  { value: 'Kozhikode', label: 'Kozhikode / Calicut' },
  { value: 'Wayanad', label: 'Wayanad' },
  { value: 'Kannur', label: 'Kannur' },
  { value: 'Kasaragod', label: 'Kasaragod' },
  { value: 'Karnataka', label: 'Karnataka' },
  { value: 'Tamil Nadu', label: 'Tamil Nadu' },
  { value: 'other', label: 'Another location' },
] as const;

const propertyTypeOptions = [
  { value: 'villa', label: 'Home or villa garden' },
  { value: 'courtyard', label: 'Courtyard' },
  { value: 'terrace', label: 'Terrace or balcony' },
  { value: 'estate', label: 'Farm, estate or resort' },
  { value: 'commercial', label: 'Commercial or public space' },
] as const;

const timelineOptions = [
  { value: 'immediate', label: 'As soon as practical' },
  { value: '1_month', label: 'In the next 1–2 months' },
  { value: '3_months', label: 'In 3–6 months' },
  { value: 'architectural_collab', label: 'Still planning' },
] as const;

export const MinimalContact: React.FC<MinimalContactProps> = ({ initialNotes = '' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Thiruvananthapuram');
  const [propertyType, setPropertyType] = useState('villa');
  const [timeline, setTimeline] = useState('1_month');
  const [notes, setNotes] = useState(initialNotes);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEnquiry, setCopiedEnquiry] = useState(false);
  const [districtOpen, setDistrictOpen] = useState(false);
  const [activeDistrictIndex, setActiveDistrictIndex] = useState(0);
  const districtSelectRef = useRef<HTMLDivElement>(null);
  const selectedDistrictIndex = Math.max(
    0,
    districtOptions.findIndex((option) => option.value === district),
  );

  useEffect(() => {
    setNotes(initialNotes);
    setSubmitted(false);
  }, [initialNotes]);

  useEffect(() => {
    if (!districtOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!districtSelectRef.current?.contains(event.target as Node)) {
        setDistrictOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [districtOpen]);

  const handleDistrictKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      if (!districtOpen) {
        setActiveDistrictIndex(selectedDistrictIndex);
        setDistrictOpen(true);
        return;
      }
      setActiveDistrictIndex(
        (index) => (index + direction + districtOptions.length) % districtOptions.length,
      );
      return;
    }

    if (event.key === 'Home' && districtOpen) {
      event.preventDefault();
      setActiveDistrictIndex(0);
      return;
    }
    if (event.key === 'End' && districtOpen) {
      event.preventDefault();
      setActiveDistrictIndex(districtOptions.length - 1);
      return;
    }
    if (event.key === 'Escape' && districtOpen) {
      event.preventDefault();
      setDistrictOpen(false);
      return;
    }
    if (event.key === 'Tab' && districtOpen) {
      setDistrictOpen(false);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (districtOpen) {
        setDistrict(districtOptions[activeDistrictIndex].value);
        setDistrictOpen(false);
      } else {
        setActiveDistrictIndex(selectedDistrictIndex);
        setDistrictOpen(true);
      }
    }
  };

  const whatsappMessage = notes.trim()
    ? `Hello, I found the Thanal and AGES Consortium website.\n\n${notes.trim()}`
    : 'Hello, I found the Thanal and AGES Consortium website and would like to discuss a project.';
  const whatsappUrl = `https://wa.me/919446394165?text=${encodeURIComponent(whatsappMessage)}`;

  const formattedEnquiry = [
    'Hello, I found the Thanal and AGES Consortium website.',
    `My name is ${name}.`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Location: ${district}`,
    `Project type: ${propertyTypeOptions.find((option) => option.value === propertyType)?.label}`,
    `Timing: ${timelineOptions.find((option) => option.value === timeline)?.label}`,
    `Notes: ${notes || 'I would like to talk about a landscape or agriculture project.'}`,
  ].join('\n');

  const submittedWhatsappUrl = `https://wa.me/919446394165?text=${encodeURIComponent(formattedEnquiry)}`;
  const submittedMailtoUrl = `mailto:thanaltvm@gmail.com?subject=${encodeURIComponent(
    `Landscape Enquiry - ${name} (${district})`
  )}&body=${encodeURIComponent(formattedEnquiry)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setCopiedEnquiry(false);
    setSubmitted(true);
  };

  const handleCopyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(formattedEnquiry);
      setCopiedEnquiry(true);
      window.setTimeout(() => setCopiedEnquiry(false), 2000);
    } catch {
      // Clipboard may be restricted in sandboxed previews
    }
  };

  return (
    <section id="inquire" className="py-16 sm:py-24 bg-[#faf9f6] dark:bg-[#121312] border-t border-stone-200/80 dark:border-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <div className="contact-kicker mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="h-3.5 w-3.5" />
            <span>Landscape &amp; agriculture enquiries · Kerala</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#142318] dark:text-stone-100">
            Tell us what you have in mind
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-2">
            Thanal brings landscape planning and site delivery, while AGES supports outreach and project coordination.
          </p>
        </div>

        <div className="contact-shell rounded-[1.75rem] border p-4 shadow-[0_24px_70px_rgba(31,58,44,0.10)] sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="office-panel lg:col-span-5 space-y-4 rounded-2xl p-4 sm:space-y-6 sm:p-7">
              <div>
                <p className="office-eyebrow text-[10px] font-bold uppercase tracking-[0.18em]">Thanal &amp; AGES Consortium · Kerala</p>
                <h3 className="office-heading mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                  Start with a conversation
                </h3>
                <p className="office-copy mt-3 text-xs leading-5 sm:text-sm sm:leading-6">
                  Tell us where the site is and what you hope to change. We’ll help work out a sensible next step.
                </p>
                <p className="office-copy mt-3 text-xs leading-5 sm:text-sm sm:leading-6">
                  Thanal handles landscape planning and site delivery, while AGES supports outreach and project coordination.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="office-contact-link group flex items-center justify-between rounded-xl border p-3 transition-colors sm:p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="office-contact-icon h-5 w-5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">WhatsApp Thanal Landscapes</div>
                      <div className="office-contact-detail mt-0.5 text-[11px] font-mono">+91 XX XXX XXXXX</div>
                    </div>
                  </div>
                  <ArrowRight className="office-contact-icon h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="tel:+919895397559"
                  className="office-contact-link group flex items-center justify-between rounded-xl border p-3 transition-colors sm:p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="office-contact-icon h-5 w-5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">Call AGES Consortium office</div>
                      <div className="office-contact-detail mt-0.5 text-[11px] font-mono">+91 XX XXX XXXXX</div>
                    </div>
                  </div>
                  <ArrowRight className="office-contact-icon h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="tel:+919446394165"
                  className="office-contact-link group flex items-center justify-between rounded-xl border p-3 transition-colors sm:p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="office-contact-icon h-5 w-5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">Call Thanal Landscapes</div>
                      <div className="office-contact-detail mt-0.5 text-[11px] font-mono">+91 XX XXX XXXXX</div>
                    </div>
                  </div>
                  <ArrowRight className="office-contact-icon h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="mailto:thanaltvm@gmail.com"
                  className="office-contact-link group flex items-center justify-between rounded-xl border p-3 transition-colors sm:p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="office-contact-icon h-5 w-5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">Email</div>
                      <div className="office-contact-detail mt-0.5 text-[11px] font-mono">thanaltvm@gmail.com</div>
                    </div>
                  </div>
                  <ArrowRight className="office-contact-icon h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

              </div>

              <div className="office-address border-t pt-5 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="office-contact-icon mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="office-address-title font-semibold">Thanal Landscapes</div>
                    <div className="mt-1">Anra 22, Kaimanam P.O.</div>
                    <div>Thiruvananthapuram, Kerala – 695040</div>
                  </div>
                </div>
                <div className="mt-3 flex items-start gap-3">
                  <MapPin className="office-contact-icon mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="office-address-title font-semibold">AGES Consortium</div>
                    <div className="mt-1">A.14, Sanir Nivas, Pandit Colony</div>
                    <div>Kowdiar, Thiruvananthapuram, Kerala – 695003</div>
                  </div>
                </div>
                <div className="office-contact-detail mt-2 ml-7 text-[10px]">Contact us to discuss your location.</div>
              </div>

              <p className="office-privacy-note">
                We’ll use the details you share to follow up about this enquiry.
              </p>
              <p className="office-service-areas">
                Kerala · Karnataka · Tamil Nadu
              </p>
            </div>

            <div className="inquiry-panel lg:col-span-7 rounded-2xl border p-4 sm:p-8 lg:p-9">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100">
                    Your message is ready
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
                    Send your enquiry directly to <span className="font-mono font-semibold">Thanal Landscapes: +91 XX XXX XXXXX</span> on WhatsApp, open it in email, or copy the details below.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1f3a2c] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#294a34]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={submittedMailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full border border-[#1f3a2c] px-4 py-2.5 text-xs font-bold text-[#1f3a2c] transition hover:bg-[#e6ecdf]"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopyEnquiry()}
                      className="inline-flex items-center gap-2 rounded-full border border-[#e8ddc9] px-4 py-2.5 text-xs font-semibold text-[#1f3a2c] transition hover:border-[#5f7d55]"
                    >
                      {copiedEnquiry ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy details</span>
                        </>
                      )}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-emerald-700 dark:text-emerald-400 underline font-semibold cursor-pointer pt-2"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="inquiry-heading font-serif text-2xl font-semibold">
                      Tell us about your project
                    </h3>
                    <p className="inquiry-copy mt-2 text-xs leading-5 sm:text-sm">
                      A few details will help us understand what you’re planning.
                    </p>
                    <p className="inquiry-copy mt-2 text-xs leading-5 sm:text-sm">
                      We’ll follow up to discuss the site, timing and what might be involved.
                    </p>
                  </div>

                  <div className="contact-field-grid grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                    <div>
                      <label htmlFor="inquiry-name" className="inquiry-label mb-1 block text-xs font-semibold">
                        Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        placeholder="e.g. Arun Nair"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      />
                    </div>

                    <div>
                      <label htmlFor="inquiry-email" className="inquiry-label mb-1 block text-xs font-semibold">
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        placeholder="suresh@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      />
                    </div>
                  </div>

                  <div className="contact-field-grid grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                    <div>
                      <label htmlFor="inquiry-phone" className="inquiry-label mb-1 block text-xs font-semibold">
                        Phone or WhatsApp
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        placeholder="Your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      />
                    </div>

                    <div>
                      <label htmlFor="district-select" className="inquiry-label mb-1 block text-xs font-semibold">
                        Site location
                      </label>
                      <div ref={districtSelectRef} className="district-select">
                        <button
                          id="district-select"
                          type="button"
                          role="combobox"
                          aria-haspopup="listbox"
                          aria-expanded={districtOpen}
                          aria-controls="district-options"
                          aria-activedescendant={
                            districtOpen ? `district-option-${activeDistrictIndex}` : undefined
                          }
                          onClick={() => {
                            setActiveDistrictIndex(selectedDistrictIndex);
                            setDistrictOpen((open) => !open);
                          }}
                          onKeyDown={handleDistrictKeyDown}
                          className="district-select-trigger"
                        >
                          <span>
                            {districtOptions[selectedDistrictIndex].label}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform ${
                              districtOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {districtOpen && (
                          <div
                            id="district-options"
                            role="listbox"
                            aria-label="Site location or district"
                            className="district-select-list"
                          >
                            {districtOptions.map((option, index) => (
                              <button
                                key={option.value}
                                id={`district-option-${index}`}
                                type="button"
                                role="option"
                                aria-selected={district === option.value}
                                tabIndex={-1}
                                onMouseEnter={() => setActiveDistrictIndex(index)}
                                onClick={() => {
                                  setDistrict(option.value);
                                  setDistrictOpen(false);
                                }}
                                className={`district-select-option ${
                                  activeDistrictIndex === index ? 'is-active' : ''
                                }`}
                              >
                                <span>{option.label}</span>
                                {district === option.value && (
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="contact-field-grid grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                    <div>
                      <label htmlFor="property-type" className="inquiry-label mb-1 block text-xs font-semibold">
                        Type of space
                      </label>
                      <select
                        id="property-type"
                        value={propertyType}
                        onChange={(event) => setPropertyType(event.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      >
                        {propertyTypeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="project-timeline" className="inquiry-label mb-1 block text-xs font-semibold">
                        When are you hoping to start?
                      </label>
                      <select
                        id="project-timeline"
                        value={timeline}
                        onChange={(event) => setTimeline(event.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      >
                        {timelineOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="inquiry-label mb-1 block text-xs font-semibold">
                      Project notes and approximate area
                    </label>
                    <p className="inquiry-copy mb-2 text-xs leading-5">
                      What would you like to change? You can include the approximate size, location details or features you have in mind.
                    </p>
                    <textarea
                      rows={3}
                      placeholder="For example: a small courtyard that needs more shade and a place to sit."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit flex w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 text-xs font-bold text-white shadow-sm transition-colors"
                  >
                    <span>Send enquiry on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="inquiry-footnote flex flex-col gap-1 pt-1 text-[11px] sm:flex-row sm:items-center sm:justify-between">
                    <span>We’ll follow up to discuss your site and project needs.</span>
                    <span>Thanal: +91 XX XXX XXXXX</span>
                    <span>AGES: +91 XX XXX XXXXX</span>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
