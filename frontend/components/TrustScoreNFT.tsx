"use client";

import { Profile } from "@/lib/mockProfiles";
import { Award, ShieldCheck, HelpCircle, Check, QrCode } from "lucide-react";
import { useState } from "react";

interface NftProps {
  profile: Profile;
}

export default function TrustScoreNFT({ profile }: NftProps) {
  const [isHovered, setIsHovered] = useState(false);
  const results = profile.verification_results;

  const tierColors = {
    GOLD: {
      border: "border-amber-500/35",
      ring: "from-amber-400 to-yellow-600",
      text: "text-amber-400",
      seal: "bg-amber-500/10 border-amber-500/30 text-amber-500",
      gradient: "from-amber-950/20 via-slate-950 to-slate-950",
    },
    SILVER: {
      border: "border-slate-400/35",
      ring: "from-slate-350 to-slate-500",
      text: "text-slate-300",
      seal: "bg-slate-400/10 border-slate-400/30 text-slate-400",
      gradient: "from-slate-900/20 via-slate-950 to-slate-950",
    },
    BRONZE: {
      border: "border-amber-700/35",
      ring: "from-amber-700 to-amber-900",
      text: "text-amber-700",
      seal: "bg-amber-700/10 border-amber-700/30 text-amber-700",
      gradient: "from-amber-950/10 via-slate-950 to-slate-950",
    },
    UNVERIFIED: {
      border: "border-orange-500/30",
      ring: "from-orange-400 to-orange-600",
      text: "text-orange-400",
      seal: "bg-orange-500/10 border-orange-500/30 text-orange-500",
      gradient: "from-orange-950/10 via-slate-950 to-slate-950",
    },
    SCAM_ALERT: {
      border: "border-red-500/30",
      ring: "from-red-500 to-red-700",
      text: "text-red-500",
      seal: "bg-red-500/10 border-red-500/30 text-red-500",
      gradient: "from-red-950/20 via-slate-950 to-slate-950",
    },
    "": {
      border: "border-slate-800",
      ring: "from-slate-700 to-slate-900",
      text: "text-slate-400",
      seal: "bg-slate-800/20 border-slate-700 text-slate-500",
      gradient: "from-slate-950 via-slate-950 to-slate-950",
    },
  };

  const current = tierColors[profile.tier as keyof typeof tierColors] || tierColors[""];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glass-panel holographic-card relative w-full max-w-sm rounded-3xl overflow-hidden border p-6 flex flex-col items-center bg-gradient-to-b ${
        current.gradient
      } ${current.border} shadow-2xl transition-transform duration-500 ${
        isHovered ? "scale-[1.02] -translate-y-1 shadow-pink-500/5" : ""
      }`}
    >
      {/* Glossy overlay sheen */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-300"
        style={{
          background: isHovered
            ? "radial-gradient(circle at 50% 20%, rgba(251, 113, 133, 0.15) 0%, transparent 60%)"
            : "none"
        }}
      />

      {/* Card Header (Standard Certificate look) */}
      <div className="w-full flex items-center justify-between border-b border-slate-900 pb-4 mb-5">
        <div className="flex flex-col">
          <span className="font-serif text-sm font-bold bg-gradient-to-r from-roseAccent to-pink-400 bg-clip-text text-transparent">
            HeartLedger Trust Certificate
          </span>
          <span className="font-mono text-[9px] tracking-wider text-slate-500 uppercase leading-none mt-1">
            Certified Digital Identity
          </span>
        </div>
        <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-br ${current.ring} animate-pulse shadow-md`} />
      </div>

      {/* Certificate seal & NFT number */}
      <div className="font-mono text-[10px] text-slate-500 bg-slate-950 border border-slate-900 px-3 py-1.5 rounded-xl uppercase tracking-widest font-bold mb-5 flex items-center gap-1.5 shadow-md">
        <span>ID:</span>
        <span className="text-slate-300 font-black">{profile.nft_id || "HEART-UNISSUED"}</span>
      </div>

      {/* Profile Avatar with radial border */}
      <div className="relative w-36 h-36 rounded-full overflow-hidden p-1 bg-gradient-to-br from-pink-500 via-rose Accent to-violet-600 shadow-xl mb-4">
        <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 p-1">
          <img
            src={profile.photo_urls.split(",")[0].trim()}
            alt={profile.display_name}
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>

      {/* Target details */}
      <h3 className="font-serif text-2xl font-black text-slate-100 mt-1">
        {profile.display_name}
      </h3>
      <p className="font-mono text-[10px] tracking-widest text-slate-400 font-bold uppercase mt-1">
        {profile.claimed_location}
      </p>

      {/* Big tier verification badge */}
      <div className="my-5">
        <span
          className={`px-4 py-1.5 rounded-xl border font-serif font-black uppercase text-sm tracking-widest inline-flex items-center gap-2 shadow-md ${
            current.seal
          }`}
        >
          <Award className="w-4.5 h-4.5 fill-current" />
          {profile.tier} TIER
        </span>
      </div>

      {/* 6-Point Score list inside NFT */}
      <div className="w-full bg-slate-950/70 border border-slate-900 rounded-2xl p-4 gap-2.5 flex flex-col shadow-inner mb-5">
        <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold border-b border-slate-900 pb-1.5 block">
          Identity Integrity Matrix
        </span>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] font-medium text-slate-400">
          <div className="flex items-center justify-between">
            <span>📸 Photo Auth:</span>
            <span className="font-mono font-bold text-slate-200">{results.photo_authenticity}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>🔍 Rev Image:</span>
            <span className="font-mono font-bold text-slate-200">{results.reverse_image}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>💼 LinkedIn:</span>
            <span className="font-mono font-bold text-slate-200">{results.linkedin}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>📱 Socials:</span>
            <span className="font-mono font-bold text-slate-200">{results.social_media}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>🎂 Age Verify:</span>
            <span className="font-mono font-bold text-slate-200">{results.age}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>🚨 Scam Check:</span>
            <span className="font-mono font-bold text-slate-200">{results.scam_pattern}%</span>
          </div>
        </div>
      </div>

      {/* Seal Overlay / Signatures / QR Code footer */}
      <div className="w-full flex items-center justify-between border-t border-slate-900 pt-4 text-[10px] text-slate-500">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 font-semibold text-emerald-500">
            <ShieldCheck className="w-3.5 h-3.5" />
            Consensus Secure
          </div>
          <span className="font-mono text-[8px] text-slate-600">
            MINT HASH: 0x8a92...b1d4
          </span>
        </div>
        
        {/* Mock QR Code */}
        <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-950 border border-slate-900 p-1 text-slate-400">
          <QrCode className="w-full h-full" />
        </div>
      </div>

    </div>
  );
}
