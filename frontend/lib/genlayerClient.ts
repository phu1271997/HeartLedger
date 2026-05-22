import { createClient } from "genlayer-js";
import { studionet } from "genlayer-js/chains";
import { TransactionStatus } from "genlayer-js/types";
import { Profile } from "./mockProfiles";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_GENLAYER_CONTRACT_ADDRESS || "0xca0A637E1Fb20B37bc798e0d2AccBa8f10CE7A45";

// Types for contract return parsed JSONs
export interface ContractProfileResult {
  status: "submitted" | "verified" | "SCAM_FLAGGED" | "UNVERIFIED" | "PENDING";
  profile_id: string;
  profile_number?: number;
  balance_remaining?: number;
}

// 1. Initialize Read-Only Client
export const getReadOnlyClient = () => {
  return createClient({
    chain: studionet,
  });
};

// 2. Request MetaMask Wallet Connection & Return Write Client
export const connectWallet = async (): Promise<{ address: string; client: any }> => {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("No browser wallet (MetaMask) discovered. Please install MetaMask to interact with the blockchain.");
  }

  try {
    // Request accounts
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    const address = accounts[0];

    // Create the write client
    const client = createClient({
      chain: studionet,
      account: address as `0x${string}`,
      provider: window.ethereum,
    });

    // switch / connect to studionet chain
    await client.connect("studionet");

    return { address, client };
  } catch (error: any) {
    console.error("MetaMask connection failed:", error);
    throw new Error(error?.message || "Failed to connect to MetaMask wallet.");
  }
};

// 3. Wrapper to claim starter tokens (write)
export const claimStarterTokensContract = async (client: any, userAddress: string) => {
  try {
    const txHash = await client.writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      functionName: "claim_starter_tokens",
      args: [],
    });

    // Wait for the transaction receipt
    const receipt = await client.waitForTransactionReceipt({
      hash: txHash,
      status: TransactionStatus.FINALIZED,
    });

    return { success: true, txHash, receipt };
  } catch (error: any) {
    console.error("claimStarterTokensContract failed:", error);
    throw new Error(error?.message || "Contract transaction failed.");
  }
};

// 4. Wrapper to submit dating profile (write)
export const submitProfileContract = async (
  client: any,
  profileData: {
    id: string;
    display_name: string;
    claimed_age: number;
    claimed_location: string;
    claimed_job: string;
    photo_urls: string;
    linkedin_url: string;
    instagram_url: string;
    bio: string;
  }
) => {
  try {
    const txHash = await client.writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      functionName: "submit_profile",
      args: [
        profileData.id,
        profileData.display_name,
        profileData.claimed_age,
        profileData.claimed_location,
        profileData.claimed_job,
        profileData.photo_urls,
        profileData.linkedin_url,
        profileData.instagram_url,
        profileData.bio,
      ],
    });

    const receipt = await client.waitForTransactionReceipt({
      hash: txHash,
      status: TransactionStatus.FINALIZED,
    });

    return { success: true, txHash, receipt };
  } catch (error: any) {
    console.error("submitProfileContract failed:", error);
    throw new Error(error?.message || "Contract submission failed.");
  }
};

// 5. Wrapper to verify profile (write, triggers consensus)
export const verifyProfileContract = async (client: any, profileId: string) => {
  try {
    const txHash = await client.writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      functionName: "verify_profile",
      args: [profileId],
    });

    const receipt = await client.waitForTransactionReceipt({
      hash: txHash,
      status: TransactionStatus.FINALIZED,
    });

    // The return of writeContract is a receipt. If the method returns string,
    // we can read it after the transaction or extract it from logs if emitted.
    // For Studionet, we can read the profile state right after to get the jury details!
    return { success: true, txHash, receipt };
  } catch (error: any) {
    console.error("verifyProfileContract failed:", error);
    throw new Error(error?.message || "AI consensus verification transaction failed.");
  }
};

// 6. Wrapper to read user token balance (read)
export const getBalanceContract = async (address: string): Promise<number> => {
  try {
    const client = getReadOnlyClient();
    const balance = await client.readContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      functionName: "get_balance",
      args: [address],
    });
    return Number(balance);
  } catch (error) {
    console.error("getBalanceContract failed:", error);
    return 0;
  }
};

// 7. Wrapper to read profile status & data (read)
export const getProfileContract = async (profileId: string): Promise<Profile | null> => {
  try {
    const client = getReadOnlyClient();
    const rawProfile = await client.readContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      functionName: "get_profile",
      args: [profileId],
    });

    if (!rawProfile) return null;
    return JSON.parse(rawProfile as string) as Profile;
  } catch (error) {
    console.error("getProfileContract failed:", error);
    return null;
  }
};

// 8. Wrapper to transfer tokens (write)
export const transferTokensContract = async (client: any, to: string, amount: number) => {
  try {
    const txHash = await client.writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      functionName: "transfer",
      args: [to, BigInt(amount)],
    });

    const receipt = await client.waitForTransactionReceipt({
      hash: txHash,
      status: TransactionStatus.FINALIZED,
    });

    return { success: true, txHash, receipt };
  } catch (error: any) {
    console.error("transferTokensContract failed:", error);
    throw new Error(error?.message || "Token transfer failed.");
  }
};
