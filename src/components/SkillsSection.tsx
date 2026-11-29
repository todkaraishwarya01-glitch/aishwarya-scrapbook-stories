import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { SKILLS } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function SkillsSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const cards = el.querySelectorAll(".skill-card");
          animate(cards, {
            opacity: [0, 1],
            translateY: [28, 0],
            delay: stagger(75, { start: 200 }),
            duration: 550,
            ease: "outQuad",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="paper-grid border-y border-foreground/15 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal animation="fadeUp" className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                What I Bring to the Table
              </p>
              <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                THINGS I DO BEST<span className="text-primary">.</span>
              </h2>
            </div>
            <span className="font-hand text-2xl text-foreground/80">
              people, plans &amp; play&nbsp;
            </span>
          </div>
        </ScrollReveal>

        {/* Featured core strengths: Event Planning & Operations */}
        <ScrollReveal animation="fadeUp" delay={120} className="mb-6">
          <div className="grid gap-6 md:grid-cols-2">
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
        </ScrollReveal>

        {/* Remaining organisational & interpersonal skills */}
        <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.filter((s) => !s.featured).map((skill, idx) => (
            <div
              key={`${skill.name}-${idx}`}
              className="skill-card group border border-foreground/20 bg-paper p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary"
              style={{ opacity: 0 }}
            >
              {skill.name && (
                <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                  {skill.name}
                </h3>
              )}
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{skill.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
