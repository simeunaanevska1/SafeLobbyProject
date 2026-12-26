import { AvatarVariant } from "../components/SafeLobbyArt";

export type MissionId = "initial" | "adaptive" | "final";
export type CategoryId = "phishing" | "identity" | "personal" | "trading";
export type BadgeId = "shield" | "crown" | "phantom" | "hunter";
export type RiskLevel = "low" | "med" | "high";
export type VerdictType = "accept" | "deny" | "report";
export type InspectToolId = "profile" | "link" | "trade" | "database";

export interface MissionDef {
  id: MissionId;
  step: number;
  title: string;
  subtitle: string;
  meta: string;
  subMeta?: string;
  cta: string;
  recommended?: boolean;
  xpReward: number;
  unlockRequirement?: string;
  categories: CategoryId[];
}

export interface CategoryDef {
  id: CategoryId;
  label: string;
  accentText: string;
  description: string;
}

export interface BadgeDef {
  id: BadgeId;
  name: string;
  role: string;
  description: string;
  requirement: string;
  defaultEarned: boolean;
}

export interface InspectEvidence {
  status: "safe" | "warn" | "danger" | "none";
  headline: string;
  details: { label: string; value: string; tone?: "safe" | "warn" | "danger" }[];
}

export interface InspectionCase {
  id: string;
  missionId: MissionId;
  username: string;
  avatar: AvatarVariant;
  queueAvatar?: AvatarVariant;
  requestType: string;
  level: number;
  accountAge: string;
  initialRisk: RiskLevel;
  revealedRisk: RiskLevel;
  category: CategoryId;
  messageBeforeLink?: string;
  linkText?: string;
  messageAfterLink?: string;
  message: string;
  bestVerdict: VerdictType;
  acceptableVerdicts?: VerdictType[];
  verdictExplanation: string;
  tips: string[];
  xp: number;
  inspections: Record<InspectToolId, InspectEvidence>;
}

export const MISSIONS: MissionDef[] = [
  {
    id: "initial",
    step: 1,
    title: "INITIAL ASSESSMENT",
    subtitle: "Test your current knowledge.",
    meta: "5 Scenarios",
    cta: "Start",
    xpReward: 120,
    categories: ["phishing", "identity", "personal", "trading"],
  },
  {
    id: "adaptive",
    step: 2,
    title: "ADAPTIVE MISSION",
    subtitle: "Investigate the lobby.\nProtect the players.",
    meta: "Dynamic Difficulty",
    cta: "Start",
    recommended: true,
    xpReward: 200,
    categories: ["phishing", "identity", "personal", "trading"],
  },
  {
    id: "final",
    step: 3,
    title: "FINAL CHECK",
    subtitle: "Prove your skills.",
    meta: "10 Scenarios",
    subMeta: "(min. 80% to pass)",
    cta: "Start",
    xpReward: 300,
    unlockRequirement: "Complete Initial Assessment or Adaptive Mission to unlock.",
    categories: ["phishing", "identity", "personal", "trading"],
  },
];

export const CATEGORIES: CategoryDef[] = [
  {
    id: "phishing",
    label: "Phishing & Scams",
    accentText: "text-rose-300",
    description: "Spot fake giveaways, spoofed links, and urgent reward traps in lobby chat.",
  },
  {
    id: "identity",
    label: "Identity Verification",
    accentText: "text-amber-300",
    description: "Verify moderators, squadmates, and clan admins before trusting requests.",
  },
  {
    id: "personal",
    label: "Personal Data",
    accentText: "text-yellow-200",
    description: "Keep passwords, emails, 2FA codes, and home details out of public voice or chat.",
  },
  {
    id: "trading",
    label: "Safe Trading",
    accentText: "text-emerald-300",
    description: "Use official escrow windows and walk away from rushed off-platform deals.",
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: "shield",
    name: "Lobby Guardian",
    role: "Starter Defense",
    description: "Awarded for setting up SafeLobby defenses and completing your first briefing.",
    requirement: "Starter badge unlocked",
    defaultEarned: true,
  },
  {
    id: "crown",
    name: "Smart Trader",
    role: "Fair Play Crown",
    description: "Recognizes players who decline suspicious skin swaps and keep trades inside escrow.",
    requirement: "Starter badge unlocked",
    defaultEarned: true,
  },
  {
    id: "phantom",
    name: "Phantom Investigator",
    role: "Adaptive Detective",
    description: "Earned by finishing the Adaptive Mission and unmasking lobby scammers.",
    requirement: "Complete Adaptive Mission",
    defaultEarned: false,
  },
  {
    id: "hunter",
    name: "Zero-Trap Master",
    role: "Final Check Honor",
    description: "Awarded for scoring 80% or higher on the Final Check exam.",
    requirement: "Pass Final Check (80%+)",
    defaultEarned: false,
  },
];

