import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Zap, Code2, Brain, Cpu, GitBranch, TrendingUp, Star } from 'lucide-react';

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      title: 'AgentOS',
      description: 'Multi-agent framework for autonomous system orchestration',
      tech: ['TypeScript', 'LLM', 'Real-time Sync', 'WebSocket'],
      impact: '10x speedup in agent coordination',
      image: '🤖'
    },
    {
      title: 'CodeWeaver',
      description: 'AI-powered code generation and refactoring engine',
      tech: ['Python', 'AST', 'ML', 'GraphQL'],
      impact: '5000+ developers using it',
      image: '🧵'
    },
    {
      title: 'NeuroSync',
      description: 'Real-time collaborative coding with predictive assistance',
      tech: ['React', 'Node.js', 'CRDT', 'WebRTC'],
      impact: 'Enterprise adoption across 50+ teams',
      image: '⚡'
    },
  ];

  const skills = [
    { category: 'Agentic Systems', items: ['Multi-Agent Orchestration', 'LLM Integration', 'Autonomous Workflows', 'Decision Trees'] },
    { category: 'Full-Stack Mastery', items: ['React/Next.js', 'Node.js/Express', 'PostgreSQL/Redis', 'Real-time Architecture'] },
    { category: 'AI/ML Engineering', items: ['Prompt Engineering', 'Fine-tuning', 'Vector Databases', 'Retrieval-Augmented Generation'] },
    { category: 'Infrastructure', items: ['Docker/Kubernetes', 'Cloud Architecture', 'CI/CD Pipelines', 'Scalable Systems'] },
  ];

  const stats = [
    { label: 'Projects Shipped', value: '47', suffix: '+' },
    { label: 'Lines of Code', value: '2.4M', suffix: '' },
    { label: 'Systems Live', value: '12', suffix: '+' },
    { label: 'Years Experience', value: '8', suffix: '+' },
  ];

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Animated background cursor */}
      <motion.div
        className="fixed w-64 h-64 rounded-full pointer-events-none mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%)',
          left: mousePosition.x - 128,
          top: mousePosition.y - 128,
          zIndex: 0,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <motion.div
          className="max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="mb-6 inline-block"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <div className="tech-border px-6 py-3 rounded-lg backdrop-blur">
              <span className="font-mono text-cyan-400 text-sm">{'<NEXUS />'}</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-7xl md:text-8xl font-bold mb-6 tracking-tighter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            style={{
              background: 'linear-gradient(135deg, #00ffc8 0%, #a855f7 50%, #ffd700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            NEXUS
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            Agentic Coding Expert • AI Systems Architect • Autonomous Orchestration Specialist
          </motion.p>

          <motion.div
            className="text-gray-400 text-lg mb-12 font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <span className="text-green-400 animate-pulse">$</span> Building the future of autonomous systems
          </motion.div>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <button data-testid="button-contact" className="neon-glow-cyan px-8 py-4 bg-cyan-500/10 border border-cyan-500/50 rounded-lg font-bold text-cyan-400 hover:bg-cyan-500/20 transition-all">
              Get in Touch
            </button>
            <button data-testid="button-projects" className="neon-glow-purple px-8 py-4 bg-purple-500/10 border border-purple-500/50 rounded-lg font-bold text-purple-400 hover:bg-purple-500/20 transition-all">
              View Work
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-cyan-400 text-center">
            <div className="text-sm mb-2">Scroll</div>
            <div className="text-2xl">↓</div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-24 px-6 border-t border-cyan-500/20 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="text-center group"
                whileHover={{ scale: 1.05 }}
              >
                <div className="tech-border p-6 rounded-lg backdrop-blur transition-all group-hover:neon-glow group-hover:border-cyan-500/50">
                  <motion.div
                    className="text-4xl md:text-5xl font-bold mb-2"
                    style={{ color: ['#00ffc8', '#a855f7', '#ffd700'][idx % 3] }}
                  >
                    {stat.value}
                    <span className="text-2xl">{stat.suffix}</span>
                  </motion.div>
                  <div className="text-gray-400 text-sm font-mono">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="relative z-10 py-32 px-6 border-t border-cyan-500/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="text-cyan-400">/</span> Featured Projects
            </h2>
            <p className="text-gray-400 font-mono">Overengineered solutions for complex problems</p>
          </motion.div>

          <div className="space-y-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                className="tech-border-gold p-8 rounded-xl backdrop-blur transition-all cursor-pointer group hover:border-yellow-500/50"
                whileHover={{ scale: 1.02 }}
                onHoverStart={() => setActiveProject(idx)}
              >
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-3 text-yellow-300">{project.title}</h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded text-yellow-300 text-xs font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <div className="tech-border p-8 rounded-lg text-center text-6xl mb-4 relative overflow-hidden group-hover:neon-glow-gold transition-all">
                      <span className="inline-block group-hover:scale-125 transition-transform duration-300">{project.image}</span>
                    </div>
                    <div className="flex gap-4 justify-center">
                      <div className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded text-green-300 text-sm font-mono">
                        ✓ {project.impact}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative z-10 py-32 px-6 border-t border-cyan-500/20 bg-gradient-to-b from-purple-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="text-purple-400">/</span> Expertise
            </h2>
            <p className="text-gray-400 font-mono">Cross-disciplinary mastery across modern tech</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                className="tech-border p-6 rounded-lg backdrop-blur hover:border-purple-500/50 transition-all group"
                whileHover={{ scale: 1.03 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded bg-purple-500/20 flex items-center justify-center text-purple-400">
                    {idx === 0 && <Brain size={20} />}
                    {idx === 1 && <Code2 size={20} />}
                    {idx === 2 && <Cpu size={20} />}
                    {idx === 3 && <Zap size={20} />}
                  </div>
                  <h3 className="text-lg font-bold text-purple-300">{skill.category}</h3>
                </div>
                <div className="space-y-2">
                  {skill.items.map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-2 text-gray-300"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-cyan-400">→</span> {item}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-6 border-t border-cyan-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Ready to Build Something
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-yellow-300">
                Extraordinary?
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 font-mono">
              Let's collaborate on your next agentic system or AI-powered project
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button data-testid="button-email" className="neon-glow px-8 py-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/50 rounded-lg font-bold text-white hover:from-cyan-500/30 hover:to-purple-500/30 transition-all">
                hello@nexus.ai
              </button>
              <button data-testid="button-github" className="px-8 py-4 bg-gray-800 border border-gray-700 rounded-lg font-bold text-gray-300 hover:bg-gray-700 transition-all flex items-center gap-2">
                <Github size={20} /> GitHub
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyan-500/20 py-8 px-6 text-center text-gray-500 font-mono text-sm">
        <p>{'<'} NEXUS © 2025 {'/>'} — Crafted with ambition and electrons</p>
      </footer>
    </div>
  );
}
