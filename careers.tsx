import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, MapPin, Heart, GraduationCap, Plane, Coffee, Baby, Laptop, Sparkles, ArrowRight } from "lucide-react";
import { Section, Eyebrow, FadeIn } from "@/components/site/Section";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Join NexusForge" },
      { name: "description", content: "Join a Great Place to Work certified engineering team. Open roles, benefits, and life at NexusForge." },
      { property: "og:title", content: "Careers — Join NexusForge" },
      { property: "og:description", content: "Open roles at a Great Place to Work certified IT company." },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: Careers,
});

const ROLES = [
  { t: "Senior Platform Engineer", team: "Cloud", loc: "Remote · Global" },
  { t: "Staff ML Engineer", team: "AI & Data", loc: "Bangalore / Remote" },
  { t: "Product Designer (Design Systems)", team: "Design", loc: "London / Remote" },
  { t: "Engineering Manager, Fintech", team: "Product", loc: "Austin / Remote" },
  { t: "Security Consultant", team: "Cybersecurity", loc: "Singapore / Remote" },
  { t: "DevRel Engineer", team: "Community", loc: "Remote · Global" },
];

const BENEFITS = [
  { icon: Heart, t: "Health & wellness", d: "Best-in-class health cover for you and your family, plus a monthly mental health stipend." },
  { icon: Plane, t: "Unlimited PTO", d: "Take the time you need. We enforce a 20-day minimum so you actually rest." },
  { icon: GraduationCap, t: "Learning budget", d: "$3,000/yr for courses, books, and conferences. Plus a monthly craft day." },
  { icon: Laptop, t: "Remote-first setup", d: "Top-tier hardware, home office stipend, and coworking budget in your city." },
  { icon: Baby, t: "Real parental leave", d: "26 weeks fully paid for all new parents. Phased return-to-work with reduced hours." },
  { icon: Coffee, t: "Team retreats", d: "Two paid company-wide retreats every year. Past locations: Bali, Lisbon, Cape Town." },
];

function Careers() {
  return (
    <>
      <Section className="!pt-32 relative">
        <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-primary/20 blur-[100px] -z-10" />
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-xs font-semibold uppercase tracking-widest text-accent">
            <Sparkles className="h-3 w-3" /> We're hiring across every team
          </div>
          <h1 className="mt-6 text-5xl sm:text-7xl font-display font-bold leading-[1.05] max-w-4xl">
            Build your best work with <span className="text-gradient">the best people</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            98% of our team says NexusForge is a great place to work. Come find out why — and help us keep it that way.
          </p>
          <a href="#roles" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold">
            See open roles <ArrowRight className="h-4 w-4" />
          </a>
        </FadeIn>
      </Section>

      <Section>
        <FadeIn>
          <Eyebrow>Benefits & Perks</Eyebrow>
          <h2 className="mt-4 text-4xl sm:text-5xl font-display font-bold">
            What you get, <span className="text-gradient">day one</span>.
          </h2>
        </FadeIn>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {BENEFITS.map((b, i) => (
            <FadeIn key={b.t} delay={i * 0.05}>
              <div className="glass rounded-3xl p-6 h-full hover:border-primary/40 transition">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20">
                  <b.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{b.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section id="roles">
        <FadeIn>
          <Eyebrow>Open roles</Eyebrow>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl font-display font-bold">Find your seat.</h2>
            <p className="text-sm text-muted-foreground">Don't see a fit? <a href="mailto:careers@nexusforge.com" className="text-primary underline">Say hi anyway →</a></p>
          </div>
        </FadeIn>
        <div className="mt-10 space-y-3">
          {ROLES.map((r, i) => (
            <FadeIn key={r.t} delay={i * 0.03}>
              <a href="#" className="group glass rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 hover:border-primary/50 transition">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 shrink-0">
                  <Briefcase className="h-4 w-4 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-semibold">{r.t}</h3>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span>{r.team}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {r.loc}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition" />
              </a>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <Eyebrow>Life at NexusForge</Eyebrow>
          <h2 className="mt-4 text-4xl sm:text-5xl font-display font-bold">Moments from our teams.</h2>
        </FadeIn>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            "Team retreat in Bali, 2024",
            "Bangalore HQ open house",
            "Hackathon finalists",
            "Craft day: robotics club",
            "Austin office launch",
            "Women-in-engineering summit",
            "Marathon team",
            "Diwali celebrations",
          ].map((c, i) => (
            <FadeIn key={c} delay={i * 0.04}>
              <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-border">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-[color:var(--violet-glow)]/20 to-accent/30" style={{ filter: `hue-rotate(${i * 25}deg)` }} />
                <div className="absolute inset-0 grid-bg opacity-60" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-background to-transparent">
                  <p className="text-xs font-medium">{c}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <div className="relative rounded-4xl border border-border p-10 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/15 to-[color:var(--violet-glow)]/15" />
            <h2 className="text-3xl sm:text-5xl font-display font-bold max-w-2xl mx-auto">
              Great teams start with <span className="text-gradient">one great hire</span>.
            </h2>
            <p className="mt-3 text-muted-foreground">That could be you.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#roles" className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold">Browse roles</a>
              <Link to="/about" className="px-6 py-3 rounded-xl glass-strong font-semibold">Read our story</Link>
            </div>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
