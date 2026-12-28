import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const trackRef = useRef<HTMLOListElement>(null);

  const scroll = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="mb-6 hidden justify-end gap-2 md:flex">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Scroll timeline left"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-primary/20 bg-white text-brand-primary transition hover:bg-brand-yellow"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Scroll timeline right"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-primary/20 bg-white text-brand-primary transition hover:bg-brand-yellow"
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <ol
        ref={trackRef}
        tabIndex={0}
        aria-label="QCRS history timeline. On wide screens, scroll horizontally to view all milestones."
        className="relative space-y-8 border-l-2 border-brand-primary/15 pl-7 md:flex md:snap-x md:snap-mandatory md:gap-6 md:space-y-0 md:overflow-x-auto md:border-l-0 md:pb-6 md:pl-0"
      >
        {items.map((item) => (
          <li key={item.year + item.title} className="relative md:flex md:w-[300px] md:shrink-0 md:snap-start md:flex-col">
            <span
              className="absolute -left-[38px] top-1 inline-flex h-4 w-4 rounded-full border-4 border-white bg-brand-yellow ring-2 ring-brand-primary/30 md:relative md:left-0 md:top-0 md:mb-6 md:h-5 md:w-5"
              aria-hidden="true"
            />
            <div className="md:hidden">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-secondary">{item.year}</span>
            </div>
            <div className="card-base flex h-full flex-col p-5 md:p-6">
              <span className="hidden text-xs font-extrabold uppercase tracking-widest text-brand-secondary md:block">{item.year}</span>
              <h3 className="mt-1 text-lg font-extrabold text-brand-primary md:mt-2">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
