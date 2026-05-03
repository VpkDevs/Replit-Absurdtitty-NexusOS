import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Brain, Code2, Cpu, Github, Mail, Sparkles, Zap } from "lucide-react";

const projects = [
  {
    id: "agentos",
    title: "AgentOS",
    description: "A command center for autonomous multi-agent workflows, approvals, retries, and safe execution.",
    tags: ["Orchestration", "Guardrails", "LLMs", "Automation"],
    metric: "10x faster delivery",
    icon: Brain,
  },
  {
    id: "codeweaver",
    title: "CodeWeaver",
    description: "An AI refactoring engine that transforms rough prototypes into production-ready systems.",
    tags: ["AST", "TypeScript", "Analysis", "Refactor"],
    metric: "5000+ dev hours saved",
    icon: Code2,
  },
  {
    id: "neurosync",
    title: "NeuroSync",
    description: "Real-time collaboration with predictive assistance and resilient state synchronization.",
    tags: ["Realtime", "CRDT", "UX", "Stability"],
    metric: "Zero-friction collaboration",
    icon: Cpu,
  },
];

const capabilities = [
  "Agentic systems design",
  "Frontend architecture",
  "Design systems",
  "Performance tuning",
  "Failure recovery",
  "Product thinking",
  "Auditability",
  "Interoperability",
];

const stats = [
  { label: "Projects shipped", value: "47+" },
  { label: "Systems automated", value: "12" },
  { label: "Efficiency gain", value: "8.4x" },
  { label: "Reliability", value: "99.99%" },
];

export default function Portfolio() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState("agentos");

  useEffect(() => {
    const onMove = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const active = useMemo(() => projects.find((project) => project.id === activeProject) ?? projects[0], [activeProject]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground" data-testid="portfolio-page">
      <div
        className="pointer-events-none fixed inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.16), transparent 25%), radial-gradient(circle at 80% 10%, rgba(168,85,247,0.16), transparent 20%), radial-gradient(circle at 50% 80%, rgba(250,204,21,0.12), transparent 25%)",
        }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none fixed z-0 h-72 w-72 rounded-full blur-3xl"
        style={{ left: cursor.x - 144, top: cursor.y - 144, background: "rgba(168, 85, 247, 0.18)" }}
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
        aria-hidden="true"
      />

      <section className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-mono text-xs tracking-[0.24em] text-cyan-300 uppercase">
              <Sparkles className="h-4 w-4" />
              Agentic Coding Expert
            </div>
            <div className="space-y-4">
              <h1 className="max-w-4xl text-6xl font-black tracking-tight md:text-8xl" data-testid="hero-title">
                NEXUS
                <span className="block bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                  builds the impossible.
                </span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl" data-testid="hero-subtitle">
                A maximalist portfolio for a solopreneur who designs autonomous systems, ships elegant interfaces, and turns complexity into leverage.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:hello@nexus.dev"
                data-testid="button-contact"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-6 py-3 font-semibold text-cyan-200 transition hover:scale-[1.02] hover:bg-cyan-400/20"
              >
                <Mail className="h-4 w-4" />
                Contact
              </a>
              <a
                href="#projects"
                data-testid="button-projects"
                className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-fuchsia-400/10 px-6 py-3 font-semibold text-fuchsia-200 transition hover:scale-[1.02] hover:bg-fuchsia-400/20"
              >
                View work
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-6 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl" data-testid={`stat-${stat.label}`}>
                  <div className="text-3xl font-extrabold text-white">{stat.value}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 h-40 w-40 rounded-full bg-fuchsia-500/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -right-10 bottom-0 h-52 w-52 rounded-full bg-cyan-500/20 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Live system</p>
                  <h2 className="mt-2 text-2xl font-bold">{active.title}</h2>
                </div>
                <Zap className="h-6 w-6 text-amber-300" />
              </div>
              <div className="mt-6 grid gap-3">
                {projects.map((project) => {
                  const Icon = project.icon;
                  const isActive = project.id === activeProject;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      data-testid={`project-${project.id}`}
                      onClick={() => setActiveProject(project.id)}
                      className={`rounded-2xl border px-4 py-4 text-left transition ${isActive ? "border-cyan-400/50 bg-cyan-400/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded-xl border border-white/10 bg-black/30 p-2 text-cyan-300">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-semibold">{project.title}</span>
                            <span className="text-xs text-zinc-400">{project.metric}</span>
                          </div>
                          <p className="mt-1 text-sm leading-6 text-zinc-300">{project.description}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5">
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Current focus</div>
                <p className="mt-3 text-sm leading-7 text-zinc-200">
                  {active.description} Built for speed, resilience, and clear operator control.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="relative z-10 border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">Selected work</p>
              <h2 className="mt-3 text-4xl font-black md:text-6xl">Systems that ship and survive.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-zinc-400">
              Design-led engineering with strong cohesion, minimal coupling, and enough visual intensity to feel like a future product.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article key={project.id} className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/40" data-testid={`card-${project.id}`}>
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-cyan-300" />
                    <span className="font-mono text-xs tracking-[0.28em] text-zinc-500">0{project.id.length}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-zinc-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-zinc-400">
                    <span>{project.metric}</span>
                    <ArrowUpRight className="h-4 w-4 text-fuchsia-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-fuchsia-400/10 p-8 backdrop-blur-xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Capabilities</p>
            <h2 className="mt-4 text-3xl font-black">Broad enough to lead, deep enough to execute.</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {capabilities.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm text-zinc-200">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Error handling by default",
              "Audit-friendly interactions",
              "Composable architecture",
              "Atomic UI states",
              "Idempotent flows",
              "Configurable systems",
              "Resilient motion",
              "Accessible contrast",
            ].map((item, index) => (
              <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-sm text-zinc-200 backdrop-blur-xl" data-testid={`principle-${index}`}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-cyan-400/30 bg-zinc-950/80 p-8 text-center shadow-2xl backdrop-blur-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">Contact</p>
          <h2 className="mt-4 text-4xl font-black md:text-6xl">Let's build something absurdly effective.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="mailto:hello@nexus.dev" data-testid="button-email" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-[1.02]">
              <Mail className="h-4 w-4" />
              hello@nexus.dev
            </a>
            <a href="#" data-testid="button-github" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
