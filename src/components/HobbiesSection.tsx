import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { ScrollReveal } from "./ScrollReveal";

interface HobbyItem {
  title: string;
  emoji: string;
  description: string;
  image: string;
  tags: string[];
  rotation: number;
  span: string;
}

const HOBBIES: HobbyItem[] = [
  {
    title: "Judo",
    emoji: "🥋",
    description:
      "The gentle way — where discipline meets grit. Every fall on the mat teaches you how to get back up.",
    image:
      "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=400&fit=crop&auto=format",
    tags: ["martial arts", "discipline", "yellow belt"],
    rotation: -2,
    span: "md:col-span-2",
  },
  {
    title: "Trekking",
    emoji: "⛰️",
    description:
      "Chasing sunrise ridges & muddy Sahyadri trails. The climb is always worth the summit breeze.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop&auto=format",
    tags: ["adventure", "sahyadri", "sunrise"],
    rotation: 1.5,
    span: "",
  },
  {
    title: "Sketching",
    emoji: "✏️",
    description:
      "Graphite pencils, zentangles, and watercolours — slowing down until my head goes quiet.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop&auto=format",
    tags: ["zentangle", "watercolour", "doodles"],
    rotation: -1,
    span: "",
  },
  {
    title: "Reading",
    emoji: "📚",
    description:
      "Dog-eared pages, pencil underlines in the margins, and late-night chapters I can't put down.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=400&fit=crop&auto=format",
    tags: ["books", "margin notes", "curiosity"],
    rotation: 2,
    span: "",
  },
  {
    title: "Journaling",
    emoji: "📓",
    description:
      "Turning half-formed thoughts into ink — reflections, sketches, and 7 AM event notes.",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&h=400&fit=crop&auto=format",
    tags: ["writing", "storytelling", "notes"],
    rotation: -1.5,
    span: "",
  },
  {
    title: "Travelling",
    emoji: "🚂",
    description:
      "Window seats, new towns, local stories, and saying yes before figuring out the itinerary.",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop&auto=format",
    tags: ["exploring", "window seats", "stories"],
    rotation: 1,
    span: "md:col-span-2",
  },
];

export function HobbiesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const cards = el.querySelectorAll<HTMLElement>(".hobby-card");
          animate(cards, {
            opacity: [0, 1],
            translateY: [50, 0],
            rotate: (_target: unknown, i: number) => HOBBIES[i]?.rotation ?? 0,
            delay: stagger(110, { start: 120 }),
            duration: 800,
            ease: "outBack",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleEnter = (target: HTMLDivElement) => {
    animate(target, {
      scale: 1.03,
      rotate: 0,
      duration: 280,
      ease: "outCubic",
    });
  };

  const handleLeave = (target: HTMLDivElement, rotation: number) => {
    animate(target, {
      scale: 1,
      rotate: rotation,
      duration: 280,
      ease: "outCubic",
    });
  };

  return (
    <section id="hobbies" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal animation="fadeUp" className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Beyond the Resume
              </p>
              <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                THINGS I LOVE<span className="text-primary">.</span>
              </h2>
            </div>
            <span className="font-hand text-2xl text-foreground/80">
              on the mat, on the trail &amp; on paper ✨
            </span>
          </div>
        </ScrollReveal>

        <div ref={gridRef} className="grid gap-6 md:grid-cols-3">
          {HOBBIES.map((hobby) => (
            <div
              key={hobby.title}
              className={`hobby-card group relative cursor-pointer overflow-hidden border border-foreground/15 bg-paper polaroid-shadow ${hobby.span}`}
              style={{ opacity: 0 }}
              onMouseEnter={(e) => handleEnter(e.currentTarget)}
              onMouseLeave={(e) => handleLeave(e.currentTarget, hobby.rotation)}
            >
              {/* Washi tape accent */}
              <div className="relative h-48 overflow-hidden sm:h-56">
                <img
                  src={hobby.image}
                  alt={hobby.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-1/2 top-3 z-10 -translate-x-1/2 -rotate-1 border border-primary/30 bg-paper/90 px-4 py-1 text-xs font-bold uppercase tracking-wider text-foreground backdrop-blur-sm">
                  {hobby.emoji} {hobby.title}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display flex items-center gap-2 text-xl font-extrabold text-foreground transition-colors group-hover:text-primary">
                  <span>{hobby.emoji}</span>
                  {hobby.title}
                </h3>
                <p className="font-hand mt-2 text-xl leading-snug text-foreground/85">
                  {hobby.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {hobby.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
