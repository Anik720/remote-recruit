import { Star, Quote } from 'lucide-react'
import AnimatedSection, { StaggerContainer, StaggerItem } from '../ui/AnimatedSection'

const testimonials = [
  {
    quote:
      "RemoteRecruit completely transformed our hiring process. We went from a 60-day time-to-hire down to 18 days. The AI matching is uncannily accurate — it surfaced candidates we never would have found through LinkedIn.",
    name: 'Jessica Park',
    role: 'VP of Engineering',
    company: 'Streamline AI',
    initials: 'JP',
    color: 'from-violet-400 to-brand-600',
    stars: 5,
  },
  {
    quote:
      "We scaled our team from 8 to 47 people across 12 countries in a single quarter. The collaborative scorecards kept everyone aligned and the video interview feature alone saved us thousands in travel costs.",
    name: 'Omar Hassan',
    role: 'Co-founder & CEO',
    company: 'NexaFlow',
    initials: 'OH',
    color: 'from-emerald-400 to-cyan-500',
    stars: 5,
  },
  {
    quote:
      "The analytics dashboard gave us visibility we never had before. We discovered our offer acceptance rate was dropping at a specific stage and fixed it immediately. RemoteRecruit pays for itself every month.",
    name: 'Anika Müller',
    role: 'Head of Talent',
    company: 'CloudBase GmbH',
    initials: 'AM',
    color: 'from-rose-400 to-orange-500',
    stars: 5,
  },
  {
    quote:
      "As a fully distributed startup, hiring remotely used to be our biggest bottleneck. Now it's one of our competitive advantages. The integrations with our existing tools (Slack, Notion, Linear) work perfectly out of the box.",
    name: 'Kai Watanabe',
    role: 'CTO',
    company: 'Hyperform',
    initials: 'KW',
    color: 'from-amber-400 to-orange-500',
    stars: 5,
  },
  {
    quote:
      "The DEI features are genuinely thoughtful — not just a checkbox. Blind screening reduced our interviewer bias and our team diversity metrics improved 40% within two quarters of using RemoteRecruit.",
    name: 'Simone Adeyemi',
    role: 'Chief People Officer',
    company: 'Meridian Health',
    initials: 'SA',
    color: 'from-pink-400 to-rose-500',
    stars: 5,
  },
  {
    quote:
      "I was skeptical of yet another HR tool, but RemoteRecruit is different. It genuinely removes friction from every step. Our engineering managers actually enjoy doing interviews now — that says everything.",
    name: 'Carlos Reyes',
    role: 'Director of Recruiting',
    company: 'Vanta Labs',
    initials: 'CR',
    color: 'from-blue-400 to-brand-500',
    stars: 5,
  },
]

function TestimonialCard({ t, index }) {
  return (
    <StaggerItem>
      <div className="
        group bg-white rounded-2xl p-8 h-full flex flex-col
        border border-gray-100
        hover:border-rr-blue/20 hover:shadow-card-lg
        transition-all duration-300
      ">
        {/* Stars */}
        <div className="flex gap-1 mb-5">
          {[...Array(t.stars)].map((_, i) => (
            <Star key={i} size={16} className="text-amber-400 fill-current" />
          ))}
        </div>

        {/* Quote icon */}
        <Quote size={24} className="text-rr-blue/20 mb-4" />

        {/* Text */}
        <p className="text-gray-700 leading-relaxed text-[15px] flex-1 mb-6">
          "{t.quote}"
        </p>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
            {t.initials}
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">{t.name}</div>
            <div className="text-xs text-gray-500">{t.role} · {t.company}</div>
          </div>
        </div>
      </div>
    </StaggerItem>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-gray-50/50">
      <div className="container-xl">
        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-6">
            <Star size={14} className="text-amber-500 fill-current" />
            <span className="text-sm font-semibold text-amber-700">4.9 / 5 from 2,400+ reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight text-gray-900 leading-[1.15] mb-5">
            Loved by hiring teams
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Don't take our word for it — here's what people building world-class
            distributed teams have to say about RemoteRecruit.
          </p>
        </AnimatedSection>

        {/* Grid */}
        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.08}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
