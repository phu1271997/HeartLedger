# 💔 HeartLedger — AI Trust Score for Online Dating on GenLayer

> **Match with verified humans, not catfish. Trust scored. Privacy preserved.**

HeartLedger is a decentralized trust verification layer for online dating built on **GenLayer**, the AI-native blockchain. By leveraging Intelligent Contracts, HeartLedger performs dynamic, multi-modal forensic checks on dating profiles to evaluate photo authenticity, reverse-image uniqueness, professional alignment, and linguistic scam patterns.

---

## 🚨 The romance Fraud Crisis

- **$1.3 Billion Lost** in 2023 alone (FBI IC3 Report).
- **40% of Dating Profiles** contain false information (Pew Research).
- **AI-Generated Photos** (Midjourney, StyleGAN) are flooding apps undetected.
- **Misaligned Incentives**: Centralized dating apps monetize *engagement*, not safety. If a user is scammed, the platform loses nothing.

---

## 💡 The GenLayer Solution

HeartLedger introduces **Intelligent Contracts** that run decentralized AI consensus directly on the blockchain:
1. **`gl.nondet.web.render()`**: Actively reads off-chain webpages (like LinkedIn profiles and Instagram grids) without trusting centralized APIs or oracles.
2. **`gl.nondet.exec_prompt()`**: Convenes a decentralized jury of AI validator nodes to make subjective judgements on scams.
3. **Consensus Validation**: Multi-validator consensus protects against single-agent hallucination, bias, or bribery.

---

## 🛡️ The 6-Point Trust Forensic Check

1. **Photo Authenticity (20%)**: Detects artificial StyleGAN distortions, asymmetrical ears, hair boundaries, and pupils.
2. **Reverse Image Search (20%)**: Crawls Google/TinEye to check if photos are stolen from models, influencers, or stock galleries.
3. **LinkedIn Cross-Reference (15%)**: Confirms professional claims, company history, and city alignment.
4. **Social Media Consistency (15%)**: Assesses Instagram consistency (e.g. flagging hidden spouses or lifestyle indicators).
5. **Age Estimation (10%)**: Uses facial age estimation models to check claimed vs. actual visual age.
6. **Scam Pattern Detection (20%)**: Matches bios and messages against military, oil rig, and "pig-butchering" (crypto fraud) playbooks.

---

## 🏆 Trust Tiers

- 🥇 **GOLD (90-100)**: Complete check verification → Green badge + **TrustScore NFT** minted.
- 🥈 **SILVER (75-89)**: Minor claims uncorroborated → Light Blue badge + **TrustScore NFT** minted.
- 🥉 **BRONZE (60-74)**: Vague elements detected → Orange badge + **TrustScore NFT** minted.
- ⚠️ **UNVERIFIED (<60)**: Moderate red flags → Red alert to matches. No NFT minted.
- 🚨 **SCAM_ALERT (<30)**: Permanent wallet blacklist on-chain + scam registry. Reporter rewarded a bounty of `$HEART` tokens.

---

## 📁 Repository Structure

```
HeartLedger/
├── contracts/
│   ├── heart_ledger.py             # Main GenLayer Intelligent Contract
│   └── storage_test.py             # Minimal sanity-check contract
├── frontend/                       # Next.js 14 App Router + TypeScript + Tailwind
│   ├── app/                        # App Router Pages (Landing, Verify, Browse, NFTs)
│   ├── components/                 # Cinematic Modal, holographic TrustScoreNFT, etc.
│   └── lib/                        # Zustand Store & Seed Profiles
└── docs/
    ├── ARCHITECTURE.md             # System, Sequence & State Diagrams
    ├── DEMO_FLOW.md                # 90-second video demo walkthrough script
    ├── PITCH.md                    # Hook, market size, business model & slide deck
    └── SCAM_PATTERNS.md            # Threat intelligence playbook of romance fraud
```

---

## 🛠️ GenLayer Contract Testing Guide

To test the smart contract inside the [GenLayer Studio IDE](https://studio.genlayer.com/run-debug):

1. **Reset Studio Storage**: Go to Settings → Reset Storage → Confirm.
2. **Hard Refresh**: Press `Cmd+Shift+R` to clear potential browser queues.
3. **Deploy `storage_test.py`**: Deploy and confirm the set/get storage functions succeed.
4. **Deploy `heart_ledger.py`**: Deploy the main Intelligent Contract.
5. **Run the flow**:
   - `claim_starter_tokens()`: Grants 100 `$HEART` tokens to your active address.
   - `submit_profile()`: Stakes 5 `$HEART` and registers a profile in `PENDING` state.
   - `verify_profile()`: Triggers the multi-validator AI Consensus Jury.
   - `get_trust_nft()`: Fetches the JSON metadata for the newly minted TrustScore NFT.

---

## 🚀 Running the Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to experience the dApp.
