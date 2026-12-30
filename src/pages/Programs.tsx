import Hero from '../components/Hero';
import SEO from '../components/SEO';
import ProgramCard from '../components/ProgramCard';
import FAQAccordion from '../components/FAQAccordion';
import { ActionLink, SectionHeading } from '../components/UI';
import data from '../data/programs.json';

export default function Programs() {
  return (
    <>
      <SEO title="Programs" description={data.hero.subheadline} image={data.hero.image} path="/programs" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        compact
      />

      {/* 7 alternating program sections */}
      <div>
        {data.programs.map((program, index) => (
          <ProgramCard key={program.id} program={program} index={index} shaded={index % 2 === 1} />
        ))}
      </div>

      {/* Program FAQ */}
      <section className="bg-brand-pale-yellow/50 section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={data.faq.eyebrow} headline={data.faq.headline} />
            <p className="mt-5 text-sm leading-relaxed text-brand-ink/75">
              Still have a question? Our team is happy to talk through the options with you.
            </p>
            <div className="mt-6">
              <ActionLink to="/contact" variant="outline">Contact Us</ActionLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={data.faq.items} />
          </div>
        </div>
      </section>
    </>
  );
}
