import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react'

function RRLogo() {
  return (
    <div className="flex flex-col leading-snug">
      <span className="text-xl font-bold text-white tracking-tight">Remote</span>
      <span className="text-xl font-bold tracking-tight flex items-center gap-1">
        <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 0L10 6L0 12V0Z" fill="#22C5D0" />
        </svg>
        <span className="text-rr-teal">Recruit</span>
      </span>
    </div>
  )
}

// Snapchat ghost icon (not in lucide, hand-crafted)
function SnapchatIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.206 1c.742 0 3.564.25 4.876 3.24.378.87.286 2.35.213 3.527l-.014.26c.212-.03.44-.04.677-.02.51.04.945.28 1.194.65.22.325.27.714.14 1.064-.26.695-1.12 1.02-1.644 1.196a3.1 3.1 0 0 0-.346.14c-.06.04-.093.076-.096.096.007.13.185.48.576.902.43.46.978.887 1.636 1.27.213.124.584.3.87.374a.45.45 0 0 1 .347.484c-.052.375-.47.634-.854.75a6.33 6.33 0 0 1-1.5.218c-.14 0-.28-.006-.408-.02-.105-.01-.21-.024-.315-.04-.132.248-.332.61-.82.75-.38.11-.763.07-1.22-.02-.418-.083-.89-.21-1.512-.034-.46.13-.88.44-1.24.698-.41.294-.854.597-1.356.597-.503 0-.947-.303-1.358-.597-.36-.258-.78-.568-1.24-.698-.622-.176-1.094-.05-1.513.034-.457.09-.84.13-1.22.02-.487-.14-.688-.502-.82-.75-.104.016-.21.03-.314.04-.127.014-.268.02-.408.02a6.33 6.33 0 0 1-1.5-.218c-.385-.116-.803-.375-.855-.75a.45.45 0 0 1 .347-.484c.286-.074.657-.25.87-.374.658-.383 1.207-.81 1.636-1.27.39-.422.57-.772.576-.9-.003-.022-.036-.06-.096-.1a3.1 3.1 0 0 0-.346-.14c-.524-.176-1.384-.5-1.644-1.195-.13-.35-.08-.74.14-1.065.25-.37.685-.61 1.194-.65.237-.02.465-.01.677.02l-.014-.26c-.073-1.176-.165-2.657.213-3.528C8.642 1.25 11.464 1 12.206 1z" />
    </svg>
  )
}

function XIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  )
}

const socials = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: XIcon, label: 'X (Twitter)' },
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Linkedin, label: 'LinkedIn' },
  { Icon: SnapchatIcon, label: 'Snapchat' },
]

function RRIcon() {
  return (
    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #22C5D0 0%, #2B5FC7 100%)' }}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 2h7a4.5 4.5 0 0 1 0 9H5.5L11 17H7.5L2 11V2zm3.5 3.5v3H7a1.5 1.5 0 1 0 0-3H5.5z" />
      </svg>
    </div>
  )
}

export default function Footer() {
  return (
    <footer>
      {/* Wave separator: white (pricing) → blue (footer) */}
      <div className="bg-white block leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          style={{ display: 'block', marginBottom: '-2px' }}
        >
          <path
            fill="#2D63C8"
            d="M0,45 C240,80 480,10 720,50 C960,90 1200,20 1440,55 L1440,90 L0,90Z"
          />
        </svg>
      </div>

      <div className="rr-gradient-bg relative overflow-hidden">
        {/* Subtle glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-15" style={{ background: 'radial-gradient(ellipse at top right, #3A72D4, transparent 60%)' }} />
        </div>

        {/* Main row: Logo left, Socials right */}
        <div className="relative container-xl py-16 border-b border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-10">
            {/* Logo */}
            <RRLogo />

            {/* Social icons */}
            <div className="flex items-center gap-4" role="list" aria-label="Social media links">
              {socials.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  role="listitem"
                  className="
                    w-11 h-11 rounded-full border border-white/30
                    flex items-center justify-center
                    text-white/80 hover:text-white hover:border-white/80 hover:bg-white/10
                    transition-all duration-200
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-rr-blue
                  "
                >
                  <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom divider + RR icon */}
      <div className="relative border-t border-white/15">
        <div className="container-xl py-6 flex items-center justify-center">
          <RRIcon />
        </div>
      </div>
      </div>
    </footer>
  )
}
