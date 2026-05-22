"use client";

import { useHeartLedgerStore } from "@/lib/store";
import { ShieldAlert, Search, Calendar, UserCheck, Heart, AlertOctagon, HelpCircle } from "lucide-react";
import { useState } from "react";
import { truncateAddress } from "@/lib/utils";

export default function ScamDatabase() {
  const { profiles, reportScammer } = useHeartLedgerStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportInput, setReportInput] = useState({
    address: "",
    name: "",
    reason: "",
  });

  const flaggedProfiles = profiles.filter((p) => p.status === "SCAM_FLAGGED");

  const filteredScammers = flaggedProfiles.filter((p) => {
    return (
      p.display_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.reasoning.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reportInput.address.trim().startsWith("0x") && reportInput.address.trim().length === 42) {
      reportScammer(reportInput.address.trim(), {
        name: reportInput.name,
        reason: reportInput.reason,
      });
      setReportModalOpen(false);
      setReportInput({ address: "", name: "", reason: "" });
      alert("Scammer flagged successfully! You have been awarded a 20 $HEART token bounty for protecting the community.");
    } else {
      alert("Invalid Ethereum Address. Must start with 0x and be 42 characters.");
    }
  };

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-8 relative overflow-hidden bg-background">
      
      {/* Red alert overlay highlight background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(239,68,68,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-900 pb-6">
        <div>
          <div className="inline-flex items-center gap-1 bg-red-950/20 border border-red-500/20 text-red-500 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest leading-none mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            Public Good Registry
          </div>
          <h1 className="font-serif text-3xl font-black text-slate-100">
            Romance Scammer Registry
          </h1>
          <p className="text-slate-400 text-xs mt-1.5 leading-relaxed max-w-2xl font-medium">
            This database compiles wallets and profiles permanently blacklisted on-chain by AI Validator Consensus. If you match with any address listed here, **break communication immediately. Do NOT send funds.**
          </p>
        </div>

        <button
          onClick={() => setReportModalOpen(true)}
          className="flex-shrink-0 bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-950/20"
        >
          Report Active Scammer
        </button>
      </div>

      {/* Stats Board */}
      <div className="grid sm:grid-cols-3 gap-6">
        <div className="bg-red-950/5 border border-red-500/10 rounded-3xl p-6 flex flex-col justify-center">
          <span className="font-mono text-2xl md:text-3xl font-black text-red-500 tracking-tight">
            {flaggedProfiles.length}
          </span>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold mt-1">
            Scammer Wallets Flagged
          </span>
        </div>
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 flex flex-col justify-center">
          <span className="font-mono text-2xl md:text-3xl font-black text-slate-200 tracking-tight">
            $4,380,000+
          </span>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold mt-1">
            Fictional Losses Prevented
          </span>
        </div>
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 flex flex-col justify-center">
          <span className="font-mono text-2xl md:text-3xl font-black text-slate-200 tracking-tight">
            20 $HEART
          </span>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold mt-1">
            Community Bounty Reward
          </span>
        </div>
      </div>

      {/* WARNING BANNER */}
      <div className="bg-red-600/5 border border-red-500/10 rounded-3xl p-5.5 flex gap-4 text-red-400">
        <AlertOctagon className="w-6 h-6 text-red-500 fill-current flex-shrink-0 animate-pulse mt-0.5" />
        <div className="flex flex-col gap-1 text-xs leading-relaxed font-medium">
          <span className="font-bold text-slate-100 flex items-center gap-1.5 uppercase tracking-wider text-[10px] font-mono">
            Safety Warning
          </span>
          <p className="text-red-300/90 font-medium">
            Romance scammers utilize sophisticated emotional manipulation (&quot;love bombing&quot;) to build fast trust before requesting emergency leave payments, cryptocurrency deposits, or gift cards. **Never send cryptocurrency or cash to anyone you have not met in person.**
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md w-full bg-slate-950 border border-slate-900 rounded-2xl">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search flagged name, wallet address, threat logs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-900 rounded-2xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-red-500/40 text-slate-200"
        />
      </div>

      {/* Flagged Database List */}
      {filteredScammers.length === 0 ? (
        <div className="glass-panel border-slate-900/60 rounded-3xl p-12 text-center flex flex-col items-center gap-4.5 justify-center">
          <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-500 shadow-md">
            <UserCheck className="w-6 h-6" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-lg font-bold text-slate-200">
              No matching records discovered
            </h3>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              No active security threats in our registry align with your current search query.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredScammers.map((s) => (
            <div
              key={s.id}
              className="glass-panel border-red-500/15 bg-slate-950/20 rounded-3xl p-5 flex flex-col md:flex-row gap-5 items-start justify-between hover:border-red-500/25 transition-all shadow-md relative"
            >
              {/* Left Info: Name & Wallet */}
              <div className="flex-grow flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-serif text-lg font-bold text-slate-200">
                    {s.display_name}
                  </span>
                  <span className="bg-red-600/10 border border-red-500/25 text-red-500 font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg">
                    Tier: {s.tier}
                  </span>
                </div>
                
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-slate-500 text-xs font-semibold">
                  <span className="flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5" />
                    Target Wallet: <strong className="text-slate-400">{truncateAddress(s.owner)}</strong>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Flagged: <strong className="text-slate-400">May 2026</strong>
                  </span>
                </div>

                <div className="bg-slate-950 border border-slate-900 p-3.5 rounded-2xl mt-1 flex flex-col gap-1 text-xs">
                  <span className="font-bold text-red-400 uppercase tracking-wider text-[9px] font-mono flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Jury Forensic Threat Analysis
                  </span>
                  <p className="text-slate-300 italic leading-relaxed font-medium">&quot;{s.reasoning}&quot;</p>
                </div>
              </div>

              {/* Right Side: Threat Vectors */}
              <div className="flex flex-col gap-2 md:items-end w-full md:w-auto border-t md:border-t-0 border-slate-900 pt-3 md:pt-0">
                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 font-bold">Threat Checklist</span>
                <div className="flex flex-wrap md:flex-col gap-1.5 items-start md:items-end">
                  {s.red_flags.slice(0, 3).map((flag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-red-950/15 border border-red-500/10 text-red-400 px-2.5 py-1 rounded-lg truncate max-w-xs font-medium"
                      title={flag}
                    >
                      ⚠ {flag.split(".")[0]}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* REPORT SCAMMER MODAL */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-3xl overflow-hidden border border-slate-800 shadow-2xl p-6.5">
            <h3 className="font-serif text-xl font-bold text-slate-100 flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5.5 h-5.5 text-red-500 fill-current animate-pulse" />
              Report Romance Scammer
            </h3>
            
            <form onSubmit={handleReportSubmit} className="flex flex-col gap-4 text-xs font-medium text-slate-400">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                  Flagged Wallet Address (42 chars 0x...)
                </label>
                <input
                  type="text"
                  required
                  placeholder="0x..."
                  value={reportInput.address}
                  onChange={(e) => setReportInput({ ...reportInput, address: e.target.value })}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500/40 text-slate-200 font-mono"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                  Profile Display Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Michael military"
                  value={reportInput.name}
                  onChange={(e) => setReportInput({ ...reportInput, name: e.target.value })}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500/40 text-slate-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                  Specific Threat details
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe the scam vector (e.g. sent stolen photo links, military story, requested crypto stake)..."
                  value={reportInput.reason}
                  onChange={(e) => setReportInput({ ...reportInput, reason: e.target.value })}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 focus:outline-none focus:border-red-500/40 text-slate-200 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-900 pt-5.5 mt-2">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-350 px-4.5 py-2.5 rounded-xl font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-red-950/20"
                >
                  Flag Scammer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
