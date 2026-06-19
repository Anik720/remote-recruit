import AnimatedSection from '../ui/AnimatedSection'

const features = [
  'Up to 25 active job posts',
  'Premium Placement & Visibility',
  'Messaging anyone, unlimited',
  'Unlimited invites',
  'View all applicants',
  'Unlimited invites to jobseekers',
]

function MembershipCardMockup() {
  return (
    <div className="relative select-none" aria-hidden="true">
      {/* Small teal dot — top-left accent */}
      <div
        className="absolute -top-4 left-4 w-5 h-5 rounded-full z-10"
        style={{ background: '#22C5D0' }}
      />

      {/* Outer wrapper — relative, no overflow so RR badge shows outside */}
      <div className="relative">

        {/* Main membership card — light lavender background */}
        <div
          className="rounded-3xl p-7 pt-9"
          style={{
            background: '#EEF2FA',
            boxShadow: '0 8px 40px rgba(43,95,199,0.10)',
          }}
        >
          {/* Tier label */}
          <div className="text-xs text-gray-400 mb-1 font-medium">Your Membership Tier</div>

          {/* Premium heading */}
          <div
            className="text-3xl font-extrabold mb-5 leading-tight"
            style={{ color: '#2B5FC7' }}
          >
            Premium
          </div>

          {/* FEATURES label */}
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-4">
            Features
          </div>

          {/* Feature list */}
          <ul className="space-y-3 mb-7">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <div
                  className="w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0"
                  style={{ background: '#2B5FC7' }}
                >
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-sm text-gray-800 font-medium">{f}</span>
              </li>
            ))}
          </ul>

          {/* Payment row — white card at bottom */}
          <div
            className="bg-white rounded-2xl px-4 py-3.5 flex items-center gap-3"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
          >
            {/* PayPal icon */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: '#F5F7FF' }}
            >
              {/* PayPal "P" — official style */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="24" height="24" rx="6" fill="white"/>
                <path d="M8.5 18.5l.6-3.5H7l2-11h5.2c2.2 0 3.6 1 3.3 3.2-.4 2.5-2 3.5-4.3 3.5H11l-.5 3H8.5z" fill="#003087"/>
                <path d="M9.5 13H11c2.2 0 3.8-1 4.2-3.3.3-2-.9-3-3-3H7.5l-2 11h2.1l.6-3.5.7-1.2z" fill="#009cde"/>
              </svg>
            </div>
            <div>
              <div className="text-[11px] font-semibold mb-0.5" style={{ color: '#2B5FC7' }}>
                Upcoming Payment In...
              </div>
              <div className="text-sm font-bold text-gray-900">14 Days - $79.99</div>
            </div>
          </div>
        </div>

        {/* RR circular badge — overlaps right edge of card, top-third area */}
        <div
          className="absolute top-[22%] -right-8 w-[72px] h-[72px] rounded-full flex items-center justify-center z-20"
          style={{
            background: 'linear-gradient(135deg, #22C5D0 0%, #2B5FC7 100%)',
            boxShadow: '0 6px 24px rgba(43,95,199,0.40)',
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 5h9.5a7 7 0 0 1 0 14H9L16 28h-5.5L5 19V5zm5 5v5h4.5a2.5 2.5 0 1 0 0-5H10z" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function FeeFree() {
  return (
    <section id="fee-free" className="section-pad bg-white relative overflow-hidden">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Mockup */}
          <AnimatedSection variant="fadeLeft" className="pt-6">
            <MembershipCardMockup />
          </AnimatedSection>

          {/* Right: Text */}
          <AnimatedSection variant="fadeRight">
            <div className="rr-badge mb-6">Actually Fee Free</div>
            <h2 className="text-3xl sm:text-[40px] lg:text-[46px] font-extrabold text-gray-900 leading-[1.15] tracking-tight mb-6">
              Fee-Free Forever
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We don't charge you fees and we don't put up paywalls.
              We're the bridge that connects job opportunities with the best
              candidates, with no middleman involved.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
