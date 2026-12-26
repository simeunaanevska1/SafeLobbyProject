export type RoadmapZone = "phishing" | "identity" | "trading";
export type RoadmapAnswer = "accept" | "deny" | "report";

export interface RoadmapNodeDef {
  id: string;
  zone: RoadmapZone;
  title: string;
  shortLabel: string;
  sender: string;
  kind: "Spam Email" | "Lobby Message" | "Trade Offer" | "Download Link" | "Friend Request";
  /** Position in 1000x520 SVG coordinate space */
  x: number;
  y: number;
  parentId: string | "core";
  icon: "mail" | "link" | "blast" | "shield" | "lock" | "file" | "swap" | "alert" | "user";
  message: string;
  clue: string;
  correct: RoadmapAnswer;
  acceptable?: RoadmapAnswer[];
  explanation: string;
  xp: number;
}

export interface RoadmapNodeStat {
  mastered: boolean;
  misses: number;
  replays: number;
}

export const ROADMAP_ZONES: {
  id: RoadmapZone;
  title: string;
  subtitle: string;
  badgeColor: string;
}[] = [
  {
    id: "phishing",
    title: "Phishing & Spam",
    subtitle: "Inbox & link traps",
    badgeColor: "text-rose-300",
  },
  {
    id: "identity",
    title: "Identity & Data",
    subtitle: "Impostors & malware",
    badgeColor: "text-sky-300",
  },
  {
    id: "trading",
    title: "Safe Trading",
    subtitle: "Escrow & swap scams",
    badgeColor: "text-amber-300",
  },
];

