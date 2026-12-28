import { CheckCircle2, Mail, Phone } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { SectionHeading } from '../components/UI';
import data from '../data/legal.json';
import site from '../data/site.json';

const accessibility = data.accessibility;

export default function Accessibility() {
  return (
    <>
      <SEO title="Accessibility" description={accessibility.hero.subheadline} image={accessibility.hero.image} path="/accessibility" />
      <Hero
        eyebrow={accessibility.hero.eyebrow}
        headline={accessibility.hero.headline}
        subheadline={accessibility.hero.subheadline}
        image={accessibility.hero.image}
        alt={accessibility.hero.alt}
        compact
      />

      <section className="bg-white section-pad">
        <div className="container-page max-w-4xl">
          <p className="text-base leading-relaxed text-brand-ink/85 sm:text-lg">{accessibility.commitment}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {accessibility.measures.map((measure) => (
              <div key={measure.title} className="card-base p-6">
                <CheckCircle2 className="h-7 w-7 text-brand-secondary" aria-hidden="true" />
                <h2 className="mt-3 text-base font-extrabold text-brand-primary">{measure.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{measure.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-4xl bg-brand-light-blue p-7 sm:p-10">
            <SectionHeading eyebrow="Feedback" headline={accessibility.feedback.title} />
            <p className="mt-3 text-sm leading-relaxed text-brand-ink/80 sm:text-base">{accessibility.feedback.body}</p>
            <p className="mt-5 text-sm font-bold text-brand-primary">{accessibility.feedback.contact}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={site.contact.phoneHref} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" /> {site.contact.phone}
              </a>
              <a href={site.contact.emailHref} className="btn-outline">
                <Mail className="h-4 w-4" aria-hidden="true" /> {site.contact.email}
              </a>
            </div>
          </div>
          <p className="mt-6 text-xs text-brand-ink/60">{accessibility.standardNote}</p>
        </div>
      </section>
    </>
  );
}
