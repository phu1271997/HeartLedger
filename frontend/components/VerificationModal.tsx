"use client";

import { useEffect, useState, useRef } from "react";
import { Profile } from "@/lib/mockProfiles";
import { ShieldCheck, ShieldAlert, Award, Star, Loader2, Sparkles, Volume2, VolumeX, Eye } from "lucide-react";
import Link from "next/link";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile | null;
  onStartVerify: () => Promise<void>;
  isVerifying: boolean;
}

export default function VerificationModal({
  isOpen,
  onClose,
  profile,
  onStartVerify,
  isVerifying,
}: ModalProps) {
  const [currentStage, setCurrentStage] = useState<number>(0);
  const [stageDetails, setStageDetails] = useState<string>("Ready to stake $HEART and execute AI consensus.");
  const [stageScores, setStageScores] = useState<Record<string, number>>({});
  const [finalVerdict, setFinalVerdict] = useState<Profile | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play synthetic audio beep frequencies natively
  const playBeep = (freq: number, type: OscillatorType = "sine", duration: number = 0.1, vol = 0.1) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gainNode.gain.setValueAtTime(vol, ctx.currentTime);
      // Exponential decay
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  };

  // Start the verification simulation
  useEffect(() => {
    if (isOpen && isVerifying) {
      setCurrentStage(0);
      setFinalVerdict(null);
      setStageScores({});
      
      onStartVerify();
    }
  }, [isOpen, isVerifying]);

  const stages = [
    { name: "📸 Photo Forensic", key: "photo_authenticity" },
    { name: "🔍 Reverse Image", key: "reverse_image" },
    { name: "💼 LinkedIn Audit", key: "linkedin" },
    { name: "📱 Social Graph", key: "social_media" },
    { name: "🎂 Age Estimation", key: "age" },
    { name: "🚨 Scam Patterns", key: "scam_pattern" },
  ];

  // Callback to receive progress updates from the Zustand store action
  const handleProgressUpdate = (stage: number, details: string, resultData?: Profile) => {
    setCurrentStage(stage);
    setStageDetails(details);

    // Play stage transitional beep
    if (stage > 0 && stage < 7) {
      playBeep(440 + stage * 100, "sine", 0.3, 0.1);
      
      // Seed dummy scores dynamically for cinematic buildup
      if (resultData) {
        const checkKeys = ["photo_authenticity", "reverse_image", "linkedin", "social_media", "age", "scam_pattern"];
        const resKey = checkKeys[stage - 1];
        const resVal = resultData.verification_results[resKey as keyof typeof resultData.verification_results];
        
        setStageScores((prev) => ({
          ...prev,
          [resKey]: resVal,
        }));
      }
    }

    if (stage === 7 && resultData) {
      setFinalVerdict(resultData);
      
      // Cinematic final sounds
      if (resultData.tier === "SCAM_ALERT") {
        // Red alert alarm
        playBeep(220, "sawtooth", 0.5, 0.2);
        setTimeout(() => playBeep(180, "sawtooth", 0.8, 0.2), 300);
      } else {
        // Triumphant sound
        playBeep(523.25, "sine", 0.2, 0.15); // C5
        setTimeout(() => playBeep(659.25, "sine", 0.2, 0.15), 150); // E5
        setTimeout(() => playBeep(783.99, "sine", 0.2, 0.15), 300); // G5
        setTimeout(() => playBeep(1046.5, "sine", 0.5, 0.2), 450); // C6
      }
    }
  };

  // Bind the global progress listener
  useEffect(() => {
    if (isOpen && isVerifying) {
      (window as any).heartLedgerProgressListener = handleProgressUpdate;
    }
    return () => {
      delete (window as any).heartLedgerProgressListener;
    };
  }, [isOpen, isVerifying]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
      <div
        className={`glass-panel w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border transition-all duration-500 transform relative ${
          finalVerdict?.tier === "SCAM_ALERT"
            ? "border-red-500/30 shadow-red-950/20"
            : finalVerdict?.tier === "GOLD"
            ? "border-amber-500/30 shadow-amber-950/20"
            : "border-slate-800"
        }`}
      >
        {/* Toggle Audio Controls */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 p-2 rounded-lg bg-slate-900 border border-slate-800 transition-all z-10"
          title={soundEnabled ? "Mute audio effects" : "Unmute audio effects"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Modal Header */}
        <div className="border-b border-slate-900 px-6 py-5 flex items-center gap-3">
          <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20">
            <Loader2 className="w-4 h-4 text-pink-400 animate-spin" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold text-slate-100">
              GenLayer Forensic Scan
            </h2>
            <p className="text-[10px] font-mono tracking-wider text-slate-500 uppercase mt-0.5">
              Protocol: AI-JURY-CONSENSUS-V0.2
            </p>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 flex flex-col md:flex-row gap-6 items-center">
          
          {/* LEFT COLUMN: Animated Scanner Portrait */}
          <div className="relative w-48 h-48 rounded-2xl overflow-hidden border border-slate-800 flex-shrink-0 bg-slate-950 shadow-2xl">
            {profile && (
              <img
                src={profile.photo_urls.split(",")[0].trim()}
                alt={profile.display_name}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  isVerifying && currentStage < 7 ? "blur-[1px]" : ""
                } ${finalVerdict?.tier === "SCAM_ALERT" ? "grayscale contrast-125" : ""}`}
              />
            )}

            {/* Concentric Radar Rings */}
            {isVerifying && currentStage < 7 && (
              <>
                {/* Scanner bar line */}
                <div className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent shadow-[0_0_15px_rgba(244,63,94,0.8)] animate-scanner-line" />
                
                {/* Concentric rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border border-pink-500/30 animate-ping absolute opacity-45" />
                  <div className="w-24 h-24 rounded-full border border-violet-500/20 animate-pulse absolute" />
                </div>
              </>
            )}

            {/* Verdict Stamp */}
            {finalVerdict && (
              <div className="absolute inset-0 flex items-center justify-center rotate-12 pointer-events-none animate-bounce">
                <div
                  className={`border-4 text-center font-serif font-black uppercase text-xs tracking-widest px-3 py-1.5 rounded-xl shadow-2xl backdrop-blur-sm ${
                    finalVerdict.tier === "SCAM_ALERT"
                      ? "border-red-600 text-red-500 bg-slate-950/90"
                      : "border-emerald-600 text-emerald-500 bg-slate-950/90"
                  }`}
                >
                  {finalVerdict.tier === "SCAM_ALERT" ? "🚨 Flagged Scam" : "✓ Verified"}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Progression Checklist */}
          <div className="flex-grow w-full flex flex-col gap-4">
            
            {/* Checklist Matrix */}
            <div className="grid grid-cols-2 gap-3.5">
              {stages.map((stageItem, idx) => {
                const step = idx + 1;
                const isPassed = currentStage > step;
                const isCurrent = currentStage === step;
                const score = stageScores[stageItem.key];
                
                return (
                  <div
                    key={stageItem.key}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                      isPassed
                        ? "bg-slate-900/60 border-slate-800 text-slate-300"
                        : isCurrent
                        ? "bg-rose-500/5 border-rose-500/20 text-roseAccent shadow-[0_0_15px_rgba(251,113,133,0.05)]"
                        : "bg-slate-950/20 border-slate-900 text-slate-600"
                    }`}
                  >
                    <span className="text-xs font-semibold flex items-center gap-1.5">
                      {isCurrent && <Loader2 className="w-3.5 h-3.5 animate-spin text-roseAccent" />}
                      {stageItem.name}
                    </span>
                    {score !== undefined && (
                      <span
                        className={`font-mono text-xs font-bold ${
                          score >= 90
                            ? "text-amber-400"
                            : score >= 60
                            ? "text-emerald-400"
                            : "text-red-500"
                        }`}
                      >
                        {score}/100
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Details Display */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 min-h-[70px] flex flex-col justify-center">
              <p className="font-mono text-xs text-slate-400 leading-relaxed italic animate-pulse-slow">
                {stageDetails}
              </p>
            </div>

          </div>

        </div>

        {/* Modal Footer (Verdict / Action) */}
        <div className="border-t border-slate-900 bg-slate-950/50 px-6 py-5 flex items-center justify-between">
          
          {/* Left info: progress indicator */}
          <div className="flex flex-col">
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
              Consensus State
            </span>
            <span className="text-xs font-semibold text-slate-300 mt-0.5">
              {currentStage < 7 ? (
                <span className="flex items-center gap-1">
                  Evaluating check {Math.min(6, currentStage)} of 6
                </span>
              ) : (
                <span className="text-emerald-500 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Jury verdict issued
                </span>
              )}
            </span>
          </div>

          {/* Right Action buttons */}
          <div className="flex gap-2">
            {finalVerdict ? (
              <>
                <button
                  onClick={onClose}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  Close
                </button>
                <Link
                  href={finalVerdict.tier === "SCAM_ALERT" ? "/scam-database" : `/profile/${finalVerdict.id}`}
                  className={`flex items-center gap-1.5 font-bold px-5 py-2 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md ${
                    finalVerdict.tier === "SCAM_ALERT"
                      ? "bg-red-600 hover:bg-red-500 text-white shadow-red-950/20"
                      : "bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-90 text-white shadow-pink-500/20"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  {finalVerdict.tier === "SCAM_ALERT" ? "View Scam Report" : "Inspect NFT"}
                </Link>
              </>
            ) : (
              <span className="text-[10px] font-mono tracking-widest text-slate-600 animate-pulse uppercase py-2">
                validators calculating hash...
              </span>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
