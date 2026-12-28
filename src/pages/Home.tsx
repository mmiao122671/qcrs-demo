import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { ActionLink, DecorativeSun, IconBubble, SectionHeading } from '../components/UI';
import data from '../data/home.json';
import { t } from '../data/strings';

export default function Home() {
  return (
    <>
      <SEO title="A Place to Belong. A Community to Grow." />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        slides={data.hero.slides}
        primaryCta={data.hero.primaryCta}
        secondaryCta={data.hero.secondaryCta}
      />

      {/* Welcome & 4 pillars */}
      <section className="relative overflow-hidden bg-white section-pad">
        <DecorativeSun className="pointer-events-none absolute -right-14 -top-10 h-56 w-56 opacity-70" />
        <div className="container-page relative">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={data.welcome.eyebrow} headline={data.welcome.headline} />
              <p className="mt-5 text-base leading-relaxed text-brand-ink/80">{data.welcome.body}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ActionLink to="/about">Learn About QCRS</ActionLink>
                <ActionLink to="/contact" variant="ghost">Talk to Our Team</ActionLink>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {data.welcome.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="card-base flex flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lift"
                >
                  <IconBubble name={pillar.icon as 'heart' | 'compass' | 'users' | 'sparkles'} />
                  <h3 className="mt-4 text-base font-extrabold text-brand-primary">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured programs */}
      <section className="bg-brand-light-blue/70 section-pad">
        <div className="container-page">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={data.featuredPrograms.eyebrow}
              headline={data.featuredPrograms.headline}
              subheadline={data.featuredPrograms.subheadline}
            />
            <ActionLink to="/programs" variant="outline" className="shrink-0 self-start md:self-auto">
              {data.featuredPrograms.viewAllLabel}
            </ActionLink>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-2">
            {data.featuredPrograms.items.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group card-base overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-brand-yellow px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-ink">
                    {item.kicker}
                  </span>
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-extrabold text-brand-primary">{item.title}</h3>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light-blue text-brand-primary transition group-hover:bg-brand-yellow group-hover:text-brand-ink">
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink/80">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand-primary group-hover:underline">
                    {t('learnMore')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden bg-brand-pale-yellow/60 section-pad">
        <div className="sun-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow={data.values.eyebrow}
            headline={data.values.headline}
            subheadline={data.values.subheadline}
            align="center"
          />
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {data.values.items.map((value, i) => (
              <div key={value.title} className="card-base flex flex-col p-6 text-center">
                <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-sm font-extrabold text-brand-primary">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-base font-extrabold text-brand-primary">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* People at the Centre */}
      <section id="people-at-the-centre" className="scroll-mt-24 bg-white section-pad">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={data.stories.eyebrow} headline={data.stories.headline} />
              <p className="mt-5 text-base leading-relaxed text-brand-ink/80">{data.stories.body}</p>
              <div className="mt-6 rounded-2xl border-l-4 border-brand-yellow bg-brand-light-blue/60 p-5">
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-ink/85">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>{data.stories.consentNote}</span>
                </p>
              </div>
              <div className="mt-7">
                <ActionLink to={data.stories.cta.to}>{data.stories.cta.label}</ActionLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="mb-4 text-xs font-extrabold uppercase tracking-widest text-brand-secondary">
                {data.stories.galleryIntro}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {data.stories.gallery.map((photo, i) => (
                  <figure
                    key={photo.image}
                    className={`overflow-hidden rounded-3xl bg-brand-light-blue shadow-card ${i === 0 ? 'col-span-2 aspect-[16/7]' : 'aspect-[4/3]'}`}
                  >
                    <img src={photo.image} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-brand-primary section-pad">
        <DecorativeSun className="pointer-events-none absolute -bottom-16 -right-10 h-72 w-72 opacity-25" />
        <div className="container-page relative flex flex-col items-center text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow text-brand-primary">
            <HeartHandshake className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="eyebrow mt-5 text-brand-yellow">{data.closingCta.eyebrow}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">{data.closingCta.headline}</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">{data.closingCta.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ActionLink to={data.closingCta.primary.to}>{data.closingCta.primary.label}</ActionLink>
            <ActionLink to={data.closingCta.secondary.to} variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-brand-primary">
              {data.closingCta.secondary.label}
            </ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
