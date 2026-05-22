"use client";

import { ShieldAlert, Award, Star, AlertTriangle, ShieldCheck } from "lucide-react";

interface BadgeProps {
  tier: "GOLD" | "SILVER" | "BRONZE" | "UNVERIFIED" | "SCAM_ALERT" | "";
  size?: "sm" | "md" | "lg";
}

export default function TrustScoreBadge({ tier, size = "md" }: BadgeProps) {
  if (!tier) return null;

  const styles = {
    GOLD: {
      bg: "bg-amber-500/10 border-amber-500/30 text-amber-400",
      icon: Award,
      text: "Gold Tier",
      shadow: "shadow-amber-500/10",
      description: "High integrity. Multi-source matching complete.",
    },
    SILVER: {
      bg: "bg-slate-400/10 border-slate-400/30 text-slate-300",
      icon: ShieldCheck,
      text: "Silver Tier",
      shadow: "shadow-slate-400/10",
      description: "Verified human. Minor credentials unsubmitted.",
    },
    BRONZE: {
      bg: "bg-amber-700/10 border-amber-700/30 text-amber-600",
      icon: Star,
      text: "Bronze Tier",
      shadow: "shadow-amber-700/10",
      description: "Organic profile. Mild identity discrepancies.",
    },
    UNVERIFIED: {
      bg: "bg-orange-500/10 border-orange-500/25 text-orange-400",
      icon: AlertTriangle,
      text: "Unverified",
      shadow: "shadow-orange-500/5",
      description: "Red flags detected. Match with high caution.",
    },
    SCAM_ALERT: {
      bg: "bg-red-600/10 border-red-500/30 text-red-500 animate-pulse-slow",
      icon: ShieldAlert,
      text: "SCAM ALERT",
      shadow: "shadow-red-500/20",
      description: "Identity Theft / Romance Scam patterns matched.",
    },
  };

  const current = styles[tier];
  if (!current) return null;

  const Icon = current.icon;

  const sizes = {
    sm: "px-2 py-0.5 text-[10px] gap-1 border rounded-md",
    md: "px-3 py-1 text-xs gap-1.5 border rounded-lg",
    lg: "px-4.5 py-2 text-sm gap-2 border-2 rounded-xl",
  };

  return (
    <span
      className={`inline-flex items-center font-mono font-bold uppercase tracking-wider ${sizes[size]} ${current.bg} ${current.shadow} shadow-md`}
      title={current.description}
    >
      <Icon className={`${size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-5 h-5"} fill-current`} />
      {current.text}
    </span>
  );
}
