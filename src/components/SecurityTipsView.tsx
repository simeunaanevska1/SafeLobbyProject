import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import {
  CheckLinksArt,
  PhishingHookArt,
  PixelMailArt,
  ScammerLaptopArt,
  VirusLaptopArt,
} from "./SecurityTipsArt";
import { TrophyArt } from "./SafeLobbyArt";

interface TipTopic {
  id: "viruses" | "phishing" | "scams" | "links";
  title: string;
  summary: string;
  cardClass: string;
  btnClass: string;
  exampleLabel: string;
  exampleText: string;
  redFlags: string[];
  actionSteps: string[];
  art: React.ReactNode;
}

const TIP_TOPICS: TipTopic[] = [
  {
    id: "viruses",
    title: "What are Viruses?",
    summary:
      "Viruses are malicious programs that can harm your device, steal your data, or spread to other devices.",
    cardClass: "tip-card-blue",
    btnClass:
      "border-sky-300/65 bg-sky-950/70 text-sky-100 hover:bg-sky-500/30 hover:border-sky-200",
    exampleLabel: "Fake Game Patch Example",
    exampleText:
      "“Download anti_cheat_fix.exe from this chat link or you'll be kicked from ranked play!”",
    redFlags: [
      "Unexpected .exe, .zip, or .bat files sent in lobby chat",
      "Claims you need an outside tool to fix lag or unlock skins",
      "Prompts asking you to turn off antivirus protection",
    ],
    actionSteps: [
      "Only install updates through the official game launcher.",
      "Delete suspicious attachments without opening them.",
      "Keep your operating system and browser updated.",
    ],
    art: <VirusLaptopArt className="h-24 w-28 sm:h-28 sm:w-32 shrink-0" />,
  },
  {
    id: "phishing",
    title: "Watch Out for Phishing!",
    summary:
      "Phishing tricks you into giving away sensitive information, like your password or personal details.",
    cardClass: "tip-card-emerald",
    btnClass:
      "border-emerald-300/65 bg-emerald-950/70 text-emerald-100 hover:bg-emerald-500/25 hover:border-emerald-200",
    exampleLabel: "Fake Staff Message Example",
    exampleText:
      "“Admin Alert: Reply with your 6-digit login code within 5 minutes so we don't suspend your account.”",
    redFlags: [
      "Urgent countdown warnings demanding instant action",
      "Anyone asking for your password, email, or 2FA code",
      "Generic usernames pretending to be official staff",
    ],
    actionSteps: [
      "Never share passwords or verification codes with anyone.",
      "Verify alerts directly inside your official account settings.",
      "Report and block accounts requesting private data.",
    ],
    art: <PhishingHookArt className="h-24 w-28 sm:h-28 sm:w-32 shrink-0" />,
  },
  {
    id: "scams",
    title: "Spot Scams",
    summary:
      "Scams can look real — fake rewards, urgent messages or too-good-to-be-true deals. Always be suspicious!",
    cardClass: "tip-card-amber",
    btnClass:
      "border-amber-300/65 bg-amber-950/70 text-amber-100 hover:bg-amber-500/25 hover:border-amber-200",
    exampleLabel: "Fake Trade Offer Example",
    exampleText:
      "“Send your rare knife first and my trusted middleman will gift you two mythic bundles right after!”",
    redFlags: [
      "Offers promising free legendary skins or huge bonus coins",
      "Requests to bypass the official trade escrow window",
      "High-pressure rush tactics after a canceled trade",
    ],
    actionSteps: [
      "Always complete swaps inside the official trade window.",
      "Re-read every single item carefully before hitting accept.",
      "Walk away from any deal that feels rushed or unrealistic.",
    ],
    art: <ScammerLaptopArt className="h-24 w-28 sm:h-28 sm:w-32 shrink-0" />,
  },
  {
    id: "links",
    title: "Check Links",
    summary:
      "Before you click, check if the link is trustworthy. Hover over it, look for strange URLs, and avoid shortened links.",
    cardClass: "tip-card-purple",
    btnClass:
      "border-purple-300/65 bg-purple-950/70 text-purple-100 hover:bg-purple-500/30 hover:border-purple-200",
    exampleLabel: "Lookalike URL Example",
    exampleText:
      "Look closely at “safeIobby-bonus.xyz” — the ‘L’ was swapped with a capital ‘I’ and the domain isn't official.",
    redFlags: [
      "Misspelled brand names or extra hyphens in the domain",
      "Unusual endings like .xyz or .ru claiming official status",
      "Shortened links hiding the real destination page",
    ],
    actionSteps: [
      "Use the Inspect Link tool before trusting any URL.",
      "Type official site addresses directly into your browser.",
      "Avoid logging in after clicking links from lobby chat.",
    ],
    art: <CheckLinksArt className="h-24 w-28 sm:h-28 sm:w-32 shrink-0" />,
  },
];

