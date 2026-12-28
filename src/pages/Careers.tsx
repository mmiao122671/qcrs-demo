import { ArrowUpRight, Mail } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import JobCard from '../components/JobCard';
import FAQAccordion from '../components/FAQAccordion';
import { ActionLink, IconBubble, SectionHeading } from '../components/UI';
import data from '../data/careers.json';
import jobsData from '../data/jobs.json';
import type { JobData } from '../components/JobCard';

const openJobs = (jobsData as JobData[]).filter((job) => job.status === 'open');

export default function Careers() {
  return (
    <>
      <SEO title="Careers" description={data.hero.subheadline} image={data.hero.image} path="/careers" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        primaryCta={data.hero.cta}
        compact
      />

      {/* Why work at QCRS */}
      <section className="bg-white section-pad">
        <div className="container-page">
          <SectionHeading eyebrow={data.why.eyebrow} headline={data.why.headline} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.why.items.map((item) => (
              <div key={item.title} className="card-base p-6 transition hover:-translate-y-1 hover:shadow-lift">
                <IconBubble name={item.icon as 'heart' | 'users' | 'book' | 'trending'} />
                <h3 className="mt-5 text-lg font-extrabold text-brand-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role overviews */}
      <section className="bg-brand-light-blue/60 section-pad">
        <div className="container-page">
          <SectionHeading eyebrow={data.roles.eyebrow} headline={data.roles.headline} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {data.roles.items.map((role) => (
              <div key={role.title} className="card-base p-7 sm:p-8">
                <h3 className="text-xl font-extrabold text-brand-primary">{role.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-ink/80">{role.description}</p>
                <div className="mt-5 rounded-2xl bg-brand-pale-yellow/70 p-4 text-sm leading-relaxed text-brand-ink/80">
                  <span className="font-extrabold text-brand-primary">Qualifications: </span>
                  {role.qualifications}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-brand-ink/65">{data.roles.qualificationsNote}</p>
          <div className="mt-8 rounded-3xl bg-white p-6 sm:p-8">
            <h3 className="text-lg font-extrabold text-brand-primary">{data.benefits.headline}</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{data.benefits.body}</p>
          </div>
        </div>
      </section>

      {/* Open positions (jobs.json) */}
      <section className="bg-white section-pad">
        <div className="container-page">
          <SectionHeading
            eyebrow={data.jobs.eyebrow}
            headline={data.jobs.headline}
            subheadline={data.jobs.subheadline}
          />
          <div className="mt-10 space-y-6">
            {openJobs.length > 0 ? (
              openJobs.map((job) => <JobCard key={job.id} job={job} />)
            ) : (
              <div className="card-base p-8 text-center sm:p-12">
                <h3 className="text-xl font-extrabold text-brand-primary">{data.jobs.emptyTitle}</h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-brand-ink/80">{data.jobs.emptyBody}</p>
                <a href={data.jobs.applyEmailHref} className="btn-primary mt-6">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {data.jobs.generalApplyLabel}
                </a>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-brand-pale-yellow/70 p-6 sm:p-8">
            <div>
              <h3 className="text-lg font-extrabold text-brand-primary">Don't see the right role?</h3>
              <p className="mt-1 text-sm text-brand-ink/80">Send a general application to {data.jobs.applyEmail} and we'll keep it on file.</p>
            </div>
            <a href={data.jobs.applyEmailHref} className="btn-outline">
              {data.jobs.generalApplyLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-brand-light-blue/60 section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={data.faq.eyebrow} headline={data.faq.headline} />
            <div className="mt-6">
              <ActionLink to="/contact" variant="outline">Ask Us a Question</ActionLink>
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
