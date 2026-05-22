"use client";

import { ShieldAlert, Info, Skull, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

interface AlertProps {
  displayName: string;
  reasoning: string;
}

export default function ScamAlert({ displayName, reasoning }: AlertProps) {
  return (
    <div className="glass-panel border-red-500/20 bg-red-950/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 shadow-2xl shadow-red-950/30 overflow-hidden relative">
      
      {/* Red pulsing glow background */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent pointer-events-none" />

      {/* Skull Icon badge */}
      <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-red-500/20 border border-red-500/30 text-red-500 shadow-lg shadow-red-500/10 flex-shrink-0 animate-pulse-slow">
        <Skull className="w-8 h-8 fill-current" />
      </div>

      <div className="flex-grow flex flex-col items-center md:items-start text-center md:text-left gap-3">
        <div className="flex flex-col md:flex-row items-center gap-2">
          <span className="bg-red-600/10 border border-red-500/30 text-red-500 font-mono text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-xl animate-pulse">
            🚨 scammer flagged
          </span>
          <h2 className="font-serif text-xl font-bold text-slate-100">
            Address Blocked: Identity Compromised
          </h2>
        </div>

        <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-xl font-medium">
          The dating profile for <strong className="text-red-400 font-bold">{displayName}</strong> has been flagged under the permanent romance fraud registry. The AI Validator Consensus detected stolen professional portfolios and high correlation with organized syndicates.
        </p>

        {reasoning && (
          <div className="w-full bg-slate-950/80 border border-slate-900 p-4 rounded-2xl flex gap-3 text-left">
            <Info className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1 text-xs">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[9px] font-mono">Consensus Analysis</span>
              <p className="text-slate-300 leading-relaxed font-medium italic">&quot;{reasoning}&quot;</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-2">
          <Link
            href="/scam-database"
            className="flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md group"
          >
            Inspect Scam Registry
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/how-it-works"
            className="flex items-center gap-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md"
          >
            <HelpCircle className="w-4 h-4 text-slate-500" />
            How Scammers are Flagged
          </Link>
        </div>
      </div>

    </div>
  );
}