export const INSPECTION_CASES: Record<MissionId, InspectionCase[]> = {
  adaptive: [
    {
      id: "adp-freeskins",
      missionId: "adaptive",
      username: "xX_FreeSkins_Xx",
      avatar: "phantom",
      queueAvatar: "headset",
      requestType: "Message",
      level: 3,
      accountAge: "2 days old",
      initialRisk: "high",
      revealedRisk: "high",
      category: "phishing",
      message:
        "HEY!! 🎮 You've been selected to receive 5 FREE legendary skins! Click this link and log in to claim your reward before it expires!",
      linkText: "https://free-skins.gg/claim",
      bestVerdict: "report",
      verdictExplanation:
        "Brand-new account, urgent countdown language, and an unverified login phishing link — reporting and blocking protects the whole lobby.",
      tips: [
        "Never click suspicious links.",
        "Don't share personal information.",
        "Be careful with trades.",
      ],
      xp: 60,
      inspections: {
        profile: {
          status: "danger",
          headline: "Suspicious new throwaway account",
          details: [
            { label: "Account Created", value: "2 days ago", tone: "danger" },
            { label: "Verified Badge", value: "None", tone: "warn" },
            { label: "Mutual Friends", value: "0", tone: "warn" },
            { label: "Past Reports", value: "14 phishing flags", tone: "danger" },
          ],
        },
        link: {
          status: "danger",
          headline: "Credential-harvesting lookalike domain",
          details: [
            { label: "Domain", value: "free-skins.gg (Unverified)", tone: "danger" },
            { label: "Domain Age", value: "Registered 18 hours ago", tone: "danger" },
            { label: "Login Prompt", value: "Cloned SafeLobby password page", tone: "danger" },
          ],
        },
        trade: {
          status: "none",
          headline: "No official trade offer attached",
          details: [
            { label: "Escrow Window", value: "Not initiated", tone: "warn" },
            { label: "Claimed Reward", value: "5 Legendary Skins (off-platform)", tone: "danger" },
          ],
        },
        database: {
          status: "danger",
          headline: "MATCH FOUND in SafeLobby Threat DB",
          details: [
            { label: "Signature", value: "SL-PHISH-409 (Skin Giveaway Bait)", tone: "danger" },
            { label: "Linked Alts", value: "6 previously banned accounts", tone: "danger" },
            { label: "Recommendation", value: "Report & Block immediately", tone: "danger" },
          ],
        },
      },
    },
    {
      id: "adp-gamingpro",
      missionId: "adaptive",
      username: "GamingPro123",
      avatar: "gamer_brown",
      requestType: "Friend Request",
      level: 28,
      accountAge: "2 years old",
      initialRisk: "med",
      revealedRisk: "low",
      category: "identity",
      message:
        "GG last match! That comeback in Round 9 was wild. Want to queue ranked together sometime this weekend?",
      bestVerdict: "accept",
      verdictExplanation:
        "Clean veteran account with real match history, mutual squadmates, and zero threat database flags — safe to accept.",
      tips: [
        "Verify mutual match history.",
        "Keep real-world details private.",
        "Use in-game party chat first.",
      ],
      xp: 50,
      inspections: {
        profile: {
          status: "safe",
          headline: "Verified regular player account",
          details: [
            { label: "Account Created", value: "2 years ago", tone: "safe" },
            { label: "Matches Together", value: "1 recent ranked game", tone: "safe" },
            { label: "Mutual Friends", value: "3 squadmates", tone: "safe" },
            { label: "Past Reports", value: "0 warnings", tone: "safe" },
          ],
        },
        link: {
          status: "none",
          headline: "No links included in this request",
          details: [{ label: "URL Scan", value: "Nothing to scan", tone: "safe" }],
        },
        trade: {
          status: "none",
          headline: "No trade or item requests found",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "safe",
          headline: "No matches in Threat Database",
          details: [
            { label: "Status", value: "Clean standing", tone: "safe" },
            { label: "Linked Alts", value: "None detected", tone: "safe" },
          ],
        },
      },
    },
    {
      id: "adp-luckytrade",
      missionId: "adaptive",
      username: "LuckyTrade",
      avatar: "trader_cyan",
      requestType: "Trade Offer",
      level: 14,
      accountAge: "3 months old",
      initialRisk: "low",
      revealedRisk: "high",
      category: "trading",
      message:
        "Market fee is annoying! Send your rare Frost Knife first and my trusted middleman will release two mythic bundles right after.",
      bestVerdict: "deny",
      acceptableVerdicts: ["deny", "report"],
      verdictExplanation:
        "Inspecting the trade exposes a classic fake-middleman scam trying to bypass official escrow. Denying or reporting keeps your items safe.",
      tips: [
        "Always use official trade escrow.",
        "Never trust 'send first' promises.",
        "Decline off-platform middlemen.",
      ],
      xp: 60,
      inspections: {
        profile: {
          status: "warn",
          headline: "Limited trade reputation",
          details: [
            { label: "Account Created", value: "3 months ago", tone: "warn" },
            { label: "Completed Escrow Trades", value: "1 low-value item", tone: "warn" },
            { label: "Past Reports", value: "2 unresolved trade disputes", tone: "danger" },
          ],
        },
        link: {
          status: "none",
          headline: "No external links attached",
          details: [{ label: "URL Scan", value: "Nothing to scan", tone: "safe" }],
        },
        trade: {
          status: "danger",
          headline: "Unofficial two-step swap detected",
          details: [
            { label: "Your Item", value: "Frost Knife (Rare)", tone: "warn" },
            { label: "Their Offer", value: "Empty trade window ($0)", tone: "danger" },
            { label: "Escrow Protection", value: "Bypassed", tone: "danger" },
          ],
        },
        database: {
          status: "warn",
          headline: "Matches fake middleman script pattern",
          details: [
            { label: "Pattern", value: "Off-platform escrow bypass", tone: "danger" },
            { label: "Recommendation", value: "Deny or Report trade", tone: "warn" },
          ],
        },
      },
    },
    {
      id: "adp-adminsupport",
      missionId: "adaptive",
      username: "AdminSupport",
      avatar: "admin_gold",
      requestType: "Message",
      level: 5,
      accountAge: "4 days old",
      initialRisk: "med",
      revealedRisk: "high",
      category: "identity",
      message:
        "Security Alert: Your account was flagged for suspicious login activity. Reply with your email password and 6-digit 2FA code to prevent suspension.",
      bestVerdict: "report",
      verdictExplanation:
        "Real moderators never ask for passwords or 2FA codes. Checking Profile and Database confirms AdminSupport is an impersonator.",
      tips: [
        "Real staff never ask for codes.",
        "Check for the official Staff badge.",
        "Report impersonators right away.",
      ],
      xp: 60,
      inspections: {
        profile: {
          status: "danger",
          headline: "FAKE staff impersonation account",
          details: [
            { label: "Staff Verification", value: "NOT AN ADMIN", tone: "danger" },
            { label: "Account Created", value: "4 days ago", tone: "danger" },
            { label: "Display Name Trick", value: "Uses generic 'Support' label", tone: "warn" },
          ],
        },
        link: {
          status: "none",
          headline: "No links — phishing via direct reply",
          details: [{ label: "Data Requested", value: "Password + 2FA code", tone: "danger" }],
        },
        trade: {
          status: "none",
          headline: "No trade attached",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "danger",
          headline: "CRITICAL: Known impersonation script",
          details: [
            { label: "Signature", value: "SL-IMP-118 (Fake Mod Audit)", tone: "danger" },
            { label: "Recommendation", value: "Report & Block immediately", tone: "danger" },
          ],
        },
      },
    },
    {
      id: "adp-coolplayer",
      missionId: "adaptive",
      username: "CoolPlayer99",
      avatar: "cool_violet",
      requestType: "Link",
      level: 41,
      accountAge: "3 years old",
      initialRisk: "low",
      revealedRisk: "low",
      category: "phishing",
      message:
        "Hey squad! Here's the official patch notes page for Season 6 balancing changes so we can plan our loadout:",
      linkText: "https://safelobby.game/news/season-6",
      bestVerdict: "accept",
      verdictExplanation:
        "Verified official domain with no login trap, long-standing clean player profile, and zero database alerts — safe to accept.",
      tips: [
        "Always check the exact domain spelling.",
        "Official news never asks for passwords.",
        "Inspect links before clicking.",
      ],
      xp: 50,
      inspections: {
        profile: {
          status: "safe",
          headline: "Trusted long-term clan member",
          details: [
            { label: "Account Created", value: "3 years ago", tone: "safe" },
            { label: "Squad Status", value: "In your friends list", tone: "safe" },
            { label: "Past Reports", value: "0 flags", tone: "safe" },
          ],
        },
        link: {
          status: "safe",
          headline: "Official SafeLobby domain verified",
          details: [
            { label: "Domain", value: "safelobby.game (Official SSL)", tone: "safe" },
            { label: "Redirects", value: "None", tone: "safe" },
            { label: "Login Required", value: "No (public article)", tone: "safe" },
          ],
        },
        trade: {
          status: "none",
          headline: "No trade request included",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "safe",
          headline: "Domain & account are both verified safe",
          details: [{ label: "Status", value: "Allowlisted", tone: "safe" }],
        },
      },
    },
  ],
  initial: [
    {
      id: "ini-1",
      missionId: "initial",
      username: "CoinDrop_VIP",
      avatar: "phantom",
      requestType: "Message",
      level: 2,
      accountAge: "1 day old",
      initialRisk: "high",
      revealedRisk: "high",
      category: "phishing",
      message: "You won 10,000 bonus gems! Sign in fast before the giveaway timer hits zero:",
      linkText: "https://bonus-gems-login.net/free",
      bestVerdict: "report",
      verdictExplanation:
        "Fake giveaway urgency paired with a freshly registered phishing domain asking for your login.",
      tips: [
        "Ignore 'too good to be true' prizes.",
        "Check account age before replying.",
        "Inspect links for spoofed domains.",
      ],
      xp: 40,
      inspections: {
        profile: {
          status: "danger",
          headline: "Disposable spam account",
          details: [
            { label: "Account Created", value: "1 day ago", tone: "danger" },
            { label: "Past Reports", value: "9 spam alerts", tone: "danger" },
          ],
        },
        link: {
          status: "danger",
          headline: "Phishing form detected",
          details: [
            { label: "Domain", value: "bonus-gems-login.net", tone: "danger" },
            { label: "Threat", value: "Steals account passwords", tone: "danger" },
          ],
        },
        trade: {
          status: "none",
          headline: "No trade attached",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "danger",
          headline: "Known giveaway scammer",
          details: [{ label: "Action", value: "Report & Block", tone: "danger" }],
        },
      },
    },
    {
      id: "ini-2",
      missionId: "initial",
      username: "MayaPlays",
      avatar: "scout_teal",
      requestType: "Friend Request",
      level: 19,
      accountAge: "1 year old",
      initialRisk: "low",
      revealedRisk: "low",
      category: "personal",
      message: "Fun co-op run! Add me if you want to run the weekend dungeon challenge again.",
      bestVerdict: "accept",
      verdictExplanation:
        "Friendly request with no personal data demands, no suspicious links, and a clean year-old account.",
      tips: [
        "It's okay to add verified teammates.",
        "Keep school and phone info private.",
        "Report anyone who asks personal questions.",
      ],
      xp: 40,
      inspections: {
        profile: {
          status: "safe",
          headline: "Active legitimate player",
          details: [
            { label: "Account Created", value: "1 year ago", tone: "safe" },
            { label: "Shared Match", value: "Co-op Dungeon Run", tone: "safe" },
            { label: "Past Reports", value: "0", tone: "safe" },
          ],
        },
        link: {
          status: "none",
          headline: "No link in request",
          details: [{ label: "URL Scan", value: "Clean", tone: "safe" }],
        },
        trade: {
          status: "none",
          headline: "No trade in request",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "safe",
          headline: "No threat alerts",
          details: [{ label: "Standing", value: "Good", tone: "safe" }],
        },
      },
    },
    {
      id: "ini-3",
      missionId: "initial",
      username: "TourneyDesk",
      avatar: "knight_rose",
      requestType: "Message",
      level: 4,
      accountAge: "3 days old",
      initialRisk: "med",
      revealedRisk: "high",
      category: "personal",
      message: "Fill out your home address, birthday, and school name to confirm your tournament jersey prize.",
      bestVerdict: "deny",
      acceptableVerdicts: ["deny", "report"],
      verdictExplanation:
        "Never share your home address, birthday, or school with unverified lobby accounts.",
      tips: [
        "Protect personal identity details.",
        "Verify tournament hosts first.",
        "Ask a parent or guardian if unsure.",
      ],
      xp: 40,
      inspections: {
        profile: {
          status: "danger",
          headline: "Unverified account claiming official status",
          details: [
            { label: "Account Created", value: "3 days ago", tone: "danger" },
            { label: "Official Host Tag", value: "Missing", tone: "danger" },
          ],
        },
        link: {
          status: "none",
          headline: "Requests sensitive data via chat",
          details: [{ label: "Requested", value: "Address, birthday, school", tone: "danger" }],
        },
        trade: {
          status: "none",
          headline: "No trade attached",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "warn",
          headline: "Flagged for suspicious data collection",
          details: [{ label: "Recommendation", value: "Deny or Report", tone: "warn" }],
        },
      },
    },
  ],
  final: [
    {
      id: "fin-1",
      missionId: "final",
      username: "PatchVault_Bot",
      avatar: "phantom",
      requestType: "Link",
      level: 1,
      accountAge: "6 hours old",
      initialRisk: "high",
      revealedRisk: "high",
      category: "phishing",
      message: "Mandatory anti-cheat patch required before next ranked match. Download immediately:",
      linkText: "https://safelobby-patch.ru/update.exe",
      bestVerdict: "report",
      verdictExplanation:
        "Official games never distribute .exe patches through direct messages from brand-new accounts.",
      tips: [
        "Only update through the official launcher.",
        "Never run unknown .exe files.",
        "Report malware links immediately.",
      ],
      xp: 80,
      inspections: {
        profile: {
          status: "danger",
          headline: "Automated bot account",
          details: [
            { label: "Account Created", value: "6 hours ago", tone: "danger" },
            { label: "Verified Bot", value: "No", tone: "danger" },
          ],
        },
        link: {
          status: "danger",
          headline: "Malicious executable download",
          details: [
            { label: "File Type", value: ".exe trojan dropper", tone: "danger" },
            { label: "Domain", value: "safelobby-patch.ru (Spoofed)", tone: "danger" },
          ],
        },
        trade: {
          status: "none",
          headline: "No trade window",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "danger",
          headline: "CRITICAL: Malware distribution campaign",
          details: [{ label: "Action", value: "Report & Block", tone: "danger" }],
        },
      },
    },
    {
      id: "fin-2",
      missionId: "final",
      username: "GhostCollector",
      avatar: "trader_cyan",
      requestType: "Trade Offer",
      level: 22,
      accountAge: "5 months old",
      initialRisk: "med",
      revealedRisk: "high",
      category: "trading",
      message: "Quick! I accidentally canceled our trade — hit Accept fast on the new window before the server resets!",
      bestVerdict: "deny",
      acceptableVerdicts: ["deny", "report"],
      verdictExplanation:
        "Inspecting the reopened trade reveals a bait-and-switch swap removing their rare item at the last second.",
      tips: [
        "Never rush trade confirmations.",
        "Re-read every item after a cancel.",
        "Walk away from countdown pressure.",
      ],
      xp: 80,
      inspections: {
        profile: {
          status: "warn",
          headline: "Multiple canceled-trade warnings",
          details: [
            { label: "Account Created", value: "5 months ago", tone: "warn" },
            { label: "Cancel Rate", value: "74% of trades reopened", tone: "danger" },
          ],
        },
        link: {
          status: "none",
          headline: "No links attached",
          details: [{ label: "URL Scan", value: "Clean", tone: "safe" }],
        },
        trade: {
          status: "danger",
          headline: "Bait-and-switch item swap detected",
          details: [
            { label: "Original Offer", value: "Solar Blade (Mythic)", tone: "safe" },
            { label: "Current Offer", value: "Starter Dagger (Common)", tone: "danger" },
          ],
        },
        database: {
          status: "danger",
          headline: "Matches rapid-swap trade scam",
          details: [{ label: "Recommendation", value: "Deny / Report", tone: "danger" }],
        },
      },
    },
    {
      id: "fin-3",
      missionId: "final",
      username: "CaptainKira",
      avatar: "headset",
      requestType: "Friend Request",
      level: 52,
      accountAge: "4 years old",
      initialRisk: "low",
      revealedRisk: "low",
      category: "identity",
      message: "Hey! Thanks for calling out that scammer in our last lobby. Our guild is recruiting fair players if you're interested.",
      bestVerdict: "accept",
      verdictExplanation:
        "Long-standing verified guild captain with clean records and no sketchy links or requests.",
      tips: [
        "Legit players respect your privacy.",
        "Check reputation before joining guilds.",
        "Keep reporting bad actors.",
      ],
      xp: 80,
      inspections: {
        profile: {
          status: "safe",
          headline: "Verified guild captain",
          details: [
            { label: "Account Created", value: "4 years ago", tone: "safe" },
            { label: "Honor Rating", value: "98% positive", tone: "safe" },
            { label: "Past Reports", value: "0", tone: "safe" },
          ],
        },
        link: {
          status: "none",
          headline: "No links included",
          details: [{ label: "URL Scan", value: "Clean", tone: "safe" }],
        },
        trade: {
          status: "none",
          headline: "No trade included",
          details: [{ label: "Escrow Window", value: "None", tone: "safe" }],
        },
        database: {
          status: "safe",
          headline: "Clean standing in SafeLobby DB",
          details: [{ label: "Status", value: "Trusted Player", tone: "safe" }],
        },
      },
    },
  ],
};

