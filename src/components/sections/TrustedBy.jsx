import AnimatedSection from '../ui/AnimatedSection'

const companies = [
  { name: 'Stripe', tagline: 'Stripe' },
  { name: 'Notion', tagline: 'Notion' },
  { name: 'Linear', tagline: 'Linear' },
  { name: 'Vercel', tagline: 'Vercel' },
  { name: 'Figma', tagline: 'Figma' },
  { name: 'Loom', tagline: 'Loom' },
  { name: 'Pitch', tagline: 'Pitch' },
  { name: 'Framer', tagline: 'Framer' },
]

function LogoItem({ name }) {
  return (
    <div className="flex items-center justify-center px-8 shrink-0">
      <span className="text-lg font-bold text-gray-400 tracking-tight select-none">{name}</span>
    </div>
  )
}

export default function TrustedBy() {
  return (
    <section className="py-18 border-y border-gray-100 bg-white/50 overflow-hidden">
      <div className="container-xl mb-12">
        <AnimatedSection>
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest">
            Trusted by leading companies
          </p>
        </AnimatedSection>
      </div>

      {/* Infinite scrolling marquee */}
      <div className="relative flex overflow-x-hidden" aria-hidden="true">
        <div className="marquee-track flex whitespace-nowrap">
          {[...companies, ...companies].map((c, i) => (
            <LogoItem key={`${c.name}-${i}`} name={c.name} />
          ))}
        </div>
      </div>
    </section>
  )
}
