"use client";

import * as React from "react";
import { ThemeToggle } from "@/components/common/theme-toggle";

export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col lg:grid lg:grid-cols-12 bg-background text-foreground transition-colors duration-300 relative">
      {/* Theme Toggle (Right Panel Corner) */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Left Panel: Brand & Illustration (SaaS Visuals) */}
      <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-neutral-950 text-white flex-col justify-between p-12 select-none border-r border-neutral-800">
        {/* Subtle Background Glowing Orbs */}
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-lg text-white shadow-md shadow-indigo-500/30">
            H
          </div>
          <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
            HireSphere
          </span>
        </div>

        {/* SaaS Mini-Game Illustration Mockup */}
        <div className="relative z-10 my-auto flex flex-col items-center">
          <div className="w-full max-w-[340px] aspect-square rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-6 shadow-2xl relative">
            {/* Grid Pattern inside mock */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] rounded-2xl" />

            <div className="relative h-full flex flex-col justify-between">
              {/* Header inside mockup */}
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <span className="text-[11px] text-neutral-400 font-mono">TASK_ID_042</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Game representation */}
              <div className="my-auto flex flex-col items-center gap-4">
                {/* Simulated game circular chart */}
                <div className="relative h-28 w-28 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.01]">
                  <div className="absolute inset-2 rounded-full border border-dashed border-indigo-500/40 animate-[spin_20s_linear_infinite]" />
                  <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-indigo-400">88%</span>
                    <span className="text-[9px] text-neutral-400 font-medium">FIT SCORE</span>
                  </div>
                </div>

                {/* Progress Indicators */}
                <div className="w-full space-y-2">
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                  </div>
                  <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                    <span>COGNITIVE FLOW</span>
                    <span>ACTIVE</span>
                  </div>
                </div>
              </div>

              {/* Tag footer */}
              <div className="text-center pt-3 border-t border-white/5">
                <span className="text-[10px] text-indigo-300 font-medium tracking-wide">AI-ASSESSMENT MINI GAME</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Brand Info */}
        <div className="relative z-10 space-y-3">
          <p className="text-sm text-neutral-400 leading-relaxed font-light">
            “Evaluating candidates through game mechanics improves candidate engagement and results in unbiased cognitive profile matches.”
          </p>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-xs font-semibold">
              JS
            </div>
            <div>
              <p className="text-xs font-semibold">Jessica Sterling</p>
              <p className="text-[10px] text-neutral-500">VP of Talent, TechCorp</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Content (Login Card/Forms) */}
      <div className="flex-1 lg:col-span-7 flex flex-col items-center justify-center px-6 py-16 sm:px-10 lg:px-16 bg-background">
        <div className="w-full max-w-[420px] space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
