import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import Button from '../ui/Button'

const perks = [
  'No credit card required',
  '14-day free trial',
  'Setup in under 20 minutes',
]

export default function CTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="section-pad relative overflow-hidden bg-white">
      <div className="container-xl">
        <AnimatedSection>
          <div className="
            relative rounded-[32px] overflow-hidden
            bg-gradient-to-br from-brand-600 via-brand-700 to-violet-700
            px-6 py-16 sm:px-12 sm:py-20 lg:px-20
            text-center
          ">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-violet-400/10 blur-3xl" />
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-3xl mx-auto">
              <motion.div
                className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Sparkles size={12} className="text-amber-300" />
                <span className="text-sm font-medium text-white">Join 10,000+ companies hiring smarter</span>
              </motion.div>

              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4 text-balance"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 }}
              >
                Start building your dream remote team today
              </motion.h2>

              <motion.p
                className="text-lg text-brand-200 mb-10 leading-relaxed"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2 }}
              >
                Sign up free and post your first job in under 5 minutes.
                No contracts, no commitments, cancel anytime.
              </motion.p>

              {/* Email form */}
              <motion.div
                className="max-w-xl mx-auto mb-8"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.3 }}
              >
                {submitted ? (
                  <div className="flex items-center justify-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-6 py-4">
                    <CheckCircle2 size={20} className="text-emerald-400" />
                    <span className="text-white font-medium">
                      We'll be in touch at <strong>{email}</strong> shortly!
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your work email"
                      required
                      className="
                        flex-1 px-5 py-3.5 rounded-xl
                        bg-white/10 border border-white/20
                        text-white placeholder-brand-300
                        text-sm font-medium
                        focus:outline-none focus:border-white/50 focus:bg-white/15
                        transition-all duration-200
                      "
                    />
                    <Button type="submit" variant="white" size="lg" className="whitespace-nowrap group shrink-0">
                      Get started free
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </Button>
                  </form>
                )}
              </motion.div>

              {/* Perks */}
              <motion.div
                className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {perks.map((perk) => (
                  <div key={perk} className="flex items-center gap-2 text-sm text-brand-200">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    {perk}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
