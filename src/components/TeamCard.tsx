import { Mail, Phone } from 'lucide-react';

export type TeamMember = {
  name: string;
  role: string;
  phone?: string;
  phoneHref?: string;
  email?: string;
  emailHref?: string;
  viaMainOffice?: boolean;
  photo?: string;
};

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

const palette = [
  'from-[#F0F5FF] to-[#D9E8FA] text-[#0866A9]',
  'from-[#FFFBE5] to-[#FDECA3] text-[#0866A9]',
  'from-[#E2F3FA] to-[#C7E8F6] text-[#0866A9]',
];

export default function TeamCard({ member, index = 0 }: { member: TeamMember; index?: number }) {
  const tone = palette[index % palette.length];

  return (
    <article className="card-base flex h-full flex-col items-center p-6 text-center transition duration-200 hover:-translate-y-1 hover:shadow-lift sm:p-7">
      {member.photo ? (
        <img
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          loading="lazy"
          className="aspect-square w-28 rounded-full object-cover object-top ring-4 ring-brand-yellow/50 sm:w-32"
        />
      ) : (
        <div
          aria-label={`Portrait placeholder for ${member.name}`}
          role="img"
          className={`flex aspect-square w-28 items-center justify-center rounded-full bg-gradient-to-br ${tone} text-2xl font-extrabold ring-4 ring-brand-yellow/50 sm:w-32`}
        >
          {initials(member.name)}
        </div>
      )}
      <h3 className="mt-5 text-lg font-extrabold text-brand-primary">{member.name}</h3>
      <p className="mt-1 text-sm font-semibold text-brand-secondary">{member.role}</p>

      {(member.phone || member.email) && (
        <div className="mt-4 w-full space-y-1.5 border-t border-brand-primary/10 pt-4 text-xs font-semibold">
          {member.phone && (
            <p>
              <a
                href={member.phoneHref || `tel:${member.phone}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-brand-ink/85 hover:text-brand-primary hover:underline"
                aria-label={`Call ${member.name} at ${member.phone}`}
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {member.phone}
              </a>
            </p>
          )}
          {member.email && (
            <p>
              <a
                href={member.emailHref || `mailto:${member.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 break-all text-brand-ink/85 hover:text-brand-primary hover:underline"
                aria-label={`Email ${member.name} at ${member.email}`}
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {member.email}
              </a>
            </p>
          )}
          {member.viaMainOffice && (
            <p className="text-brand-ink/60">Contact via main office</p>
          )}
        </div>
      )}
    </article>
  );
}
