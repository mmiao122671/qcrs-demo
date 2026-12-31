import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { t } from '../data/strings';

type HeroAction = { label: string; to?: string; url?: string };
type Slide = { image: string; alt: string; position?: string; fit?: string };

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
  className?: string;
  headlineClassName?: string;
};

function ActionButton({ action, primary }: { action: HeroAction; primary: boolean }) {
  const cls = `${primary ? 'btn-primary' : 'btn-secondary'} max-[420px]:w-full`;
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
  className = '',
  headlineClassName = '',
}: HeroProps) {
  const activeSlides = slides && slides.length > 0 ? slides : image ? [{ image, alt, position }] : [];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!slides || slides.length < 2 || !playing) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [slides, playing]);

  return (
    <section
      aria-label={headline}
      className={`relative isolate flex items-center overflow-hidden bg-brand-primary ${
        compact ? 'min-h-[420px] sm:min-h-[480px]' : 'min-h-[620px] sm:min-h-[660px] lg:min-h-[700px]'
      } ${className}`}
    >
      <div className="absolute inset-0 -z-20 bg-brand-primary">
        {activeSlides.map((slide, i) => {
          const isActive = i === index;
          const fitContain = slide.fit === 'contain';
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {fitContain && (
                <img
                  src={slide.image}
                  alt=""
                  aria-hidden="true"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-60 blur-2xl lg:block"
                  style={{ objectPosition: slide.position || 'center' }}
                />
              )}
              <img
                src={slide.image}
                alt={isActive ? slide.alt : ''}
                aria-hidden={!isActive}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover ${fitContain ? 'lg:object-contain' : ''}`}
                style={{ objectPosition: slide.position || 'center' }}
              />
            </div>
          );
        })}
      </div>
      <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

      <div className={`container-page relative z-10 ${compact ? 'py-16 sm:py-20' : 'py-20 sm:py-24 lg:py-28'}`}>
        <div className="max-w-2xl animate-fadeUp">
          <p className="eyebrow leading-relaxed text-brand-yellow">{eyebrow}</p>
          <h1 className={`mt-4 max-w-[17ch] whitespace-pre-line text-white ${headlineClassName || (compact ? 'text-[2rem] sm:text-[2.125rem]' : 'text-[2rem] sm:text-[2.75rem] lg:text-5xl')}`}>
            {headline}
          </h1>
          <p className="mt-6 max-w-[58ch] text-[1.0625rem] leading-[1.75] text-white/90 sm:text-lg">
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
        <div className="container-page absolute bottom-4 left-0 right-0 z-20 flex items-center justify-between sm:bottom-6">
          <div className="flex items-center" role="group" aria-label="Slideshow controls">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t('slide')} ${i + 1} ${t('of')} ${slides.length}`}
                aria-current={i === index ? 'true' : undefined}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-brand-yellow' : 'w-2.5 bg-white/65 hover:bg-white'
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? t('pauseSlideshow') : t('playSlideshow')}
            title={playing ? t('pauseSlideshow') : t('playSlideshow')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30"
          >
            {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      )}
    </section>
  );
}
