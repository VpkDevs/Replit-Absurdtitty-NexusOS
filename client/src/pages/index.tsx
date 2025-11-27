import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Zap, Code2, Brain, Cpu, GitBranch, TrendingUp, Star, Mail } from 'lucide-react';
import { Analytics } from '@/lib/analytics';
import { useComponentTracking, usePrefersReducedMotion } from '@/lib/hooks';
import { Project, Skill } from '@/lib/types';

export default function Portfolio() {
  useComponentTracking('Portfolio');
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects: Project[] = [
    {
      id: 'agentOS',
      title: 'AgentOS',
      description: 'Multi-agent framework for autonomous system orchestration',
      technologies: ['TypeScript', 'LLM', 'Real-time Sync', 'WebSocket'],
      impact: '10x speedup in agent coordination',
      emoji: '🤖',
      links: { github: '#', demo: '#' }
    },
    {
      id: 'codeWeaver',
      title: 'CodeWeaver',
      description: 'AI-powered code generation and refactoring engine',
      technologies: ['Python', 'AST', 'ML', 'GraphQL'],
      impact: '5000+ developers using it',
      emoji: '🧵',
      links: { github: '#' }
    },
    {
      id: 'neuroSync',
      title: 'NeuroSync',
      description: 'Real-time collaborative coding with predictive assistance',
      technologies: ['React', 'Node.js', 'CRDT', 'WebRTC'],
      impact: 'Enterprise adoption across 50+ teams',
      emoji: '⚡',
      links: { demo: '#' }
    },
  ];

  const skills: Skill[] = [
    { 
      category: 'Agentic Systems', 
      items: ['Multi-Agent Orchestration', 'LLM Integration', 'Autonomous Workflows', 'Decision Trees'],
      icon: 'brain'
    },
    { 
      category: 'Full-Stack Mastery', 
      items: ['React/Next.js', 'Node.js/Express', 'PostgreSQL/Redis', 'Real-time Architecture'],
      icon: 'code'
    },
    { 
      category: 'AI/ML Engineering', 
      items: ['Prompt Engineering', 'Fine-tuning', 'Vector Databases', 'Retrieval-Augmented Generation'],
      icon: 'cpu'
    },
    { 
      category: 'Infrastructure', 
      items: ['Docker/Kubernetes', 'Cloud Architecture', 'CI/CD Pipelines', 'Scalable Systems'],
      icon: 'zap'
    },
  ];

  const stats = [
    { label: 'Projects Shipped', value: '47', suffix: '+' },
    { label: 'Lines of Code', value: '2.4M', suffix: '' },
    { label: 'Systems Live', value: '12', suffix: '+' },
    { label: 'Years Experience', value: '8', suffix: '+' },
  ];

  const handleProjectClick = (projectId: string) => {
    Analytics.trackInteraction('Project viewed', { projectId });
  };

  const handleContactClick = (contactType: string) => {
    Analytics.trackInteraction('Contact initiated', { type: contactType });
  };

  const animationDuration = prefersReducedMotion ? 0 : 0.3;

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-background text-foreground" data-testid="portfolio-page">
      {/* Animated background cursor */}
      <motion.div
        className="fixed w-64 h-64 rounded-full pointer-events-none mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%)',
          left: mousePosition.x - 128,
          top: mousePosition.y - 128,
          zIndex: 0,
        }}
        animate={prefersReducedMotion ? {} : { scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        aria-hidden="true"
      />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20" data-testid="section-hero">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" aria-hidden="true" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} aria-hidden="true" />
        </div>

        <motion.div
          className="max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: animationDuration }}
          data-testid="hero-content"
        >
          <motion.div
            className="mb-6 inline-block"
            animate={prefersReducedMotion ? {} : { rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <div className="tech-border px-6 py-3 rounded-lg backdrop-blur">
              <span className="font-mono text-cyan-400 text-sm" aria-label="NEXUS logo">{'<NEXUS />'}</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-7xl md:text-8xl font-bold mb-6 tracking-tighter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration, duration: animationDuration }}
            style={{
              background: 'linear-gradient(135deg, #00ffc8 0%, #a855f7 50%, #ffd700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            data-testid="hero-title"
          >
            NEXUS
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration * 2, duration: animationDuration }}
            data-testid="hero-subtitle"
          >
            Agentic Coding Expert • AI Systems Architect • Autonomous Orchestration Specialist
          </motion.p>

          <motion.div
            className="text-gray-400 text-lg mb-12 font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: animationDuration * 3, duration: animationDuration }}
            aria-live="polite"
          >
            <span className="text-green-400 animate-pulse">$</span> Building the future of autonomous systems
          </motion.div>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: animationDuration * 4, duration: animationDuration }}
          >
            <button 
              data-testid="button-contact" 
              onClick={() => handleContactClick('contact')}
              className="neon-glow-cyan px-8 py-4 bg-cyan-500/10 border border-cyan-500/50 rounded-lg font-bold text-cyan-400 hover:bg-cyan-500/20 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500"
              aria-label="Get in touch"
            >
              Get in Touch
            </button>
            <button 
              data-testid="button-projects" 
              onClick={() => handleContactClick('projects')}
              className="neon-glow-purple px-8 py-4 bg-purple-500/10 border border-purple-500/50 rounded-lg font-bold text-purple-400 hover:bg-purple-500/20 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="View work"
            >
              View Work
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={prefersReducedMotion ? {} : { y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          aria-hidden="true"
        >
          <div className="text-cyan-400 text-center">
            <div className="text-sm mb-2">Scroll</div>
            <div className="text-2xl">↓</div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-24 px-6 border-t border-cyan-500/20 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" data-testid="section-stats">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: animationDuration }}
            viewport={{ once: true }}
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={`stat-${idx}`}
                className="text-center group"
                whileHover={{ scale: 1.05 }}
                data-testid={`stat-${stat.label}`}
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
      <section className="relative z-10 py-32 px-6 border-t border-cyan-500/20" data-testid="section-projects">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: animationDuration }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4" data-testid="projects-heading">
              <span className="text-cyan-400">/</span> Featured Projects
            </h2>
            <p className="text-gray-400 font-mono">Overengineered solutions for complex problems</p>
          </motion.div>

          <div className="space-y-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                className="tech-border-gold p-8 rounded-xl backdrop-blur transition-all cursor-pointer group hover:border-yellow-500/50"
                whileHover={{ scale: 1.02 }}
                onClick={() => handleProjectClick(project.id)}
                data-testid={`project-${project.id}`}
              >
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-3 text-yellow-300" data-testid={`project-title-${project.id}`}>{project.title}</h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.technologies.map((tech, i) => (
                        <span key={`${project.id}-tech-${i}`} className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded text-yellow-300 text-xs font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <div className="tech-border p-8 rounded-lg text-center text-6xl mb-4 relative overflow-hidden group-hover:neon-glow-gold transition-all" role="img" aria-label={`${project.title} icon`}>
                      <span className="inline-block group-hover:scale-125 transition-transform duration-300">{project.emoji}</span>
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
      <section className="relative z-10 py-32 px-6 border-t border-cyan-500/20 bg-gradient-to-b from-purple-500/5 to-transparent" data-testid="section-skills">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: animationDuration }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4" data-testid="skills-heading">
              <span className="text-purple-400">/</span> Expertise
            </h2>
            <p className="text-gray-400 font-mono">Cross-disciplinary mastery across modern tech</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: animationDuration }}
            viewport={{ once: true }}
          >
            {skills.map((skill, idx) => (
              <motion.div
                key={`skill-${idx}`}
                className="tech-border p-6 rounded-lg backdrop-blur hover:border-purple-500/50 transition-all group"
                whileHover={{ scale: 1.03 }}
                data-testid={`skill-${skill.category}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded bg-purple-500/20 flex items-center justify-center text-purple-400" aria-hidden="true">
                    {skill.icon === 'brain' && <Brain size={20} />}
                    {skill.icon === 'code' && <Code2 size={20} />}
                    {skill.icon === 'cpu' && <Cpu size={20} />}
                    {skill.icon === 'zap' && <Zap size={20} />}
                  </div>
                  <h3 className="text-lg font-bold text-purple-300">{skill.category}</h3>
                </div>
                <div className="space-y-2">
                  {skill.items.map((item, i) => (
                    <motion.div
                      key={`${skill.category}-${i}`}
                      className="flex items-center gap-2 text-gray-300"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-cyan-400" aria-hidden="true">→</span> {item}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-6 border-t border-cyan-500/20" data-testid="section-cta">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: animationDuration }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6" data-testid="cta-heading">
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
              <button 
                data-testid="button-email" 
                onClick={() => handleContactClick('email')}
                className="neon-glow px-8 py-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/50 rounded-lg font-bold text-white hover:from-cyan-500/30 hover:to-purple-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 flex items-center gap-2"
                aria-label="Send email to hello@nexus.ai"
              >
                <Mail size={20} /> hello@nexus.ai
              </button>
              <button 
                data-testid="button-github" 
                onClick={() => handleContactClick('github')}
                className="px-8 py-4 bg-gray-800 border border-gray-700 rounded-lg font-bold text-gray-300 hover:bg-gray-700 transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
                aria-label="Visit GitHub profile"
              >
                <Github size={20} /> GitHub
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyan-500/20 py-8 px-6 text-center text-gray-500 font-mono text-sm" data-testid="footer">
        <p>{'<'} NEXUS © 2025 {'/>'} — Crafted with ambition and electrons</p>
      </footer>
    </div>
  );
}