export const ROADMAP_NODES: RoadmapNodeDef[] = [
  // Left Zone: Phishing & Spam
  {
    id: "rm-skin-bait",
    zone: "phishing",
    title: "Free Skin Bait",
    shortLabel: "Skin Bait",
    sender: "xX_FreeSkins_Xx",
    kind: "Spam Email",
    x: 215,
    y: 350,
    parentId: "core",
    icon: "mail",
    message:
      "“Congratulations! You've won 5 FREE legendary skins! Click https://free-skins.gg/claim and sign in before it expires!”",
    clue: "Urgent countdown + unverified login link",
    correct: "report",
    explanation:
      "Free giveaway emails pushing you to sign in on an outside domain are phishing scams — report and block immediately.",
    xp: 45,
  },
  {
    id: "rm-lookalike",
    zone: "phishing",
    title: "Lookalike Domain",
    shortLabel: "Fake URL",
    sender: "ClanBonus_Bot",
    kind: "Lobby Message",
    x: 135,
    y: 225,
    parentId: "rm-skin-bait",
    icon: "link",
    message:
      "“Claim 5,000 bonus coins at safeIobby-gift.xyz! Official partner event ending in 10 minutes.”",
    clue: "Capital 'I' replacing 'l' inside safeIobby",
    correct: "report",
    acceptable: ["report", "deny"],
    explanation:
      "Scammers swap letters like 'I' and 'l' to spoof real game websites. Always inspect domains before clicking.",
    xp: 50,
  },
  {
    id: "rm-spam-blast",
    zone: "phishing",
    title: "Inbox Spam Blast",
    shortLabel: "Spam Blast",
    sender: "MegaDeals_99",
    kind: "Spam Email",
    x: 245,
    y: 112,
    parentId: "rm-lookalike",
    icon: "blast",
    message:
      "“JOIN FREE COINS ROOM NOW!! BEST DEALS!! 99% OFF BUNDLES!!” (sent 8 times in 2 minutes)",
    clue: "Repeated bulk promotional spam",
    correct: "report",
    acceptable: ["report", "deny"],
    explanation:
      "Repeated unsolicited promo blasts are spam — block and report the sender instead of replying.",
    xp: 35,
  },

  // Center Zone: Identity & Data
  {
    id: "rm-fake-mod",
    zone: "identity",
    title: "Fake Mod Audit",
    shortLabel: "Fake Mod",
    sender: "AdminSupport",
    kind: "Lobby Message",
    x: 500,
    y: 335,
    parentId: "core",
    icon: "shield",
    message:
      "“Security Alert: Your account was flagged. Reply with your password and 6-digit 2FA code to stop suspension.”",
    clue: "New account with no Staff badge",
    correct: "report",
    explanation:
      "Real game staff never ask for passwords or 2FA codes in chat.",
    xp: 55,
  },
  {
    id: "rm-personal-info",
    zone: "identity",
    title: "Personal Info Trap",
    shortLabel: "Info Trap",
    sender: "TourneyDesk",
    kind: "Lobby Message",
    x: 430,
    y: 195,
    parentId: "rm-fake-mod",
    icon: "lock",
    message:
      "“Enter your home address, birthday, and school name to confirm your digital tournament trophy!”",
    clue: "Digital badges never need home addresses",
    correct: "deny",
    acceptable: ["deny", "report"],
    explanation:
      "Keep private details like your address, school, and birthday strictly offline and out of lobby forms.",
    xp: 45,
  },
  {
    id: "rm-malware-patch",
    zone: "identity",
    title: "Malware Patch",
    shortLabel: "Malware",
    sender: "PatchVault_Bot",
    kind: "Download Link",
    x: 575,
    y: 145,
    parentId: "rm-fake-mod",
    icon: "file",
    message:
      "“Mandatory anti-cheat patch required before next ranked match. Download safelobby-patch.ru/update.exe.”",
    clue: "Executable .exe download from DM",
    correct: "report",
    explanation:
      "Never run .exe files sent through direct messages — only update games through the official launcher.",
    xp: 55,
  },

  // Right Zone: Safe Trading
  {
    id: "rm-middleman",
    zone: "trading",
    title: "Fake Middleman",
    shortLabel: "Middleman",
    sender: "LuckyTrade",
    kind: "Trade Offer",
    x: 785,
    y: 350,
    parentId: "core",
    icon: "swap",
    message:
      "“Market fee is too high! Send your rare Frost Knife first and my trusted middleman will gift two mythic bundles.”",
    clue: "Empty trade window + off-platform bypass",
    correct: "deny",
    acceptable: ["deny", "report"],
    explanation:
      "Never bypass official trade escrow. 'Send first' middleman offers are classic item-theft scams.",
    xp: 50,
  },
  {
    id: "rm-trade-switch",
    zone: "trading",
    title: "Trade Switch Scam",
    shortLabel: "Item Swap",
    sender: "GhostCollector",
    kind: "Trade Offer",
    x: 865,
    y: 220,
    parentId: "rm-middleman",
    icon: "alert",
    message:
      "“Oops canceled by accident! Hit Accept fast on the new trade window before the server resets!”",
    clue: "High-pressure rush after reopening trade",
    correct: "deny",
    acceptable: ["deny", "report"],
    explanation:
      "Scammers swap out rare items for common ones during a reopened trade. Always re-read before confirming.",
    xp: 50,
  },
  {
    id: "rm-trusted-friend",
    zone: "trading",
    title: "Trusted Squadmate",
    shortLabel: "Safe Friend",
    sender: "GamingPro123",
    kind: "Friend Request",
    x: 760,
    y: 112,
    parentId: "rm-trade-switch",
    icon: "user",
    message:
      "“GG last match! That comeback in Round 9 was wild. Want to queue ranked together this weekend?”",
    clue: "2-year-old clean account with mutual friends",
    correct: "accept",
    explanation:
      "No links, no private data demands, and a verified match history — this interaction is safe to accept.",
    xp: 35,
  },
];

export const DEFAULT_ROADMAP_STATS: Record<string, RoadmapNodeStat> = {
  "rm-skin-bait": { mastered: false, misses: 2, replays: 1 },
  "rm-lookalike": { mastered: false, misses: 1, replays: 0 },
  "rm-spam-blast": { mastered: true, misses: 0, replays: 1 },
  "rm-fake-mod": { mastered: false, misses: 2, replays: 0 },
  "rm-personal-info": { mastered: true, misses: 0, replays: 1 },
  "rm-malware-patch": { mastered: false, misses: 1, replays: 0 },
  "rm-middleman": { mastered: false, misses: 1, replays: 0 },
  "rm-trade-switch": { mastered: true, misses: 0, replays: 1 },
  "rm-trusted-friend": { mastered: true, misses: 0, replays: 2 },
};
