# v0.2.16
# { "Depends": "py-genlayer:1jb45aa8ynh2a9c9xn3b7qqh8sm5q93hwfp7jqmwsfhh8jpz09h6" }

from genlayer import *
import json

# === Helper functions ===

def safe_address(value: str) -> str:
    """Normalize address input. Raises UserError if invalid."""
    try:
        return str(Address(value))
    except Exception:
        raise gl.vm.UserError(f"Invalid address: {value}")

def calculate_tier(score: int) -> str:
    """Map trust score 0-100 to tier."""
    if score >= 90:
        return "GOLD"
    elif score >= 75:
        return "SILVER"
    elif score >= 60:
        return "BRONZE"
    elif score >= 30:
        return "UNVERIFIED"
    else:
        return "SCAM_ALERT"

def normalize_verification(raw: dict) -> dict:
    """Sanitize AI Jury output to known schema."""
    
    # 6 individual check scores (0-100 each)
    check_keys = [
        "photo_authenticity",
        "reverse_image_search",
        "linkedin_match",
        "social_media_consistency",
        "age_verification",
        "scam_pattern_check",
    ]
    
    scores = {}
    for key in check_keys:
        try:
            v = int(round(float(raw.get(key, 0))))
        except Exception:
            v = 0
        scores[key] = max(0, min(100, v))
    
    # Overall trust score = weighted average
    trust_score = int(round(
        scores["photo_authenticity"] * 0.20 +
        scores["reverse_image_search"] * 0.20 +
        scores["linkedin_match"] * 0.15 +
        scores["social_media_consistency"] * 0.15 +
        scores["age_verification"] * 0.10 +
        scores["scam_pattern_check"] * 0.20
    ))
    trust_score = max(0, min(100, trust_score))
    
    red_flags = raw.get("red_flags", [])
    if not isinstance(red_flags, list):
        red_flags = []
    flags = [str(f).strip() for f in red_flags if str(f).strip()][:10]
    
    verified_claims = raw.get("verified_claims", [])
    if not isinstance(verified_claims, list):
        verified_claims = []
    claims = [str(c).strip() for c in verified_claims if str(c).strip()][:10]
    
    return {
        "trust_score": trust_score,
        "tier": calculate_tier(trust_score),
        "check_photo_authenticity": scores["photo_authenticity"],
        "check_reverse_image": scores["reverse_image_search"],
        "check_linkedin": scores["linkedin_match"],
        "check_social_media": scores["social_media_consistency"],
        "check_age": scores["age_verification"],
        "check_scam_pattern": scores["scam_pattern_check"],
        "red_flags": flags,
        "verified_claims": claims,
        "reasoning": str(raw.get("reasoning", "No reasoning provided.")).strip()[:3000],
    }

def verification_is_valid(data) -> bool:
    """Validator check — re-runs leader_fn output validation."""
    if not isinstance(data, dict):
        return False
    try:
        score = int(round(float(data.get("trust_score", -1))))
        if score < 0 or score > 100:
            return False
    except Exception:
        return False
    if str(data.get("tier", "")) not in ["GOLD", "SILVER", "BRONZE", "UNVERIFIED", "SCAM_ALERT"]:
        return False
    if not isinstance(data.get("red_flags", []), list):
        return False
    return True

# === Main Contract ===

