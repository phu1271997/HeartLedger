"use client";

import { useHeartLedgerStore } from "@/lib/store";
import { useParams, useRouter } from "next/navigation";
import TrustScoreNFT from "@/components/TrustScoreNFT";
import RedFlagPanel from "@/components/RedFlagPanel";
import TrustScoreBadge from "@/components/TrustScoreBadge";
import { ShieldCheck, ShieldAlert, Award, ArrowLeft, Info, HelpCircle, Briefcase, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";

export default function ProfileDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { profiles } = useHeartLedgerStore();
  const id = params.id as string;

  const profile = profiles.find((p) => p.id === id);

  if (!profile) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center p-12 text-center bg-background">
        <h3 className="font-serif text-lg font-bold text-slate-200">Profile Not Found</h3>
        <p className="text-slate-400 text-xs mt-1.5 max-w-xs">
          The requested profile verification record does not exist on-chain.
        </p>
        <button
          onClick={() => router.push("/browse")}
          className="mt-4 bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold px-4.5 py-2.5 rounded-xl uppercase tracking-wider transition-all hover:bg-slate-800"
        >
          Browse Matches
        </button>
      </div>
    );
  }

  const results = profile.verification_results;
  const hasFlags = profile.red_flags.length > 0;

  // Checklist of individual indicators
  const checkMetrics = [
    { name: "📸 Photo Authenticity Check", score: results.photo_authenticity, weight: "20%" },
    { name: "🔍 Reverse Image Web Search", score: results.reverse_image, weight: "20%" },
    { name: "💼 LinkedIn Occupation Audit", score: results.linkedin, weight: "15%" },
    { name: "📱 Social Media Activity Graph", score: results.social_media, weight: "15%" },
    { name: "🎂 Visual Age Verification", score: results.age, weight: "10%" },
    { name: "🚨 Scam Template Matcher", score: results.scam_pattern, weight: "20%" },
  ];

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8 relative overflow-hidden bg-background">
      
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(236,72,153,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Back button */}
      <div className="flex items-center">
        <button
          onClick={() => router.push("/browse")}
          className="flex items-center gap-1 text-slate-400 hover:text-slate-200 font-semibold text-xs uppercase tracking-wider transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Browse
        </button>
      </div>

      {/* Main Core Layout: Hologram Left, Forensic Details Right */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* LEFT COLUMN: Premium Holographic Card Certificate */}
        <div className="w-full lg:w-auto flex flex-col items-center gap-4 flex-shrink-0 mx-auto">
          <TrustScoreNFT profile={profile} />
          
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold text-center">
            Hover NFT to Tilt & Shine Hologram
          </span>
        </div>

        {/* RIGHT COLUMN: Extensive Forensic Metrics */}
        <div className="flex-grow w-full flex flex-col gap-6.5">
          
          {/* Header Overview */}
          <div className="flex flex-col gap-3 border-b border-slate-900 pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-serif text-3xl font-black text-slate-100">
                {profile.display_name}
              </h1>
              <span className="text-slate-400 text-lg font-sans font-normal">, {profile.claimed_age}</span>
              <TrustScoreBadge tier={profile.tier} size="md" />
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-slate-400 text-xs font-semibold">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {profile.claimed_location}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                {profile.claimed_job || "Workplace unprovided"}
              </span>
            </div>
          </div>

          {/* AI Reasoning summary chat bubble */}
          <div className="bg-slate-950 border border-slate-900 rounded-3xl p-5 shadow-inner flex gap-4">
            <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center flex-shrink-0 animate-pulse-slow">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <div className="flex flex-col gap-1.5 text-xs">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[9px] font-mono leading-none">
                Consensus Jury Analysis Reasoning
              </span>
              <p className="text-slate-300 italic leading-relaxed font-medium">
                &quot;{profile.reasoning}&quot;
              </p>
            </div>
          </div>

          {/* 6-Point Progress Bar Matrix */}
          <div className="glass-panel border-slate-900 rounded-3xl p-6 flex flex-col gap-5.5">
            <h3 className="font-serif text-lg font-bold text-slate-100">
              Jury Metric Performance Breakdown
            </h3>
            
            <div className="flex flex-col gap-4.5">
              {checkMetrics.map((m, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                    <span className="flex items-center gap-1">
                      {m.name}
                      <span className="text-[9px] font-mono font-normal text-slate-500 uppercase tracking-wider">
                        (Weight: {m.weight})
                      </span>
                    </span>
                    <span className="font-mono font-bold text-slate-200">{m.score}/100</span>
                  </div>
                  
                  {/* Outer Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-950/20">
                    {/* Inner Bar */}
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        m.score >= 90
                          ? "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                          : m.score >= 60
                          ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]"
                          : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)] animate-pulse"
                      }`}
                      style={{ width: `${m.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Claims Panel & Red Flags Panel Side-by-Side */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Verified claims checklist */}
            <div className="glass-panel border-slate-900 rounded-3xl p-6">
              <h3 className="font-serif text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                Verified Forensic proofs
              </h3>
              
              {profile.verified_claims.length === 0 ? (
                <span className="text-slate-500 text-xs italic">No direct verified claims could be substantiated.</span>
              ) : (
                <ul className="flex flex-col gap-2.5">
                  {profile.verified_claims.map((claim, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed font-medium bg-slate-950/60 p-3 rounded-xl border border-slate-900"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{claim}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Red Flags Panel */}
            <RedFlagPanel flags={profile.red_flags} score={profile.trust_score} />

          </div>

        </div>

      </div>

    </div>
  );
}
