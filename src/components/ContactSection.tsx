import { CheckCircle2, Instagram, Linkedin, Mail, Phone, Send } from "lucide-react";
import { CONTACT } from "@/data/portfolio";

export function ContactSection() {
  return (
    <footer id="contact" className="torn-edge-top bg-ink pt-20 pb-12 text-ink-foreground sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Heading & direct details */}
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Let&apos;s Connect
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              HAVE SOMETHING IN MIND?{" "}
              <span className="text-primary">LET&apos;S MAKE IT HAPPEN.</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ink-foreground/75 sm:text-base">
              The moment,the energy and the vibe that I felt will be something I will cherish.People here are the real strength and I would love to be apart of this crazy gang with this crazy energy,thankyou so much for scrolling
            </p>

            <div className="space-y-3.5 pt-2">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 text-sm font-medium text-ink-foreground transition-colors hover:text-primary sm:text-base"
              >
                <Mail className="h-5 w-5 text-primary" />
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-ink-foreground transition-colors hover:text-primary sm:text-base"
              >
                <Linkedin className="h-5 w-5 text-primary" />
                linkedin.com/in/aishwarya-todkar
              </a>
              <a
                href="https://instagram.com/aishwarya_todkar"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-ink-foreground transition-colors hover:text-primary sm:text-base"
              >
                <Instagram className="h-5 w-5 text-primary" />
                @aishwarya_todkar
              </a>
              <a
                href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 text-sm font-medium text-ink-foreground transition-colors hover:text-primary sm:text-base"
              >
                <Phone className="h-5 w-5 text-primary" />
                {CONTACT.phone}
              </a>
            </div>
          </div>

          {/* Right: Direct invitation card */}
          <div className="lg:col-span-5">
            <div className="border border-ink-foreground/20 bg-paper p-6 text-foreground sm:p-8">
              <CheckCircle2 className="h-9 w-9 text-primary" />
              <h3 className="font-display mt-4 text-2xl font-extrabold text-foreground">
                Reach out directly
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                No forms — just send a message on email, LinkedIn, or WhatsApp and I&apos;ll get
                back to you.
              </p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-ink"
              >
                Email Me <Send className="h-4 w-4" />
              </a>
            </div>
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
