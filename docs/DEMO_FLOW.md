# HeartLedger Hackathon Demo Script: 90-Second Walkthrough

This script is structured for maximum emotional impact and technical clarity, guiding the presenter through the 90-second video demo.

---

## 🕒 Timeline & Speech

### 0:00 - 0:15 | The Crisis (Landing Page)
* **Action**: Start on the Landing Page (`/`). Scroll slowly down past the hero headline: *"$1.3 billion lost to romance scams last year."* Hover over the animated counter showing prevented losses.
* **Speech**:
  > "Last year, romance scams stole $1.3 billion. Every dollar was preventable. Dating apps prioritize engagement, leaving users vulnerable to highly attractive, AI-generated catfish and sophisticated crypto scammers. HeartLedger fixes this by introducing the world's first AI-powered trust verification layer for online dating."

### 0:15 - 0:35 | The Registry (Browse & Flagged Database)
* **Action**: Click **Browse Verified** in the navbar. Scroll past the grid of profile cards. Point to the **Gold** badge on Sarah's profile, then scroll down and click on the flagged profile: **Michael, 45, US Military**.
* **Speech**:
  > "HeartLedger rates profiles into five trust tiers: Gold, Silver, Bronze, Unverified, and Scam Alerts. Let's look at Michael's profile. He claims to be a US military officer deployed overseas. His profile looks perfectly normal to the untrained eye, but the blockchain knows better."

### 0:35 - 1:10 | The Cinematic Scan (Verification Modal)
* **Action**: Click the **Run Live Verification** button. The cinematic `VerificationModal` triggers.
* **Visual progression**:
  1. *Stage 1 (Photo Authenticity)*: Scanner sweeps across the photo. Red boxes highlight AI distortion around the ears. "Photo Authenticity: 14/100" appears.
  2. *Stage 2 (Reverse Image)*: Toggles browser tabs. "Reverse Image: 22/100".
  3. *Stage 3 (LinkedIn)*: Mismatch pops up. "LinkedIn: 10/100".
  4. *Stage 6 (Scam Patterns)*: Classic pig-butchering matches. "Scam Pattern: 8/100".
  5. *Stage 7 (Verdict)*: Red pulse with a giant **🚨 SCAM_ALERT** stamp. The forensic panel reveals specific red flags and reasoning.
* **Speech**:
  > "When we trigger verification, GenLayer validators inspect his profile in parallel. Look at this: the AI detects GAN anomalies in his ears, finds his photos stolen from a military forum on reverse-image search, and matches his messages against a known pig-butchering playbook. Consensus is reached, and he's permanently flagged on-chain. The bounty hunter who reported him is paid $20 instantly."

### 1:10 - 1:20 | The Contract (GenLayer Code)
* **Action**: Quickly tab over to the GenLayer Studio IDE showing `heart_ledger.py`. Highlight the `gl.nondet.web.render` calls and the `exec_prompt` validator jury prompts.
* **Speech**:
  > "This is impossible on other blockchains. By utilizing GenLayer's Intelligent Contracts, we can scrape LinkedIn, inspect Instagram profiles natively with `web.render`, and gather multi-modal AI consensus using validator prompts — completely decentralized."

### 1:20 - 1:30 | The Call to Action
* **Action**: Switch back to the frontend, click **Scam Database** showing all permanently banned addresses, then show the **Gold Trust Certificate NFT** of a verified user with holographic sheen.
* **Speech**:
  > "HeartLedger preserves privacy, verifies humans, and makes it impossible for scammers to hide. Visit HeartLedger today to verify your match. Let's save someone tonight."
