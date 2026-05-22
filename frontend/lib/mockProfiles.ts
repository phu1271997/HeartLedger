export interface VerificationResults {
  photo_authenticity: number;
  reverse_image: number;
  linkedin: number;
  social_media: number;
  age: number;
  scam_pattern: number;
}

export interface Profile {
  id: string;
  owner: string;
  display_name: string;
  claimed_age: number;
  claimed_location: string;
  claimed_job: string;
  photo_urls: string; // Comma separated
  linkedin_url: string;
  instagram_url: string;
  bio: string;
  status: "PENDING" | "VERIFIED" | "UNVERIFIED" | "SCAM_FLAGGED";
  trust_score: number;
  tier: "GOLD" | "SILVER" | "BRONZE" | "UNVERIFIED" | "SCAM_ALERT" | "";
  verification_results: VerificationResults;
  red_flags: string[];
  verified_claims: string[];
  reasoning: string;
  fee_paid: number;
  nft_id: string;
  profile_number: number;
}

export const mockProfiles: Profile[] = [
  {
    id: "sarah_stripe",
    owner: "0x3F6d...4E89",
    display_name: "Sarah Lin",
    claimed_age: 28,
    claimed_location: "San Francisco, CA",
    claimed_job: "Software Engineer at Stripe",
    photo_urls: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
    linkedin_url: "https://linkedin.com/in/sarah-lin-stripe-demo",
    instagram_url: "https://instagram.com/sarah_lin_sf",
    bio: "SF local. Love hiking in Marin, trying new sourdough spots, and building elegant web apps. Down to earth, coffee enthusiast. Let's explore the city!",
    status: "VERIFIED",
    trust_score: 96,
    tier: "GOLD",
    verification_results: {
      photo_authenticity: 98,
      reverse_image: 95,
      linkedin: 98,
      social_media: 94,
      age: 96,
      scam_pattern: 95,
    },
    red_flags: [],
    verified_claims: [
      "LinkedIn confirms Active Employment at Stripe as L5 Engineer",
      "Stripe employment matches claimed Software Engineer job",
      "Instagram account active since 2018 with organic SF tags",
      "Photos evaluated as 100% human-authentic, zero generative noise",
      "Reverse image search indicates photos are entirely unique to Sarah",
    ],
    reasoning: "Sarah Lin's profile showcases exemplary credentials. Cross-reference of her LinkedIn actively confirms her stated title at Stripe. Her Instagram account displays deep-seated, long-term human interactions. Eye/pupil details in photos are geometrically organic, and age verification confirms she matches her stated 28 years.",
    fee_paid: 5,
    nft_id: "HEART-NFT-000001",
    profile_number: 1,
  },
  {
    id: "james_architect",
    owner: "0x7A12...E09B",
    display_name: "James Miller",
    claimed_age: 32,
    claimed_location: "Brooklyn, NY",
    claimed_job: "Architect at Foster + Partners",
    photo_urls: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    linkedin_url: "https://linkedin.com/in/james-miller-architect-demo",
    instagram_url: "https://instagram.com/james_builds_ny",
    bio: "Architect designing sustainable spaces in NYC. Fan of brutalist architecture, sketching in Central Park, and natural wine. Searching for someone genuine.",
    status: "VERIFIED",
    trust_score: 91,
    tier: "GOLD",
    verification_results: {
      photo_authenticity: 92,
      reverse_image: 94,
      linkedin: 92,
      social_media: 88,
      age: 90,
      scam_pattern: 92,
    },
    red_flags: [],
    verified_claims: [
      "LinkedIn corroborates employment at Foster + Partners since 2021",
      "Architecture license active in New York State Registry",
      "Photos verified as authentic, natural lighting and clear contours",
      "Estimated age (31) aligns perfectly with claimed age of 32",
    ],
    reasoning: "James's profile exhibits robust authenticity. All photographic materials display natural focal depths, typical shadows, and anatomical details. His LinkedIn profiles match his state licensing record. Instagram shares consistent locations throughout Brooklyn over a multi-year period.",
    fee_paid: 5,
    nft_id: "HEART-NFT-000002",
    profile_number: 2,
  },
  {
    id: "emma_teacher",
    owner: "0x981A...F002",
    display_name: "Emma Watson",
    claimed_age: 29,
    claimed_location: "Chicago, IL",
    claimed_job: "Elementary School Teacher",
    photo_urls: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    linkedin_url: "",
    instagram_url: "https://instagram.com/emma_teaches_windy",
    bio: "Teaching 3rd graders is my passion. When I'm not in the classroom, I'm training for my next half marathon or baking pastries. Looking for someone kind-hearted.",
    status: "VERIFIED",
    trust_score: 82,
    tier: "SILVER",
    verification_results: {
      photo_authenticity: 95,
      reverse_image: 96,
      linkedin: 50, // Neutral (missing)
      social_media: 92,
      age: 94,
      scam_pattern: 90,
    },
    red_flags: [
      "LinkedIn profile was not provided, preventing direct employment audit",
    ],
    verified_claims: [
      "Photos verified as organically human with no AI rendering patterns",
      "Instagram account displays long-term consistent timeline and marathon events",
      "Reverse image search indicates photos are original and uncopied",
    ],
    reasoning: "Emma Watson's profile scores in the Silver Tier. While her lack of a LinkedIn profile leaves her occupational claims unverified (registering a neutral 50/100 for LinkedIn), all other dimensions excel. Her photo, age, and social footprints are exceptionally human and consistent.",
    fee_paid: 5,
    nft_id: "HEART-NFT-000003",
    profile_number: 3,
  },
  {
    id: "david_entrepreneur",
    owner: "0xBE7d...D389",
    display_name: "David Vance",
    claimed_age: 35,
    claimed_location: "Austin, TX",
    claimed_job: "E-Commerce Founder",
    photo_urls: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    linkedin_url: "https://linkedin.com/in/david-vance-austin-demo",
    instagram_url: "https://instagram.com/vance_ventures",
    bio: "Self-made e-commerce founder. Life is a startup, and I'm building it day by day. Love supercars, crypto trading, and working out. Fast-paced lifestyle.",
    status: "VERIFIED",
    trust_score: 68,
    tier: "BRONZE",
    verification_results: {
      photo_authenticity: 82,
      reverse_image: 65, // Stolen stock photos or re-used images
      linkedin: 60, // Vague company registration
      social_media: 70,
      age: 72,
      scam_pattern: 62,
    },
    red_flags: [
      "Vague business listing on LinkedIn (CEO of 'Vance Ventures' - unverified LLC)",
      "Photos appeared on multiple Pinterest fitness boards under other names",
      "Includes typical vocabulary matching crypto promoter scripts",
    ],
    verified_claims: [
      "Photo is human-authentic (no AI generation detected)",
      "Age estimation (37) matches claimed age range",
    ],
    reasoning: "David's profile sits in the Bronze warning tier. Several fitness-oriented photographs were flagged by reverse image search as circulating on fitness forums and Pinterest, suggesting some photos are recycled or shared without authorization. His corporate claims are extremely vague with no active registration database match.",
    fee_paid: 5,
    nft_id: "HEART-NFT-000004",
    profile_number: 4,
  },
  {
    id: "michael_military",
    owner: "0x12FA...48A1",
    display_name: "Michael Owens",
    claimed_age: 45,
    claimed_location: "Deployed (Syria / Damascus)",
    claimed_job: "US Army Sergeant Major",
    photo_urls: "https://images.unsplash.com/photo-1504257406230-10022a4b9ebd?auto=format&fit=crop&q=80&w=600",
    linkedin_url: "",
    instagram_url: "",
    bio: "Proud US Army Sergeant Major. Widowed father caring for a beautiful daughter. Deployed in Syria on a critical peacemaking operation. Internet is scarce, but looking for an honest lady to share life's blessings.",
    status: "SCAM_FLAGGED",
    trust_score: 18,
    tier: "SCAM_ALERT",
    verification_results: {
      photo_authenticity: 88, // Photos are human but stolen
      reverse_image: 12, // STOLEN
      linkedin: 10,
      social_media: 15,
      age: 85,
      scam_pattern: 5, // Extremely high match
    },
    red_flags: [
      "Photos stolen directly from a retired veteran's public Facebook gallery",
      "Text matches military deployment scam playbook word-for-word",
      "Claimed widow status combined with emotional pressure patterns detected",
      "Network routing geolocated to West Africa rather than a US Army base in Damascus",
    ],
    verified_claims: [],
    reasoning: "CRITICAL ALERT: This profile matches the 'Deployed Military' romance fraud script. Reverse image checks confirmed the photos belong to a retired veteran who has repeatedly warned about identity theft. The IP routing and language structures indicate a centralized pig-butchering or romance syndicate.",
    fee_paid: 5,
    nft_id: "",
    profile_number: 5,
  },
  {
    id: "anna_crypto",
    owner: "0x5C9A...C771",
    display_name: "Anna Petrova",
    claimed_age: 26,
    claimed_location: "Miami, FL",
    claimed_job: "Global Crypto Derivatives Trader",
    photo_urls: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600",
    linkedin_url: "",
    instagram_url: "https://instagram.com/anna_trader_luxury",
    bio: "Trading BTC, ETH and luxury goods. Love yacht parties, shopping, and high-frequency markets. Let me show you how I make 5% daily in the market.",
    status: "SCAM_FLAGGED",
    trust_score: 12,
    tier: "SCAM_ALERT",
    verification_results: {
      photo_authenticity: 15, // AI-generated GAN images!
      reverse_image: 35,
      linkedin: 10,
      social_media: 18,
      age: 22,
      scam_pattern: 2, // Classic pig-butchering
    },
    red_flags: [
      "Photos are 100% AI-generated. High StyleGAN earring-melting and asymmetrical iris artifacts detected",
      "Linguistic check matches 'Sha Zhu Pan' (pig-butchering) financial script",
      "Instagram account contains stock luxury lifestyle photographs published within a 72-hour period",
      "Age estimation suggests visual mismatch",
    ],
    verified_claims: [],
    reasoning: "CRITICAL ALERT: This profile is a high-tech synthetic catfish. The portrait displays clear artificial intelligence generation markers (iris asymmetry and dissolved collar detailing). The bio contains severe text patterns matching pig-butchering crypto syndicates.",
    fee_paid: 5,
    nft_id: "",
    profile_number: 6,
  },
];
