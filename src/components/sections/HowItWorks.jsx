import { motion } from 'framer-motion'
import { FileText, Sparkles, CheckCheck, ArrowRight } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import Button from '../ui/Button'

const steps = [
  {
    number: '01',
    icon: FileText,
    color: 'text-brand-600',
    bg: 'bg-brand-50',
    border: 'border-brand-100',
    title: 'Post your job in minutes',
    description:
      'Use our AI-assisted job builder to craft a compelling, inclusive job description. Set your requirements, budget, and timeline — we handle the rest.',
    tags: ['AI Job Builder', 'DEI Optimized', 'Global Reach'],
    visual: (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md bg-brand-600 flex items-center justify-center">
            <FileText size={12} className="text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-900">New Job Post</span>
        </div>
        {[
          { label: 'Job Title', val: 'Senior Frontend Engineer' },
          { label: 'Department', val: 'Engineering · Remote' },
          { label: 'Salary Range', val: '$120K – $160K / year' },
        ].map((row) => (
          <div key={row.label}>
            <div className="text-[10px] text-gray-400 mb-1">{row.label}</div>
            <div className="h-8 bg-gray-50 border border-gray-200 rounded-lg flex items-center px-3">
              <span className="text-xs text-gray-700">{row.val}</span>
            </div>
          </div>
        ))}
        <div className="pt-1">
          <div className="h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-xs font-semibold text-white">Publish Job →</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    icon: Sparkles,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
    title: 'AI surfaces your best candidates',
    description:
      'Our matching engine instantly screens your candidate pool, scores applicants across 50+ dimensions, and ranks them — so you only review the best.',
    tags: ['AI Scoring', 'Auto-ranking', 'Bias Reduction'],
    visual: (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 space-y-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-semibold text-gray-900">Top Matches</span>
          <span className="text-xs text-violet-600 font-medium">847 screened</span>
        </div>
        {[
          { init: 'SC', name: 'Sarah Chen', role: 'React · TypeScript', score: 97, color: 'bg-violet-100 text-violet-700' },
          { init: 'MR', name: 'Marcus Reid', role: 'Vue · Node.js', score: 94, color: 'bg-blue-100 text-blue-700' },
          { init: 'PS', name: 'Priya Sharma', role: 'React · Python', score: 91, color: 'bg-emerald-100 text-emerald-700' },
        ].map((c) => (
          <div key={c.name} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-xl">
            <div className={`w-8 h-8 rounded-lg ${c.color} flex items-center justify-center text-[11px] font-bold shrink-0`}>
              {c.init}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-gray-800">{c.name}</div>
              <div className="text-[10px] text-gray-400">{c.role}</div>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-12 h-1.5 bg-gray-200 rounded-full">
                <div className="h-full bg-violet-500 rounded-full" style={{ width: `${c.score}%` }} />
              </div>
              <span className="text-[10px] font-bold text-violet-600">{c.score}</span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: '03',
    icon: CheckCheck,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    title: 'Interview, decide & onboard',
    description:
      'Schedule interviews, collect structured team feedback, and send offers — all in one streamlined workflow. Onboard your new hire with automated checklists.',
    tags: ['1-Click Schedule', 'Team Scorecards', 'E-Signature Offers'],
    visual: (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-md bg-emerald-600 flex items-center justify-center">
            <CheckCheck size={12} className="text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-900">Hiring Pipeline</span>
        </div>
        {[
          { stage: 'Applied', count: 847, pct: 100, color: 'bg-gray-300' },
          { stage: 'AI Screened', count: 124, pct: 55, color: 'bg-blue-400' },
          { stage: 'Interviewed', count: 18, pct: 35, color: 'bg-violet-500' },
          { stage: 'Offer Sent', count: 3, pct: 15, color: 'bg-amber-400' },
          { stage: 'Hired', count: 1, pct: 8, color: 'bg-emerald-500' },
        ].map((s) => (
          <div key={s.stage} className="flex items-center gap-2">
            <span className="text-[10px] text-gray-500 w-20 shrink-0">{s.stage}</span>
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full">
              <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.pct}%` }} />
            </div>
            <span className="text-[10px] font-semibold text-gray-700 w-6 text-right">{s.count}</span>
          </div>
        ))}
      </div>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-white">
      <div className="container-xl">
        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 rounded-full px-4 py-1.5 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            <span className="text-sm font-medium text-violet-700">How It Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-gray-900 leading-[1.15] mb-4">
            Hire in days,{' '}
            <span className="gradient-text">not months</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Three simple steps replace weeks of back-and-forth, missed candidates,
            and scattered tools.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isEven = index % 2 === 1

            return (
              <div
                key={step.number}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isEven ? 'lg:[direction:rtl]' : ''}`}
              >
                {/* Text */}
                <AnimatedSection
                  variant={isEven ? 'fadeRight' : 'fadeLeft'}
                  className="[direction:ltr]"
                >
                  <div className={`inline-flex items-center gap-2 ${step.bg} ${step.border} border rounded-full px-4 py-1.5 mb-5`}>
                    <Icon size={14} className={step.color} />
                    <span className={`text-sm font-semibold ${step.color}`}>Step {step.number}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    {step.title}
                  </h3>

                  <p className="text-gray-500 leading-relaxed mb-6 text-lg">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className={`flex items-center gap-2 font-semibold ${step.color} text-sm group`}>
                    Learn more
                    <ArrowRight size={15} className="transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                </AnimatedSection>

                {/* Visual */}
                <AnimatedSection
                  variant={isEven ? 'fadeLeft' : 'fadeRight'}
                  className="[direction:ltr]"
                >
                  <div className="relative">
                    {/* Big step number bg */}
                    <div className="absolute -top-6 -left-4 text-[120px] font-black text-gray-100 select-none leading-none z-0 pointer-events-none">
                      {step.number}
                    </div>
                    <div className="relative z-10 max-w-sm mx-auto lg:max-w-none">
                      {step.visual}
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection className="text-center mt-20">
          <Button variant="primary" size="xl" className="group">
            Start hiring smarter today
            <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
