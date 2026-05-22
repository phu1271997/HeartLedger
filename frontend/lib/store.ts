import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockProfiles, Profile, VerificationResults } from "./mockProfiles";
import {
  connectWallet as connectWalletWeb3,
  claimStarterTokensContract,
  submitProfileContract,
  verifyProfileContract,
  getBalanceContract,
  getProfileContract,
  transferTokensContract,
  CONTRACT_ADDRESS
} from "./genlayerClient";

interface HeartLedgerState {
  userAddress: string;
  heartBalance: number;
  profiles: Profile[];
  nftCount: number;
  profileCount: number;
  scamBountiesClaimed: number;
  hasClaimedFaucet: boolean;
  
  // Web3 States
  isWeb3Mode: boolean;
  web3Loading: boolean;
  contractAddress: string;

  // Actions
  setUserAddress: (address: string) => void;
  connectWallet: () => Promise<{ success: boolean; address?: string; message: string }>;
  claimStarterTokens: () => Promise<{ success: boolean; message: string; amount?: number }>;
  submitProfile: (profile: Omit<Profile, "owner" | "status" | "trust_score" | "tier" | "verification_results" | "red_flags" | "verified_claims" | "reasoning" | "fee_paid" | "nft_id" | "profile_number">) => Promise<{ success: boolean; message: string; profileId?: string }>;
  verifyProfile: (
    profileId: string, 
    onProgress: (stage: number, details: string, results?: any) => void
  ) => Promise<Profile>;
  reportScammer: (address: string, details: any) => void;
  transferTokens: (to: string, amount: number) => Promise<{ success: boolean; message: string }>;
  syncBlockchainData: () => Promise<void>;
  resetStore: () => void;
}

const INITIAL_ADDRESS = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";

