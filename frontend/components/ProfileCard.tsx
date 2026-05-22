"use client";

import Link from "next/link";
import { Profile } from "@/lib/mockProfiles";
import TrustScoreBadge from "./TrustScoreBadge";
import { ShieldAlert, MapPin, Briefcase, CheckCircle2, ChevronRight } from "lucide-react";

interface CardProps {
  profile: Profile;
}

export default function ProfileCard({ profile }: CardProps) {
  const isScam = profile.status === "SCAM_FLAGGED";
  const isPending = profile.status === "PENDING";
  
  // Decide ring color
  const ringColors = {
    GOLD: "from-amber-400 to-yellow-600 border-amber-500/20",
    SILVER: "from-slate-400 to-slate-600 border-slate-500/20",
    BRONZE: "from-amber-700 to-amber-900 border-amber-800/20",
    UNVERIFIED: "from-orange-500 to-amber-600 border-orange-500/10",
    SCAM_ALERT: "from-red-500 to-red-700 border-red-500/20",
    "": "from-slate-800 to-slate-800 border-slate-700/10",
  };

  const ringClass = ringColors[profile.tier] || ringColors[""];

  return (
    <div
      className={`glass-panel glass-panel-hover holographic-card relative flex flex-col rounded-3xl overflow-hidden border p-4.5 min-h-[420px] ${
        isScam 
          ? "border-red-500/20 hover:border-red-500/40 hover:shadow-red-950/20" 
          : isPending
          ? "border-slate-800"
          : "border-slate-800/80"
      }`}
    >
      {/* Background Image / Avatar Card Header */}
      <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-4 group/img bg-slate-950">
        {/* Profile portrait */}
        <img
          src={profile.photo_urls.split(",")[0].trim()}
          alt={profile.display_name}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105 ${
            isScam ? "grayscale contrast-125" : ""
          }`}
          loading="lazy"
        />

        {/* Backdrop overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

        {/* Verification Status Overlay (Trust Score / Pending Tag) */}
        <div className="absolute top-3 right-3 flex items-center justify-center">
          {isPending ? (
            <span className="bg-slate-900/90 border border-slate-850 px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold tracking-widest text-pink-400 animate-pulse uppercase">
              Pending AI Jury
            </span>
          ) : (
            <div
              className={`flex items-center justify-center font-mono font-black text-xl rounded-2xl w-11 h-11 border bg-slate-950/90 shadow-lg ${
                profile.trust_score >= 90
                  ? "text-amber-400 border-amber-500/30"
                  : profile.trust_score >= 75
                  ? "text-slate-200 border-slate-400/30"
                  : profile.trust_score >= 60
                  ? "text-amber-600 border-amber-700/30"
                  : profile.trust_score >= 30
                  ? "text-orange-400 border-orange-500/30"
                  : "text-red-500 border-red-500/30 animate-pulse"
              }`}
              title={`Trust Score: ${profile.trust_score}/100`}
            >
              {profile.trust_score}
            </div>
          )}
        </div>

        {/* Scammer detected stamp */}
        {isScam && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none rotate-12">
            <div className="border-4 border-red-600 bg-slate-950/90 text-red-600 font-serif font-black uppercase text-base tracking-widest px-4 py-2 rounded-xl shadow-2xl animate-pulse">
              ⚠️ SCAMMER DETECTED
            </div>
          </div>
        )}

        {/* Tier badge bottom left overlay */}
        {!isPending && (
          <div className="absolute bottom-3 left-3">
            <TrustScoreBadge tier={profile.tier} size="sm" />
          </div>
        )}
      </div>

      {/* Info Container */}
      <div className="flex-grow flex flex-col">
        <h3 className="font-serif text-lg font-bold text-slate-100 flex items-center gap-1.5 leading-tight">
          {profile.display_name}
          <span className="text-slate-400 text-sm font-sans font-normal">, {profile.claimed_age}</span>
        </h3>

        {/* Location & Occupation */}
        <div className="flex flex-col gap-1 mt-2.5 mb-3 text-slate-400 text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            {profile.claimed_location}
          </span>
          <span className="flex items-center gap-1.5 truncate">
            <Briefcase className="w-3.5 h-3.5 text-slate-500" />
            {profile.claimed_job || "Occupation unprovided"}
          </span>
        </div>

        {/* Bio clip */}
        <p className="text-slate-400 text-xs line-clamp-2 italic mb-4 leading-relaxed bg-slate-900/30 px-3 py-2 rounded-xl border border-slate-900/50">
          &quot;{profile.bio}&quot;
        </p>

        {/* Claims & Flags summaries */}
        <div className="flex-grow flex flex-col justify-end text-[11px] gap-1.5 font-medium border-t border-slate-900 pt-3">
          {isPending ? (
            <div className="flex flex-col gap-1 animate-pulse py-2">
              <div className="h-3 w-3/4 bg-slate-800 rounded" />
              <div className="h-3 w-1/2 bg-slate-800 rounded" />
            </div>
          ) : isScam ? (
            <div className="flex flex-col gap-1 text-red-400">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
                <ShieldAlert className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse-fast" />
                Critical Threats Found
              </span>
              <span className="line-clamp-2 italic text-red-300/80 leading-snug">
                &quot;{profile.red_flags[0]}&quot;
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-1 text-emerald-400">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-emerald-500">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Claims ({profile.verified_claims.length})
              </span>
              <span className="line-clamp-1 text-slate-300">
                {profile.verified_claims[0] || "No direct verified claims logged"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Button link footer */}
      <div className="mt-4">
        {isPending ? (
          <Link
            href={`/verify?profile_id=${profile.id}`}
            className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-pink-500/10 to-violet-500/10 border border-pink-500/20 text-pink-400 hover:from-pink-500/20 hover:to-violet-500/20 font-semibold px-4 py-2 rounded-xl text-xs tracking-wider uppercase transition-all shadow-md"
          >
            Execute AI Jury
          </Link>
        ) : (
          <Link
            href={`/profile/${profile.id}`}
            className="w-full flex items-center justify-center gap-1 bg-slate-900 border border-slate-850 hover:bg-slate-800 text-slate-200 font-semibold px-4 py-2.5 rounded-xl text-xs tracking-wider uppercase transition-all hover:border-slate-700 shadow-md group"
          >
            View Verification Report
            <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  );
}
