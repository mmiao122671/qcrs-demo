import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Lock, Send } from 'lucide-react';
import contact from '../data/contact.json';
import { t } from '../data/strings';

type Fields = {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
  website: string; // honeypot
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9\s()+\-.]{7,25}$/;

export default function ContactForm() {
  const [params] = useSearchParams();
  const [fields, setFields] = useState<Fields>({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const loadedAt = useRef(Date.now());
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;
  const turnstileWidget = useRef<HTMLDivElement>(null);
  const turnstileToken = useRef<string>('');

  useEffect(() => {
    const inquiry = params.get('inquiry');
    const program = params.get('program');
    if (inquiry || program) {
      setFields((prev) => ({
        ...prev,
        inquiryType: inquiry || prev.inquiryType,
        message: program ? `I would like to learn more about the ${program}.` : prev.message,
      }));
    }
  }, [params]);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileWidget.current) return;
    type TurnstileAPI = { render: (el: HTMLElement, opts: Record<string, unknown>) => string };
    const w = window as unknown as { turnstile?: TurnstileAPI };
    if (!w.turnstile) return;
    const id = w.turnstile.render(turnstileWidget.current, {
      sitekey: turnstileSiteKey,
      callback: (token: string) => { turnstileToken.current = token; },
      'expired-callback': () => { turnstileToken.current = ''; },
    });
    return () => {
      const reset = (w.turnstile as unknown as { remove?: (id: string) => void }).remove;
      if (reset) reset(id);
    };
  }, [turnstileSiteKey, status]);

  const update = (key: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (fields.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!EMAIL_RE.test(fields.email.trim())) e.email = 'Please enter a valid email address.';
    if (fields.phone.trim() && !PHONE_RE.test(fields.phone.trim())) e.phone = 'Please enter a valid phone number.';
    if (!fields.inquiryType) e.inquiryType = 'Please choose an inquiry type.';
    if (fields.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.';
    return e;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('idle');
    setServerError('');
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields,
          formLoadedAt: loadedAt.current,
          turnstileToken: turnstileToken.current,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus('error');
        setServerError(data.error || 'Please try again or call our office.');
        return;
      }
      setStatus('success');
      setFields({ name: '', email: '', phone: '', inquiryType: '', message: '', website: '' });
    } catch {
      setStatus('error');
      setServerError('Network error. Please try again or call our office.');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className="card-base p-8 text-center sm:p-12">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow text-brand-primary">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-extrabold text-brand-primary">{contact.form.successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-ink/80">{contact.form.successBody}</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-7">
          Send another message
        </button>
      </div>
    );
  }

  const inputClass = (hasError?: string) =>
    `block w-full min-h-[48px] rounded-2xl border bg-white px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink/40 transition ${
      hasError ? 'border-red-600' : 'border-brand-primary/20 hover:border-brand-primary/40'
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="card-base p-6 sm:p-8 lg:p-10">
      {status === 'error' && (
        <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">{contact.form.errorTitle}</p>
            <p className="mt-1">{contact.form.errorBody}</p>
            {serverError && <p className="mt-1 text-xs opacity-80">Details: {serverError}</p>}
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-bold text-brand-primary">
            Name <span className="text-brand-secondary">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={fields.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClass(errors.name)}
            placeholder="Your full name"
          />
          {errors.name && <p id="contact-name-error" className="mt-1.5 text-xs font-semibold text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-bold text-brand-primary">
            Email <span className="text-brand-secondary">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClass(errors.email)}
            placeholder="you@example.com"
          />
          {errors.email && <p id="contact-email-error" className="mt-1.5 text-xs font-semibold text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-bold text-brand-primary">
            Phone <span className="font-normal text-brand-ink/60">({t('optional')})</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className={inputClass(errors.phone)}
            placeholder="902-555-0100"
          />
          {errors.phone && <p id="contact-phone-error" className="mt-1.5 text-xs font-semibold text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="contact-inquiry" className="mb-1.5 block text-sm font-bold text-brand-primary">
            Inquiry Type <span className="text-brand-secondary">*</span>
          </label>
          <select
            id="contact-inquiry"
            name="inquiryType"
            required
            value={fields.inquiryType}
            onChange={(e) => update('inquiryType', e.target.value)}
            aria-invalid={!!errors.inquiryType}
            aria-describedby={errors.inquiryType ? 'contact-inquiry-error' : undefined}
            className={inputClass(errors.inquiryType)}
          >
            <option value="">Select a topic</option>
            {contact.details.inquiryTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.inquiryType && <p id="contact-inquiry-error" className="mt-1.5 text-xs font-semibold text-red-700">{errors.inquiryType}</p>}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-bold text-brand-primary">
          Message <span className="text-brand-secondary">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={fields.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : 'contact-privacy-notice'}
          className={`${inputClass(errors.message)} resize-y`}
          placeholder="How can we help?"
        />
        {errors.message && <p id="contact-message-error" className="mt-1.5 text-xs font-semibold text-red-700">{errors.message}</p>}
      </div>

      {/* Honeypot: hidden from humans and assistive tech */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(e) => update('website', e.target.value)}
        />
      </div>

      {turnstileSiteKey && <div ref={turnstileWidget} className="mt-5" />}

      <p id="contact-privacy-notice" className="mt-5 flex items-start gap-2 rounded-2xl bg-brand-light-blue/70 p-4 text-xs leading-relaxed text-brand-ink/80">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
        <span>{contact.form.privacyNotice}</span>
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === 'sending' ? 'Sending…' : t('sendMessage')}
        </button>
        <p className="text-xs font-semibold text-brand-ink/60"><span className="text-brand-secondary">*</span> Required fields</p>
      </div>
    </form>
  );
}