const QUICK_TIPS = [
  "Don't share personal information online.",
  "Be suspicious of unexpected links or attachments.",
  "Use strong, unique passwords.",
  "Keep your software updated.",
];

const FUN_FACTS = [
  "A phishing email can look completely real... even if it comes from someone you know!",
  "Real game moderators will never ask for your password or 2-factor login code.",
  "Checking a domain name spelling takes 2 seconds and stops over 90% of fake login traps.",
];

export function SecurityTipsView() {
  const [selectedTopic, setSelectedTopic] = useState<TipTopic | null>(null);
  const [factIndex, setFactIndex] = useState(0);

  return (
    <div className="flex flex-1 flex-col gap-4">
      {/* 2x2 Glowing Topic Cards Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {TIP_TOPICS.map((topic) => (
          <article
            key={topic.id}
            className={`tip-card flex flex-col sm:flex-row items-center gap-4 sm:gap-5 px-5 py-5 ${topic.cardClass}`}
          >
            <div className="relative z-10 flex items-center justify-center">
              {topic.art}
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-between gap-3 text-center sm:text-left h-full">
              <div>
                <h2 className="font-display text-2xl sm:text-[27px] font-extrabold italic tracking-wide text-white leading-tight">
                  {topic.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200/90">
                  {topic.summary}
                </p>
              </div>

              <div className="flex justify-center sm:justify-end pt-1">
                <button
                  onClick={() => setSelectedTopic(topic)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs sm:text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${topic.btnClass}`}
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Row: Quick Tips + Fun Fact! */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* Quick Tips Wide Panel */}
        <section className="profile-card-glow xl:col-span-9 p-5 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="w-full md:flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 fill-amber-400/90 text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.75)]" />
              <h2 className="font-display text-2xl font-extrabold italic tracking-wide text-white">
                Quick Tips
              </h2>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-100/95">
              {QUICK_TIPS.map((tip) => (
                <li key={tip} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.65)]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Vertical divider + Golden trophy motivator */}
          <div className="hidden md:block h-28 w-px bg-blue-400/25" aria-hidden="true" />

          <div className="flex items-center gap-4 shrink-0 md:pr-2">
            <TrophyArt className="h-20 w-20 sm:h-24 sm:w-24 shrink-0" unlocked />
            <div className="text-left">
              <p className="font-display text-2xl sm:text-[26px] font-extrabold italic leading-tight text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.45)]">
                Stay alert and
                <br />
                <span className="text-amber-100">keep your account safe!</span>
              </p>
              <div
                className="mt-2 h-0.5 w-36 rounded-full bg-gradient-to-r from-cyan-400 via-emerald-300 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* Fun Fact! Purple Card */}
        <button
          onClick={() => setFactIndex((i) => (i + 1) % FUN_FACTS.length)}
          title="Click for another fun fact"
          className="tip-funfact-card xl:col-span-3 p-5 flex flex-col justify-between text-left gap-3 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-amber-400 text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.75)]" />
              <h2 className="font-display text-2xl font-extrabold italic tracking-wide text-white">
                Fun Fact!
              </h2>
            </div>
            <p className="text-xs sm:text-[13px] leading-relaxed text-purple-50/95">
              {FUN_FACTS[factIndex]}
            </p>
          </div>

          <div className="flex items-end justify-between gap-2 pt-1">
            <span className="text-[11px] font-medium text-purple-200/75 tabular-nums">
              {factIndex + 1} / {FUN_FACTS.length} · Tap for next
            </span>
            <PixelMailArt className="h-9 w-11 shrink-0" />
          </div>
        </button>
      </div>

      {/* Learn More Detail Modal */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tip-modal-title"
        >
          <div className={`tip-card ${selectedTopic.cardClass} w-full max-w-xl p-6 sm:p-7`}>
            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/15 pb-4 mb-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-7 w-7 text-cyan-300 shrink-0" />
                <div>
                  <h3
                    id="tip-modal-title"
                    className="font-display text-3xl font-extrabold italic text-white leading-none"
                  >
                    {selectedTopic.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-sky-200/80">
                    SafeLobby Field Guide
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTopic(null)}
                aria-label="Close safety tip"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative z-10 space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-slate-100">
                {selectedTopic.summary}
              </p>

              <div className="rounded-xl border border-white/15 bg-slate-950/60 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
                  {selectedTopic.exampleLabel}
                </div>
                <p className="text-sm italic text-slate-200">{selectedTopic.exampleText}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-300">
                    Red Flags
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                    {selectedTopic.redFlags.map((flag) => (
                      <li key={flag} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Stay Safe
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                    {selectedTopic.actionSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="sl-btn-blue sl-btn-sheen rounded-lg px-5 py-2 text-sm font-bold text-white"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
