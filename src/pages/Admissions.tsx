import { CheckCircle2, FileText, Mail, Phone } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import FAQAccordion from '../components/FAQAccordion';
import { ActionLink, SectionHeading } from '../components/UI';
import data from '../data/admissions.json';

export default function Admissions() {
  return (
    <>
      <SEO title="Admissions" description={data.hero.subheadline} image={data.hero.image} path="/admissions" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        compact
      />

      {/* Who we support */}
      <section className="bg-white section-pad">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={data.whoWeSupport.eyebrow} headline={data.whoWeSupport.headline} />
            <p className="mt-5 text-base leading-relaxed text-brand-ink/80">{data.whoWeSupport.body}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-4xl bg-brand-light-blue p-7 sm:p-9">
              <CheckCircle2 className="h-10 w-10 text-brand-primary" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-extrabold text-brand-primary">You don't have to have all the answers</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink/80">
                Reach out with whatever questions you have. We will walk through the options together, at a pace that feels right for you and your family.
              </p>
              <div className="mt-6">
                <ActionLink to="/contact">Start a Conversation</ActionLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-brand-light-blue/60 section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow={data.steps.eyebrow}
            headline={data.steps.headline}
            subheadline={data.steps.subheadline}
          />
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {data.steps.items.map((step) => (
              <li key={step.number} className="card-base flex flex-col p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow text-base font-extrabold text-brand-primary">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-brand-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Documents & Admissions contact */}
      <section className="bg-white section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="card-base p-7 sm:p-9">
              <FileText className="h-9 w-9 text-brand-secondary" aria-hidden="true" />
              <SectionHeading eyebrow={data.documents.eyebrow} headline={data.documents.headline} subheadline={data.documents.subheadline} />
              <ul className="mt-6 space-y-3">
                {data.documents.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-brand-ink/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-brand-pale-yellow/70 p-4 text-xs leading-relaxed text-brand-ink/80">
                {data.documents.note}
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-4xl bg-brand-primary p-7 text-white shadow-lift sm:p-9">
              <div>
                <p className="eyebrow text-brand-yellow">{data.contactCard.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-extrabold">{data.contactCard.headline}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/85">{data.contactCard.body}</p>
                <div className="mt-7 rounded-2xl bg-white/10 p-5">
                  <p className="text-lg font-extrabold text-brand-yellow">{data.contactCard.name}</p>
                  <p className="text-sm text-white/85">{data.contactCard.role}</p>
                  <div className="mt-4 space-y-2 text-sm font-semibold">
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                      <a href={data.contactCard.phoneHref} className="hover:underline">{data.contactCard.phone}</a>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                      <a href={data.contactCard.emailHref} className="hover:underline">{data.contactCard.email}</a>
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-white/75">{data.contactCard.mainOffice}</p>
              </div>
              <div className="mt-7">
                <ActionLink to="/contact" variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-brand-primary">
                  Use Our Contact Form
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-pale-yellow/50 section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={data.faq.eyebrow} headline={data.faq.headline} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={data.faq.items} />
          </div>
        </div>
      </section>
    </>
  );
}
