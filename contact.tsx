import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Section, Eyebrow, FadeIn } from "@/components/site/Section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — NexusForge" },
      { name: "description", content: "Get in touch with NexusForge for a technical discovery call, partnership, or press inquiry." },
      { property: "og:title", content: "Contact — NexusForge" },
      { property: "og:description", content: "Talk to a partner at NexusForge." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Section className="!pt-32">
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12">
        <FadeIn>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 text-5xl sm:text-6xl font-display font-bold leading-[1.05]">
            Let's build something <span className="text-gradient">extraordinary</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-lg">
            Tell us a bit about your project or role interest. A partner will get back within one business day.
          </p>
          <div className="mt-10 space-y-5">
            {[
              { icon: Mail, t: "Email", v: "hello@nexusforge.com" },
              { icon: Phone, t: "Phone", v: "+1 (415) 555-0142" },
              { icon: MapPin, t: "HQ", v: "Bangalore · Austin · London · Singapore" },
            ].map((c) => (
              <div key={c.t} className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 shrink-0">
                  <c.icon className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">{c.t}</div>
                  <div className="mt-0.5 text-sm font-medium">{c.v}</div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="glass-strong rounded-3xl p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="First name"><input required className={inputCls} placeholder="Ada" /></Field>
              <Field label="Last name"><input required className={inputCls} placeholder="Lovelace" /></Field>
            </div>
            <Field label="Work email"><input required type="email" className={inputCls} placeholder="ada@company.com" /></Field>
            <Field label="Company"><input className={inputCls} placeholder="Company Inc." /></Field>
            <Field label="I'm interested in">
              <select className={inputCls + " appearance-none"} defaultValue="services">
                <option value="services">Hiring NexusForge for a project</option>
                <option value="careers">A role at NexusForge</option>
                <option value="partnership">Partnership / vendor</option>
                <option value="press">Press / media</option>
              </select>
            </Field>
            <Field label="Tell us more">
              <textarea rows={4} className={inputCls + " resize-none"} placeholder="A few sentences about your project or interest…" />
            </Field>
            <button
              type="submit"
              disabled={sent}
              className="group w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold shadow-[0_0_30px_-8px_var(--color-primary)] hover:shadow-[0_0_50px_-4px_var(--color-primary)] transition-all disabled:opacity-70"
            >
              {sent ? "Thanks — we'll be in touch" : (<>Send message <Send className="h-4 w-4 group-hover:translate-x-1 transition" /></>)}
            </button>
          </form>
        </FadeIn>
      </div>
    </Section>
  );
}

const inputCls = "w-full px-4 py-3 rounded-xl bg-secondary/60 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm transition";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