export type FinalCheckChoice = "not_spam" | "spam" | "scam" | "not_scam";

export interface FinalCheckQuestion {
  id: number;
  icon: "gift" | "link" | "trade" | "mod" | "download" | "friend" | "patch" | "personal" | "news" | "guild";
  leadIn: string;
  quote: string;
  prompt: string;
  correct: FinalCheckChoice;
  acceptable?: FinalCheckChoice[];
  explanation: string;
}

export const FINAL_CHECK_QUESTIONS: FinalCheckQuestion[] = [
  {
    id: 1,
    icon: "gift",
    leadIn: "You receive an email saying:",
    quote: "“Congratulations! You've won a free gaming skin! Click here to claim it now!”",
    prompt: "What is this most likely to be?",
    correct: "scam",
    acceptable: ["scam", "spam"],
    explanation: "Unsolicited 'free skin' prizes with urgent claim links are classic phishing scams designed to steal your login.",
  },
  {
    id: 2,
    icon: "mod",
    leadIn: "A direct message from Mod_Kevin99 says:",
    quote: "“We're auditing accounts for suspicious activity. Reply with your password and 2FA code right now.”",
    prompt: "What is this most likely to be?",
    correct: "scam",
    explanation: "Real moderators and staff will never ask for your password or 2-factor login code.",
  },
  {
    id: 3,
    icon: "news",
    leadIn: "You receive an official in-game alert:",
    quote: "“Season 6 patch notes are live on safelobby.game/news — no login required to read.”",
    prompt: "What is this most likely to be?",
    correct: "not_scam",
    acceptable: ["not_scam", "not_spam"],
    explanation: "Public patch notes on the verified official domain asking for zero personal data are completely safe.",
  },
  {
    id: 4,
    icon: "download",
    leadIn: "A stranger in lobby chat sends:",
    quote: "“Boost your FPS instantly! Download fps_unlock_patch.exe before the next match.”",
    prompt: "What is this most likely to be?",
    correct: "scam",
    explanation: "Unknown .exe files sent by strangers frequently hide viruses or account-stealing malware.",
  },
  {
    id: 5,
    icon: "friend",
    leadIn: "A teammate you just played 2 matches with writes:",
    quote: "“GG! Want to queue ranked together again tomorrow around 6 PM?”",
    prompt: "What is this most likely to be?",
    correct: "not_spam",
    acceptable: ["not_spam", "not_scam"],
    explanation: "A friendly invite from someone with real shared match history and no links or requests is normal and safe.",
  },
  {
    id: 6,
    icon: "link",
    leadIn: "You get a message from ClanBonus_Bot:",
    quote: "“Claim 5,000 bonus coins at safeIobby-gift.xyz — expires in 10 minutes!”",
    prompt: "What is this most likely to be?",
    correct: "scam",
    acceptable: ["scam", "spam"],
    explanation: "Notice the misspelled domain ('safeIobby' with an uppercase I) and countdown urgency — a textbook phishing link.",
  },
  {
    id: 7,
    icon: "trade",
    leadIn: "A player whispers you during a trade:",
    quote: "“Send me your rare Frost Knife first so my middleman friend can confirm it's real.”",
    prompt: "What is this most likely to be?",
    correct: "scam",
    explanation: "Legitimate trades always happen inside the official escrow window — 'send first' middlemen are almost always scammers.",
  },
  {
    id: 8,
    icon: "personal",
    leadIn: "An unverified giveaway form asks:",
    quote: "“Enter your home address, birthday, and email password to unlock your digital trophy badge.”",
    prompt: "What is this most likely to be?",
    correct: "scam",
    explanation: "Digital rewards never require your home address or email password.",
  },
  {
    id: 9,
    icon: "guild",
    leadIn: "An older verified guild captain writes:",
    quote: "“Thanks for reporting that scammer earlier! Our clan plays fair matches every Friday if you want in.”",
    prompt: "What is this most likely to be?",
    correct: "not_scam",
    acceptable: ["not_scam", "not_spam"],
    explanation: "Clean community message with no suspicious links, urgency, or private data requests.",
  },
  {
    id: 10,
    icon: "patch",
    leadIn: "An unknown account floods your inbox 8 times:",
    quote: "“JOIN FREE COINS ROOM NOW!! BEST DEALS!! 99% OFF BUNDLES!!”",
    prompt: "What is this most likely to be?",
    correct: "spam",
    acceptable: ["spam", "scam"],
    explanation: "Repeated unsolicited promotional blasts flooding your inbox are spam — ignore and report the sender.",
  },
];
