import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { t } from '../data/strings';

type HeroAction = { label: string; to?: string; url?: string };
type Slide = { image: string; alt: string; position?: string };

type HeroProps = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  image?: string;
  alt?: string;
  position?: string;
  slides?: Slide[];
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
  compact?: boolean;
};

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function ActionButton({ action, primary }: { action: HeroAction; primary: boolean }) {
  const cls = primary ? 'btn-primary' : 'btn-secondary';
  const inner = (
    <>
      {action.label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </>
  );
  if (action.url) {
    return (
      <a href={action.url} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return <Link to={action.to || '/'} className={cls}>{inner}</Link>;
}

export default function Hero({
  eyebrow,
  headline,
  subheadline,
  image,
  alt = '',
  position = 'center',
  slides,
  primaryCta,
  secondaryCta,
  compact = false,
}: HeroProps) {
  const activeSlides = slides && slides.length > 0 ? slides : image ? [{ image, alt, position }] : [];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!prefersReducedMotion());

  useEffect(() => {
    if (!slides || slides.length < 2 || !playing || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides, playing]);

  return (
    <section
      aria-label={headline}
      className={`relative isolate flex items-center overflow-hidden bg-brand-primary ${
        compact ? 'min-h-[420px] sm:min-h-[480px]' : 'min-h-[540px] sm:min-h-[600px] lg:min-h-[660px]'
      }`}
    >
      <div className="absolute inset-0 -z-20">
        {activeSlides.map((slide, i) => (
          <img
            key={slide.image}
            src={slide.image}
            alt={i === index ? slide.alt : ''}
            aria-hidden={i !== index}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ objectPosition: slide.position || 'center' }}
          />
        ))}
      </div>
      <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

      {/* Decorative accent inspired by the QCRS sun */}
      <div className="pointer-events-none absolute right-8 top-10 hidden h-28 w-28 rounded-full border-2 border-brand-yellow/25 lg:block" aria-hidden="true" />
      <div className="pointer-events-none absolute right-16 top-18 hidden h-2 w-2 rounded-full bg-brand-yellow/60 lg:block" aria-hidden="true" />

      <div className={`container-page relative z-10 ${compact ? 'py-16 sm:py-20' : 'py-20 sm:py-24 lg:py-28'}`}>
        <div className="max-w-2xl animate-fadeUp">
          <p className="eyebrow text-brand-yellow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.65rem]">
            {headline}
          </h1>
          <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-white/90 sm:text-lg">
            {subheadline}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              {primaryCta && <ActionButton action={primaryCta} primary />}
              {secondaryCta && <ActionButton action={secondaryCta} primary={false} />}
            </div>
          )}
        </div>
      </div>

      {slides && slides.length > 1 && (
        <div className="container-page absolute bottom-6 left-0 right-0 z-20 flex items-center justify-between">
          <div className="flex items-center gap-2" role="group" aria-label="Slideshow controls">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t('slide')} ${i + 1} ${t('of')} ${slides.length}`}
                aria-current={i === index ? 'true' : undefined}
                className={`h-3 rounded-full transition-all duration-300 ${
                  i === index ? 'w-9 bg-brand-yellow' : 'w-3 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? t('pauseSlideshow') : t('playSlideshow')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30"
          >
            {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      )}
    </section>
  );
}
