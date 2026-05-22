"use client";

import { ShieldAlert, AlertTriangle, ShieldCheck } from "lucide-react";

interface PanelProps {
  flags: string[];
  score: number;
}

export default function RedFlagPanel({ flags, score }: PanelProps) {
  const isHighRisk = score < 30;
  
  return (
    <div className={`glass-panel rounded-3xl p-6 border ${
      isHighRisk ? "border-red-500/20 bg-red-950/5" : "border-slate-800"
    }`}>
      <h3 className="font-serif text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
        <ShieldAlert className={`w-5 h-5 ${isHighRisk ? "text-red-500 fill-current animate-pulse-fast" : "text-amber-500"}`} />
        AI Forensics Risk Assessment
      </h3>

      {flags.length === 0 ? (
        <div className="flex items-center gap-2.5 bg-slate-950/80 border border-slate-900 px-4 py-3 rounded-2xl text-slate-400 text-xs">
          <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          <span>No anomalies, stolen assets, or scam templates detected. This profile exhibits highly stable cryptographic integrity.</span>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-roseAccent bg-rose-500/5 px-3 py-2 border border-rose-500/10 rounded-xl">
            <AlertTriangle className="w-4 h-4 text-roseAccent flex-shrink-0" />
            <span>The following {flags.length} anomaly checkpoints triggered alerts during consensus audits:</span>
          </div>

          <ul className="flex flex-col gap-2.5">
            {flags.map((flag, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 bg-slate-950 border border-slate-900/60 p-3 rounded-xl text-xs text-slate-300 leading-relaxed font-medium"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
