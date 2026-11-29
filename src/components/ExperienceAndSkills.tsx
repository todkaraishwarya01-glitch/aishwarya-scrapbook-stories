import { Award, CalendarCheck, Flame, Users } from "lucide-react";
import { EXPERIENCES, SKILLS } from "@/data/portfolio";

const EXPERIENCE_ICONS = [Users, Award, CalendarCheck, Flame];

export function ExperienceAndSkills() {
  return (
    <>
      {/* SECTION 3: EXPERIENCE */}
      <section id="experience" className="border-y border-foreground/15 bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Where I&apos;ve Been Involved
              </p>
              <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                MORE THAN JUST PARTICIPATING<span className="text-primary">.</span>
              </h2>
            </div>
            <span className="font-hand text-2xl text-muted-foreground">
              stepped up, organised, learned
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {EXPERIENCES.map((exp, idx) => {
              const Icon = EXPERIENCE_ICONS[idx % EXPERIENCE_ICONS.length] ?? Users;
              return (
                <article
                  key={exp.id}
                  className="group flex flex-col overflow-hidden border-2 border-foreground/15 bg-background transition-all duration-300 hover:-translate-y-1 hover:border-primary"
                >
                  <div className="relative h-52 overflow-hidden border-b border-foreground/15">
                    <img
                      src={exp.image}
                      alt={exp.imageAlt}
                      loading="lazy"
                      width={1280}
                      height={896}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-foreground">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {exp.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                      {exp.organisation}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-extrabold text-foreground">
                      {exp.title}
                    </h3>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/85">
                      {exp.points.map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-primary" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="font-hand mt-auto pt-5 text-xl text-primary">
                      &ldquo;{exp.note}&rdquo;
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: SKILLS */}
      <section id="skills" className="paper-grid py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                What I Bring to the Table
              </p>
              <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                THINGS I DO BEST<span className="text-primary">.</span>
              </h2>
            </div>
            <span className="font-hand text-2xl text-foreground/80">
              people, plans &amp; calm under pressure
            </span>
          </div>

          {/* Featured core strengths: Event Planning & Operations */}
          <div className="mb-6 grid gap-6 md:grid-cols-2">
            {SKILLS.filter((s) => s.featured).map((skill) => (
              <div
                key={skill.name}
                className="relative overflow-hidden border-2 border-foreground bg-ink p-7 text-ink-foreground transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="inline-block bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-primary-foreground">
                  Core Strength
                </span>
                <h3 className="font-display mt-4 text-2xl font-extrabold sm:text-3xl">
                  {skill.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-foreground/80 sm:text-base">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Remaining 9 organisational & interpersonal skills */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.filter((s) => !s.featured).map((skill) => (
              <div
                key={skill.name}
                className="group border border-foreground/20 bg-paper p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary"
              >
                <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}