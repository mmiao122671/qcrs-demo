import { ArrowUpRight, Briefcase, Calendar, MapPin, Mail } from 'lucide-react';

export type JobData = {
  id: string;
  title: string;
  status: 'open' | 'closed';
  type: string;
  program: string;
  location: string;
  posted?: string;
  summary: string;
  responsibilities: string[];
  qualifications: string;
  applyEmail: string;
};

export default function JobCard({ job }: { job: JobData }) {
  return (
    <article className="card-base overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-lift">
      <div className="border-b border-brand-primary/10 bg-brand-light-blue/60 px-6 py-5 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-3 py-1 text-xs font-extrabold text-brand-ink">
              <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
              Now Hiring
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-brand-primary">{job.title}</h3>
          </div>
          <a
            href={`mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application – ${job.title}`)}`}
            className="btn-primary !min-h-[46px]"
          >
            Apply Now <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="px-6 py-6 sm:px-8">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-brand-ink/70">
          <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-brand-secondary" aria-hidden="true" />{job.type}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-secondary" aria-hidden="true" />{job.location}</span>
          {job.posted && <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4 text-brand-secondary" aria-hidden="true" />Posted {job.posted}</span>}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-brand-ink/85">{job.summary}</p>
        <h4 className="mt-5 text-xs font-extrabold uppercase tracking-wider text-brand-primary">What you'll do</h4>
        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {job.responsibilities.map((r) => (
            <li key={r} className="text-sm leading-relaxed text-brand-ink/80">• {r}</li>
          ))}
        </ul>
        <div className="mt-5 rounded-2xl bg-brand-pale-yellow/70 p-4 text-sm leading-relaxed text-brand-ink/85">
          <span className="font-extrabold text-brand-primary">Qualifications: </span>
          {job.qualifications}
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-brand-primary/80">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Send your resume to <a href={`mailto:${job.applyEmail}`} className="underline hover:text-brand-secondary">{job.applyEmail}</a>
        </p>
      </div>
    </article>
  );
}
