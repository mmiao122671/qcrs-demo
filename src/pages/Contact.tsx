import { ArrowUpRight, Clock, Mail, MapPin, Phone, Printer } from 'lucide-react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';
import { SectionHeading } from '../components/UI';
import data from '../data/contact.json';
import site from '../data/site.json';
import { t } from '../data/strings';

export default function Contact() {
  return (
    <>
      <SEO title="Contact Us" description={data.hero.subheadline} image={data.hero.image} path="/contact" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        compact
      />

      <section className="bg-white section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={data.details.eyebrow} headline={data.details.headline} />
            <div className="mt-7 space-y-5 rounded-3xl bg-brand-light-blue/70 p-6 sm:p-7">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">{data.details.officeLabel}</h3>
                <p className="mt-1 text-base font-extrabold text-brand-ink">{site.name}</p>
              </div>
              <p className="flex items-start gap-3 text-sm text-brand-ink/85">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-secondary" aria-hidden="true" />
                <span>{site.contact.addressLine1}<br />{site.contact.addressLine2}</span>
              </p>
              <p className="flex items-center gap-3 text-sm text-brand-ink/85">
                <Phone className="h-5 w-5 shrink-0 text-brand-secondary" aria-hidden="true" />
                <a href={site.contact.phoneHref} className="font-semibold hover:text-brand-primary hover:underline">{site.contact.phone}</a>
              </p>
              <p className="flex items-center gap-3 text-sm text-brand-ink/85">
                <Printer className="h-5 w-5 shrink-0 text-brand-secondary" aria-hidden="true" />
                <span>Fax {site.contact.fax}</span>
              </p>
              <p className="flex items-center gap-3 text-sm text-brand-ink/85">
                <Mail className="h-5 w-5 shrink-0 text-brand-secondary" aria-hidden="true" />
                <a href={site.contact.emailHref} className="font-semibold hover:text-brand-primary hover:underline">{site.contact.email}</a>
              </p>
              <div className="border-t border-brand-primary/15 pt-4">
                <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-brand-primary">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {data.details.hoursLabel}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-brand-ink/85">{data.details.hours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow={data.form.eyebrow}
              headline={data.form.headline}
              subheadline={data.form.subheadline}
            />
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-brand-light-blue/60 section-pad">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow={data.map.eyebrow} headline={data.map.headline} />
            <a
              href={site.contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline self-start sm:self-auto"
            >
              {t('getDirections')} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8 overflow-hidden rounded-4xl border border-brand-primary/10 bg-white shadow-card">
            <iframe
              title="Map showing QCRS at 39 Maypoint Road, Charlottetown, PE"
              src={data.map.embedUrl}
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />
          </div>
          <p className="mt-4 text-sm font-semibold text-brand-ink/80">
            Plain-text address: {data.map.plainAddress}
          </p>
        </div>
      </section>
    </>
  );
}
