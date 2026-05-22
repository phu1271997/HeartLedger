"use client";

import { useHeartLedgerStore } from "@/lib/store";
import ProfileCard from "@/components/ProfileCard";
import { useState } from "react";
import { Search, SlidersHorizontal, ShieldCheck, Heart } from "lucide-react";

export default function BrowsePage() {
  const { profiles } = useHeartLedgerStore();
  const [selectedTier, setSelectedTier] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [ageRange, setAgeRange] = useState<number>(99);

  const tiers = [
    { name: "All Tiers", val: "ALL" },
    { name: "🥇 Gold", val: "GOLD" },
    { name: "🥈 Silver", val: "SILVER" },
    { name: "🥉 Bronze", val: "BRONZE" },
    { name: "🚨 Scam Alerts", val: "SCAM_ALERT" },
  ];

  // Filtering
  const filteredProfiles = profiles.filter((p) => {
    // Tier filter
    if (selectedTier !== "ALL" && p.tier !== selectedTier) return false;
    
    // Search query filter (name, location, job)
    const matchesSearch = 
      p.display_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.claimed_location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.claimed_job.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    // Age filter
    if (p.claimed_age > ageRange) return false;

    return true;
  });

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8 relative overflow-hidden bg-background">
      
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(236,72,153,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-900 pb-6">
        <div>
          <div className="inline-flex items-center gap-1 bg-slate-900 border border-slate-850 text-slate-400 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest leading-none mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-pink-400" />
            Registry directory
          </div>
          <h1 className="font-serif text-3xl font-black text-slate-100">
            Browse verified matches
          </h1>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed font-medium">
            Search and inspect profiles analyzed by GenLayer consensus. Tap any card to view detailed multi-modal audit reports.
          </p>
        </div>

        {/* Counter tag */}
        <div className="flex-shrink-0 bg-slate-950 border border-slate-900 px-4.5 py-2 rounded-2xl flex items-center gap-2 shadow-inner">
          <Heart className="w-4 h-4 text-roseAccent fill-current animate-pulse" />
          <span className="font-mono text-xs font-semibold text-slate-400">
            <strong className="text-slate-200 font-bold">{filteredProfiles.length}</strong> matches found
          </span>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-slate-950/40 border border-slate-900 p-4.5 rounded-3xl backdrop-blur-sm shadow-md">
        
        {/* Tier Buttons */}
        <div className="flex flex-wrap gap-1.5 w-full lg:w-auto">
          {tiers.map((t) => (
            <button
              key={t.val}
              onClick={() => setSelectedTier(t.val)}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all ${
                selectedTier === t.val
                  ? "bg-roseAccent text-slate-950 font-black shadow-md shadow-roseAccent/15"
                  : "bg-slate-900 border border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Search Input & Slider */}
        <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto items-stretch sm:items-center">
          {/* Search text */}
          <div className="relative flex-grow sm:w-60">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search name, job, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-900 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200"
            />
          </div>

          {/* Age range */}
          <div className="flex items-center gap-3 bg-slate-950 border border-slate-900 px-4 py-2 rounded-xl">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Max Age:</span>
            <input
              type="range"
              min="18"
              max="99"
              value={ageRange}
              onChange={(e) => setAgeRange(parseInt(e.target.value))}
              className="w-24 accent-roseAccent"
            />
            <span className="font-mono text-xs font-bold text-slate-300 w-5">{ageRange === 99 ? "99+" : ageRange}</span>
          </div>
        </div>

      </div>

      {/* Profile Card Grid */}
      {filteredProfiles.length === 0 ? (
        <div className="glass-panel border-slate-900/60 rounded-3xl p-12 text-center flex flex-col items-center gap-4.5 min-h-[300px] justify-center">
          <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 shadow-md">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-lg font-bold text-slate-200">
              No matching profiles found
            </h3>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              No verification index aligns with your filter requirements. Try relaxing the search parameters or verify a new profile.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6.5">
          {filteredProfiles.map((p) => (
            <ProfileCard key={p.id} profile={p} />
          ))}
        </div>
      )}

    </div>
  );
}
