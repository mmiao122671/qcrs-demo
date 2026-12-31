import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Handshake,
  Heart,
  MapPin,
  Phone,
  Quote,
  TrendingUp,
  UsersRound,
} from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import Timeline from '../components/Timeline';
import { SectionHeading } from '../components/UI';
import data from '../data/about.json';
import site from '../data/site.json';

type Location = {
  id: string;
  name: string;
  type: string;
  address?: string;
  image: string;
  alt: string;
  details?: string;
};

const valueIconMap = {
  dignity: Heart,
  respect: Handshake,
  inclusion: UsersRound,
  choice: Compass,
  independence: TrendingUp,
};

const INITIAL_LOCATION_COUNT = 6;

export default function About() {
  const allLocations: Location[] = [
    data.locations.mainOffice,
    data.locations.csp,
    ...data.locations.homes,
  ];
  const [selectedId, setSelectedId] = useState<string>(data.locations.mainOffice.id);
  const [showAllLocations, setShowAllLocations] = useState(false);
  const selected = allLocations.find((location) => location.id === selectedId) || allLocations[0];
  const visibleLocations = showAllLocations ? allLocations : allLocations.slice(0, INITIAL_LOCATION_COUNT);

  const toggleLocations = () => {
    if (showAllLocations) setSelectedId(data.locations.mainOffice.id);
    setShowAllLocations((current) => !current);
  };

  return (
    <>
      <SEO title="About Us" description={data.whoWeAre.body} image={data.hero.image} path="/about" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        position={data.hero.position}
        compact
        className="min-h-[500px] sm:min-h-[560px]"
        headlineClassName="text-[2.125rem] sm:text-[2.5rem] lg:text-[2.875rem]"
      />

      {/* Who we are & Mission */}
      <section className="bg-white about-section">
        <div className="container-about">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={data.whoWeAre.eyebrow} headline={data.whoWeAre.headline} />
              <p className="mt-6 max-w-[65ch] text-[1.0625rem] leading-[1.8] text-brand-ink/80">{data.whoWeAre.body}</p>
              <p className="mt-5 max-w-[65ch] text-[1.0625rem] leading-[1.8] text-brand-ink/80">{data.whoWeAre.programsStatement}</p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-brand-primary p-8 text-white shadow-lift sm:p-10 lg:p-12">
                <Quote className="h-10 w-10 text-brand-yellow" aria-hidden="true" />
                <p className="eyebrow mt-5 text-brand-yellow">{data.whoWeAre.missionLabel}</p>
                <p className="mt-4 text-[1.375rem] font-semibold leading-[1.65] text-white">“{data.whoWeAre.mission}”</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-brand-light-blue about-section">
        <div className="container-about">
          <SectionHeading
            eyebrow="Our Values in Action"
            headline={data.whoWeAre.valuesHeading}
            subheadline={data.whoWeAre.valuesIntro}
          />
          <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {data.whoWeAre.values.map((value) => {
              const Icon = valueIconMap[value.icon as keyof typeof valueIconMap];
              return (
                <div
                  key={value.title}
                  className="card-base flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-brand-primary">
                    <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base text-brand-primary">{value.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-brand-ink/75">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Person-Centred Support */}
      <section className="bg-brand-pale-yellow about-section">
        <div className="container-about grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our Approach" headline={data.whoWeAre.personCentred.heading} />
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-[65ch] text-[1.0625rem] leading-[1.8] text-brand-ink/85">{data.whoWeAre.personCentred.body}</p>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2">
              {data.whoWeAre.personCentred.highlights.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-primary">
                    <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base text-brand-primary">{item.title}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-[1.65] text-brand-ink/75">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section id="our-history" className="scroll-mt-24 bg-brand-light-blue about-section">
        <div className="container-about">
          <SectionHeading
            eyebrow={data.timeline.eyebrow}
            headline={data.timeline.headline}
            subheadline={data.timeline.subheadline}
          />
          <div className="mt-10">
            <Timeline items={data.timeline.items} />
          </div>
        </div>
      </section>

      {/* Homes and Spaces */}
      <section className="bg-white about-section">
        <div className="container-about">
          <SectionHeading
            eyebrow={data.locations.eyebrow}
            headline={data.locations.headline}
            subheadline={data.locations.subheadline}
          />

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div
                id="location-list"
                role="group"
                aria-label="Select a QCRS location"
                className="grid max-h-[560px] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1"
              >
                {visibleLocations.map((location, index) => {
                  const active = location.id === selected.id;
                  return (
                    <button
                      key={location.id}
                      type="button"
                      onClick={() => setSelectedId(location.id)}
                      aria-pressed={active}
                      aria-controls="location-detail"
                      className={`flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition duration-200 ${
                        active
                          ? 'border-brand-primary bg-brand-primary text-white shadow-card'
                          : 'border-brand-primary/15 bg-white text-brand-primary hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-brand-light-blue hover:shadow-card'
                      } ${showAllLocations && index >= INITIAL_LOCATION_COUNT ? 'animate-fadeInFast' : ''}`}
                    >
                      <span>
                        <span className="block text-[0.9375rem] font-semibold">{location.name}</span>
                        <span className={`mt-0.5 block text-sm ${active ? 'text-white/80' : 'text-brand-ink/60'}`}>{location.type}</span>
                      </span>
                      <MapPin className={`h-5 w-5 shrink-0 ${active ? 'text-brand-yellow' : 'text-brand-primary'}`} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={toggleLocations}
                aria-expanded={showAllLocations}
                aria-controls="location-list"
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-brand-primary px-5 py-2 text-[0.9375rem] font-semibold text-brand-primary transition hover:bg-brand-primary hover:text-white"
              >
                {showAllLocations ? (
                  <><ChevronUp className="h-4 w-4" aria-hidden="true" /> Show fewer locations</>
                ) : (
                  <><ChevronDown className="h-4 w-4" aria-hidden="true" /> Show all {allLocations.length} locations</>
                )}
              </button>
            </div>

            <div className="lg:col-span-7">
              <div id="location-detail" aria-live="polite" className="overflow-hidden rounded-2xl border border-brand-primary/10 bg-white shadow-card">
                <div key={selected.id} className="animate-fadeInFast">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-brand-light-blue">
                    <img
                      src={selected.image}
                      alt={selected.alt}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = data.locations.defaultImage;
                        event.currentTarget.alt = data.locations.defaultAlt;
                      }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <span className="inline-flex rounded-full bg-brand-yellow px-3 py-1 text-sm font-semibold text-brand-ink">
                      {selected.type}
                    </span>
                    <h3 className="mt-4 text-[1.375rem] text-brand-primary">{selected.name}</h3>
                    {selected.address && (
                      <p className="mt-3 flex items-start gap-2.5 text-[0.9375rem] font-semibold leading-relaxed text-brand-ink/80">
                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                        {selected.address}
                      </p>
                    )}
                    {selected.details && (
                      <p className="mt-4 text-base leading-[1.75] text-brand-ink/80">{selected.details}</p>
                    )}
                    <p className="mt-5 flex items-center gap-2.5 text-[0.9375rem] font-semibold text-brand-primary">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <a href={site.contact.phoneHref} className="inline-flex min-h-[44px] items-center hover:underline">{site.contact.phone}</a>
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink/60">{data.locations.photoNote}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
