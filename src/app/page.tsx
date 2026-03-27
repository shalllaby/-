"use client";

import { Mail, Lock, ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full font-sans antialiased text-white">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-[#0b0f19] p-12 relative overflow-hidden">
        {/* Logo */}
        <div className="text-blue-500 font-bold text-xl tracking-tight z-10">
          SOL Data Agent
        </div>

        {/* Center Content */}
        <div className="flex-1 flex flex-col items-center justify-center z-10 max-w-lg mx-auto w-full">
          {/* Illustration Container */}
          <div className="relative w-80 h-80 flex items-center justify-center mb-12">
            {/* Outer Box */}
            <div className="absolute inset-0 border border-slate-700/50 rounded-2xl"></div>
            {/* Middle Box */}
            <div className="absolute inset-6 border border-slate-700/40 rounded-xl"></div>
            {/* Inner Box */}
            <div className="absolute inset-12 border border-slate-700/30 rounded-lg"></div>
            {/* Dots */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-indigo-300 rounded-full shadow-[0_0_10px_rgba(165,180,252,0.8)]"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>

            {/* Center Lock Icon */}
            <div className="w-24 h-24 bg-slate-800/80 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-sm z-20">
              <Lock className="w-10 h-10 text-indigo-300" strokeWidth={2.5} />
            </div>

            {/* Faint connecting lines (horizontal) */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-700/20 -translate-y-1/2 z-0"></div>
          </div>

          <h1 className="text-4xl font-extrabold text-white mb-8 tracking-tight">
            Your data is safe with us.
          </h1>

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800/60 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider text-slate-300">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              256-BIT SSL
            </div>
            <div className="flex items-center gap-2 bg-slate-800/60 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider text-slate-300">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              SOC2 COMPLIANT
            </div>
            <div className="flex items-center gap-2 bg-slate-800/60 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider text-slate-300">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              GDPR READY
            </div>
          </div>
        </div>

        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none"></div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/2 bg-[#11131a] p-8 sm:p-12 lg:p-24 flex flex-col relative">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          {/* Email Icon */}
          <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-8 border border-slate-700/50 shadow-sm">
            <Mail className="w-6 h-6 text-indigo-200" />
          </div>

          <h2 className="text-3xl font-bold text-white mb-4">
            Forgot your password?
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-10">
            No worries. Enter your registered email address and we&apos;ll send you a secure link to reset your credentials.
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-xs font-semibold tracking-widest text-slate-400 uppercase">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="name@company.com"
                className="w-full bg-[#1e212b] border border-transparent focus:border-indigo-500/50 rounded-lg px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors"
              />
            </div>

            <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-slate-600 font-semibold font-mono">
              <span>System ID: AUTH_RESET_MOD</span>
              <span>v.1.0.4-STABLE</span>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-semibold py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20 active:scale-[0.98]"
            >
              Send Reset Link
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-12 text-center">
            <a href="#" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to sign in
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-widest uppercase text-slate-600 font-semibold">
          <p>© 2024 SOL DATA AGENT. KINETIC OBSERVATORY SYSTEMS.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </main>
  );
}
