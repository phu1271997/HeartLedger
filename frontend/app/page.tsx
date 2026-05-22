"use client";

import Link from "next/link";
import { ShieldAlert, Award, ArrowRight, ShieldCheck, HelpCircle, Lock, Eye, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [scamCounter, setScamCounter] = useState(1150);
  const [lossCounter, setLossCounter] = useState(4260000);

  // Slowly increment mock stats to animate lives saved
  useEffect(() => {
    const timer = setInterval(() => {
      setScamCounter((prev) => prev + (Math.random() > 0.7 ? 1 : 0));
      setLossCounter((prev) => prev + (Math.random() > 0.5 ? Math.floor(Math.random() * 20) + 5 : 0));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const crisisStats = [
    {
      icon: AlertTriangle,
      stat: "40%",
      label: "Profiles Contain Lies",
      description: "Pew Research shows nearly half of online dating profiles contain fabricated jobs, locations, or ages.",
    },
    {
      icon: ShieldAlert,
      stat: "$1.3B+",
      label: "Lost to Romance Scams",
      description: " Romance fraud caused astronomical losses in 2023. Lives and entire family savings ruined.",
    },
    {
      icon: Lock,
      stat: "Midjourney",
      label: "AI Photos Undetected",
      description: "Generative AI can render synthetic faces instantly. Standard dating apps are unable to flag them.",
    },
  ];

  const features6Point = [
    { name: "Photo Authenticity", desc: "Validators inspect image noise, pupil symmetry, and ear structures to flag generative AI profiles." },
    { name: "Reverse Image Search", desc: "Crawls public image databases to find stolen modeling, influencer, or actor photographs." },
    { name: "LinkedIn Alignment", desc: "Directly cross-references professional history, company registries, and titles." },
    { name: "Social Media Graph", desc: "Audits Instagram/Twitter activity to ensure continuous human presence and status claims." },
    { name: "Age Verification", desc: "Calculates geometric face keypoints to verify stated age vs visual age limits." },
    { name: "Scam Pattern Match", desc: "Linguistically checks profile bio and text against military, rig, and pig-butchering scripts." },
  ];

  const testimonials = [
    {
      name: "Sarah, 34",
      vector: "Avoided $80k Scam",
      quote: "I matched with a handsome military sergeant major. HeartLedger flagged him as a Scam Alert. The AI found his photos belonged to a retired veteran in Florida.",
    },
    {
      name: "Mark, 41",
      vector: "Flagged AI Catfish",
      quote: "Her photos looked beautiful, but HeartLedger flagged her for StyleGAN melty-ear artifacts. She was a synthetic profile leading to a crypto trading trap.",
    },
    {
      name: "Lisa, 29",
      vector: "Exposed Married Match",
      quote: "He claimed single, but social validators cross-referenced an active wedding registry under his Instagram account. HeartLedger saved me from a painful mistake.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-background">
      
      {/* Floating particles background background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(236,72,153,0.06)_0%,rgba(139,92,246,0.03)_50%,transparent_100%)] pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 flex flex-col items-center text-center gap-6">
        
        {/* Banner Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-pink-500/10 to-violet-500/10 border border-pink-500/20 text-pink-400 rounded-full text-xs font-mono font-bold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          AI-Native Trust Protocols
        </div>

        {/* Serif Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black max-w-4xl tracking-tight leading-[1.08] text-slate-100">
          $1.3 billion lost to romance scams last year. <br />
          <span className="bg-gradient-to-r from-roseAccent via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Every single dollar was preventable.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed mt-2 font-medium">
          HeartLedger is the world&apos;s first AI-powered trust verification layer for online dating. 6-point multi-modal forensics. On-chain TrustScore NFTs. Privacy preserved.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mt-6">
          <Link
            href="/verify"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-95 text-white font-bold px-6 py-3 rounded-2xl text-sm uppercase tracking-wider transition-all shadow-lg shadow-pink-500/15 group"
          >
            Verify a Match
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/browse"
            className="flex items-center gap-2 bg-slate-900 border border-slate-850 hover:bg-slate-800 text-slate-200 font-bold px-6 py-3 rounded-2xl text-sm uppercase tracking-wider transition-all shadow-md hover:border-slate-700"
          >
            Browse Verified
          </Link>
        </div>

        {/* Animated Counter */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 border border-slate-900 bg-slate-950/40 rounded-3xl p-6.5 max-w-3xl w-full mt-12 backdrop-blur-sm">
          <div className="flex flex-col items-center">
            <span className="font-mono text-2xl md:text-3xl font-black text-roseAccent tracking-tight">
              {scamCounter}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold mt-1">
              Scammers Flagged
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-mono text-2xl md:text-3xl font-black text-roseAccent tracking-tight">
              ${lossCounter.toLocaleString()}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold mt-1">
              Losses Prevented
            </span>
          </div>
          <div className="col-span-2 md:col-span-1 flex flex-col items-center justify-center">
            <span className="font-mono text-2xl md:text-3xl font-black text-roseAccent tracking-tight">
              100%
            </span>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold mt-1">
              AI Validator Consensus
            </span>
          </div>
        </div>

      </section>

      {/* THE CRISIS (3 stats) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold text-slate-100">
            Dating Apps Have Misaligned Incentives
          </h2>
          <p className="text-slate-400 text-xs md:text-sm mt-2 max-w-xl mx-auto leading-relaxed">
            Dating platforms monetize active swiping, ignoring safety gaps. When a catfish strikes, they lose nothing. We created a protocol where trust is verifiable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6.5">
          {crisisStats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="glass-panel border-slate-900 rounded-3xl p-6.5 hover:border-slate-800 transition-all">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-mono text-3xl font-black text-slate-100 tracking-tight">
                  {item.stat}
                </h3>
                <h4 className="text-xs font-bold text-roseAccent mt-1 uppercase tracking-wider">
                  {item.label}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed mt-3">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT PROTECTS YOU (6 points) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-950">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold text-slate-100">
            The 6-Point Forensic Identity Scan
          </h2>
          <p className="text-slate-400 text-xs md:text-sm mt-2 max-w-xl mx-auto leading-relaxed">
            By running a decentralized AI consensus jury, HeartLedger inspects and cross-references critical social proofs in seconds.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features6Point.map((feat, idx) => (
            <div key={idx} className="glass-panel border-slate-900/60 p-5 rounded-2xl flex flex-col gap-2.5">
              <span className="font-mono text-xs font-bold text-roseAccent uppercase tracking-widest">
                Check 0{idx + 1}
              </span>
              <h3 className="font-serif text-base font-bold text-slate-100">
                {feat.name}
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-950">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl font-bold text-slate-100">
            Romance Scams Stopped in Their Tracks
          </h2>
          <p className="text-slate-400 text-xs md:text-sm mt-2 max-w-xl mx-auto leading-relaxed">
            Fictional yet fully realistic warnings stopped by our forensics before any dates occurred.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className="glass-panel border-slate-900/80 p-6 rounded-3xl flex flex-col justify-between">
              <p className="text-slate-300 text-xs italic leading-relaxed">
                &quot;{test.quote}&quot;
              </p>
              <div className="mt-5 border-t border-slate-900 pt-4.5 flex items-center justify-between">
                <span className="font-serif font-bold text-slate-100">{test.name}</span>
                <span className="font-mono text-[9px] font-bold text-roseAccent bg-rose-500/5 px-2.5 py-1 border border-rose-500/10 rounded-lg uppercase tracking-wider">
                  {test.vector}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRIVACY ASSURANCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-16">
        <div className="bg-gradient-to-r from-pink-500/5 to-violet-500/5 border border-pink-500/10 rounded-3xl p-6.5 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex-shrink-0 animate-pulse">
            <Lock className="w-6 h-6" />
          </div>
          <div className="flex-grow flex flex-col gap-1 text-center md:text-left">
            <h3 className="font-serif text-lg font-bold text-slate-100">
              Privacy First & Data Ownership
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
              We never store your personal dating profiles or photos on-chain. Standard facial keypoints are hashed and run through zero-knowledge proofs, giving you full control over your verified identity certificate.
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-slate-950 border border-slate-900 text-xs font-mono font-bold text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            Zero-Knowledge Secure
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-950 bg-slate-950/20 py-8 text-center text-xs text-slate-500 font-medium">
        <p>© 2026 HeartLedger Protocol. Designed for GenLayer Foundation Hackathon. Privacy Preserved.</p>
      </footer>

    </div>
  );
}

// Sparkles local SVG icon replacement
function Sparkles({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z"/>
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/>
    </svg>
  );
}
