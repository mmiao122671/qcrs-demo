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
    setActive((index) => (index + delta + items.length) % items.length);
  };

  const progress = ((active + 1) / items.length) * 100;

  return (
    <div>
      {/* Chronological direction and progress */}
      <div className="mb-6 flex items-center gap-3 sm:gap-4">
        <span className="shrink-0 text-sm font-bold text-brand-primary">{items[0].year}</span>
        <div className="relative h-1.5 flex-1 rounded-full bg-brand-primary/15" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-brand-yellow transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
          <span
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-brand-primary shadow-sm transition-all duration-300"
            style={{ left: `${progress}%` }}
          />
        </div>
        <span className="shrink-0 text-sm font-bold text-brand-primary">{items[items.length - 1].year}</span>
      </div>

      {/* Master: consistent year nodes without horizontal scrolling */}
      <div role="group" aria-label="QCRS history milestones" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.year + item.title}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={isActive}
              className={`flex min-h-[116px] items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 sm:min-h-[128px] ${
                isActive
                  ? '-translate-y-0.5 border-brand-primary bg-brand-primary text-white shadow-lift'
                  : 'border-brand-primary/15 bg-white/75 text-brand-primary hover:-translate-y-1 hover:border-brand-primary/40 hover:bg-white hover:shadow-card focus-visible:-translate-y-1'
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  isActive
                    ? 'bg-brand-yellow text-brand-primary'
                    : index < active
                      ? 'bg-brand-primary/15 text-brand-primary'
                      : 'bg-brand-primary/5 text-brand-ink/50'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className={`block text-base font-bold sm:text-lg ${isActive ? 'text-white' : 'text-brand-primary'}`}>
                  {item.year}
                </span>
                <span className={`mt-1.5 block text-sm font-semibold leading-snug ${isActive ? 'text-white/85' : 'text-brand-ink/70'}`}>
                  {item.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail: one complete story card */}
      <div aria-live="polite">
        <article key={active} className="card-base mt-8 animate-fadeInFast p-7 sm:p-10 lg:p-12">
          <span className="inline-flex rounded-full bg-brand-yellow px-4 py-1.5 text-sm font-bold text-brand-ink">
            {current.year}
          </span>
          <h3 className="mt-5 text-[1.375rem] text-brand-primary sm:text-[1.75rem]">{current.title}</h3>
          <p className="mt-4 max-w-[70ch] text-[1.0625rem] leading-[1.8] text-brand-ink/80">{current.description}</p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-primary/10 pt-6">
            <span className="text-sm font-semibold text-brand-ink/60">
              {active + 1} / {items.length}
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous milestone"
                className="inline-flex min-h-[48px] min-w-[108px] items-center justify-center gap-2 rounded-full border-2 border-brand-primary px-4 py-2 text-[0.9375rem] font-semibold text-brand-primary transition hover:bg-brand-primary hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next milestone"
                className="inline-flex min-h-[48px] min-w-[108px] items-center justify-center gap-2 rounded-full border-2 border-brand-primary px-4 py-2 text-[0.9375rem] font-semibold text-brand-primary transition hover:bg-brand-primary hover:text-white"
              >
                Next
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
