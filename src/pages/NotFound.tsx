import { Home } from 'lucide-react';
import SEO from '../components/SEO';
import { ActionLink } from '../components/UI';
import { t } from '../data/strings';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <section className="bg-brand-light-blue/60 section-pad">
        <div className="container-page mx-auto max-w-xl text-center">
          <p className="eyebrow text-brand-secondary">404</p>
          <h1 className="mt-3 text-4xl font-extrabold text-brand-primary">{t('pageNotFoundTitle')}</h1>
          <p className="mt-4 text-base text-brand-ink/80">{t('pageNotFoundBody')}</p>
          <div className="mt-8">
            <ActionLink to="/"><Home className="h-4 w-4" aria-hidden="true" />{t('backHome')}</ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
