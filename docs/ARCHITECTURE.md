# HeartLedger Protocol Architecture & Tech Deep Dive

HeartLedger uses GenLayer's AI-native intelligent blockchain to run non-deterministic validator-consensus checks. This allows smart contracts to read the web, run machine learning classification models, and reach a consensus on subjective data (like dating profile verification).

---

## 1. High-Level Flow Diagram

The following Mermaid diagram outlines the end-to-end interactions between the user, the HeartLedger frontend, the GenLayer network, AI validators, and on-chain registries:

```mermaid
graph TD
    A[User Tinder/Hinge Profile] -->|Submit Details + 5 $HEART| B[HeartLedger Frontend]
    B -->|Submit Profile Transaction| C[GenLayer Validator Network]
    
    subgraph GenLayer Validator Node (Jury Consensus)
        C -->|Leader Node executes| D[gl.vm.run_nondet_unsafe]
        D -->|Fetch LinkedIn| E[gl.nondet.web.render]
        D -->|Fetch Instagram| F[gl.nondet.web.render]
        D -->|Subjective 6-Point Check LLM| G[gl.nondet.exec_prompt]
    end
    
    G -->|Verify and Normalize Schema| H[Forensic JSON Output]
    H -->|Consensus Verification| I{Validator Agreement?}
    
    I -->|Yes| J[Write State to Blockchain]
    I -->|No| K[Re-run Jury / Slashing]
    
    J -->|Score >= 60| L[Mint TrustScore NFT]
    J -->|Score < 30| M[Permanent Scammer Flag + Reward Bounty]
    J -->|Score 30-59| N[Update Profile to UNVERIFIED]
```

---

## 2. Sequence Diagram: Verification Execution

The contract uses standard consensus mechanics where a **Leader** gathers non-deterministic web page renders and calls an LLM, and **Validators** re-verify that the returned data is valid and consistent with the rules:

```mermaid
sequenceDiagram
    autonumber
    actor User as User Wallet
    participant FE as Frontend dApp
    participant SC as HeartLedger Smart Contract
    participant GL as GenLayer VM (Consensus)
    
    User->>FE: Click "Verify Profile" & Sign
    FE->>SC: submit_profile(profile_id, display_name, photo_urls, bio...)
    SC-->>FE: Returns "PENDING" (Locked 5 $HEART)
    
    FE->>SC: verify_profile(profile_id)
    SC->>GL: Execute leader_fn()
    activate GL
    Note over GL: Fetch LinkedIn & Instagram via web.render()
    Note over GL: Call LLM Jury via exec_prompt()
    GL->>GL: Execute validator_fn()
    GL-->>SC: Returns Consensus JSON (Trust Score & Tier)
    deactivate GL
    
    alt Tier is GOLD, SILVER, or BRONZE
        SC->>SC: Mint TrustScore NFT (nft_id)
        SC-->>FE: Return NFT Verification Successful
    else Tier is SCAM_ALERT
        SC->>SC: Blacklist Address permanently
        SC->>User: Refund & Pay $20 Bounty ($HEART)
        SC-->>FE: Return SCAM_FLAGGED warning
    else Tier is UNVERIFIED
        SC-->>FE: Return UNVERIFIED status (No NFT)
    end
```

---

## 3. Contract State Transitions

A dating profile submitted to the contract proceeds through a clear state machine:

```mermaid
stateDiagram-v2
    [*] --> PENDING : User submits profile & stakes 5 $HEART
    
    state PENDING {
        [*] --> Analyzing_Photos
        Analyzing_Photos --> Reverse_Image_Search
        Reverse_Image_Search --> Social_Cross_Reference
        Social_Cross_Reference --> Consolidating_Jury
    }
    
    PENDING --> VERIFIED : Score >= 60 (NFT Minted)
    PENDING --> UNVERIFIED : Score 30-59 (Warning, No NFT)
    PENDING --> SCAM_FLAGGED : Score < 30 (Scammer Database, Wallet Blacklisted)
    
    VERIFIED --> [*]
    UNVERIFIED --> [*]
    SCAM_FLAGGED --> [*] : Bounty rewarded to reporter
```

---

## 4. Why GenLayer is Crucial for HeartLedger

Traditional blockchains (Ethereum, Solana, Arbitrum) are completely deaf, dumb, and blind to the off-chain world without centralized oracles (Chainlink). Oracles are expensive, require predefined API feeds, and **cannot perform subjective assessment**. 

Here is what makes HeartLedger impossible on EVM, and how GenLayer solves it:

1. **Native Web-Scraping**: Oracles cannot go to a dynamic URL (like a LinkedIn search or an Instagram feed) and extract text. GenLayer's `gl.nondet.web.render` compiles web structures natively without trust assumptions.
2. **AI-Consensus Layer**: Checking if an image has GAN artifacts or matching text against Russian/Chinese romance scam templates requires natural language processing and image recognition. GenLayer's consensus mechanism validates LLM prompts directly in a deterministic state.
3. **No Centralized API Gateways**: Instead of trusting a single server to rate dating profiles, HeartLedger uses a consensus of multiple independent AI validator nodes, eliminating bribery, bias, or single points of failure.
