import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Menu, X } from 'lucide-react';
import site from '../data/site.json';
import { t } from '../data/strings';

const desktopNavClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-[13px] font-semibold transition-colors xl:px-3 xl:text-sm ${
    isActive
      ? 'bg-brand-light-blue text-brand-primary'
      : 'text-brand-ink/80 hover:bg-brand-light-blue hover:text-brand-primary'
  }`;

const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-[48px] items-center rounded-xl px-4 text-base font-semibold transition-colors ${
    isActive
      ? 'bg-brand-light-blue text-brand-primary'
      : 'text-brand-ink/85 hover:bg-brand-light-blue hover:text-brand-primary'
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setSubmenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-primary/10 bg-white/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-brand-yellow focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-brand-ink"
      >
        {t('skipToContent')}
      </a>
      <div className="container-page flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
        <Link to="/" className="flex shrink-0 items-center rounded-lg" aria-label={`${site.name} — Home`}>
          <img
            src={site.logo}
            alt={site.name}
            className="h-10 w-auto sm:h-11 lg:h-12"
            width={540}
            height={120}
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {site.navigation.map((item) =>
            item.to === '/programs' ? (
              <div key={item.to} className="group relative">
                <NavLink to={item.to} className={desktopNavClass}>
                  {item.label}
                  <ChevronDown
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                    aria-hidden="true"
                  />
                </NavLink>
                <div className="invisible absolute left-0 top-full w-64 translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="rounded-2xl border border-brand-primary/10 bg-white p-2 shadow-lift">
                    <p className="px-3 pb-2 pt-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/55">
                      Our Programs
                    </p>
                    {site.programLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-brand-ink/80 transition-colors hover:bg-brand-light-blue hover:text-brand-primary"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={desktopNavClass}>
                {item.label}
              </NavLink>
            )
          )}
          <NavLink to={site.donate.to} className={desktopNavClass}>
            <Heart className="h-4 w-4" aria-hidden="true" />
            {t('donate')}
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? t('closeMenu') : t('openMenu')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-primary transition-colors hover:bg-brand-light-blue lg:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-brand-primary/10 bg-white shadow-lift lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="container-page py-4">
            <ul className="space-y-1">
              {site.navigation.map((item) => (
                <li key={item.to}>
                  {item.to === '/programs' ? (
                    <div className="rounded-xl">
                      <div className="flex items-center">
                        <NavLink to={item.to} className={({ isActive }) => `${mobileNavClass({ isActive })} flex-1`}>
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setSubmenuOpen((v) => !v)}
                          aria-expanded={submenuOpen}
                          aria-label={submenuOpen ? 'Hide program links' : 'Show program links'}
                          className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-brand-ink/70 transition-colors hover:bg-brand-light-blue hover:text-brand-primary"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${submenuOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      {submenuOpen && (
                        <div className="ml-4 mt-1 space-y-1 border-l-2 border-brand-light-blue pl-3">
                          {site.programLinks.map((link) => (
                            <Link
                              key={link.to}
                              to={link.to}
                              className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-brand-ink/75 transition-colors hover:bg-brand-light-blue hover:text-brand-primary"
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink to={item.to} end={item.to === '/'} className={mobileNavClass}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <li className="mt-2 border-t border-brand-primary/10 pt-2">
                <NavLink to={site.donate.to} className={mobileNavClass}>
                  <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
                  {t('donate')}
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
