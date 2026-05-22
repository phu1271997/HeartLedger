"use client";

import { Sparkles, ShieldCheck, Flame, Cpu, Globe, Info, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Submit Profile & Stake",
      desc: "User submits target dating profile text, photo URLs, and optional social accounts (LinkedIn, Instagram). Staking 5 $HEART tokens registers the contract execution on the blockchain.",
    },
    {
      step: "02",
      title: "Native Web crawling",
      desc: "GenLayer validators actively fetch off-chain social proofs in parallel using `gl.nondet.web.render()`. This reads and extracts LinkedIn credentials and Instagram lifestyle timelines directly.",
    },
    {
      step: "03",
      title: "AI validator Consensus",
      desc: "A decentralized consensus jury of independent AI validator nodes evaluates the profile details, geolocates network routers, checks synthetic eyes, and maps linguistic scams.",
    },
    {
      step: "04",
      title: "Trust Score Verdict",
      desc: "Scores are consolidated: Gold, Silver, and Bronze profiles mint holographic TrustScore NFTs on-chain. Scam alerts blacklist target addresses and refund triggers.",
    },
  ];

  const codeSnippet = `# v0.2.16
from genlayer import *

class Contract(gl.Contract):
    profiles: TreeMap[str, str]

    @gl.public.write
    def verify_profile(self, profile_id: str) -> str:
        # 1. Fetch off-chain LinkedIn natively
        def leader_fn():
            linkedin_data = gl.nondet.web.render(linkedin_url, mode="text")[:1500]
            
            # 2. Convene AI Validator Consensus Jury
            prompt = f"Analyze dating profile for {display_name} against pig-butchering templates..."
            raw_verification = gl.nondet.exec_prompt(prompt, response_format="json")
            return normalize_verification(raw_verification)
        
        # 3. Validator consensus validates result
        def validator_fn(leader_result) -> bool:
            return verification_is_valid(leader_result.calldata)
            
        verification = gl.vm.run_nondet_unsafe(leader_fn, validator_fn)
        ...`;

  const faqs = [
    {
      q: "How does HeartLedger detect AI-generated photos?",
      a: "Diffusion portraits (Midjourney, StyleGAN) have unique mathematical artifacts that human cameras do not produce. Our AI checks for pupil geometry symmetry, mismatched ear shapes, molten background edges, and unnatural skin textures.",
    },
    {
      q: "Why is GenLayer required for this protocol?",
      a: "Standard blockchains (like Ethereum) are closed systems. They cannot natively browse the web or run subjective neural processing. GenLayer allows Python contracts to read off-chain sites and compile consensus of LLM prompts directly.",
    },
    {
      q: "Does this violate dating app privacy rules?",
      a: "No. HeartLedger only inspects information that the user actively makes public on their profile or chooses to upload. Portions of verified details are hashed rather than stored raw on the blockchain, protecting data privacy.",
    },
    {
      q: "What are the tokenomics of the $HEART token?",
      a: "Users pay a small fee of 5 $HEART to run verification, rewarding staking validators. When a romance scammer is detected, their address is flagged permanently on-chain, and the triggerer is paid a community bounty of 20 $HEART.",
    },
  ];

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12 relative overflow-hidden bg-background">
      
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Header */}
      <div className="text-center flex flex-col items-center gap-2 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-1 bg-slate-900 border border-slate-850 text-slate-400 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest leading-none mb-1">
          <Cpu className="w-3.5 h-3.5 text-pink-400" />
          Technical Architecture
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-black text-slate-100 leading-tight">
          How HeartLedger Operates
        </h1>
        <p className="text-slate-400 text-xs leading-relaxed font-medium">
          HeartLedger leverages GenLayer&apos;s AI-native blockchain architecture to read dynamic webpages and process natural language consensus. Here is the step-by-step breakdown.
        </p>
      </div>

      {/* Visual Steps */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, idx) => (
          <div key={idx} className="glass-panel border-slate-900 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-800 transition-all relative">
            <span className="font-serif text-4xl font-black text-roseAccent/25 absolute top-4 right-6 pointer-events-none">
              {s.step}
            </span>
            <div className="flex flex-col gap-2 mt-4">
              <h3 className="font-serif text-base font-bold text-slate-100">
                {s.title}
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mt-1">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CODE & WHY GENLAYER GRID */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Why GenLayer details */}
        <div className="flex flex-col gap-5">
          <h2 className="font-serif text-2xl font-black text-slate-100 flex items-center gap-2">
            <Globe className="w-6 h-6 text-roseAccent" />
            The Intelligent Contract Difference
          </h2>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-medium">
            Traditional smart contracts (Solana/EVM) are completely blind. They can only execute simple mathematical transactions. If you want to check if a Hinge profile is fake, a standard blockchain cannot do it.
          </p>

          <div className="flex flex-col gap-4 mt-2">
            <div className="flex gap-3 bg-slate-950 border border-slate-900 p-4.5 rounded-2xl">
              <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center flex-shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 text-xs">
                <span className="font-bold text-slate-200">Decentralized Web-Scraping</span>
                <p className="text-slate-400 leading-relaxed">
                  Validators render pages directly, bypass API blocks, and fetch text structures natively before processing consensus.
                </p>
              </div>
            </div>

            <div className="flex gap-3 bg-slate-950 border border-slate-900 p-4.5 rounded-2xl">
              <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 text-xs">
                <span className="font-bold text-slate-200">Subjective AI Consensus Jury</span>
                <p className="text-slate-400 leading-relaxed">
                  Instead of trusting one centralized server, an AI-native jury processes prompt models, reaching consensus on qualitative trust parameters.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <Link
              href="/verify"
              className="flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-90 text-white text-xs font-bold px-5 py-3 rounded-xl uppercase tracking-wider transition-all shadow-md max-w-max"
            >
              Verify active profile
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Column: Code block */}
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-5 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3.5 mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
              heart_ledger.py (snippet)
            </span>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
          </div>
          <pre className="font-mono text-[10px] text-pink-400 overflow-x-auto leading-normal bg-slate-950 p-2.5 rounded-lg border border-slate-900/50">
            <code>{codeSnippet}</code>
          </pre>
        </div>

      </div>

      {/* FAQ SECTION */}
      <section className="flex flex-col gap-6.5 mt-8 border-t border-slate-950 pt-12">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-slate-100">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-xs mt-1.5 max-w-sm mx-auto leading-relaxed">
            Everything you need to know about the HeartLedger security protocols and staking.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full mt-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-950/40 border border-slate-900 p-5 rounded-2xl flex flex-col gap-2">
              <h4 className="font-serif text-sm font-bold text-slate-200">
                {faq.q}
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed mt-1 font-medium">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
