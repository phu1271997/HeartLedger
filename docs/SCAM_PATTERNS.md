# HeartLedger Threat Intelligence Report: Dating & Romance Scam Patterns

Romance scams and "pig-butchering" (Sha Zhu Pan) schemes caused over **$1.3 billion in losses in 2023 alone**. This document details the exact cyber-forensic indicators, behavioral scripts, and digital patterns that the HeartLedger AI Validator Consensus detects across online dating platforms.

---

## 1. Multi-Modal Fraud Indicators

### A. Photo Authenticity & Synthetic Faces
Modern scammers utilize sophisticated generative adversarial networks (GANs) or diffusion models (like Midjourney or StyleGAN) to synthesize highly attractive dating profile photos. HeartLedger's AI Jury is trained to analyze facial geometry, texture, and common AI generation artifacts:

1. **Background Fluidity & Distortion**: Irregular, bleeding, or illogical background textures. For example, a window frame that blends into a brick wall or asymmetrical trees.
2. **Eye and Pupil Irregularities**: Non-circular pupils, asymmetrical iris coloring, or unmatched specular highlights (light reflecting at different angles or positions in each eye).
3. **Ear and Accessory Distortion**: Asymmetrical ears, earrings that dissolve into skin, mismatched earring styles, or impossible jewelry structures.
4. **StyleGAN Boundary Failures**: Fuzziness around the hairline, double chin textures that don't match, or teeth that appear as a single un-segmented bar.
5. **Over-smoothed Textures**: Standard "glamour" filters that wipe out natural skin pores, combined with perfect mathematical symmetry (which is rare in natural human faces).

---

## 2. Behavioral Scam Scripts (Romance Fraud playbooks)

Scammers follow highly optimized emotional manipulation playbooks designed to bypass logical caution:

### A. The "Deployed Military" Script
- **Profile Claim**: Active duty officer in the US Army or Navy, stationed at a remote base in Syria, Yemen, or Somalia.
- **Narrative**: Widowed with a young child. They are seeking a trustworthy companion to help them transition back to civilian life.
- **The Scam Vector**: Claiming they cannot access their bank account due to security protocols or need urgent funds for "emergency leave satellite communication," medical care for their child, or legal fees to return home.

### B. The "Offshore/Rig Worker" Script
- **Profile Claim**: Marine engineer, deep-sea oil rig inspector, or international salvage diver.
- **Narrative**: High income but highly isolated. They establish immediate, intense romantic bonding ("love bombing") to make the victim feel special.
- **The Scam Vector**: An "accidental spill" or "equipment failure" occurs on the rig. They claim their funds are locked, and they need immediate capital to pay a fine or buy critical parts, promising to pay back double as soon as they reach shore.

### C. The "Pig-Butchering" (Crypto Expert) Script
- **Profile Claim**: Young, highly attractive entrepreneur or financial analyst (often living in luxury hubs like Singapore, Hong Kong, or New York).
- **Narrative**: Claims to have an "uncle" or "inside contact" with proprietary market data, making massive profits on a specific decentralized exchange or crypto trading platform.
- **The Scam Vector**: They guide the victim to install a specific (fake) crypto trading app or connect their wallet to a malicious smart contract. Once the victim deposits funds, the dashboard shows artificial 500% gains, prompting the victim to deposit their entire life savings. When the victim tries to withdraw, they are told they must pay a "30% tax" first.

---

## 3. Passive Cross-Reference Inconsistencies

Scammers rely on the fragmented nature of dating platforms where photos and text are not automatically validated against other social media accounts. HeartLedger resolves this using validator-consensus checks:

| Claimed Profile Info | Passive Indicator | Detection Rationale |
|---|---|---|
| **Software Engineer at Stripe** | No LinkedIn profile or a brand new LinkedIn account with < 5 connections. | High mismatch; professional software developers maintain established social graphs. |
| **32-Year-Old Single Female** | Instagram posts dating back only 2 weeks containing stock luxury items. | Classic automated bot profile indicator. |
| **Born & Raised in Chicago** | Grammar mistakes and sentence structures typical of translated scripts (Russian/Chinese/Nigerian). | Linguistic footprint does not match claimed background. |
| **Traveling for business** | IP addresses or digital traces resolving to known romance-scam hosting servers or geolocation spoofing. | Location spoofing detected. |

---

## 4. Blacklisting Criteria & Protection Safeguards

When the HeartLedger AI Consensus scores a profile under **30 (SCAM_ALERT)**:
- **On-Chain Flagging**: The user's registered wallet address is permanently appended to the `flagged_addresses` registry.
- **Consensus Safeguard**: Multi-validator execution ensures that a single malicious validator cannot falsely blacklist a user. Multiple independent validator nodes must reach consensus on the scam verdict.
- **Public Utility Registry**: The flagged profile metadata is immediately made searchable on the **Scam Database** page, alerting matches before any financial transaction or personal communication occurs.
