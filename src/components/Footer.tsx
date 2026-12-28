import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Mail, MapPin, Phone, Printer } from 'lucide-react';
import site from '../data/site.json';
import { t } from '../data/strings';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 border-t-4 border-brand-yellow bg-brand-light-blue text-brand-ink sm:mt-20">
      <div className="container-page section-pad !py-14 sm:!py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block rounded-lg bg-white/70 p-2 -ml-2" aria-label={`${site.name} — Home`}>
              <img src={site.logo} alt={site.name} className="h-14 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-ink/80">
              {site.description}
            </p>
            <p className="mt-4 text-sm font-bold text-brand-primary">{site.tagline}</p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-brand-primary">{t('quickLinks')}</h2>
            <ul className="mt-4 space-y-2.5">
              {site.navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-ink/85 hover:text-brand-primary hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-brand-primary">{t('getInTouch')}</h2>
            <address className="mt-4 space-y-3 not-italic text-sm leading-relaxed text-brand-ink/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <span>{site.contact.addressLine1}<br />{site.contact.addressLine2}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <a href={site.contact.phoneHref} className="hover:text-brand-primary hover:underline">{site.contact.phone}</a>
              </p>
              <p className="flex items-center gap-2.5">
                <Printer className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <span>Fax {site.contact.fax}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <a href={site.contact.emailHref} className="hover:text-brand-primary hover:underline">{site.contact.email}</a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-brand-primary">{t('connectWithUs')}</h2>
            <div className="mt-4 space-y-3">
              <Link to="/donate" className="btn-primary w-full sm:w-auto">
                {t('donate')} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-primary/80">{t('followUs')}</h3>
                <div className="mt-2 flex items-center gap-2">
                  {site.social.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`QCRS on ${s.label} (opens in a new tab)`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-primary shadow-sm transition hover:bg-brand-yellow hover:text-brand-ink"
                    >
                      {s.icon === 'facebook' ? <Facebook className="h-5 w-5" aria-hidden="true" /> : <ArrowUpRight className="h-5 w-5" aria-hidden="true" />}
                    </a>
                  ))}
                </div>
              </div>
              <ul className="space-y-1 pt-2">
                {site.footerLinks.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-ink/85 hover:text-brand-primary hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-brand-primary/15 pt-6 text-xs text-brand-ink/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. {t('allRightsReserved')}</p>
          <p>Charlottetown, Prince Edward Island · Canada</p>
        </div>
      </div>
    </footer>
  );
}
