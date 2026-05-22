"use client";

import { useState } from "react";
import { useHeartLedgerStore } from "@/lib/store";
import { Flame, ShieldCheck, HelpCircle, ArrowRight, ArrowLeft, Camera, User, FileText, Globe, Info } from "lucide-react";

interface FormProps {
  onSubmitSuccess: (profileId: string) => void;
}

export default function SubmissionForm({ onSubmitSuccess }: FormProps) {
  const { submitProfile, heartBalance } = useHeartLedgerStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [uploadMethod, setUploadMethod] = useState<"manual" | "tinder">("manual");
  const [tinderUrl, setTinderUrl] = useState("");
  
  const [formData, setFormData] = useState({
    displayName: "",
    claimedAge: 25,
    claimedLocation: "",
    claimedJob: "",
    photoUrls: "",
    linkedinUrl: "",
    instagramUrl: "",
    bio: "",
  });

  const handleQuickSeed = (type: "gold_sarah" | "gold_james" | "scam_military" | "scam_crypto") => {
    setErrorMsg("");
    if (type === "gold_sarah") {
      setFormData({
        displayName: "Sarah Lin",
        claimedAge: 28,
        claimedLocation: "San Francisco, CA",
        claimedJob: "Software Engineer at Stripe",
        photoUrls: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
        linkedinUrl: "https://linkedin.com/in/sarah-lin-stripe-demo",
        instagramUrl: "https://instagram.com/sarah_lin_sf",
        bio: "SF local. Love hiking in Marin, trying new sourdough spots, and building elegant web apps. Down to earth, coffee enthusiast. Let's explore the city!",
      });
    } else if (type === "gold_james") {
      setFormData({
        displayName: "James Miller",
        claimedAge: 32,
        claimedLocation: "Brooklyn, NY",
        claimedJob: "Architect at Foster + Partners",
        photoUrls: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
        linkedinUrl: "https://linkedin.com/in/james-miller-architect-demo",
        instagramUrl: "https://instagram.com/james_builds_ny",
        bio: "Architect designing sustainable spaces in NYC. Fan of brutalist architecture, sketching in Central Park, and natural wine. Searching for someone genuine.",
      });
    } else if (type === "scam_military") {
      setFormData({
        displayName: "Michael Owens",
        claimedAge: 45,
        claimedLocation: "Deployed (Syria / Damascus)",
        claimedJob: "US Army Sergeant Major",
        photoUrls: "https://images.unsplash.com/photo-1504257406230-10022a4b9ebd?auto=format&fit=crop&q=80&w=600",
        linkedinUrl: "",
        instagramUrl: "",
        bio: "Proud US Army Sergeant Major. Widowed father caring for a beautiful daughter. Deployed in Syria on a critical peacemaking operation. Internet is scarce, but looking for an honest lady to share life's blessings.",
      });
    } else if (type === "scam_crypto") {
      setFormData({
        displayName: "Anna Petrova",
        claimedAge: 26,
        claimedLocation: "Miami, FL",
        claimedJob: "Global Crypto Derivatives Trader",
        photoUrls: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600",
        linkedinUrl: "",
        instagramUrl: "https://instagram.com/anna_trader_luxury",
        bio: "Trading BTC, ETH and luxury goods. Love yacht parties, shopping, and high-frequency markets. Let me show you how I make 5% daily in the market.",
      });
    }
  };

  const validateStep = (step: number) => {
    if (step === 1) {
      if (uploadMethod === "tinder" && !tinderUrl.trim()) {
        setErrorMsg("Please paste a dating profile URL or use manual upload.");
        return false;
      }
    }
    if (step === 2) {
      if (!formData.displayName.trim()) {
        setErrorMsg("Display Name is required.");
        return false;
      }
      if (formData.claimedAge < 18 || formData.claimedAge > 99) {
        setErrorMsg("Claimed Age must be between 18 and 99.");
        return false;
      }
      if (!formData.claimedLocation.trim()) {
        setErrorMsg("Claimed Location is required.");
        return false;
      }
      if (!formData.bio.trim()) {
        setErrorMsg("Profile Bio is required.");
        return false;
      }
    }
    if (step === 3) {
      if (!formData.photoUrls.trim()) {
        setErrorMsg("At least one photo URL is required.");
        return false;
      }
      if (!formData.photoUrls.trim().startsWith("http")) {
        setErrorMsg("Invalid URL format for photo.");
        return false;
      }
    }
    setErrorMsg("");
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    setErrorMsg("");
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    // Generate unique ID
    const profileId = `${formData.displayName.toLowerCase().replace(/[^a-z0-9]/g, "_")}_${Date.now().toString().slice(-4)}`;

    const res = await submitProfile({
      id: profileId,
      display_name: formData.displayName,
      claimed_age: formData.claimedAge,
      claimed_location: formData.claimedLocation,
      claimed_job: formData.claimedJob,
      photo_urls: formData.photoUrls,
      linkedin_url: formData.linkedinUrl,
      instagram_url: formData.instagramUrl,
      bio: formData.bio,
    });

    if (res.success) {
      onSubmitSuccess(profileId);
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="glass-panel border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl max-w-xl w-full mx-auto relative overflow-hidden">
      
      {/* Step Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
        <h3 className="font-serif text-lg font-bold text-slate-100 flex items-center gap-2">
          {currentStep === 1 && <Globe className="w-5 h-5 text-roseAccent" />}
          {currentStep === 2 && <User className="w-5 h-5 text-roseAccent" />}
          {currentStep === 3 && <Camera className="w-5 h-5 text-roseAccent" />}
          {currentStep === 4 && <Globe className="w-5 h-5 text-roseAccent" />}
          {currentStep === 5 && <FileText className="w-5 h-5 text-roseAccent" />}
          Step {currentStep} of 5
        </h3>
        
        {/* Quick Seed Buttons for demo testing */}
        <div className="flex gap-1.5 flex-wrap items-center">
          <span className="text-[10px] text-slate-500 font-mono font-bold uppercase mr-1">Seed Demo:</span>
          <button
            type="button"
            onClick={() => handleQuickSeed("gold_sarah")}
            className="text-[10px] bg-slate-900 border border-slate-800 hover:border-slate-700 text-amber-400 px-2 py-1 rounded"
          >
            Sarah (Gold)
          </button>
          <button
            type="button"
            onClick={() => handleQuickSeed("scam_military")}
            className="text-[10px] bg-slate-900 border border-slate-800 hover:border-slate-700 text-red-500 px-2 py-1 rounded animate-pulse"
          >
            Michael (Scam)
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-5 bg-red-600/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl text-xs font-semibold leading-relaxed">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        
        {/* STEP 1: UPLOAD METHOD */}
        {currentStep === 1 && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <p className="text-slate-400 text-xs leading-relaxed">
              Connect an existing dating app profile to evaluate, or input credentials manually to test forensic layers.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setUploadMethod("manual")}
                className={`p-4.5 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  uploadMethod === "manual"
                    ? "bg-rose-500/5 border-rose-500/30 text-roseAccent shadow-[0_0_15px_rgba(251,113,133,0.04)]"
                    : "bg-slate-950/40 border-slate-900 text-slate-400 hover:bg-slate-900/30 hover:border-slate-850"
                }`}
              >
                <FileText className="w-6 h-6" />
                <span className="text-xs font-bold uppercase tracking-wider">Manual Profile</span>
              </button>
              <button
                type="button"
                onClick={() => setUploadMethod("tinder")}
                className={`p-4.5 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  uploadMethod === "tinder"
                    ? "bg-rose-500/5 border-rose-500/30 text-roseAccent shadow-[0_0_15px_rgba(251,113,133,0.04)]"
                    : "bg-slate-950/40 border-slate-900 text-slate-400 hover:bg-slate-900/30 hover:border-slate-850"
                }`}
              >
                <Globe className="w-6 h-6" />
                <span className="text-xs font-bold uppercase tracking-wider">Dating App URL</span>
              </button>
            </div>

            {uploadMethod === "tinder" && (
              <div className="flex flex-col gap-1.5 mt-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                  Dating App Profile URL (Tinder/Hinge/Bumble)
                </label>
                <input
                  type="url"
                  placeholder="https://tinder.com/@john_doe_demo"
                  value={tinderUrl}
                  onChange={(e) => setTinderUrl(e.target.value)}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4.5 py-3 text-sm focus:outline-none focus:border-roseAccent text-slate-200"
                />
              </div>
            )}
          </div>
        )}

        {/* STEP 2: PROFILE DETAILS */}
        {currentStep === 2 && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                  Display Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sarah"
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                  Age
                </label>
                <input
                  type="number"
                  min="18"
                  max="99"
                  value={formData.claimedAge}
                  onChange={(e) => setFormData({ ...formData, claimedAge: parseInt(e.target.value) || 18 })}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                  Stated Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. San Francisco, CA"
                  value={formData.claimedLocation}
                  onChange={(e) => setFormData({ ...formData, claimedLocation: e.target.value })}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                  Claimed Job
                </label>
                <input
                  type="text"
                  placeholder="e.g. Software Engineer"
                  value={formData.claimedJob}
                  onChange={(e) => setFormData({ ...formData, claimedJob: e.target.value })}
                  className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                Profile Bio
              </label>
              <textarea
                placeholder="Paste the dating bio here..."
                rows={3}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200 resize-none"
              />
            </div>
          </div>
        )}

        {/* STEP 3: PHOTO URLS */}
        {currentStep === 3 && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <p className="text-slate-400 text-xs leading-relaxed">
              Add a portrait photo URL to trigger facial forensic verification layers.
            </p>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                Profile Photo URL (Unsplash portrait)
              </label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/photo-..."
                value={formData.photoUrls}
                onChange={(e) => setFormData({ ...formData, photoUrls: e.target.value })}
                className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200 font-mono"
              />
            </div>

            {formData.photoUrls.trim().startsWith("http") && (
              <div className="mt-3 flex justify-center">
                <div className="w-28 h-28 rounded-2xl overflow-hidden border border-slate-800 shadow-lg">
                  <img
                    src={formData.photoUrls}
                    alt="Preview portrait"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: SOCIAL ACCOUNTS */}
        {currentStep === 4 && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <p className="text-slate-400 text-xs leading-relaxed">
              Providing LinkedIn and Instagram URLs significantly boosts the final Trust Score by allowing multi-platform cross-referencing.
            </p>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                LinkedIn URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/username"
                value={formData.linkedinUrl}
                onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200 font-mono"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                Instagram URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://instagram.com/username"
                value={formData.instagramUrl}
                onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                className="bg-slate-950 border border-slate-900 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-roseAccent text-slate-200 font-mono"
              />
            </div>
          </div>
        )}

        {/* STEP 5: REVIEW & STAKE */}
        {currentStep === 5 && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4.5 flex flex-col gap-2.5 text-xs text-slate-400">
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Display Name:</span>
                <strong className="text-slate-200 font-bold">{formData.displayName}, {formData.claimedAge}</strong>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Stated Location:</span>
                <strong className="text-slate-300 font-medium">{formData.claimedLocation}</strong>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span>Claimed Job:</span>
                <strong className="text-slate-300 font-medium">{formData.claimedJob || "Not specified"}</strong>
              </div>
              <div className="flex flex-col gap-1">
                <span>Bio:</span>
                <p className="text-slate-300 italic font-medium">&quot;{formData.bio}&quot;</p>
              </div>
            </div>

            <div className="bg-pink-500/5 border border-pink-500/20 rounded-2xl p-4 flex gap-3 text-slate-300">
              <Flame className="w-5 h-5 text-pink-500 fill-current flex-shrink-0 animate-pulse mt-0.5" />
              <div className="flex flex-col gap-1 text-xs leading-relaxed">
                <span className="font-bold text-slate-100 flex items-center gap-1.5">
                  Verification Fee: 5 $HEART
                </span>
                <p className="text-slate-400">
                  Executing verification locks 5 $HEART in the contract to stake validators. Flags returned as SCAM_ALERT refund this fee and payout a $20 HEART bounty.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between items-center border-t border-slate-900 pt-5 mt-3">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="flex items-center gap-1 text-slate-400 hover:text-slate-200 font-semibold text-xs uppercase tracking-wider transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <span className="text-[10px] text-slate-600 font-mono uppercase tracking-widest">
              HeartLedger Safe dApp
            </span>
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-1 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-100 font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all group"
            >
              Continue
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={heartBalance < 5}
              className={`flex items-center gap-1.5 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg ${
                heartBalance >= 5
                  ? "bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-90 text-white shadow-pink-500/20"
                  : "bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed"
              }`}
            >
              <ShieldCheck className="w-4.5 h-4.5" />
              Stake & Verify
            </button>
          )}
        </div>

      </form>
    </div>
  );
}
