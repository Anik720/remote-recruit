import AnimatedSection from '../ui/AnimatedSection'

function ProfileMockup() {
  return (
    <div className="select-none" aria-hidden="true">
      {/* Teal dot — top right accent */}
      <div className="relative">
        <div className="absolute -top-5 right-14 w-5 h-5 rounded-full z-20" style={{ background: '#22C5D0' }} />

        {/* Card wrapper — relative, no overflow so floating avatar shows */}
        <div className="relative">

          {/* Main profile card */}
          <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.10)' }}>

            {/* Blue gradient banner with purple blob decorations */}
            <div
              className="relative px-5 py-5 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #2D63C8 0%, #1A3F8E 100%)' }}
            >
              {/* Purple / violet organic blobs */}
              <div className="absolute -right-4 -top-8 w-36 h-36 rounded-full" style={{ background: 'rgba(130,80,220,0.55)' }} />
              <div className="absolute right-10 top-1 w-20 h-20 rounded-full" style={{ background: 'rgba(160,110,255,0.40)' }} />
              <div className="absolute right-0 bottom-0 w-14 h-14 rounded-full" style={{ background: 'rgba(100,60,200,0.45)' }} />
              <div className="relative z-10">
                <div className="text-white font-bold text-[15px] leading-tight">102 Jobs Completed!</div>
                <div className="text-white/65 text-[11px] mt-0.5">$100,000 Earned over 12 Months</div>
              </div>
            </div>

            {/* Profile info row */}
            <div className="px-4 py-3 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                {/* Small avatar */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: '#F59E0B' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </div>

                {/* Name + green dot */}
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  <span className="text-[13px] font-bold text-gray-900">Dylan B.</span>
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: '#22C55E' }} />
                </div>

                {/* Play button circle */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: '#2B5FC7' }}
                >
                  <svg width="11" height="13" viewBox="0 0 11 13" fill="white">
                    <path d="M0 0L11 6.5L0 13V0Z" />
                  </svg>
                </div>

                {/* Edit Profile button */}
                <button
                  className="text-[9px] font-semibold text-white px-3 py-1.5 rounded-full shrink-0"
                  style={{ background: '#2B5FC7' }}
                >
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Tabs row */}
            <div className="flex gap-5 px-4 py-2 border-b border-gray-100">
              {['About', 'Reviews', 'Portfolio'].map((tab, i) => (
                <button
                  key={tab}
                  className="text-[10px] font-semibold pb-1"
                  style={i === 0
                    ? { color: '#2B5FC7', borderBottom: '2px solid #2B5FC7' }
                    : { color: '#9CA3AF' }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Bio content — 2 columns */}
            <div className="grid grid-cols-2 gap-3 px-4 py-3">
              <div>
                <div className="text-[8px] font-semibold text-gray-500 mb-1">About Dylan</div>
                <div className="text-[7.5px] text-gray-400 leading-relaxed">
                  Full-stack developer with 6+ years building scalable web apps and mobile products.
                </div>
                <div className="mt-2 flex gap-1 flex-wrap">
                  <span className="text-[5.5px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">Full Time</span>
                  <span className="text-[5.5px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">Front End</span>
                </div>
              </div>
              <div>
                <div className="text-[8px] font-semibold text-gray-500 mb-1">Dylan's Bio</div>
                <div className="text-[7.5px] text-gray-400 leading-relaxed">
                  Passionate about clean code, great UX, and delivering results. Available for remote work worldwide.
                </div>
              </div>
            </div>
          </div>

          {/* Large floating avatar — extends outside card right edge */}
          <div
            className="absolute top-[42%] -right-10 w-[82px] h-[82px] rounded-full overflow-hidden z-20"
            style={{ boxShadow: '0 6px 20px rgba(0,0,0,0.18)' }}
          >
            <div className="w-full h-full flex items-end justify-center overflow-hidden" style={{ background: '#374151' }}>
              {/* Silhouette person avatar */}
              <svg width="60" height="72" viewBox="0 0 60 72" fill="none">
                <circle cx="30" cy="22" r="16" fill="#6B7280" />
                <path d="M0 72 C0 52 12 42 30 42 C48 42 60 52 60 72Z" fill="#6B7280" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Past Client Feedback card */}
      <div
        className="bg-white rounded-2xl flex items-center gap-3 px-4 py-3 mt-4"
        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.09)' }}
      >
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
          style={{ background: '#F59E0B', border: '3px solid #FCD34D' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
          </svg>
        </div>
        <div>
          <div className="text-[11px] font-semibold mb-0.5" style={{ color: '#22C5D0' }}>Past Client Feedback</div>
          <div className="text-sm font-bold text-gray-900">Best Developer Ever!</div>
        </div>
      </div>

      {/* Skill pills — two rows of 3 */}
      <div className="mt-4 space-y-2.5">
        {[['Python Dev', 'Javascript', 'Front End'], ['Back End', 'IOS Development', '+12']].map((row, ri) => (
          <div key={ri} className="flex gap-2">
            {row.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-xl text-[11px] font-medium bg-white text-gray-700 border border-gray-200"
              >
                {tag}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ShowcaseTalents() {
  return (
    <section id="showcase" className="section-pad bg-white relative overflow-hidden">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-10 items-start">
          {/* Left: Text */}
          <AnimatedSection variant="fadeLeft" className="lg:pt-10">
            <div className="rr-badge mb-6">Custom Profile</div>
            <h2 className="text-3xl sm:text-[38px] lg:text-[42px] font-extrabold text-gray-900 leading-[1.15] tracking-tight mb-6">
              Showcase Your Talents
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Personalize your profile with everything that makes you unique.
              Add an introductory video and other media for a personal touch
              that stands out to employers and candidates.
            </p>
          </AnimatedSection>

          {/* Right: Mockup */}
          <AnimatedSection variant="fadeRight">
            <ProfileMockup />
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
