import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { ScrollReveal } from "./ScrollReveal";

interface BookItem {
  title: string;
  author: string;
  isbn: string;
  note: string;
  tint: string;
}

const BOOKS: BookItem[] = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "9780735211292",
    note: "Changed how I think about small daily 1% improvements ✨",
    tint: "oklch(0.92 0.05 70)",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    isbn: "9780062316097",
    note: "A mind-bending journey through human history & curiosity 🌍",
    tint: "oklch(0.90 0.04 220)",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    isbn: "9780062315007",
    note: "When you want something, all the universe conspires 💫",
    tint: "oklch(0.92 0.06 55)",
  },
  {
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    isbn: "9780143130727",
    note: "Finding purpose at the intersection of what you love 🌸",
    tint: "oklch(0.91 0.05 150)",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    isbn: "9781455586691",
    note: "Focus is a superpower in a noisy, distracted world 🎯",
    tint: "oklch(0.90 0.04 290)",
  },
  {
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    isbn: "9780807014271",
    note: "The most powerful reminder of resilience & purpose 🕊️",
    tint: "oklch(0.92 0.04 30)",
  },
];

export function BookshelfSection() {
  const shelfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = shelfRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const cards = el.querySelectorAll(".book-card");
          animate(cards, {
            opacity: [0, 1],
            translateY: [32, 0],
            delay: stagger(95, { start: 150 }),
            duration: 700,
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
    <section id="bookshelf" className="paper-grid border-y border-foreground/15 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal animation="fadeUp" className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Words That Stayed With Me
              </p>
              <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                MY BOOKSHELF<span className="text-primary">.</span>
              </h2>
            </div>
            <span className="font-hand text-2xl text-foreground/80">
              dog-eared pages &amp; pencil underlines 📖
            </span>
          </div>
        </ScrollReveal>

        <div ref={shelfRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BOOKS.map((book) => (
            <article
              key={book.isbn}
              className="book-card group relative border-2 border-foreground/15 bg-paper p-5 polaroid-shadow transition-all duration-300 hover:-translate-y-1 hover:border-primary"
              style={{
                opacity: 0,
                borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
              }}
            >
              <div className="flex gap-4">
                <div
                  className="h-36 w-24 flex-shrink-0 overflow-hidden border border-foreground/15 shadow-sm"
                  style={{ backgroundColor: book.tint }}
                >
                  <img
                    src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`}
                    alt={`${book.title} by ${book.author}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-extrabold leading-tight text-foreground transition-colors group-hover:text-primary">
                      {book.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {book.author}
                    </p>
                    <p className="font-hand mt-2 text-lg leading-snug text-foreground/85">
                      {book.note}
                    </p>
                  </div>
                  <div className="mt-2 text-xs tracking-widest text-primary" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Handwritten sticky note */}
        <ScrollReveal animation="rotateIn" delay={300} className="mt-10 flex justify-center">
          <div className="inline-block rotate-1 border-t-4 border-primary bg-paper px-8 py-5 polaroid-shadow">
            <p className="font-hand text-center text-xl text-foreground">
              📚 Currently on my nightstand:{" "}
              <span className="text-2xl font-bold text-primary">
                &ldquo;The Psychology of Money&rdquo;
              </span>{" "}
              <span className="text-base text-muted-foreground">— Morgan Housel</span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
