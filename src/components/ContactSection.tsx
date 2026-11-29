import { useState, type FormEvent } from "react";
import { CheckCircle2, Instagram, Mail, Phone, Send } from "lucide-react";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [phoneValue, setPhoneValue] = useState("+91 98XXX XXXXX");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <footer id="contact" className="torn-edge-top bg-ink pt-20 pb-12 text-ink-foreground sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Heading & direct details */}
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Let&apos;s Connect
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              HAVE SOMETHING IN MIND?{" "}
              <span className="text-primary">LET&apos;S MAKE IT HAPPEN.</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ink-foreground/75 sm:text-base">
              Whether it&apos;s a college club, a hackathon, an event operations team, or a new
              idea worth building together — I&apos;d love to hear from you.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href="mailto:todkaraishwarya01@gmail.com"
                className="flex items-center gap-3 text-sm font-medium text-ink-foreground transition-colors hover:text-primary sm:text-base"
              >
                <Mail className="h-5 w-5 text-primary" />
                todkaraishwarya01@gmail.com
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

              {/* Optional phone display toggle */}
              <div className="pt-2">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-ink-foreground/70">
                  <input
                    type="checkbox"
                    checked={showPhone}
                    onChange={(e) => setShowPhone(e.target.checked)}
                    className="accent-primary"
                  />
                  Show phone number publicly
                </label>
                {showPhone && (
                  <div className="mt-2 flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-primary" />
                    <input
                      type="tel"
                      value={phoneValue}
                      onChange={(e) => setPhoneValue(e.target.value)}
                      aria-label="Public phone number"
                      className="border-b border-ink-foreground/30 bg-transparent px-1 py-0.5 text-sm text-ink-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="border border-ink-foreground/20 bg-paper p-6 text-foreground sm:p-8"
            >
              {submitted ? (
                <div className="space-y-3 py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
                  <h3 className="font-display text-2xl font-extrabold text-foreground">
                    Message Noted!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Thanks for reaching out — you can also email me directly at{" "}
                    <a
                      href="mailto:todkaraishwarya01@gmail.com"
                      className="font-semibold text-primary underline"
                    >
                      todkaraishwarya01@gmail.com
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 bg-ink px-5 py-2 text-xs font-bold uppercase tracking-wider text-ink-foreground hover:bg-primary"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                    Name
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="mt-1.5 w-full border border-foreground/25 bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                    Email
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="mt-1.5 w-full border border-foreground/25 bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground">
                    Message
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the event, club, or idea..."
                      required
                      className="mt-1.5 w-full border border-foreground/25 bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-ink"
                  >
                    Send Message <Send className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Clean editorial footer bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/15 pt-6 text-xs text-ink-foreground/60">
          <p>© 2026 Aishwarya Todkar · Electronics &amp; Computer Science Engineering, FR.CRCE</p>
          <p className="font-hand text-lg text-primary">Ideas are easy. Making them happen? That&apos;s my thing.</p>
        </div>
      </div>
    </footer>
  );
}