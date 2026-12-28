import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import site from '../data/site.json';
import { t } from '../data/strings';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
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
      <div className="container-page flex h-[76px] items-center justify-between gap-4 lg:h-[88px]">
        <Link to="/" className="flex shrink-0 items-center rounded-lg" aria-label={`${site.name} — Home`}>
          <img
            src={site.logo}
            alt={site.name}
            className="h-11 w-auto sm:h-12 lg:h-14"
            width={340}
            height={58}
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
          {site.navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors ${
                  isActive ? 'bg-brand-light-blue text-brand-primary' : 'text-brand-primary/90 hover:bg-brand-light-blue/70 hover:text-brand-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to={site.donate.to} className="btn-primary hidden min-h-[44px] px-6 sm:inline-flex">
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            {t('donate')}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t('closeMenu') : t('openMenu')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-primary transition-colors hover:bg-brand-light-blue xl:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className="border-t border-brand-primary/10 bg-white shadow-lift xl:hidden">
          <nav aria-label="Mobile navigation" className="container-page py-5">
            <div className="mb-4 flex items-center justify-between border-b border-brand-primary/10 pb-4">
              <img src={site.logo} alt={site.name} className="h-11 w-auto" />
            </div>
            <ul className="space-y-1">
              {site.navigation.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[48px] items-center rounded-2xl px-4 text-base font-semibold text-brand-primary ${
                        isActive ? 'bg-brand-light-blue' : 'hover:bg-brand-light-blue/70'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to={site.donate.to} className="btn-primary mt-4 w-full">
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              {t('donate')}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
