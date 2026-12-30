import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const [active, setActive] = useState(0);

  if (items.length === 0) return null;

  const current = items[active] || items[0];
  const go = (delta: number) => {
    setActive((i) => (i + delta + items.length) % items.length);
  };

  const progress = ((active + 1) / items.length) * 100;

  return (
    <div>
      {/* Chronological direction: 1976 ────●──── Today */}
      <div className="mb-5 flex items-center gap-3 sm:gap-4">
        <span className="shrink-0 text-xs font-extrabold uppercase tracking-wider text-brand-secondary">
          {items[0].year}
        </span>
        <div className="relative h-1 flex-1 rounded-full bg-brand-primary/15" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-brand-yellow transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
          <span
            className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-brand-primary shadow-sm transition-all duration-300"
            style={{ left: `${progress}%` }}
          />
        </div>
        <span className="shrink-0 text-xs font-extrabold uppercase tracking-wider text-brand-secondary">
          {items[items.length - 1].year}
        </span>
      </div>

      {/* Master: compact year + short title nodes (no horizontal scroll) */}
      <div role="group" aria-label="QCRS history milestones" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <button
              key={item.year + item.title}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={isActive}
              className={`flex items-center gap-2.5 rounded-2xl border px-3 py-3 text-left transition-all duration-200 ease-out ${
                isActive
                  ? '-translate-y-0.5 border-brand-primary bg-white shadow-lift ring-2 ring-brand-primary/10'
                  : 'border-brand-primary/15 bg-white/60 hover:-translate-y-1 hover:border-brand-primary/40 hover:bg-white hover:shadow-lift focus-visible:-translate-y-1 focus-visible:shadow-lift active:-translate-y-0.5'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                  isActive
                    ? 'bg-brand-yellow text-brand-primary ring-2 ring-brand-yellow/40'
                    : i < active
                      ? 'bg-brand-primary/15 text-brand-primary'
                      : 'bg-brand-primary/5 text-brand-ink/50'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-extrabold uppercase tracking-wider text-brand-secondary">{item.year}</span>
                <span className="block truncate text-xs font-bold text-brand-primary">{item.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail: single story card */}
      <div aria-live="polite">
        <div key={active} className="card-base mt-8 animate-fadeInFast p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-brand-yellow px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-ink">
            {current.year}
          </span>
          <h3 className="mt-5 text-2xl font-extrabold text-brand-primary sm:text-3xl">{current.title}</h3>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-ink/80 sm:text-lg">{current.description}</p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-primary/10 pt-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-ink/55">
              {active + 1} / {items.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous milestone"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-brand-primary px-5 py-2 text-sm font-bold text-brand-primary transition hover:bg-brand-primary hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Previous</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next milestone"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-brand-primary px-5 py-2 text-sm font-bold text-brand-primary transition hover:bg-brand-primary hover:text-white"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
