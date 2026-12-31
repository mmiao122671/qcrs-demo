import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Heart,
  Home,
  Megaphone,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { t } from '../data/strings';

export const iconMap = {
  heart: Heart,
  compass: Compass,
  users: Users,
  sparkles: Sparkles,
  book: BookOpen,
  trending: TrendingUp,
  home: Home,
  megaphone: Megaphone,
} as const;

export type IconName = keyof typeof iconMap;

export function SectionHeading({
  eyebrow,
  headline,
  subheadline,
  align = 'left',
  light = false,
}: {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className={`eyebrow ${light ? 'text-brand-yellow' : 'text-brand-secondary'}`}>{eyebrow}</p>
      )}
      <h2 className={`mt-3 text-[1.75rem] leading-[1.2] sm:text-[2.125rem] ${light ? 'text-white' : 'text-brand-primary'}`}>
        {headline}
      </h2>
      {subheadline && (
        <p className={`mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.75] ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-white/85' : 'text-brand-ink/75'}`}>
          {subheadline}
        </p>
      )}
    </div>
  );
}

export function ActionLink({
  to,
  url,
  children,
  variant = 'primary',
  className = '',
}: {
  to?: string;
  url?: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
}) {
  const cls = `${variant === 'primary' ? 'btn-primary' : variant === 'outline' ? 'btn-outline' : 'btn-ghost'} ${className}`.trim();
  const inner = (
    <>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </>
  );
  if (url) {
    return <a href={url} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>;
  }
  return <Link to={to || '/'} className={cls}>{inner}</Link>;
}

export function DecorativeSun({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="60" cy="60" r="26" fill="#F2CB35" fillOpacity="0.3" />
      <circle cx="60" cy="60" r="16" fill="#F2CB35" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="60"
          y1="12"
          x2="60"
          y2="25"
          stroke="#F2CB35"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
    </svg>
  );
}

export function IconBubble({ name, className = '' }: { name: IconName; className?: string }) {
  const Icon = iconMap[name];
  return (
    <span className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-yellow text-brand-primary ${className}`}>
      <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="container-page pt-5 text-xs font-semibold text-brand-primary/70">
      <ol className="flex items-center gap-2">
        <li><Link to="/" className="hover:text-brand-primary hover:underline">{t('backHome')}</Link></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-brand-primary">{current}</li>
      </ol>
    </nav>
  );
}
