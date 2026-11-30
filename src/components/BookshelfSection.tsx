import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { BookOpen } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

interface BookItem {
  title: string;
  author: string;
  isbn: string;
  note: string;
  tint: string;
  coverUrl?: string;
}

const BOOKS: BookItem[] = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "9780735211292",
    note: "Changed how I think about small daily 1% improvements ✨",
    tint: "oklch(0.92 0.05 70)",
    coverUrl:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&h=600&fit=crop&auto=format",
  },
  {
    title: "India 2020",
    author: "Dr. A.P.J. Abdul Kalam",
    isbn: "9780140280838",
    note: "Ignited my passion for engineering, purpose & building the future 🇮🇳",
    tint: "oklch(0.90 0.05 45)",
    coverUrl:
      "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=400&h=600&fit=crop&auto=format",
  },
  {
    title: "The Diary of a Young Girl",
    author: "Anne Frank",
    isbn: "9780553296983",
    note: "“I can shake off everything as I write, my sorrows disappear, my courage is reborn” 🕊️",
    tint: "oklch(0.91 0.04 150)",
    coverUrl:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=600&fit=crop&auto=format",
  },
  {
    title: "The Wonderful Wizard of Oz",
    author: "L. Frank Baum",
    isbn: "9780064400053",
    note: "A timeless tale of courage, heart & finding your way home 🌈",
    tint: "oklch(0.92 0.06 90)",
    coverUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=600&fit=crop&auto=format",
  },
  {
    title: "One by One",
    author: "Freida McFadden",
    isbn: "9781728296210",
    note: "A pulse-pounding, stay-up-all-night psychological thriller 🌲",
    tint: "oklch(0.89 0.04 28)",
    coverUrl:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&h=600&fit=crop&auto=format",
  },
];

function BookCover({ book }: { book: BookItem }) {
  const [hasError, setHasError] = useState(false);
  const src = book.coverUrl || `https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`;

  if (hasError) {
    return (
      <div
        className="flex h-36 w-24 flex-shrink-0 flex-col items-center justify-between border border-foreground/15 p-2 text-center shadow-sm"
        style={{ backgroundColor: book.tint }}
      >
        <BookOpen className="mt-1 h-5 w-5 text-primary" />
        <span className="font-display line-clamp-3 text-[11px] font-extrabold leading-tight text-foreground">
          {book.title}
        </span>
        <span className="font-hand text-xs text-muted-foreground">{book.author}</span>
      </div>
    );
  }

  return (
    <div
      className="h-36 w-24 flex-shrink-0 overflow-hidden border border-foreground/15 shadow-sm"
      style={{ backgroundColor: book.tint }}
    >
      <img
        src={src}
        alt={`${book.title} by ${book.author}`}
        loading="lazy"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}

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
            translateY: [24, 0],
            delay: stagger(80, { start: 100 }),
            duration: 600,
            ease: "outQuad",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "100px 0px 50px 0px" },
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
              key={book.title}
              className="book-card group relative border-2 border-foreground/15 bg-paper p-5 polaroid-shadow transition-all duration-300 hover:-translate-y-1 hover:border-primary"
              style={{
                opacity: 0,
                borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
              }}
            >
              <div className="flex gap-4">
                <BookCover book={book} />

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
        <ScrollReveal animation="rotateIn" delay={200} className="mt-10 flex justify-center">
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
