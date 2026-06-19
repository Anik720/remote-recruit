import { motion } from 'framer-motion'
import {
  Brain, Video, Globe2, Users2, BarChart3, Puzzle,
  CheckCircle2, ArrowRight,
} from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../ui/AnimatedSection'

const features = [
  {
    icon: Brain,
    color: 'bg-violet-100 text-violet-600',
    glow: 'from-violet-400/20 to-violet-600/5',
    badge: 'AI-Powered',
    title: 'Smart Talent Matching',
    description:
      'Our AI analyzes 50+ signals — skills, culture fit, timezone, salary expectations — to surface your best-fit candidates automatically.',
    bullets: ['98% match accuracy', 'Bias-reduced scoring', 'Learns from your feedback'],
  },
  {
    icon: Video,
    color: 'bg-blue-100 text-blue-600',
    glow: 'from-blue-400/20 to-blue-600/5',
    badge: 'Built-in',
    title: 'Integrated Video Interviews',
    description:
      'One-click scheduling, asynchronous video screening, and live interviews — all inside RemoteRecruit, no third-party tools needed.',
    bullets: ['Async video screening', 'HD live interviews', 'Auto-transcription & notes'],
  },
  {
    icon: Globe2,
    color: 'bg-emerald-100 text-emerald-600',
    glow: 'from-emerald-400/20 to-emerald-600/5',
    badge: '150+ countries',
    title: 'Global Talent Pool',
    description:
      'Access a pre-vetted network of 500,000+ remote professionals across every discipline, time zone, and experience level.',
    bullets: ['Background-verified', 'Skills-tested candidates', 'Timezone-aware search'],
  },
  {
    icon: Users2,
    color: 'bg-amber-100 text-amber-600',
    glow: 'from-amber-400/20 to-amber-600/5',
    badge: 'Collaborative',
    title: 'Team-Based Hiring',
    description:
      'Keep your whole team aligned with shared scorecards, structured feedback, and role-based permissions — no more email chains.',
    bullets: ['Shared evaluation rubrics', 'Real-time team comments', 'Approval workflows'],
  },
  {
    icon: BarChart3,
    color: 'bg-rose-100 text-rose-600',
    glow: 'from-rose-400/20 to-rose-600/5',
    badge: 'Real-time',
    title: 'Hiring Analytics',
    description:
      'Track every stage of your hiring funnel with live dashboards. Spot bottlenecks, measure diversity, and report with one click.',
    bullets: ['Funnel drop-off analysis', 'DEI reporting', 'Custom KPI dashboards'],
  },
  {
    icon: Puzzle,
    color: 'bg-cyan-100 text-cyan-600',
    glow: 'from-cyan-400/20 to-cyan-600/5',
    badge: '50+ integrations',
    title: 'Seamless Integrations',
    description:
      'Plug into your existing HR tech stack — Slack, Greenhouse, Workday, BambooHR, LinkedIn — in minutes with zero code.',
    bullets: ['Native ATS sync', 'Slack / Teams alerts', 'Open REST API & webhooks'],
  },
]

function FeatureCard({ feature, index }) {
  const Icon = feature.icon

  return (
    <StaggerItem>
      <motion.div
        className="
          relative group bg-white rounded-3xl p-7
          border border-gray-100
          hover:border-brand-200 hover:shadow-card-hover
          transition-all duration-300 ease-out
          h-full flex flex-col
        "
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
      >
        {/* Glow bg */}
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

        <div className="relative z-10 flex flex-col h-full">
          {/* Icon + badge */}
          <div className="flex items-start justify-between mb-5">
            <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center`}>
              <Icon size={22} />
            </div>
            <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
              {feature.badge}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
            {feature.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-1">
            {feature.description}
          </p>

          {/* Bullets */}
          <ul className="space-y-2 mb-5">
            {feature.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 size={14} className="text-brand-500 shrink-0" />
                {b}
              </li>
            ))}
          </ul>

          {/* Learn more */}
          <button className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 group/link w-fit mt-auto hover:gap-2.5 transition-all duration-150">
            Learn more
            <ArrowRight size={14} className="transition-transform duration-150 group-hover/link:translate-x-0.5" />
          </button>
        </div>
      </motion.div>
    </StaggerItem>
  )
}

export default function Features() {
  return (
    <section id="features" className="section-pad bg-gray-50/50">
      <div className="container-xl">
        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-100 rounded-full px-4 py-1.5 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
            <span className="text-sm font-medium text-brand-700">Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-gray-900 leading-[1.15] mb-4">
            Everything you need to{' '}
            <span className="gradient-text">hire remotely</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            From sourcing to offer letter — RemoteRecruit gives your team a
            single platform to run a modern, inclusive hiring process.
          </p>
        </AnimatedSection>

        {/* Feature grid */}
        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          staggerDelay={0.08}
          containerDelay={0.1}
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
