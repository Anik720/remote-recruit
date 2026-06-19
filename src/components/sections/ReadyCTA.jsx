import { ArrowRight } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'

function AppMockup() {
  return (
    <div className="select-none" aria-hidden="true">
      <div className="bg-white rounded-2xl shadow-card-lg border border-gray-100 overflow-hidden max-w-lg">
        <div className="flex h-[380px]">
          {/* Sidebar */}
          <div className="w-32 bg-white border-r border-gray-100 py-5 px-3.5 shrink-0">
            <div className="mb-5 leading-tight">
              <div className="text-[11px] font-bold text-gray-800">Remote</div>
              <div className="flex items-center gap-0.5">
                <svg width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 0L6 4L0 8V0Z" fill="#22C5D0" />
                </svg>
                <span className="text-[11px] font-bold text-rr-teal">Recruit</span>
              </div>
            </div>
            <div className="text-[7px] text-gray-400 uppercase tracking-wider mb-2">Pages</div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 bg-rr-blue rounded-lg px-2 py-1.5">
                <div className="w-2.5 h-2.5 bg-white/80 rounded-sm shrink-0" />
                <span className="text-[9px] text-white font-semibold">Find Work</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5">
                <div className="w-2.5 h-2.5 bg-gray-200 rounded-sm shrink-0" />
                <span className="text-[9px] text-gray-400">Your Jobs</span>
                <div className="ml-auto w-4 h-4 bg-rr-teal rounded-full flex items-center justify-center">
                  <span className="text-[7px] text-white font-bold">6</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5">
                <div className="w-2.5 h-2.5 bg-gray-200 rounded-sm shrink-0" />
                <span className="text-[9px] text-gray-400">Settings</span>
              </div>
            </div>
          </div>

          {/* Main area */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Top bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
              <div className="flex-1 h-6 bg-gray-50 border border-gray-200 rounded-lg flex items-center px-3 gap-2">
                <div className="w-2 h-2 bg-gray-300 rounded-full shrink-0" />
                <span className="text-[8px] text-gray-400">Search</span>
              </div>
              <div className="relative">
                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full border border-gray-400" />
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-rr-teal rounded-full flex items-center justify-center">
                  <span className="text-[5px] text-white font-bold">2</span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* Jobs list */}
              <div className="flex-1 p-3 overflow-y-auto min-w-0">
                <div className="text-[8px] text-gray-400 mb-0.5">Welcome Max</div>
                <div className="text-[11px] font-bold text-gray-900 mb-3">Let's Find Work</div>

                {/* Filter dropdown + search */}
                <div className="flex gap-1.5 mb-2">
                  <div className="flex-1 h-5 bg-gray-50 border border-gray-200 rounded flex items-center px-2">
                    <span className="text-[7px] text-gray-400">Most Recent Jobs</span>
                  </div>
                  <div className="h-5 w-14 bg-gray-50 border border-gray-200 rounded flex items-center px-2">
                    <span className="text-[7px] text-gray-400">Search</span>
                  </div>
                </div>

                <div className="flex gap-1 mb-2 flex-wrap">
                  {['UI/UX', 'Front End', 'Back End', 'Data Science', 'Sales'].map((t, i) => (
                    <div key={t} className={`px-1.5 py-0.5 rounded text-[6px] font-semibold ${i === 0 ? 'bg-rr-blue text-white' : 'bg-gray-100 text-gray-500'}`}>{t}</div>
                  ))}
                </div>

                <div className="text-[7px] font-semibold text-gray-700 mb-1.5">Recent Jobs</div>
                <div className="space-y-1.5">
                  <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[6px] font-bold text-gray-700 bg-gray-200 px-1 rounded">Bungie</span>
                      <span className="text-[5px] text-orange-500 font-bold">HOURLY</span>
                      <span className="text-[5px] text-gray-400">Full Time · 3 Months</span>
                    </div>
                    <div className="text-[7px] font-medium text-gray-800 leading-tight">Senior UI/UX Designer needed for ongoing support</div>
                    <div className="text-[6px] text-gray-400 mt-0.5">blah blah blah blah blah blah blah blah</div>
                    <div className="flex gap-1 mt-1">
                      {['●', '●', '···'].map((d, i) => (
                        <div key={i} className="w-3 h-3 bg-gray-200 rounded-full text-[5px] flex items-center justify-center text-gray-400">{d}</div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-rr-blue rounded-lg p-2">
                    <div className="flex items-center gap-1 mb-0.5">
                      <div className="w-5 h-5 bg-white/20 rounded shrink-0" />
                      <span className="text-[6px] font-bold text-white/80">The Vanguard</span>
                      <span className="text-[5px] text-rr-teal font-bold">$2,500</span>
                    </div>
                    <div className="text-[7px] font-medium text-white leading-tight">Senior UI/UX Designer needed for ongoing support</div>
                    <div className="text-[6px] text-white/60 mt-0.5 line-clamp-2">Banjo tote bag bicycle rights, High Life sartorial cray craft beer whatever street art fap.</div>
                    <div className="flex gap-1 mt-1">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-3 h-3 bg-white/20 rounded-full" />
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                    <div className="flex items-center gap-1 mb-0.5">
                      <div className="w-5 h-5 bg-gray-200 rounded shrink-0" />
                      <span className="text-[6px] font-bold text-gray-700">New Monarchy</span>
                      <span className="text-[5px] text-orange-500 font-bold">HOURLY</span>
                    </div>
                    <div className="text-[7px] font-medium text-gray-800 leading-tight">Senior UI/UX Designer needed for ongoing support</div>
                  </div>
                </div>
              </div>

              {/* Filter panel */}
              <div className="w-24 bg-gray-50 border-l border-gray-100 p-2.5 shrink-0">
                <div className="text-[8px] font-semibold text-gray-700 mb-3">Filter</div>
                {[['Full Time', false], ['Part Time', true], ['Hourly', false], ['Fixed Rate', true], ['Worldwide', false], ['Important', false]].map(([f, checked]) => (
                  <div key={f} className="flex items-center gap-1 mb-2">
                    <div className={`w-2.5 h-2.5 rounded-sm border shrink-0 ${checked ? 'bg-rr-blue border-rr-blue' : 'border-gray-300 bg-white'}`} />
                    <span className="text-[6.5px] text-gray-500 truncate">{f}</span>
                  </div>
                ))}
                <div className="flex gap-1 mt-3">
                  <button className="flex-1 h-5 bg-rr-blue rounded text-[6px] text-white font-semibold">Unselect all</button>
                </div>
                <div className="mt-2">
                  <div className="text-[7px] font-semibold text-gray-600 mb-1.5">Language</div>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 rounded-full border-2 border-rr-blue bg-rr-blue" />
                    <span className="text-[6.5px] text-gray-600">English</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-2.5 h-2.5 rounded-full border border-gray-300" />
                    <span className="text-[6.5px] text-gray-400">Anything</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ReadyCTA() {
  return (
    <section id="ready" className="section-pad relative overflow-hidden" style={{ background: '#EEF4FF' }}>
      {/* Yellow circle decorator */}
      <div
        className="absolute top-10 left-64 w-16 h-16 rounded-full"
        style={{ background: '#F5A623' }}
        aria-hidden="true"
      />
      {/* Teal dot bottom right */}
      <div className="absolute bottom-16 right-16 w-5 h-5 rounded-full bg-rr-teal" aria-hidden="true" />

      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: App mockup */}
          <AnimatedSection variant="fadeLeft">
            <AppMockup />
          </AnimatedSection>

          {/* Right: Text */}
          <AnimatedSection variant="fadeRight">
            <div className="text-rr-teal font-semibold text-base mb-3">Are you ready?</div>
            <h2 className="text-3xl sm:text-[38px] lg:text-[44px] font-extrabold text-gray-900 leading-[1.15] tracking-tight mb-5">
              Help is only a few clicks away!
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Click Below to get set up super quickly and find help now!
            </p>
            <button className="inline-flex items-center gap-3 bg-white/70 hover:bg-white text-gray-800 font-semibold px-6 py-4 rounded-full shadow-card transition-all duration-200 hover:shadow-card-lg group">
              <div className="w-10 h-10 rounded-full bg-rr-teal flex items-center justify-center shrink-0">
                <ArrowRight size={18} className="text-white" />
              </div>
              <span className="text-base">Get Started</span>
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
