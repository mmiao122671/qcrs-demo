import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Mail } from 'lucide-react';
import { t } from '../data/strings';

export type ProgramData = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
  features: string[];
  details: string[];
  contact: string;
};

export default function ProgramCard({
  program,
  index,
  shaded = false,
}: {
  program: ProgramData;
  index: number;
  shaded?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const detailsId = `${program.id}-details`;
  const reverse = index % 2 === 1;

  return (
    <article
      id={program.id}
      className={`scroll-mt-24 ${shaded ? 'bg-brand-light-blue/70' : 'bg-white'}`}
    >
      <div className="container-page section-pad !py-14 sm:!py-18 lg:!py-20">
        <div
          className={`card-base p-6 transition-all duration-300 ease-out sm:p-8 lg:p-10 ${
            open
              ? '-translate-y-1 shadow-lift'
              : 'hover:-translate-y-1 hover:shadow-lift focus-within:-translate-y-1 focus-within:shadow-lift active:-translate-y-0.5'
          }`}
        >
          <div className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-4xl bg-brand-light-blue shadow-soft">
              <img
                src={program.image}
                alt={program.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-brand-primary shadow-sm">
                {program.category}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow text-brand-secondary">0{index + 1} · {program.tagline}</p>
            <h3 className="mt-3 text-2xl font-extrabold text-brand-primary sm:text-3xl lg:text-[2.1rem]">
              {program.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-brand-ink/80">{program.description}</p>

            <div className="mt-6">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-primary">Key features</h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {program.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-ink/85">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-primary">
                      <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={detailsId}
                className="btn-primary !min-h-[46px]"
              >
                {open ? t('showLess') : t('learnMore')}
                <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <Link
                to={`/contact?inquiry=Programs%20%26%20services&program=${encodeURIComponent(program.title)}`}
                className="btn-outline !min-h-[46px]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t('contactAboutProgram')}
              </Link>
            </div>

            {open && (
              <div id={detailsId} className="mt-6 animate-fadeIn rounded-3xl border border-brand-primary/10 bg-white p-5 shadow-sm sm:p-6">
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-primary">More about this program</h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-brand-ink/80">
                  {program.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5">
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-brand-primary/10 pt-4 text-xs font-semibold text-brand-primary/80">
                  Program contact: {program.contact}
                </p>
              </div>
            )}
          </div>
          </div>
        </div>
      </div>
    </article>
  );
}
