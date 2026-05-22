"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHeartLedgerStore } from "@/lib/store";
import { truncateAddress } from "@/lib/utils";
import { useState } from "react";
import { Flame, ShieldAlert, Award, Search, HelpCircle, Heart, PlusCircle } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const {
    userAddress,
    heartBalance,
    hasClaimedFaucet,
    claimStarterTokens,
    setUserAddress,
    resetStore,
    isWeb3Mode,
    web3Loading,
    connectWallet
  } = useHeartLedgerStore();
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressInput, setAddressInput] = useState(userAddress);
  const [faucetMsg, setFaucetMsg] = useState("");
  const [loadingFaucet, setLoadingFaucet] = useState(false);

  const handleClaim = async () => {
    setLoadingFaucet(true);
    const res = await claimStarterTokens();
    setFaucetMsg(res.message);
    setLoadingFaucet(false);
    setTimeout(() => setFaucetMsg(""), 4000);
  };

  const handleConnectWallet = async () => {
    const res = await connectWallet();
    if (!res.success) {
      alert(res.message);
    }
  };

  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (addressInput.trim().startsWith("0x") && addressInput.trim().length === 42) {
      setUserAddress(addressInput.trim());
      setIsEditingAddress(false);
    } else {
      alert("Invalid Ethereum address format! Must start with 0x and be 42 characters.");
    }
  };

  const navItems = [
    { name: "Browse Verified", href: "/browse", icon: Search },
    { name: "Verify Profile", href: "/verify", icon: PlusCircle },
    { name: "Scam Database", href: "/scam-database", icon: ShieldAlert },
    { name: "How It Works", href: "/how-it-works", icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 shadow-md shadow-pink-500/20 group-hover:scale-105 transition-transform duration-200">
            <Heart className="w-5 h-5 text-white fill-current animate-pulse-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold bg-gradient-to-r from-roseAccent via-pink-400 to-purple-400 bg-clip-text text-transparent leading-none">
              HeartLedger
            </span>
            <span className="font-mono text-[9px] tracking-wider text-slate-500 uppercase leading-none mt-1">
              {isWeb3Mode ? "Live GenLayer DApp" : "GenLayer Trust Layer"}
            </span>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "text-roseAccent bg-rose-500/5 border border-rose-500/10"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Wallet & Balance display */}
        <div className="flex items-center gap-3">
          {/* HEART Balance */}
          <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-xl">
            <Flame className="w-4 h-4 text-pink-500 fill-current animate-pulse" />
            <span className="font-mono text-sm font-semibold bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
              {heartBalance} $HEART
            </span>
          </div>

          {/* Faucet Button */}
          {!hasClaimedFaucet ? (
            <button
              onClick={handleClaim}
              disabled={loadingFaucet || web3Loading}
              className="hidden lg:block text-xs font-semibold px-3 py-1.5 rounded-lg bg-gradient-to-r from-pink-500/10 to-violet-500/10 hover:from-pink-500/20 hover:to-violet-500/20 border border-pink-500/20 text-pink-400 hover:text-pink-300 transition-all disabled:opacity-50"
            >
              {loadingFaucet ? "Claiming..." : "Get Faucet"}
            </button>
          ) : (
            <span className="hidden lg:block text-[10px] text-slate-600 border border-slate-800/50 px-2 py-1 rounded">
              Faucet Claimed
            </span>
          )}

          {/* Wallet Address / Web3 Connect button */}
          <div className="relative">
            {isWeb3Mode ? (
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-500/5 border border-pink-500/20 transition-all text-xs font-mono text-pink-400"
                title="Connected to GenLayer StudioNet via MetaMask"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-ping" />
                {truncateAddress(userAddress)}
              </div>
            ) : isEditingAddress ? (
              <form onSubmit={handleAddressSave} className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-1 z-50 bg-slate-950 border border-slate-700 p-2 rounded-xl shadow-2xl">
                <input
                  type="text"
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-xs px-2 py-1.5 rounded text-slate-300 font-mono w-48 focus:outline-none focus:border-roseAccent"
                />
                <button type="submit" className="bg-roseAccent hover:bg-rose-500 text-slate-950 text-xs px-2.5 py-1 rounded font-semibold">
                  Save
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsEditingAddress(true)}
                  className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-850 hover:border-slate-800 text-xs font-mono text-slate-400"
                  title="Simulated Account Address. Click to edit."
                >
                  {truncateAddress(userAddress)}
                </button>
                <button
                  onClick={handleConnectWallet}
                  disabled={web3Loading}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-pink-500/10"
                >
                  {web3Loading ? "Connecting..." : "Connect GenLayer"}
                </button>
              </div>
            )}
          </div>
          
          {/* Mobile menu - quick reset */}
          <button 
            onClick={resetStore} 
            className="text-slate-600 hover:text-slate-400 text-[10px] uppercase font-mono tracking-widest pl-1"
            title="Reset storage to default"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Floating Faucet Alert */}
      {faucetMsg && (
        <div className="absolute top-18 right-4 bg-slate-950/95 border border-pink-500/30 text-slate-100 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce z-50">
          <Award className="w-5 h-5 text-pink-400 fill-current" />
          <span className="text-xs font-semibold">{faucetMsg}</span>
        </div>
      )}
    </header>
  );
}