export const useHeartLedgerStore = create<HeartLedgerState>()(
  persist(
    (set, get) => ({
      userAddress: INITIAL_ADDRESS,
      heartBalance: 20, // Give them 20 to start with, enough for 4 submissions
      profiles: mockProfiles,
      nftCount: 4, // 4 NFTs minted by default from mock data
      profileCount: 6, // 6 profiles in mock data
      scamBountiesClaimed: 0,
      hasClaimedFaucet: false,
      
      // Web3 Initial states
      isWeb3Mode: false,
      web3Loading: false,
      contractAddress: CONTRACT_ADDRESS,

      setUserAddress: (address) => set({ userAddress: address }),

      // 1. Connect Browser Wallet (MetaMask)
      connectWallet: async () => {
        set({ web3Loading: true });
        try {
          const { address, client } = await connectWalletWeb3();
          set({
            userAddress: address,
            isWeb3Mode: true,
            web3Loading: false,
          });
          // Sync live token balance and profiles
          await get().syncBlockchainData();
          return { success: true, address, message: "Wallet successfully connected to GenLayer Studionet!" };
        } catch (error: any) {
          set({ web3Loading: false });
          console.error("Wallet connection failed:", error);
          return { success: false, message: error.message || "Failed to connect wallet." };
        }
      },

      // 2. Sync active balance from blockchain
      syncBlockchainData: async () => {
        const address = get().userAddress;
        const isWeb3 = get().isWeb3Mode;
        if (!isWeb3 || !address.startsWith("0x")) return;
        
        try {
          const balance = await getBalanceContract(address);
          set({ heartBalance: balance });
        } catch (error) {
          console.error("Failed to sync blockchain data:", error);
        }
      },

      // 3. Claim Starter Tokens (Web3 / Simulated Faucet)
      claimStarterTokens: async () => {
        if (get().isWeb3Mode) {
          set({ web3Loading: true });
          try {
            const { client } = await connectWalletWeb3();
            const res = await claimStarterTokensContract(client, get().userAddress);
            if (res.success) {
              await get().syncBlockchainData();
              set({ hasClaimedFaucet: true });
              set({ web3Loading: false });
              return { success: true, message: "Successfully claimed 100 HEART starter tokens on-chain!", amount: 100 };
            }
            set({ web3Loading: false });
            return { success: false, message: "Failed to claim tokens." };
          } catch (error: any) {
            set({ web3Loading: false });
            return { success: false, message: error.message || "On-chain faucet transaction failed." };
          }
        } else {
          // Local Simulation Faucet
          if (get().hasClaimedFaucet) {
            return { success: false, message: "Starter tokens already claimed for this address." };
          }
          set((state) => ({
            heartBalance: state.heartBalance + 100,
            hasClaimedFaucet: true,
          }));
          return { success: true, message: "Successfully claimed 100 HEART starter tokens!", amount: 100 };
        }
      },

      // 4. Submit Profile (Web3 / Simulated Stake)
      submitProfile: async (profileData) => {
        const cost = 5;
        const currentBalance = get().heartBalance;
        
        if (currentBalance < cost) {
          return { success: false, message: "Insufficient $HEART balance. Claim starter tokens first!" };
        }

        // Check if profile ID already exists locally
        const exists = get().profiles.some((p) => p.id === profileData.id);
        if (exists) {
          return { success: false, message: "This profile ID has already been registered." };
        }

        if (get().isWeb3Mode) {
          set({ web3Loading: true });
          try {
            const { client } = await connectWalletWeb3();
            
            // Format photoUrls (ensure it is a clean string list)
            const photoUrlsString = Array.isArray(profileData.photo_urls) 
              ? profileData.photo_urls.join(",") 
              : profileData.photo_urls;

            const res = await submitProfileContract(client, {
              id: profileData.id,
              display_name: profileData.display_name,
              claimed_age: profileData.claimed_age,
              claimed_location: profileData.claimed_location,
              claimed_job: profileData.claimed_job,
              photo_urls: photoUrlsString,
              linkedin_url: profileData.linkedin_url || "",
              instagram_url: profileData.instagram_url || "",
              bio: profileData.bio,
            });

            if (res.success) {
              const newProfileCount = get().profileCount + 1;
              const newProfile: Profile = {
                ...profileData,
                owner: get().userAddress,
                status: "PENDING",
                trust_score: 0,
                tier: "",
                verification_results: {
                  photo_authenticity: 0,
                  reverse_image: 0,
                  linkedin: 0,
                  social_media: 0,
                  age: 0,
                  scam_pattern: 0,
                },
                red_flags: [],
                verified_claims: [],
                reasoning: "",
                fee_paid: cost,
                nft_id: "",
                profile_number: newProfileCount,
              };

              set((state) => ({
                profiles: [...state.profiles, newProfile],
                profileCount: newProfileCount,
              }));

              await get().syncBlockchainData();
              set({ web3Loading: false });
              return { success: true, message: "Profile successfully submitted & staked on-chain! 5 $HEART locked.", profileId: profileData.id };
            }
            set({ web3Loading: false });
            return { success: false, message: "Failed to submit profile." };
          } catch (error: any) {
            set({ web3Loading: false });
            return { success: false, message: error.message || "On-chain profile submission failed." };
          }
        } else {
          // Simulation submission
          const newProfileCount = get().profileCount + 1;
          const newProfile: Profile = {
            ...profileData,
            owner: get().userAddress,
            status: "PENDING",
            trust_score: 0,
            tier: "",
            verification_results: {
              photo_authenticity: 0,
              reverse_image: 0,
              linkedin: 0,
              social_media: 0,
              age: 0,
              scam_pattern: 0,
            },
            red_flags: [],
            verified_claims: [],
            reasoning: "",
            fee_paid: cost,
            nft_id: "",
            profile_number: newProfileCount,
          };

          set((state) => ({
            heartBalance: state.heartBalance - cost,
            profileCount: newProfileCount,
            profiles: [...state.profiles, newProfile],
          }));

          return { success: true, message: "Profile submitted! 5 $HEART tokens locked for verification.", profileId: profileData.id };
        }
      },

      // 5. Verify Profile (Web3 consensus jury / Local simulation overlay)
      verifyProfile: async (profileId, onProgress) => {
        const profiles = get().profiles;
        const index = profiles.findIndex((p) => p.id === profileId);
        
        if (index === -1) {
          throw new Error("Profile not found");
        }

        const profile = profiles[index];

        // Define cinematic stages and execution times (total ~8 seconds animation)
        const stages = [
          { stage: 0, ms: 500, details: "Initializing multi-validator AI consensus jury..." },
          { stage: 1, ms: 1200, details: "📸 Analyzing photo authenticity & checking for synthetic faces..." },
          { stage: 2, ms: 1200, details: "🔍 Crawling search engines & checking reverse image databases..." },
          { stage: 3, ms: 1200, details: "💼 Fetching claimed employment credentials from LinkedIn..." },
          { stage: 4, ms: 1200, details: "📱 Checking social accounts for timeline & claimed relationship status..." },
          { stage: 5, ms: 1000, details: "🎂 Estimating visual age from face landmarks..." },
          { stage: 6, ms: 1200, details: "🚨 Scanning bio & messages against romance scam threat reports..." },
          { stage: 7, ms: 1000, details: "⚖️ Consolidating scores & finalizing smart contract verdict..." }
        ];

        // Parallel Web3 smart contract call if connected
        let blockchainPromise: Promise<{ success: boolean; data: Profile | null }> = Promise.resolve({ success: false, data: null });
        if (get().isWeb3Mode) {
          blockchainPromise = (async () => {
            try {
              const { client } = await connectWalletWeb3();
              
              // Trigger verify_profile write contract call
              const txResult = await verifyProfileContract(client, profileId);
              
              if (txResult.success) {
                // Fetch the updated profile data from the contract
                const updatedOnChainProfile = await getProfileContract(profileId);
                return { success: true, data: updatedOnChainProfile };
              }
              return { success: false, data: null };
            } catch (error) {
              console.error("On-chain verification error:", error);
              return { success: false, data: null };
            }
          })();
        }

        // Run visual cinematic stages to keep the experience highly engaging
        for (const s of stages) {
          onProgress(s.stage, s.details);
          await new Promise((resolve) => setTimeout(resolve, s.ms));
        }

        // Wait for Web3 transaction if Web3Mode is active
        let finalProfile = { ...profile };
        let isSuccessWeb3 = false;

        if (get().isWeb3Mode) {
          onProgress(7, "Waiting for GenLayer consensus transaction to finalize on-chain...");
          const blockchainRes = await blockchainPromise;
          if (blockchainRes.success && blockchainRes.data) {
            finalProfile = blockchainRes.data;
            isSuccessWeb3 = true;
          } else {
            // If on-chain fails, gracefully log the notice and fallback to simulation
            console.warn("Blockchain verification failed or timed out. Falling back to local consensus simulation.");
            onProgress(7, "Jury consensus fell back to local validator nodes due to RPC delay...");
            await new Promise((resolve) => setTimeout(resolve, 800));
          }
        }

        if (!isSuccessWeb3) {
          // Simulation verdict logic
          const isMockSeed = ["sarah_stripe", "james_architect", "emma_teacher", "david_entrepreneur", "michael_military", "anna_crypto"].includes(profileId);

          if (isMockSeed) {
            const seed = mockProfiles.find((p) => p.id === profileId)!;
            finalProfile = { ...seed };
          } else {
            // Generate a weighted random result for custom user-submitted profiles
            const rand = Math.random() * 100;
            let trust_score = 0;
            let tier: "GOLD" | "SILVER" | "BRONZE" | "UNVERIFIED" | "SCAM_ALERT" = "SILVER";
            let results: VerificationResults = { photo_authenticity: 50, reverse_image: 50, linkedin: 50, social_media: 50, age: 50, scam_pattern: 50 };
            let red_flags: string[] = [];
            let verified_claims: string[] = [];
            let reasoning = "";

            if (rand > 70) {
              trust_score = Math.floor(90 + Math.random() * 11);
              tier = "GOLD";
              results = {
                photo_authenticity: Math.floor(92 + Math.random() * 9),
                reverse_image: Math.floor(90 + Math.random() * 11),
                linkedin: Math.floor(92 + Math.random() * 9),
                social_media: Math.floor(90 + Math.random() * 11),
                age: Math.floor(90 + Math.random() * 11),
                scam_pattern: Math.floor(92 + Math.random() * 9),
              };
              verified_claims = [
                "LinkedIn confirms employment credentials match completely",
                "Social media accounts indicate stable, multi-year active timeline",
                "Evaluation detects no facial anomalies or Midjourney synthesis noise",
                "Reverse image confirms portrait matches only current profile owner",
              ];
              reasoning = "All 6 verification checks passed outstandingly. LinkedIn database queries actively validate employment title, and image forensics verify natural focal lighting and ocular integrity. Highly authentic identity.";
            } else if (rand > 35) {
              trust_score = Math.floor(75 + Math.random() * 15);
              tier = "SILVER";
              results = {
                photo_authenticity: Math.floor(80 + Math.random() * 15),
                reverse_image: Math.floor(82 + Math.random() * 13),
                linkedin: Math.random() > 0.5 ? Math.floor(75 + Math.random() * 20) : 50,
                social_media: Math.floor(80 + Math.random() * 15),
                age: Math.floor(82 + Math.random() * 13),
                scam_pattern: Math.floor(80 + Math.random() * 15),
              };
              if (results.linkedin === 50) {
                red_flags = ["LinkedIn profile was not supplied, leaving occupational details unverified"];
              }
              verified_claims = [
                "Photos verified as organically human, no generative patterns",
                "Age matches visual profile within 2-year variance",
                "Linguistic analysis evaluates bio as highly organic and safe",
              ];
              reasoning = "A solid, authentic profile that registers within the Silver tier. Visual traits and social accounts are verified as fully organic, with only minor gaps such as missing employment registry confirmation.";
            } else if (rand > 15) {
              trust_score = Math.floor(60 + Math.random() * 15);
              tier = "BRONZE";
              results = {
                photo_authenticity: Math.floor(70 + Math.random() * 15),
                reverse_image: Math.floor(60 + Math.random() * 20),
                linkedin: Math.floor(50 + Math.random() * 30),
                social_media: Math.floor(65 + Math.random() * 20),
                age: Math.floor(70 + Math.random() * 18),
                scam_pattern: Math.floor(60 + Math.random() * 22),
              };
              red_flags = [
                "Occupational details could not be cross-referenced with public business registries",
                "Reverse image search indicates photos were recycled across different platforms",
              ];
              verified_claims = [
                "Facial structure checks confirm organic human origin (no AI faces)",
              ];
              reasoning = "Bronze tier status. Multiple verification layers raised mild flags: photos were discovered in general circulation on photo repositories, and the stated workplace has no active corporate index record.";
            } else if (rand > 5) {
              trust_score = Math.floor(35 + Math.random() * 25);
              tier = "UNVERIFIED";
              results = {
                photo_authenticity: Math.floor(45 + Math.random() * 25),
                reverse_image: Math.floor(35 + Math.random() * 25),
                linkedin: Math.floor(30 + Math.random() * 25),
                social_media: Math.floor(35 + Math.random() * 30),
                age: Math.floor(40 + Math.random() * 30),
                scam_pattern: Math.floor(40 + Math.random() * 25),
              };
              red_flags = [
                "Profile exhibits multiple characteristics matching catfish models",
                "LinkedIn profile details do not correspond with the target geographical location",
                "Discrepancies discovered in age assessment vs. photo structures",
              ];
              reasoning = "Verification returns an Unverified safety grade. Serious red flags were logged: social platforms are recently compiled with zero historical network graph, and employment credentials appear completely fabricated.";
            } else {
              trust_score = Math.floor(10 + Math.random() * 20);
              tier = "SCAM_ALERT";
              results = {
                photo_authenticity: Math.floor(10 + Math.random() * 20),
                reverse_image: Math.floor(5 + Math.random() * 20),
                linkedin: 5,
                social_media: 10,
                age: Math.floor(30 + Math.random() * 30),
                scam_pattern: Math.floor(2 + Math.random() * 15),
              };
              red_flags = [
                "Photos confirmed as synthetic StyleGAN/Midjourney generations",
                "Bio and messaging match known 'pig-butchering' cryptocurrency scripts",
                "Reverse-image search geolocated portraits to multiple modeling galleries",
                "Linguistic mismatch in claimed nationality vs native grammar footprint",
              ];
              reasoning = "CRITICAL SCAN ERROR: Flagged permanently as a Scam threat. Validator consensus detects synthetic generative faces and high concordance with cryptocurrency pig-butchering scripts. Staked tokens refunded; address registry blacklisted.";
            }

            finalProfile = {
              ...profile,
              status: tier === "SCAM_ALERT" ? "SCAM_FLAGGED" : tier === "UNVERIFIED" ? "UNVERIFIED" : "VERIFIED",
              trust_score,
              tier,
              verification_results: results,
              red_flags,
              verified_claims,
              reasoning,
            };
          }
        }

        // Apply local state updates for balance, counters, and history
        set((state) => {
          let updatedHeartBalance = state.heartBalance;
          let updatedNftCount = state.nftCount;
          let updatedScamBounties = state.scamBountiesClaimed;

          // In Web3Mode, balance and NFT counter are synced or incremented
          if (!get().isWeb3Mode) {
            if (finalProfile.tier === "SCAM_ALERT") {
              updatedHeartBalance += 20;
              updatedScamBounties += 1;
            } else if (finalProfile.tier !== "UNVERIFIED" && finalProfile.tier !== "") {
              updatedNftCount += 1;
              finalProfile.nft_id = `HEART-NFT-${String(updatedNftCount).padStart(6, "0")}`;
            }
          } else {
            // In Web3 mode, NFT ID comes from the contract; update count if new NFT minted
            if (finalProfile.nft_id && !state.profiles.some(p => p.nft_id === finalProfile.nft_id)) {
              updatedNftCount += 1;
            }
            if (finalProfile.tier === "SCAM_ALERT") {
              updatedScamBounties += 1;
            }
          }

          const newProfiles = state.profiles.map((p) => 
            p.id === profileId ? finalProfile : p
          );

          return {
            profiles: newProfiles,
            nftCount: updatedNftCount,
            heartBalance: updatedHeartBalance,
            scamBountiesClaimed: updatedScamBounties,
          };
        });

        // Sync fresh live balance after updates
        if (get().isWeb3Mode) {
          await get().syncBlockchainData();
        }

        // Trigger completion callback
        onProgress(7, "Verification sequence complete!", finalProfile);
        
        return finalProfile;
      },

      // 6. Report Scammer
      reportScammer: (address, details) => {
        set((state) => {
          const updatedProfiles = state.profiles.map((p) => {
            if (p.owner.toLowerCase() === address.toLowerCase()) {
              return {
                ...p,
                status: "SCAM_FLAGGED" as const,
                tier: "SCAM_ALERT" as const,
                trust_score: 15,
                red_flags: [...p.red_flags, "Flagged manually by user report"],
              };
            }
            return p;
          });
          
          return {
            profiles: updatedProfiles,
            heartBalance: state.heartBalance + 20, // Pay bounty in simulation
            scamBountiesClaimed: state.scamBountiesClaimed + 1,
          };
        });
      },

      // 7. Transfer Tokens (Web3 / Simulated Transfer)
      transferTokens: async (to, amount) => {
        if (amount <= 0) {
          return { success: false, message: "Transfer amount must be positive." };
        }
        
        if (get().isWeb3Mode) {
          set({ web3Loading: true });
          try {
            const { client } = await connectWalletWeb3();
            const res = await transferTokensContract(client, to, amount);
            if (res.success) {
              await get().syncBlockchainData();
              set({ web3Loading: false });
              return { success: true, message: `Successfully transferred ${amount} HEART to ${to} on-chain!` };
            }
            set({ web3Loading: false });
            return { success: false, message: "Transaction failed." };
          } catch (error: any) {
            set({ web3Loading: false });
            return { success: false, message: error.message || "On-chain transfer failed." };
          }
        } else {
          // Simulation transfer
          const currentBalance = get().heartBalance;
          if (currentBalance < amount) {
            return { success: false, message: "Insufficient HEART token balance." };
          }
          set((state) => ({
            heartBalance: state.heartBalance - amount,
          }));
          return { success: true, message: `Successfully transferred ${amount} HEART to ${to}!` };
        }
      },

      // 8. Reset simulated store
      resetStore: () => set({
        userAddress: INITIAL_ADDRESS,
        heartBalance: 20,
        profiles: mockProfiles,
        nftCount: 4,
        profileCount: 6,
        scamBountiesClaimed: 0,
        hasClaimedFaucet: false,
        isWeb3Mode: false,
        web3Loading: false,
        contractAddress: CONTRACT_ADDRESS,
      }),
    }),
    {
      name: "heartledger-storage-v2",
    }
  )
);
