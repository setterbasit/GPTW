import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar } from "lucide-react";
import { Section, Eyebrow, FadeIn } from "@/components/site/Section";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — NexusForge" },
      { name: "description", content: "Engineering, culture, and technology essays from the NexusForge team." },
      { property: "og:title", content: "Blog — NexusForge" },
      { property: "og:description", content: "Engineering & culture essays from NexusForge." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

const POSTS = [
  { t: "How we built a zero-trust platform for 500 engineers", cat: "Engineering", d: "A deep dive into our identity, secrets, and access architecture.", date: "Mar 12, 2025", author: "Sofia Alvarez" },
  { t: "Why we made 'no-meeting Wednesdays' non-negotiable", cat: "Culture", d: "The measurable impact of one calendar rule on engineering output.", date: "Feb 28, 2025", author: "David Okafor" },
  { t: "Shipping LLM features that don't hallucinate", cat: "AI", d: "Our RAG playbook after 40+ production deployments.", date: "Feb 14, 2025", author: "Marcus Chen" },
  { t: "The engineering ladder we wish we had at 25", cat: "Careers", d: "How we rewrote our career framework for staff-plus engineers.", date: "Jan 30, 2025", author: "Yuki Tanaka" },
  { t: "Kubernetes without the platform-team bottleneck", cat: "Cloud", d: "A pattern for self-serve infrastructure that doesn't leak abstractions.", date: "Jan 15, 2025", author: "Aditi Sharma" },
  { t: "What Great Place to Work actually measures", cat: "Culture", d: "Behind the certification: the survey, the questions, the truth.", date: "Jan 3, 2025", author: "David Okafor" },
];

function Blog() {
  const [featured, ...rest] = POSTS;
  return (
    <>
      <Section className="!pt-32">
        <FadeIn>
          <Eyebrow>Blog</Eyebrow>
          <h1 className="mt-4 text-5xl sm:text-7xl font-display font-bold leading-[1.05] max-w-4xl">
            Notes from the <span className="text-gradient">forge</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Essays on engineering, culture, and the art of building great teams that build great software.
          </p>
        </FadeIn>
      </Section>

      <Section className="!py-8">
        <FadeIn>
          <article className="glass-strong rounded-4xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[4/3] lg:aspect-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-[color:var(--violet-glow)]/30 to-accent/40" />
                <div className="absolute inset-0 grid-bg opacity-60" />
              </div>
              <div className="p-8 sm:p-12 flex flex-col justify-center">
                <div className="text-xs font-mono uppercase tracking-widest text-accent">{featured.cat}</div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight">{featured.t}</h2>
                <p className="mt-3 text-muted-foreground">{featured.d}</p>
                <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{featured.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {featured.date}</span>
                </div>
                <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Read essay <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </FadeIn>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((p, i) => (
            <FadeIn key={p.t} delay={i * 0.05}>
              <article className="glass rounded-3xl p-6 h-full hover:border-primary/40 transition group">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-5">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-[color:var(--violet-glow)]/30" style={{ filter: `hue-rotate(${i * 40}deg)` }} />
                  <div className="absolute inset-0 grid-bg opacity-50" />
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-accent">{p.cat}</div>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug group-hover:text-primary transition">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{p.author}</span><span>·</span><span>{p.date}</span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
