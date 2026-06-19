import AnimatedSection from '../ui/AnimatedSection'

function JobBoardMockup() {
  return (
    <div className="select-none relative" aria-hidden="true">
      {/* Teal dot — top accent */}
      <div className="absolute -top-5 right-14 w-5 h-5 rounded-full z-20" style={{ background: '#22C5D0' }} />

      {/* ── Dashboard card wrapper ── */}
      <div className="relative">

        {/* Main dashboard card */}
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100" style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.10)' }}>
          <div className="flex" style={{ height: '265px' }}>

            {/* Dark navy sidebar */}
            <div className="w-[88px] shrink-0 py-4 px-3 flex flex-col" style={{ background: '#1A3F8E' }}>
              <div className="mb-5 leading-tight">
                <div className="text-[9px] font-bold text-white">Remote</div>
                <div className="flex items-center gap-0.5">
                  <svg width="5" height="7" viewBox="0 0 5 7" fill="none"><path d="M0 0L5 3.5L0 7V0Z" fill="#22C5D0"/></svg>
                  <span className="text-[9px] font-bold" style={{ color: '#22C5D0' }}>Recruit</span>
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 rounded px-1.5 py-1.5" style={{ background: 'rgba(255,255,255,0.18)' }}>
                  <svg width="7" height="7" viewBox="0 0 7 7" fill="white"><rect x="0" y="0" width="3" height="3" rx="0.5"/><rect x="4" y="0" width="3" height="3" rx="0.5"/><rect x="0" y="4" width="3" height="3" rx="0.5"/><rect x="4" y="4" width="3" height="3" rx="0.5"/></svg>
                  <span className="text-[7px] font-semibold text-white">Find Work</span>
                </div>
                <div className="flex items-center gap-1.5 px-1.5 py-1.5">
                  <svg width="7" height="7" viewBox="0 0 7 7" fill="none"><rect x="0.5" y="0.5" width="6" height="6" rx="1" stroke="white" strokeOpacity="0.4" strokeWidth="0.8"/><path d="M1.5 2h4M1.5 3.5h4M1.5 5h2.5" stroke="white" strokeOpacity="0.4" strokeWidth="0.6" strokeLinecap="round"/></svg>
                  <span className="text-[7px] text-white/40">Your Jobs</span>
                  <div className="ml-auto w-3.5 h-3.5 rounded-full flex items-center justify-center text-[5px] text-white font-bold" style={{ background: '#22C5D0' }}>6</div>
                </div>
                <div className="flex items-center gap-1.5 px-1.5 py-1.5">
                  <svg width="7" height="7" viewBox="0 0 7 7" fill="none"><circle cx="3.5" cy="3.5" r="3" stroke="white" strokeOpacity="0.4" strokeWidth="0.8"/><circle cx="3.5" cy="3.5" r="1.2" fill="white" fillOpacity="0.4"/></svg>
                  <span className="text-[7px] text-white/40">Settings</span>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 p-3 bg-white min-w-0">
              <div className="text-[7px] text-gray-400 mb-0.5">Welcome Max</div>
              <div className="text-[11px] font-bold text-gray-900 mb-3">Let&apos;s Find Work</div>
              <div className="flex gap-1 mb-2.5">
                <div className="flex-1 h-[22px] bg-gray-50 border border-gray-200 rounded-lg flex items-center px-2">
                  <span className="text-[6px] text-gray-400 flex-1">Most Recent Jobs</span>
                  <svg width="6" height="6" viewBox="0 0 6 6" fill="none"><path d="M1.5 2.5L3 4L4.5 2.5" stroke="#D1D5DB" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div className="h-[22px] w-[50px] bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center gap-0.5">
                  <svg width="6" height="6" viewBox="0 0 6 6" fill="none"><circle cx="2.5" cy="2.5" r="2" stroke="#9CA3AF" strokeWidth="0.8"/><path d="M4 4L5.5 5.5" stroke="#9CA3AF" strokeWidth="0.8" strokeLinecap="round"/></svg>
                  <span className="text-[6px] text-gray-400">Search</span>
                </div>
              </div>
              <div className="flex gap-1 mb-2.5 flex-wrap">
                {['UI/UX', 'Front End', 'Back End', 'Data Science', 'Sales'].map((t, i) => (
                  <div key={t} className="px-1.5 py-0.5 rounded text-[5.5px] font-semibold"
                    style={i === 0 ? { background: '#2B5FC7', color: 'white' } : { background: '#F3F4F6', color: '#6B7280' }}>
                    {t}
                  </div>
                ))}
              </div>
              <div className="text-[6.5px] font-semibold text-gray-700 mb-1.5">Recent Jobs</div>
              <div className="space-y-1.5">
                <div className="bg-gray-50 rounded-lg p-1.5 border border-gray-100">
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="text-[5px] font-bold bg-gray-300 text-gray-700 px-1 py-0.5 rounded">Bungie</span>
                    <span className="text-[4.5px] text-orange-400 font-bold">HOURLY</span>
                    <span className="text-[4.5px] text-gray-400">Full Time · Sales</span>
                  </div>
                  <div className="text-[6px] text-gray-700 leading-tight">Senior UI/UX Designer needed for ongoing support</div>
                </div>
                <div className="rounded-lg p-1.5" style={{ background: '#2B5FC7' }}>
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="text-[5px] font-bold text-white/80">The Vanguard</span>
                    <span className="text-[5px] font-bold" style={{ color: '#22C5D0' }}>$2,500</span>
                  </div>
                  <div className="text-[6px] text-white leading-tight">Senior UI/UX Designer needed for ongoing support</div>
                </div>
              </div>
            </div>

            {/* Filter panel */}
            <div className="w-[65px] shrink-0 bg-gray-50 border-l border-gray-100 p-2">
              <div className="text-[6.5px] font-semibold text-gray-700 mb-2">Filter</div>
              {['Full Time', 'Part Time', 'Hourly', 'Fixed Rate', 'Worldwide'].map((f, i) => (
                <div key={f} className="flex items-center gap-1 mb-1.5">
                  <div className="w-2 h-2 rounded-sm shrink-0 border"
                    style={[0, 2].includes(i) ? { background: '#2B5FC7', borderColor: '#2B5FC7' } : { background: 'white', borderColor: '#D1D5DB' }} />
                  <span className="text-[5.5px] text-gray-500 leading-tight">{f}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* RR circular badge — right edge of dashboard, center-bottom */}
        <div
          className="absolute top-[50%] -right-8 w-[68px] h-[68px] rounded-full flex items-center justify-center z-20"
          style={{
            background: 'linear-gradient(135deg, #22C5D0 0%, #2B5FC7 100%)',
            boxShadow: '0 6px 20px rgba(43,95,199,0.4)',
          }}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4h9a6 6 0 0 1 0 12H8.5L15 24h-5L4 16V4zm4.5 4v4.5H12a2.25 2.25 0 1 0 0-4.5H8.5z" />
          </svg>
        </div>
      </div>

      {/* ── Candidate cards — overlapping dashboard bottom, staggered ── */}

      {/* Python Developer — Felonious Gru */}
      <div
        className="relative z-10"
        style={{ marginTop: '-45px', marginLeft: '8%', maxWidth: '300px' }}
      >
        <div
          className="bg-white rounded-2xl flex items-center gap-3.5 px-4 py-3.5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.09)' }}
        >
          {/* Avatar with gold ring */}
          <div
            className="w-[50px] h-[50px] rounded-full overflow-hidden shrink-0 flex items-end justify-center"
            style={{ border: '2.5px solid #F5A623', background: '#374151' }}
          >
            <svg viewBox="0 0 44 44" fill="none" width="44" height="44">
              <circle cx="22" cy="16" r="9" fill="#6B7280" />
              <path d="M4 44 C4 30 11 25 22 25 C33 25 40 30 40 44Z" fill="#6B7280" />
            </svg>
          </div>
          <div>
            <div className="text-[13px] font-semibold" style={{ color: '#22C5D0' }}>Python Developer</div>
            <div className="text-[15px] font-bold text-gray-900 leading-tight">Felonious Gru</div>
          </div>
        </div>
      </div>

      {/* Front End Wizard — Mel Muselphiem */}
      <div
        className="relative z-10"
        style={{ marginTop: '14px', marginLeft: '22%', maxWidth: '300px' }}
      >
        <div
          className="bg-white rounded-2xl flex items-center gap-3.5 px-4 py-3.5"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.09)' }}
        >
          {/* Avatar with blue ring */}
          <div
            className="w-[50px] h-[50px] rounded-full overflow-hidden shrink-0 flex items-end justify-center"
            style={{ border: '2.5px solid #4B83C8', background: '#1E3A5F' }}
          >
            <svg viewBox="0 0 44 44" fill="none" width="44" height="44">
              <circle cx="22" cy="16" r="9" fill="#2D5A8A" />
              <path d="M4 44 C4 30 11 25 22 25 C33 25 40 30 40 44Z" fill="#2D5A8A" />
            </svg>
          </div>
          <div>
            <div className="text-[13px] font-semibold" style={{ color: '#22C5D0' }}>Front End Wizard</div>
            <div className="text-[15px] font-bold text-gray-900 leading-tight">Mel Muselphiem</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function GlobalReach() {
  return (
    <section id="global-reach" className="section-pad bg-white relative overflow-hidden">
      {/* Blue dot bottom-left */}
      <div className="absolute bottom-10 left-8 w-5 h-5 rounded-full bg-rr-blue" aria-hidden="true" />

      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-start">
          {/* Left: Text */}
          <AnimatedSection variant="fadeLeft" className="lg:pt-10">
            <div className="rr-badge mb-6">Global Reach</div>
            <h2 className="text-3xl sm:text-[38px] lg:text-[42px] font-extrabold text-gray-900 leading-[1.15] tracking-tight mb-6">
              The First Fully Global Job Board, Anywhere, Ever
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              RemoteRecruit connects candidates with opportunities around the world.
              With today&apos;s remote-first workforce, you need to be able to find the best
              jobs and the best people for them, wherever they may be.
            </p>
          </AnimatedSection>

          {/* Right: Mockup */}
          <AnimatedSection variant="fadeRight">
            <JobBoardMockup />
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
