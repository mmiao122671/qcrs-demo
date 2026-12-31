import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Heart, Mail, MapPin, Phone, Printer } from 'lucide-react';
import site from '../data/site.json';
import { t } from '../data/strings';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-4 border-brand-yellow bg-brand-primary text-white">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex rounded-2xl bg-white p-3" aria-label={`${site.name} — Home`}>
              <img src={site.logo} alt={site.name} className="h-12 w-auto" width={540} height={120} />
            </Link>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/85">
              {site.description}
            </p>
            <p className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-brand-yellow">{site.tagline}</p>
            <div className="mt-6 flex items-center gap-3">
              {site.social.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`QCRS on ${s.label} (opens in a new tab)`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-ink"
                >
                  {s.icon === 'facebook' ? <Facebook className="h-5 w-5" aria-hidden="true" /> : <ArrowUpRight className="h-5 w-5" aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-brand-yellow">{t('quickLinks')}</h2>
            <ul className="mt-4 space-y-1">
              {site.navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white/85 transition hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-brand-yellow">Support & information</h2>
            <ul className="mt-4 space-y-1">
              <li>
                <Link to={site.donate.to} className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-white hover:underline">
                  <Heart className="h-4 w-4" aria-hidden="true" /> {t('donate')}
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white/85 transition hover:text-white hover:underline">
                  Admissions
                </Link>
              </li>
              {site.footerLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white/85 transition hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-brand-yellow">{t('getInTouch')}</h2>
            <address className="mt-4 space-y-4 not-italic text-sm leading-relaxed text-white/85">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>{site.contact.addressLine1}<br />{site.contact.addressLine2}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <a href={site.contact.phoneHref} className="inline-flex min-h-[44px] items-center hover:text-white hover:underline">{site.contact.phone}</a>
              </p>
              <p className="flex items-center gap-3">
                <Printer className="h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <span>Fax {site.contact.fax}</span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                <a href={site.contact.emailHref} className="break-all hover:text-white hover:underline">{site.contact.email}</a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/20 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. {t('allRightsReserved')}</p>
          <p>Charlottetown, Prince Edward Island · Canada</p>
        </div>
      </div>
    </footer>
  );
}
