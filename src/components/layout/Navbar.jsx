import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

function RRLogo({ dark = false }) {
  return (
    <a href="#" className="flex flex-col leading-[1.15] focus-visible:outline-none" aria-label="RemoteRecruit home">
      <span className={`text-[20px] font-bold tracking-tight ${dark ? 'text-[#22C5D0]' : 'text-white'}`}>
        Remote
      </span>
      <span className="text-[20px] font-bold tracking-tight flex items-center gap-1">
        <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 0L10 6L0 12V0Z" fill="#22C5D0" />
        </svg>
        <span className={dark ? 'text-gray-900' : 'text-white'}>Recruit</span>
      </span>
    </a>
  )
}

const mobileNavItems = ['Features', 'How It Works', 'Pricing', 'FAQ']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'navbar-scrolled' : 'bg-transparent'}`}
      >
        <nav className="container-xl">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <RRLogo dark={scrolled} />

            {/* Desktop */}
            <div className="hidden lg:flex items-center gap-6">
              <button
                className={`text-sm font-semibold transition-colors duration-150 ${scrolled ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              >
                Sign In
              </button>
              <button
                className="text-sm font-semibold bg-rr-teal text-white px-7 py-2.5 rounded-full hover:bg-rr-teal-dark transition-colors duration-200 shadow-card"
              >
                Sign Up
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-30 bg-black/40 lg:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              key="drawer"
              className="fixed top-0 right-0 bottom-0 z-40 w-72 bg-white shadow-2xl lg:hidden flex flex-col"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100">
                <RRLogo dark />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 px-4 py-6 space-y-1">
                {mobileNavItems.map((label) => (
                  <a
                    key={label}
                    href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setMobileOpen(false)}
                    className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-rr-teal-bg hover:text-rr-teal-text transition-colors duration-150"
                  >
                    {label}
                  </a>
                ))}
              </div>

              <div className="px-4 pb-8 space-y-3 border-t border-gray-100 pt-4">
                <button className="w-full py-3 text-sm font-semibold text-gray-700 border border-gray-200 rounded-full hover:bg-gray-50 hover:border-gray-300 transition-colors duration-200">
                  Sign In
                </button>
                <button className="w-full py-3 text-sm font-semibold text-white bg-rr-teal rounded-full hover:bg-rr-teal-dark transition-colors duration-200">
                  Sign Up
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
