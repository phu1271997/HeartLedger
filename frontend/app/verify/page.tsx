"use client";

import { useState } from "react";
import { useHeartLedgerStore } from "@/lib/store";
import SubmissionForm from "@/components/SubmissionForm";
import VerificationModal from "@/components/VerificationModal";
import { Sparkles, ShieldAlert, Award } from "lucide-react";

export default function VerifyPage() {
  const { profiles, verifyProfile } = useHeartLedgerStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const activeProfile = profiles.find((p) => p.id === selectedProfileId) || null;

  const handleStartVerification = async () => {
    if (!selectedProfileId) return;
    try {
      setIsVerifying(true);
      await verifyProfile(selectedProfileId, (stage, details, results) => {
        // Trigger progression on the progress listener
        if ((window as any).heartLedgerProgressListener) {
          (window as any).heartLedgerProgressListener(stage, details, results);
        }
      });
      setIsVerifying(false);
    } catch (e) {
      console.error("Verification failed:", e);
      setIsVerifying(false);
    }
  };

  const handleFormSuccess = (profileId: string) => {
    setSelectedProfileId(profileId);
    setIsModalOpen(true);
    // Auto start the cinematic sweep
    setIsVerifying(true);
  };

  return (
    <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center gap-8 relative overflow-hidden bg-background">
      
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(139,92,246,0.05)_0%,transparent_50%)] pointer-events-none" />

      {/* Header */}
      <div className="text-center flex flex-col items-center gap-2 max-w-xl">
        <div className="inline-flex items-center gap-1 bg-slate-900 border border-slate-800 text-slate-400 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest leading-none">
          <Award className="w-3.5 h-3.5 text-pink-400" />
          Intelligent Verification
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-black text-slate-100 leading-tight">
          Submit & Verify dating Profile
        </h1>
        <p className="text-slate-400 text-xs leading-relaxed font-medium">
          Paste a Tinder, Hinge, or Bumble link, or upload credentials manually. Staking 5 $HEART initiates the decentralized multi-validator consensus scan.
        </p>
      </div>

      {/* Mounting Form */}
      <SubmissionForm onSubmitSuccess={handleFormSuccess} />

      {/* Cinematic Modal */}
      <VerificationModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProfileId(null);
        }}
        profile={activeProfile}
        onStartVerify={handleStartVerification}
        isVerifying={isVerifying}
      />

    </div>
  );
}
