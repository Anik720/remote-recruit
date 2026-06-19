import AnimatedSection, { StaggerContainer, StaggerItem } from '../ui/AnimatedSection'

const freeFeatures = [
  { label: '1 Active Job', included: true },
  { label: 'Basic List Placement', included: true },
  { label: 'Unlimited Job Applicants', included: false },
  { label: 'Invite Anyone to Apply to Your Jobs', included: false },
]

const premiumFeatures = [
  { label: 'Unlimited Job Posts', included: true },
  { label: 'Instant Job Post Approval', included: true },
  { label: 'Premium List Placement', included: true },
  { label: 'Unlimited Job Applicants', included: true },
]

function CheckIcon({ included }) {
  if (included) {
    return (
      <div className="w-6 h-6 rounded-full bg-rr-blue flex items-center justify-center shrink-0">
        <svg width="11" height="9" viewBox="0 0 11 9" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 4.5L3.8 7.5L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    )
  }
  return (
    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
      <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L8 8M8 1L1 8" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  )
}

/* Feather / flame icon for Premium badge */
function FeatherSVG() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M7 1C7 1 2 5.5 2 9.5C2 12.537 4.239 15 7 15C9.761 15 12 12.537 12 9.5C12 7 10 5 10 5C10 5 9 7 7.5 7C6 7 5 6 5 4.5C5 3 6 2 7 1Z"
        fill="#334155"
      />
    </svg>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white">
      <div className="container-xl py-20">
        {/* Heading */}
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Help Is One Click Away
          </h2>
        </AnimatedSection>

        {/* Plans */}
        <StaggerContainer
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          staggerDelay={0.1}
        >
          {/* ─── Free / Basic ─── */}
          <StaggerItem className="flex flex-col">
            {/* Card */}
            <div className="bg-white rounded-3xl shadow-card border border-gray-100 p-6 mb-5 flex-1">
              <div className="flex gap-5 items-start">
                {/* Info box */}
                <div
                  className="rounded-2xl flex flex-col items-center justify-center px-6 py-8 shrink-0"
                  style={{ background: '#E9ECF4', minWidth: '130px' }}
                >
                  <div className="text-[32px] font-extrabold text-rr-teal leading-none mb-1.5">
                    Free
                  </div>
                  <div className="text-gray-400 font-medium text-sm">Basic</div>
                </div>

                {/* Feature list */}
                <ul className="flex-1 space-y-4 py-2">
                  {freeFeatures.map((f) => (
                    <li key={f.label} className="flex items-start gap-3">
                      <CheckIcon included={f.included} />
                      <span
                        className={`text-sm leading-snug ${
                          f.included ? 'text-gray-800 font-medium' : 'text-gray-400'
                        }`}
                      >
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Button */}
            <button
              className="
                w-full py-4 text-base font-bold
                border-2 rounded-2xl
                transition-all duration-200
                hover:bg-rr-blue hover:text-white hover:border-rr-blue
              "
              style={{ borderColor: '#1A3F8E', color: '#1A3F8E', background: 'white' }}
            >
              Get Started
            </button>
          </StaggerItem>

          {/* ─── Premium ─── */}
          <StaggerItem className="flex flex-col">
            {/* Card */}
            <div className="bg-white rounded-3xl shadow-card border border-gray-100 p-6 mb-5 flex-1">
              <div className="flex gap-5 items-start">
                {/* Info box */}
                <div
                  className="rounded-2xl flex flex-col items-center px-5 py-5 shrink-0"
                  style={{ background: '#F4F6FA', minWidth: '130px' }}
                >
                  {/* Premium badge row */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="w-7 h-7 rounded-full bg-rr-teal-bg flex items-center justify-center">
                      <FeatherSVG />
                    </div>
                    <span className="text-sm font-bold text-gray-900">Premium</span>
                  </div>
                  {/* Price */}
                  <div className="text-[30px] font-extrabold leading-none mb-1" style={{ color: '#2B5FC7' }}>
                    $79.99
                  </div>
                  <div className="text-gray-400 text-sm text-center">Per Month</div>
                </div>

                {/* Feature list */}
                <ul className="flex-1 space-y-4 py-2">
                  {premiumFeatures.map((f) => (
                    <li key={f.label} className="flex items-start gap-3">
                      <CheckIcon included={true} />
                      <span className="text-sm text-gray-800 font-medium leading-snug">
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Button */}
            <button
              className="
                w-full py-4 text-base font-bold text-white
                rounded-2xl transition-all duration-200 hover:opacity-90
              "
              style={{ background: 'linear-gradient(135deg, #2B5FC7 0%, #1A3F8E 100%)' }}
            >
              Get Started
            </button>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  )
}
