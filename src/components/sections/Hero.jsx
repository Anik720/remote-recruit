import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col rr-gradient-bg overflow-hidden">
      {/* Subtle radial glow — right side */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-2/3 h-full"
          style={{ background: 'radial-gradient(ellipse at 80% 30%, rgba(74,122,224,0.35) 0%, transparent 55%)' }}
        />
      </div>

      {/* Decorative concentric arc circles — bottom-right */}
      <div
        className="absolute pointer-events-none"
        style={{ right: '-80px', bottom: '220px' }}
        aria-hidden="true"
      >
        <svg width="580" height="520" viewBox="0 0 580 520" fill="none">
          <circle cx="480" cy="460" r="200" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
          <circle cx="480" cy="460" r="300" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
          <circle cx="480" cy="460" r="400" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Centered content */}
      <div className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-[780px] mx-auto">
          <motion.h1
            className="text-[52px] sm:text-[60px] lg:text-[68px] font-extrabold text-white leading-tight tracking-tight mb-8"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            RemoteRecruit&rsquo;s Difference
          </motion.h1>

          <motion.p
            className="text-lg lg:text-[19px] text-white/85 leading-relaxed max-w-[680px] mx-auto"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            RemoteRecruit is connecting the world with an easy-to-use platform that lets
            full-time, part-time, and freelance workers showcase their talents to
            businesses that need them. With no paywalls, no fees, and no barriers,
            there&rsquo;s nothing but you, your talents, and the next step in your career.
          </motion.p>
        </div>
      </div>

      {/*
        ── Wave separator ──
        3 layers (back → front):
          1. Dark-teal blob  – sits behind bright teal, peeks out at edges
          2. Bright teal blob – the main teal organic shape at bottom-left
          3. White wave       – sweeps from lower-left to upper-right

        viewBox 0 0 1440 280, rendered at 280 px tall so the wave
        occupies a significant portion of the hero bottom — matching the Figma.
      */}
      <div className="relative flex-shrink-0" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          className="w-full block"
          style={{ height: '280px' }}
        >
          {/* 1. Dark teal — behind, wider & taller than bright teal */}
          <path
            fill="#1899A6"
            d="M0,130 C100,105 300,90 480,125
               C620,155 740,215 840,280
               L0,280 Z"
          />

          {/* 2. Bright teal — the main visible teal blob */}
          <path
            fill="#22C5D0"
            d="M0,155 C80,132 240,115 400,142
               C540,165 670,225 770,280
               L0,280 Z"
          />

          {/* 3. White wave — sweeps from bottom-left to upper-right */}
          <path
            fill="white"
            d="M0,248 C180,230 430,175 720,125
               C920,94 1180,82 1440,90
               L1440,280 L0,280 Z"
          />
        </svg>
      </div>
    </section>
  )
}
