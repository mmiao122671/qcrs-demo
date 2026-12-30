import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileText, Handshake, ShieldCheck, UsersRound } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { ActionLink, DecorativeSun, IconBubble, SectionHeading } from '../components/UI';
import data from '../data/home.json';
import { t } from '../data/strings';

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
          <div className="grid items-start gap-10 lg:grid-cols-12">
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
              <div className="overflow-hidden rounded-3xl bg-brand-light-blue shadow-card">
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
      <section
        className="relative overflow-hidden section-pad"
        style={{ background: 'linear-gradient(115deg, #F0F5FF 0%, #FDFCF9 42%, #FAF0D4 100%)' }}
      >
        <div className="container-page relative">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#013CA6] sm:text-4xl">
              {data.supportInAction.headline}
            </h2>
            <Link
              to={data.supportInAction.cta.to}
              className="inline-flex min-h-[38px] items-center justify-center self-start rounded-full bg-brand-yellow px-5 py-2 text-xs font-bold text-[#15233A] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffd544] hover:shadow-lift sm:self-auto"
            >
              {data.supportInAction.cta.label}
            </Link>
          </div>

          <div ref={statsRef} className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {data.supportInAction.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col items-center text-center">
                <span className="inline-flex h-24 w-24 items-center justify-center rounded-full border border-brand-primary/10 bg-white shadow-sm">
                  {stat.icon === 'members' && (
                    <UsersRound className="h-11 w-11 text-[#62A93A]" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {stat.icon === 'communities' && (
                    <Handshake className="h-11 w-11 text-[#6BB8E8]" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {stat.icon === 'hours' && (
                    <Clock className="h-11 w-11 text-[#F08C28]" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {stat.icon === 'employment' && (
                    <span className="relative inline-flex h-11 w-11 items-center justify-center text-[#62A93A]" aria-hidden="true">
                      <FileText className="absolute right-0 top-0 h-8 w-8" strokeWidth={1.8} />
                      <Handshake className="absolute bottom-0 left-0 h-7 w-7" strokeWidth={1.8} />
                    </span>
                  )}
                </span>
                <p className="mt-5 text-[2.75rem] font-extrabold leading-none tracking-tight text-[#15233A]">
                  <CountUp value={stat.value} active={statsVisible} />
                </p>
                <p className="mt-3 max-w-[15rem] text-sm font-extrabold leading-snug text-[#15233A]">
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
