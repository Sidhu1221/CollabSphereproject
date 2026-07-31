import Link from "next/link";
import { InteractiveGlobe } from "@/components/InteractiveGlobe";

export default function HomePage() {
  return (
    <main className="w-full bg-white flex-1 flex flex-col justify-between">
      {/* Hero Section: Strict Split-Grid */}
      <section className="w-full border-b border-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          {/* Left Column: Bold Typography & CTAs */}
          <div className="p-8 lg:p-14 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-100 border border-black font-mono text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span className="w-2 h-2 bg-slate-900 rounded-full animate-ping"></span>
                <span>AI-POWERED VOLUNTEER SYNERGY</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] uppercase">
                INTELLIGENT MATCHMAKING FOR PURPOSE-DRIVEN TEAMS.
              </h1>

              {/* Subtitle */}
              <p className="text-slate-700 text-base sm:text-lg font-normal leading-relaxed max-w-xl">
                CollabSphere connects skilled volunteers with visionary non-profits through real-time Gemini AI matching, rigid project tracking, and verified global impact metrics.
              </p>
            </div>

            {/* CTAs */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 font-mono text-xs">
                <Link
                  href="/projects"
                  className="px-6 py-4 border border-black bg-slate-900 text-white font-bold tracking-widest hover:bg-slate-800 transition-colors uppercase text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  EXPLORE OPPORTUNITIES ➔
                </Link>
                <Link
                  href="/projects/new"
                  className="px-6 py-4 border border-black bg-white text-slate-900 font-bold tracking-widest hover:bg-slate-100 transition-colors uppercase text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  POST A PROJECT
                </Link>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black font-mono">
                <div>
                  <div className="text-2xl lg:text-3xl font-black text-slate-900">10K+</div>
                  <div className="text-[11px] font-bold text-slate-500 tracking-wider uppercase mt-1">VOLUNTEERS</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-black text-slate-900">500+</div>
                  <div className="text-[11px] font-bold text-slate-500 tracking-wider uppercase mt-1">PROJECTS</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-black text-slate-900">99.4%</div>
                  <div className="text-[11px] font-bold text-slate-500 tracking-wider uppercase mt-1">AI ACCURACY</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Network Globe Block */}
          <div className="p-6 lg:p-10 flex flex-col justify-center bg-slate-50">
            <InteractiveGlobe />
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="w-full bg-white py-16 border-b border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 font-mono">
            <div className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-2">SYSTEM ARCHITECTURE</div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">ENGINEERED FOR HIGH-IMPACT COLLABORATION</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-black font-mono">
            {/* Feature 1 */}
            <div className="p-8 border-b md:border-b-0 md:border-r border-black bg-white hover:bg-slate-50 transition-colors">
              <div className="w-10 h-10 bg-slate-900 text-white font-bold flex items-center justify-center mb-6 text-sm">
                01
              </div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-wide mb-3">GEMINI 2.5 AI MATCHING</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                Our microservice uses Gemini AI to evaluate volunteer skills against project requirements, generating match percentages and reasoning.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 border-b md:border-b-0 md:border-r border-black bg-white hover:bg-slate-50 transition-colors">
              <div className="w-10 h-10 bg-slate-900 text-white font-bold flex items-center justify-center mb-6 text-sm">
                02
              </div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-wide mb-3">1-CLICK DESCRIPTION ENHANCEMENT</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                Organizations generate professional project descriptions and automated skill tags instantly using our AI microservice.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-white hover:bg-slate-50 transition-colors">
              <div className="w-10 h-10 bg-slate-900 text-white font-bold flex items-center justify-center mb-6 text-sm">
                03
              </div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-wide mb-3">REAL-TIME APPLICANT REVIEW</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                Role-based dashboards allow organizations to inspect volunteer match metrics and approve or reject applications instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-slate-900 text-white py-8 border-t border-black font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div className="tracking-widest uppercase font-bold">
            COLLABSPHERE © {new Date().getFullYear()} — ALL RIGHTS RESERVED
          </div>
          <div className="flex space-x-6 text-slate-400">
            <Link href="/projects" className="hover:text-white transition-colors">PROJECTS</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">DASHBOARD</Link>
            <Link href="/projects/new" className="hover:text-white transition-colors">POST PROJECT</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}