import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { SectionHeading } from '../components/UI';
import data from '../data/legal.json';

const privacy = data.privacy;

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy" description={privacy.hero.subheadline} image={privacy.hero.image} path="/privacy" />
      <Hero
        eyebrow={privacy.hero.eyebrow}
        headline={privacy.hero.headline}
        subheadline={privacy.hero.subheadline}
        image={privacy.hero.image}
        alt={privacy.hero.alt}
        compact
      />
      <article className="bg-white section-pad">
        <div className="container-page max-w-4xl">
          <p className="text-sm font-semibold text-brand-secondary">{privacy.updated}</p>
          <div className="mt-8 space-y-8">
            {privacy.sections.map((section, i) => (
              <section key={section.title} className="border-b border-brand-primary/10 pb-8 last:border-0">
                <h2 className="flex items-baseline gap-3 text-xl font-extrabold text-brand-primary sm:text-2xl">
                  <span className="text-sm font-extrabold text-brand-secondary">0{i + 1}</span>
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-ink/80 sm:text-base">{section.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-8 rounded-3xl bg-brand-light-blue/70 p-6">
            <SectionHeading eyebrow="Related" headline="Accessibility" />
            <p className="mt-2 text-sm text-brand-ink/80">Read our commitment to WCAG 2.2 AA accessibility.</p>
            <Link to="/accessibility" className="btn-outline mt-4">Read Accessibility Statement</Link>
          </div>
        </div>
      </article>
    </>
  );
}
