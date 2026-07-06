import { createFileRoute } from "@tanstack/react-router";
import { Award, Target, Compass, Rocket, Heart, Shield } from "lucide-react";
import { Section, Eyebrow, FadeIn } from "@/components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — NexusForge" },
      { name: "description", content: "The story, mission, values, and leadership behind NexusForge — a Great Place to Work certified IT services and software company." },
      { property: "og:title", content: "About — NexusForge" },
      { property: "og:description", content: "The story, mission, and people behind NexusForge." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <Section className="!pt-32">
        <FadeIn>
          <Eyebrow>Our story</Eyebrow>
          <h1 className="mt-4 text-5xl sm:text-7xl font-display font-bold leading-[1.05] max-w-4xl">
            Engineering built on <span className="text-gradient">trust, craft, and people</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Founded in 2018 by a small group of engineers tired of consultancy sweatshops, NexusForge set out to prove that world-class technology is a byproduct of world-class culture. Seven years, 500+ engineers, and three Great Place to Work certifications later — we're still on that mission.
          </p>
        </FadeIn>
      </Section>

      <Section className="!py-12">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: Target, t: "Mission", d: "To build technology that matters — with teams people love being on." },
            { icon: Compass, t: "Vision", d: "A world where the best engineering and the best workplace are the same thing." },
            { icon: Rocket, t: "Approach", d: "Small, senior teams. Real ownership. Every project accountable to a partner." },
          ].map((v, i) => (
            <FadeIn key={v.t} delay={i * 0.08}>
              <div className="glass rounded-3xl p-7 h-full">
                <v.icon className="h-6 w-6 text-accent" />
                <h3 className="mt-4 font-display text-2xl font-bold">{v.t}</h3>
                <p className="mt-2 text-muted-foreground">{v.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <div className="glass-strong rounded-4xl p-8 sm:p-14 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
          <div className="grid lg:grid-cols-2 gap-10 items-center relative">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-xs font-semibold uppercase tracking-widest text-accent">
                <Award className="h-3.5 w-3.5" /> Certified 3 years running
              </div>
              <h2 className="mt-4 text-4xl sm:text-5xl font-display font-bold">
                Great Place to Work<span className="text-accent">®</span>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-xl">
                Our certification comes from what our people say — not what we say about ourselves. In the 2025 survey, 98% of team members said NexusForge is a great place to work. The industry average is 57%.
              </p>
            </FadeIn>
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: "98%", v: "Trust Index®" },
                { k: "4.9/5", v: "Culture score" },
                { k: "92%", v: "3-year retention" },
                { k: "TOP 25", v: "IT firms 2025" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-border p-5 bg-card/40 text-center">
                  <div className="text-3xl font-display font-bold text-gradient">{s.k}</div>
                  <div className="mt-1 text-xs text-muted-foreground uppercase tracking-widest">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <FadeIn>
          <Eyebrow>Leadership</Eyebrow>
          <h2 className="mt-4 text-4xl sm:text-5xl font-display font-bold">The team behind the team.</h2>
        </FadeIn>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { n: "Arjun Mehta", r: "Co-founder & CEO" },
            { n: "Sofia Alvarez", r: "Co-founder & CTO" },
            { n: "David Okafor", r: "Chief People Officer" },
            { n: "Yuki Tanaka", r: "VP of Engineering" },
          ].map((p, i) => (
            <FadeIn key={p.n} delay={i * 0.06}>
              <div className="glass rounded-3xl p-6 text-center">
                <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center font-display font-bold text-2xl text-primary-foreground">
                  {p.n.split(" ").map(x => x[0]).join("")}
                </div>
                <h3 className="mt-4 font-semibold">{p.n}</h3>
                <p className="text-xs text-muted-foreground mt-1">{p.r}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <Eyebrow>Milestones</Eyebrow>
          <h2 className="mt-4 text-4xl sm:text-5xl font-display font-bold">Seven years, one mission.</h2>
        </FadeIn>
        <div className="mt-12 relative">
          <div className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
          <div className="space-y-8">
            {[
              { y: "2018", t: "Founded in Bangalore", d: "Five engineers, one conference room, one big idea." },
              { y: "2020", t: "First Fortune 500 client", d: "Delivered a global cloud migration during the pandemic." },
              { y: "2022", t: "Reached 250 engineers", d: "Opened offices in Austin, London, and Singapore." },
              { y: "2023", t: "First Great Place to Work®", d: "Certified in our first year of applying — 96% trust index." },
              { y: "2025", t: "500+ engineers, 40+ countries", d: "Named a Top 25 IT Workplace worldwide." },
            ].map((m, i) => (
              <FadeIn key={m.y} delay={i * 0.05}>
                <div className={`relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-12 ${i % 2 ? "sm:text-left" : "sm:text-right"}`}>
                  <div className={`absolute left-0 sm:left-1/2 top-2 -translate-x-1/2 h-6 w-6 rounded-full bg-gradient-to-br from-primary to-accent glow-primary`} />
                  <div className={i % 2 ? "sm:col-start-2" : ""}>
                    <div className="text-xs font-mono text-accent">{m.y}</div>
                    <h3 className="mt-1 font-display text-2xl font-bold">{m.t}</h3>
                    <p className="mt-1 text-muted-foreground text-sm">{m.d}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: Heart, t: "People first", d: "Every decision starts with 'what does this mean for our team?'" },
            { icon: Shield, t: "Craft over speed", d: "We ship fast — but we ship things we're proud of." },
            { icon: Compass, t: "Radical honesty", d: "We say what's real. To clients, to teammates, to ourselves." },
          ].map((v, i) => (
            <FadeIn key={v.t} delay={i * 0.06}>
              <div className="rounded-3xl border border-border p-7">
                <v.icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 font-display text-xl font-bold">{v.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