class Contract(gl.Contract):
    # Storage field DECLARATIONS — auto zero-initialized by GenVM
    profiles: TreeMap[str, str]            # profile_id -> JSON-encoded profile
    trust_nfts: TreeMap[str, str]          # nft_id -> JSON-encoded TrustScore NFT
    balances: TreeMap[str, u256]           # address -> $HEART balance
    flagged_addresses: TreeMap[str, str]   # scammer address -> reason JSON
    user_profiles: TreeMap[str, str]       # owner_address -> JSON list of profile_ids
    
    total_supply: u256
    token_symbol: str
    profile_counter: u256
    nft_counter: u256
    initial_grant: u256                    # tokens given to new users
    verify_cost: u256                      # tokens to pay per verification
    scam_bounty: u256                      # reward for detecting scammer

    def __init__(self):
        # ONLY primitives here — TreeMaps auto-init to empty
        self.total_supply = u256(0)
        self.token_symbol = "HEART"
        self.profile_counter = u256(0)
        self.nft_counter = u256(0)
        self.initial_grant = u256(100)
        self.verify_cost = u256(5)
        self.scam_bounty = u256(20)

    @gl.public.write
    def claim_starter_tokens(self) -> str:
        """New users claim 100 HEART tokens. One-time per address."""
        sender = str(gl.message.sender_address)
        current_balance = self.balances.get(sender, u256(0))
        if current_balance > u256(0):
            raise gl.vm.UserError("Already claimed starter tokens")
        self.balances[sender] = self.initial_grant
        self.total_supply = self.total_supply + self.initial_grant
        return json.dumps({
            "status": "granted",
            "amount": int(self.initial_grant),
            "balance": int(self.initial_grant),
        })

    @gl.public.write
    def submit_profile(
        self,
        profile_id: str,
        display_name: str,
        claimed_age: int,
        claimed_location: str,
        claimed_job: str,
        photo_urls: str,                # Comma-separated URLs to profile photos
        linkedin_url: str,              # Optional LinkedIn URL
        instagram_url: str,             # Optional Instagram URL
        bio: str,                       # Profile bio text
    ) -> str:
        """Submit a dating profile for verification. Stakes 5 HEART tokens."""
        # Validate inputs
        profile_id = profile_id.strip()
        display_name = display_name.strip()
        claimed_location = claimed_location.strip()
        claimed_job = claimed_job.strip()
        
        if not profile_id:
            raise gl.vm.UserError("profile_id required")
        if self.profiles.get(profile_id, "") != "":
            raise gl.vm.UserError("profile_id already exists")
        if not display_name:
            raise gl.vm.UserError("display_name required")
        if claimed_age < 18 or claimed_age > 99:
            raise gl.vm.UserError("claimed_age must be between 18-99")
        if not photo_urls.strip():
            raise gl.vm.UserError("At least one photo_url is required")
        
        sender = str(gl.message.sender_address)
        balance = self.balances.get(sender, u256(0))
        if balance < self.verify_cost:
            raise gl.vm.UserError("Insufficient HEART balance for verification")
        
        # Lock verification fee
        self.balances[sender] = balance - self.verify_cost
        self.profile_counter = self.profile_counter + u256(1)
        
        profile = {
            "id": profile_id,
            "owner": sender,
            "display_name": display_name,
            "claimed_age": claimed_age,
            "claimed_location": claimed_location,
            "claimed_job": claimed_job,
            "photo_urls": photo_urls.strip(),
            "linkedin_url": linkedin_url.strip(),
            "instagram_url": instagram_url.strip(),
            "bio": bio.strip()[:1000],
            "status": "PENDING",
            "trust_score": 0,
            "tier": "",
            "verification_results": {},
            "red_flags": [],
            "verified_claims": [],
            "reasoning": "",
            "fee_paid": int(self.verify_cost),
            "nft_id": "",
            "profile_number": int(self.profile_counter),
        }
        self.profiles[profile_id] = json.dumps(profile, sort_keys=True)
        
        return json.dumps({
            "status": "submitted",
            "profile_id": profile_id,
            "profile_number": int(self.profile_counter),
            "balance_remaining": int(self.balances[sender]),
        })

    @gl.public.write
    def verify_profile(self, profile_id: str) -> str:
        """
        Triggers AI Jury to perform 6-point forensic verification.
        AI examines photos, cross-references LinkedIn/Instagram, detects scam patterns.
        """
        profile_raw = self.profiles.get(profile_id, "")
        if profile_raw == "":
            raise gl.vm.UserError("Unknown profile_id")
        
        profile = json.loads(profile_raw)
        if profile["status"] != "PENDING":
            raise gl.vm.UserError("Profile already verified")
        
        display_name = str(profile["display_name"])
        claimed_age = int(profile["claimed_age"])
        claimed_location = str(profile["claimed_location"])
        claimed_job = str(profile["claimed_job"])
        photo_urls = str(profile["photo_urls"])
        linkedin_url = str(profile["linkedin_url"])
        instagram_url = str(profile["instagram_url"])
        bio = str(profile["bio"])
        owner = str(profile["owner"])
        
        def leader_fn():
            # Fetch cross-reference data
            linkedin_data = ""
            instagram_data = ""
            
            if linkedin_url:
                try:
                    linkedin_data = gl.nondet.web.render(linkedin_url, mode="text")[:1500]
                except Exception:
                    linkedin_data = "[Unable to fetch LinkedIn]"
            else:
                linkedin_data = "[No LinkedIn URL provided]"
            
            if instagram_url:
                try:
                    instagram_data = gl.nondet.web.render(instagram_url, mode="text")[:1500]
                except Exception:
                    instagram_data = "[Unable to fetch Instagram]"
            else:
                instagram_data = "[No Instagram URL provided]"
            
            prompt = f"""
You are an AI forensic verifier for HeartLedger, a decentralized trust verification protocol for online dating profiles.

YOUR MISSION: Perform a comprehensive 6-point trust verification to protect users from catfish, AI-generated profiles, and romance scammers.

PROFILE UNDER VERIFICATION:
- Display Name: {display_name}
- Claimed Age: {claimed_age}
- Claimed Location: {claimed_location}
- Claimed Job: {claimed_job}
- Photo URLs: {photo_urls}
- Bio: {bio}
- LinkedIn URL: {linkedin_url if linkedin_url else "Not provided"}
- Instagram URL: {instagram_url if instagram_url else "Not provided"}

LINKEDIN DATA RETRIEVED:
{linkedin_data}

INSTAGRAM DATA RETRIEVED:
{instagram_data}

=== 6-POINT TRUST CHECK ===

For EACH check below, return a score 0-100 based on the rubric:

1. PHOTO AUTHENTICITY (weight: 20%)
   - Score 90-100: Photos appear authentically human, no AI artifacts
   - Score 50-89: Some suspicious elements (over-smooth skin, asymmetry)
   - Score 0-49: Likely AI-generated (StyleGAN artifacts, eye asymmetry, ear distortion, impossible jewelry)
   
2. REVERSE_IMAGE_SEARCH (weight: 20%)
   - Score 90-100: Photos appear unique to this profile
   - Score 50-89: Photos appear elsewhere but could be user's own social media
   - Score 0-49: Photos stolen from models, influencers, or other dating apps
   
3. LINKEDIN_MATCH (weight: 15%)
   - Score 90-100: LinkedIn data matches claimed job and location
   - Score 50-89: Partial match (right company, different role)
   - Score 0-49: No LinkedIn match, or fake LinkedIn detected
   - If no LinkedIn provided: score 50 (neutral)
   
4. SOCIAL_MEDIA_CONSISTENCY (weight: 15%)
   - Score 90-100: Instagram/socials consistent with profile claims
   - Score 50-89: Minor inconsistencies (different city sometimes, etc.)
   - Score 0-49: Major red flags: wedding photos, kids photos with "my wife" captions, claimed single but evidence of marriage
   
5. AGE_VERIFICATION (weight: 10%)
   - Score 90-100: Photos consistent with claimed age (±3 years)
   - Score 50-89: Some photos look younger/older than claim
   - Score 0-49: Major age discrepancy (photos suggest 50+ but claims 32)
   
6. SCAM_PATTERN_CHECK (weight: 20%)
   - Score 90-100: No scam indicators detected
   - Score 50-89: Some minor patterns matching known scam profiles
   - Score 0-49: Multiple matches to known scam templates:
     * "Pig butchering" patterns (military overseas, oil rig worker, widowed)
     * Generic bio with grammar inconsistent with claimed nationality
     * Photos in luxury settings without corroborating evidence
     * Vague employment details (CEO of "private company")
     * Recently-created accounts on multiple platforms

=== KNOWN SCAMMER PATTERNS TO MATCH AGAINST ===
- "Military deployed overseas" claiming need for money/help
- "Oil rig worker" with limited internet access
- "Widowed with child" emotional manipulation pattern
- "Cryptocurrency expert" seeking love (pig butchering)
- "Recently divorced businessman traveling abroad"
- Photos of attractive person with luxury items but vague details

=== RETURN STRICT JSON ===
{{
  "photo_authenticity": integer 0-100,
  "reverse_image_search": integer 0-100,
  "linkedin_match": integer 0-100,
  "social_media_consistency": integer 0-100,
  "age_verification": integer 0-100,
  "scam_pattern_check": integer 0-100,
  "red_flags": [
    "Specific concern 1 (e.g., 'Photo 2 shows StyleGAN artifacts in earring area')",
    "Specific concern 2",
    "Specific concern 3 (max 10)"
  ],
  "verified_claims": [
    "Confirmed fact 1 (e.g., 'LinkedIn confirms employment at Stripe matching claim')",
    "Confirmed fact 2 (max 10)"
  ],
  "reasoning": "3-5 sentences explaining overall trust assessment with key evidence"
}}

BE THOROUGH: This protects real people from financial and emotional harm. Better to flag suspicious profiles than miss a scammer.
""".strip()
            
            raw_verification = gl.nondet.exec_prompt(prompt, response_format="json")
            return normalize_verification(raw_verification)
        
        def validator_fn(leader_result) -> bool:
            if not isinstance(leader_result, gl.vm.Return):
                return False
            return verification_is_valid(leader_result.calldata)
        
        verification = gl.vm.run_nondet_unsafe(leader_fn, validator_fn)
        
        # Apply consequences based on tier
        trust_score = verification["trust_score"]
        tier = verification["tier"]
        nft_id = ""
        bounty_paid = u256(0)
        
        if tier in ["GOLD", "SILVER", "BRONZE"]:
            # Mint TrustScore NFT
            self.nft_counter = self.nft_counter + u256(1)
            nft_id = f"HEART-NFT-{int(self.nft_counter):06d}"
            
            trust_nft = {
                "nft_id": nft_id,
                "profile_id": profile_id,
                "display_name": display_name,
                "trust_score": trust_score,
                "tier": tier,
                "check_photo_authenticity": verification["check_photo_authenticity"],
                "check_reverse_image": verification["check_reverse_image"],
                "check_linkedin": verification["check_linkedin"],
                "check_social_media": verification["check_social_media"],
                "check_age": verification["check_age"],
                "check_scam_pattern": verification["check_scam_pattern"],
                "verified_claims": verification["verified_claims"],
                "minted_to": owner,
                "mint_number": int(self.nft_counter),
            }
            self.trust_nfts[nft_id] = json.dumps(trust_nft, sort_keys=True)
            profile["nft_id"] = nft_id
            profile["status"] = "VERIFIED"
        elif tier == "SCAM_ALERT":
            # Flag address permanently, reward bounty hunter (the submitter)
            scam_record = {
                "profile_id": profile_id,
                "display_name": display_name,
                "trust_score": trust_score,
                "red_flags": verification["red_flags"],
                "reasoning": verification["reasoning"],
                "reported_by": str(gl.message.sender_address),
            }
            self.flagged_addresses[owner] = json.dumps(scam_record, sort_keys=True)
            
            # Pay bounty to whoever triggered verification (could be different from owner)
            triggerer = str(gl.message.sender_address)
            self.balances[triggerer] = self.balances.get(triggerer, u256(0)) + self.scam_bounty
            self.total_supply = self.total_supply + self.scam_bounty
            bounty_paid = self.scam_bounty
            
            profile["status"] = "SCAM_FLAGGED"
        else:
            # UNVERIFIED — keep as warning, no NFT minted
            profile["status"] = "UNVERIFIED"
        
        # Update profile with full verification results
        profile["trust_score"] = trust_score
        profile["tier"] = tier
        profile["verification_results"] = {
            "photo_authenticity": verification["check_photo_authenticity"],
            "reverse_image": verification["check_reverse_image"],
            "linkedin": verification["check_linkedin"],
            "social_media": verification["check_social_media"],
            "age": verification["check_age"],
            "scam_pattern": verification["check_scam_pattern"],
        }
        profile["red_flags"] = verification["red_flags"]
        profile["verified_claims"] = verification["verified_claims"]
        profile["reasoning"] = verification["reasoning"]
        self.profiles[profile_id] = json.dumps(profile, sort_keys=True)
        
        return json.dumps({
            "status": profile["status"],
            "profile_id": profile_id,
            "trust_score": trust_score,
            "tier": tier,
            "nft_id": nft_id,
            "bounty_paid": int(bounty_paid),
            "red_flags_count": len(verification["red_flags"]),
            "verification_details": verification,
        })

    @gl.public.view
    def get_profile(self, profile_id: str) -> str:
        profile_raw = self.profiles.get(profile_id, "")
        if profile_raw == "":
            raise gl.vm.UserError("Unknown profile_id")
        return profile_raw

    @gl.public.view
    def get_trust_nft(self, nft_id: str) -> str:
        nft_raw = self.trust_nfts.get(nft_id, "")
        if nft_raw == "":
            raise gl.vm.UserError("Unknown nft_id")
        return nft_raw

    @gl.public.view
    def is_address_flagged(self, address: str) -> bool:
        addr = safe_address(address)
        return self.flagged_addresses.get(addr, "") != ""

    @gl.public.view
    def get_flagged_record(self, address: str) -> str:
        addr = safe_address(address)
        record = self.flagged_addresses.get(addr, "")
        if record == "":
            raise gl.vm.UserError("Address not flagged")
        return record

    @gl.public.view
    def get_balance(self, address: str) -> u256:
        addr = safe_address(address)
        return self.balances.get(addr, u256(0))

    @gl.public.view
    def get_total_supply(self) -> u256:
        return self.total_supply

    @gl.public.view
    def get_profile_count(self) -> u256:
        return self.profile_counter

    @gl.public.view
    def get_nft_count(self) -> u256:
        return self.nft_counter

    @gl.public.write
    def transfer(self, to: str, amount: u256) -> str:
        """Standard ERC-20-like transfer of $HEART tokens."""
        recipient = safe_address(to)
        sender = str(gl.message.sender_address)
        if amount <= u256(0):
            raise gl.vm.UserError("Amount must be positive")
        sender_balance = self.balances.get(sender, u256(0))
        if sender_balance < amount:
            raise gl.vm.UserError("Insufficient balance")
        self.balances[sender] = sender_balance - amount
        self.balances[recipient] = self.balances.get(recipient, u256(0)) + amount
        return json.dumps({
            "status": "transferred",
            "from": sender,
            "to": recipient,
            "amount": int(amount),
        })
