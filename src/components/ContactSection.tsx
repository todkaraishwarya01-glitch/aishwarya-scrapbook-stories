import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { CONTACT } from "@/data/portfolio";

export function ContactSection() {
  return (
    <footer id="contact" className="torn-edge-top bg-ink pt-20 pb-12 text-ink-foreground sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Let&apos;s Connect
          </p>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
            HAVE SOMETHING IN MIND?{" "}
            <span className="text-primary">LET&apos;S MAKE IT HAPPEN.</span>
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-ink-foreground/75 sm:text-base">
            The moment, the energy and the vibe that I felt will be something I will cherish. People
            here are the real strength and I would love to be a part of this crazy gang with this
            crazy energy, thank you so much for scrolling!
          </p>

          <div className="grid gap-3.5 pt-4 sm:grid-cols-2">
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-3 border border-ink-foreground/15 bg-paper/5 px-4 py-3 text-sm font-medium text-ink-foreground transition-all hover:border-primary hover:text-primary sm:text-base"
            >
              <Mail className="h-5 w-5 text-primary" />
              {CONTACT.email}
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-ink-foreground/15 bg-paper/5 px-4 py-3 text-sm font-medium text-ink-foreground transition-all hover:border-primary hover:text-primary sm:text-base"
            >
              <Linkedin className="h-5 w-5 text-primary" />
              linkedin.com/in/aishwarya-todkar
            </a>
            <a
              href="https://instagram.com/aishwarya_todkar"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-ink-foreground/15 bg-paper/5 px-4 py-3 text-sm font-medium text-ink-foreground transition-all hover:border-primary hover:text-primary sm:text-base"
            >
              <Instagram className="h-5 w-5 text-primary" />
              @aishwarya_todkar
            </a>
            <a
              href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-3 border border-ink-foreground/15 bg-paper/5 px-4 py-3 text-sm font-medium text-ink-foreground transition-all hover:border-primary hover:text-primary sm:text-base"
            >
              <Phone className="h-5 w-5 text-primary" />
              {CONTACT.phone}
            </a>
          </div>
        </div>

        {/* Clean editorial footer bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/15 pt-6 text-xs text-ink-foreground/60">
          <p>© 2026 Aishwarya Todkar · Electronics &amp; Computer Science Engineering, FR.CRCE</p>
          <p className="font-hand text-xl text-primary">
            That&apos;s my story so far. The next chapter? Let&apos;s make it happen.
          </p>
        </div>
      </div>
    </footer>
  );
}
