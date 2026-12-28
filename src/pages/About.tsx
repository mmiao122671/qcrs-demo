import { useState } from 'react';
import { Check, MapPin, Phone, Quote } from 'lucide-react';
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

export default function About() {
  const allLocations: Location[] = [
    data.locations.mainOffice,
    data.locations.csp,
    ...data.locations.homes,
  ];
  const [selectedId, setSelectedId] = useState<string>(data.locations.mainOffice.id);
  const selected = allLocations.find((l) => l.id === selectedId) || allLocations[0];

  return (
    <>
      <SEO title="About Us" description={data.whoWeAre.body} image={data.hero.image} path="/about" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        compact
      />

      {/* Who we are & Mission */}
      <section className="bg-white section-pad">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading eyebrow={data.whoWeAre.eyebrow} headline={data.whoWeAre.headline} />
              <p className="mt-5 text-base leading-relaxed text-brand-ink/80">{data.whoWeAre.body}</p>
              <p className="mt-5 text-base leading-relaxed text-brand-ink/80">{data.whoWeAre.programsStatement}</p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-4xl bg-brand-primary p-8 text-white shadow-lift sm:p-10">
                <Quote className="h-10 w-10 text-brand-yellow" aria-hidden="true" />
                <p className="eyebrow mt-4 text-brand-yellow">{data.whoWeAre.missionLabel}</p>
                <p className="mt-3 text-xl font-bold leading-relaxed sm:text-2xl">“{data.whoWeAre.mission}”</p>
              </div>
            </div>
          </div>

          {/* 5 team-approach values */}
          <div className="mt-16 rounded-4xl bg-brand-light-blue/70 p-6 sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="Our Values in Action"
              headline={data.whoWeAre.valuesHeading}
              subheadline={data.whoWeAre.valuesIntro}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {data.whoWeAre.values.map((value, i) => (
                <div key={value.title} className="card-base p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-yellow text-sm font-extrabold text-brand-primary">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-brand-primary">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Person-centred planning */}
          <div className="mt-12 grid items-center gap-8 rounded-4xl border border-brand-primary/10 bg-brand-pale-yellow/60 p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="text-2xl font-extrabold text-brand-primary">{data.whoWeAre.personCentred.heading}</h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-sm leading-relaxed text-brand-ink/85 sm:text-base">{data.whoWeAre.personCentred.body}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {['Each person has the opportunity for growth', 'Each person shall have a voice and be heard', 'Each person has the right to needed supports', 'Each person shall be supported in family & community'].map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm font-semibold text-brand-primary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section id="our-history" className="scroll-mt-24 bg-brand-light-blue/60 section-pad">
        <div className="container-page">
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

      {/* Locations */}
      <section className="bg-white section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow={data.locations.eyebrow}
            headline={data.locations.headline}
            subheadline={data.locations.subheadline}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div role="group" aria-label="Select a QCRS location" className="grid max-h-[520px] gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
                {allLocations.map((loc) => {
                  const active = loc.id === selected.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedId(loc.id)}
                      aria-pressed={active}
                      className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                        active
                          ? 'border-brand-primary bg-brand-primary text-white shadow-card'
                          : 'border-brand-primary/15 bg-white text-brand-primary hover:border-brand-primary/40 hover:bg-brand-light-blue/60'
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-extrabold">{loc.name}</span>
                        <span className={`block text-xs ${active ? 'text-white/75' : 'text-brand-ink/60'}`}>{loc.type}</span>
                      </span>
                      <MapPin className={`h-4 w-4 shrink-0 ${active ? 'text-brand-yellow' : 'text-brand-secondary'}`} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div aria-live="polite" className="card-base overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.alt}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-6 sm:p-8">
                  <span className="inline-flex rounded-full bg-brand-yellow px-3 py-1 text-xs font-extrabold text-brand-ink">
                    {selected.type}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold text-brand-primary">{selected.name}</h3>
                  {selected.address && (
                    <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-brand-ink/80">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                      {selected.address}
                    </p>
                  )}
                  {selected.details && (
                    <p className="mt-3 text-sm leading-relaxed text-brand-ink/80">{selected.details}</p>
                  )}
                  <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-primary">
                    <Phone className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
                    <a href={site.contact.phoneHref} className="hover:underline">{site.contact.phone}</a>
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs text-brand-ink/60">{data.locations.photoNote}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
