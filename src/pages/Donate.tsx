import { ArrowUpRight, Heart, HeartHandshake } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { ActionLink, IconBubble, SectionHeading } from '../components/UI';
import data from '../data/donate.json';

export default function Donate() {
  return (
    <>
      <SEO title="Donate" description={data.hero.subheadline} image={data.hero.image} path="/donate" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        primaryCta={data.hero.cta}
        compact
      />

      {/* Impact cards */}
      <section className="bg-white section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow={data.impact.eyebrow}
            headline={data.impact.headline}
            subheadline={data.impact.subheadline}
            align="center"
          />
          <div className="mt-11 grid gap-6 lg:grid-cols-3">
            {data.impact.cards.map((card) => (
              <article key={card.title} className="card-base overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lift">
                <img src={card.image} alt={card.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="p-7">
                  <IconBubble name={card.icon as 'home' | 'sparkles' | 'megaphone'} />
                  <h3 className="mt-4 text-xl font-extrabold text-brand-primary">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to give */}
      <section className="bg-brand-light-blue/70 section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative isolate overflow-hidden rounded-4xl bg-brand-primary p-8 text-white shadow-lift ring-1 ring-white/10 sm:p-10">
              <img
                src={data.giving.canadaHelpsImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center] opacity-50"
              />
              <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
              <div className="relative max-w-lg">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-brand-primary shadow-soft">
                  <Heart className="h-7 w-7 fill-current" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">{data.giving.canadaHelpsTitle}</h2>
                <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">{data.giving.canadaHelpsBody}</p>
                <a href={data.giving.canadaHelpsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
                  {data.giving.canadaHelpsLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-5 text-xs text-white/75">
                  {data.giving.registrationLabel}: {data.giving.registrationNumber}
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={data.giving.eyebrow} headline={data.giving.headline} />
            <div className="mt-6 space-y-4">
              {data.giving.ways.map((way) => (
                <div key={way.title} className="card-base p-5">
                  <h3 className="text-base font-extrabold text-brand-primary">{way.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-ink/80">{way.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing thank-you */}
      <section className="relative overflow-hidden bg-brand-pale-yellow/70 section-pad">
        <div className="container-page flex flex-col items-center text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow text-brand-primary">
            <HeartHandshake className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="eyebrow mt-4 text-brand-secondary">{data.closing.eyebrow}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold text-brand-primary sm:text-4xl">{data.closing.headline}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-ink/80">{data.closing.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ActionLink url={data.closing.primary.url}>
              {data.closing.primary.label}
            </ActionLink>
            <ActionLink to={data.closing.secondary.to} variant="outline">{data.closing.secondary.label}</ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
