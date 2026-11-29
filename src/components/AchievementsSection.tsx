import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function AchievementsSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const cards = el.querySelectorAll(".achievement-card");
          animate(cards, {
            opacity: [0, 1],
            translateY: [36, 0],
            scale: [0.95, 1],
            delay: stagger(95, { start: 150 }),
            duration: 650,
            ease: "outBack",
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
    <section
      id="achievements"
      className="torn-edge-top torn-edge-bottom bg-ink py-20 text-ink-foreground sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal animation="fadeUp" className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Achievements &amp; Highlights
              </p>
              <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl">
                A FEW PROUD MOMENTS<span className="text-primary">.</span>
              </h2>
            </div>
            <span className="font-hand text-2xl text-primary">milestones &amp; stages ✦</span>
          </div>
        </ScrollReveal>

        <div ref={gridRef} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={item.number}
              className={`achievement-card group flex flex-col justify-between border border-ink-foreground/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary ${
                idx === 0 ? "bg-primary text-primary-foreground md:col-span-2 lg:col-span-2" : "bg-ink"
              }`}
              style={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-display text-3xl font-extrabold ${
                    idx === 0 ? "text-primary-foreground/80" : "text-primary"
                  }`}
                >
                  {item.number}
                </span>
                {idx === 0 && <Trophy className="h-6 w-6 text-primary-foreground" />}
              </div>
              <div className="mt-6">
                <h3 className="font-display text-2xl font-extrabold leading-tight">{item.title}</h3>
                <p
                  className={`mt-1.5 text-sm ${
                    idx === 0 ? "text-primary-foreground/90" : "text-ink-foreground/75"
                  }`}
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
