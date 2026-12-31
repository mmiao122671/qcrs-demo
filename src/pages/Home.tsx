import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Compass, FileText, Handshake, Heart, HeartHandshake, UsersRound } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { ActionLink, IconBubble, SectionHeading } from '../components/UI';
import data from '../data/home.json';
import { t } from '../data/strings';

const valueIconMap = {
  dignity: Heart,
  respect: Handshake,
  inclusion: UsersRound,
  choice: Compass,
  'person-centred': HeartHandshake,
};

function CountUp({ value, active }: { value: string; active: boolean }) {
  const match = value.match(/^([\d,]+)(.*)$/);
  const target = match ? Number(match[1].replace(/,/g, '')) : 0;
  const suffix = match ? match[2] : value;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active || !Number.isFinite(target)) return;
    const duration = 1600;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return <>{current.toLocaleString('en-CA')}{suffix}</>;
}

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play().catch(() => {
      // Autoplay may be blocked by browser settings; controls remain available.
    });
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
      <section className="bg-white section-pad">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={data.welcome.eyebrow} headline={data.welcome.headline} />
              <p className="body-copy mt-5 max-w-[58ch]">{data.welcome.body}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ActionLink to="/about">Learn About QCRS</ActionLink>
                <ActionLink to="/contact" variant="ghost">Talk to Our Team</ActionLink>
              </div>
            </div>
            <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:col-span-7">
              {data.welcome.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="card-base flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lift sm:p-7"
                >
                  <IconBubble name={pillar.icon as 'heart' | 'compass' | 'users' | 'sparkles'} />
                  <h3 className="mt-5 text-[1.3125rem] text-brand-primary">{pillar.title}</h3>
                  <p className="mt-3 text-base leading-[1.7] text-brand-ink/75">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured programs */}
      <section className="bg-brand-light-blue section-pad">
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
                <div className="relative overflow-hidden bg-brand-primary/10">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    width={1600}
                    height={900}
                    className="aspect-[16/9] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-brand-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-ink">
                    {item.kicker}
                  </span>
                </div>
                <div className="p-7 sm:p-8">
                  <h3 className="text-[1.3125rem] text-brand-primary">{item.title}</h3>
                  <p className="mt-3 max-w-[58ch] text-base leading-[1.75] text-brand-ink/75">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-bold text-brand-primary group-hover:underline">
                    {t('learnMore')} <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-pale-yellow section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow={data.values.eyebrow}
            headline={data.values.headline}
            subheadline={data.values.subheadline}
            align="center"
          />
          <div className="mt-11 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {data.values.items.map((value) => {
              const Icon = valueIconMap[value.icon as keyof typeof valueIconMap];
              return (
                <div
                  key={value.title}
                  className="card-base flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lift sm:p-7 lg:p-6"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-brand-primary">
                    <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl text-brand-primary">{value.title}</h3>
                  <p className="mt-3 text-base leading-[1.7] text-brand-ink/75">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* People at the Centre */}
      <section id="people-at-the-centre" className="scroll-mt-24 bg-white section-pad">
        <div className="container-page">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={data.stories.eyebrow} headline={data.stories.headline} />
              <p className="body-copy mt-5 max-w-[55ch]">{data.stories.body}</p>
              <ul className="mt-6 grid gap-3" aria-label="Our person-centred approach">
                {data.stories.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-base font-semibold text-brand-ink/85">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ActionLink to={data.stories.cta.to}>{data.stories.cta.label}</ActionLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="eyebrow mb-4 text-brand-primary">
                {data.stories.galleryIntro}
              </p>
              <div className="overflow-hidden rounded-3xl bg-brand-light-blue shadow-card ring-1 ring-brand-primary/10">
                <video
                  ref={videoRef}
                  src={data.stories.video.src}
                  poster={data.stories.video.poster}
                  aria-label={data.stories.video.alt}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  className="aspect-[4/3] w-full bg-brand-ink object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your support in action */}
      <section className="bg-brand-light-blue section-pad">
        <div className="container-page relative">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[2rem] text-brand-primary sm:text-[2.125rem]">
              {data.supportInAction.headline}
            </h2>
            <Link
              to={data.supportInAction.cta.to}
              className="btn-primary shrink-0 self-start sm:self-auto"
            >
              {data.supportInAction.cta.label}
            </Link>
          </div>

          <div ref={statsRef} className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {data.supportInAction.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col items-center text-center">
                <span className="inline-flex h-24 w-24 items-center justify-center rounded-full border border-brand-primary/10 bg-white shadow-sm">
                  {stat.icon === 'members' && (
                    <UsersRound className="h-11 w-11 text-brand-green" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {stat.icon === 'communities' && (
                    <Handshake className="h-11 w-11 text-brand-primary" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {stat.icon === 'hours' && (
                    <Clock className="h-11 w-11 text-brand-primary" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {stat.icon === 'employment' && (
                    <span className="relative inline-flex h-11 w-11 items-center justify-center text-brand-green" aria-hidden="true">
                      <FileText className="absolute right-0 top-0 h-8 w-8" strokeWidth={1.8} />
                      <Handshake className="absolute bottom-0 left-0 h-7 w-7" strokeWidth={1.8} />
                    </span>
                  )}
                </span>
                <p className="mt-5 font-display text-[2.75rem] font-extrabold leading-none tracking-tight text-brand-ink [font-variant-numeric:tabular-nums]">
                  <CountUp value={stat.value} active={statsVisible} />
                </p>
                <p className="mt-3 max-w-[15rem] text-base font-semibold leading-snug text-brand-ink">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

      
        </div>
      </section>
    </>
  );
}
