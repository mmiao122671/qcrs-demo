import Hero from '../components/Hero';
import SEO from '../components/SEO';
import TeamCard from '../components/TeamCard';
import { ActionLink, SectionHeading } from '../components/UI';
import data from '../data/team.json';

export default function Team() {
  return (
    <>
      <SEO title="Our Team" description={data.hero.subheadline} image={data.hero.image} path="/team" />
      <Hero
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        subheadline={data.hero.subheadline}
        image={data.hero.image}
        alt={data.hero.alt}
        compact
      />

      <section className="bg-white section-pad">
        <div className="container-page">
          <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-brand-ink/80">{data.intro}</p>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="bg-brand-light-blue/60 section-pad !pt-12">
        <div className="container-page">
          <SectionHeading eyebrow={data.board.eyebrow} headline={data.board.headline} subheadline={data.board.intro} />
          <h3 className="mt-10 text-sm font-extrabold uppercase tracking-widest text-brand-primary">Executive</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.board.executive.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
          <h3 className="mt-12 text-sm font-extrabold uppercase tracking-widest text-brand-primary">Directors</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.board.directors.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i + 4} />
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white section-pad">
        <div className="container-page">
          <SectionHeading eyebrow={data.leadership.eyebrow} headline={data.leadership.headline} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.leadership.members.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Program Management */}
      <section className="bg-brand-light-blue/60 section-pad">
        <div className="container-page">
          <SectionHeading eyebrow={data.programManagement.eyebrow} headline={data.programManagement.headline} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.programManagement.members.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Support Staff */}
      <section className="bg-brand-pale-yellow/60 section-pad">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={data.supportStaff.eyebrow}
                headline={data.supportStaff.headline}
                subheadline={data.supportStaff.intro}
              />
              <div className="mt-7">
                <ActionLink to={data.supportStaff.cta.to}>{data.supportStaff.cta.label}</ActionLink>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {data.supportStaff.roles.map((role) => (
                <div key={role.title} className="card-base p-6">
                  <h3 className="text-base font-extrabold text-brand-primary">{role.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{role.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
