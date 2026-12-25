import React, { useState } from "react";
import { Play, HelpCircle, X, Search, ShieldCheck, Stamp } from "lucide-react";
import { CATEGORIES } from "../data/missions";
import {
  CategoryHexIcon,
  HoodedPhantomArt,
  SafeLobbyLogo,
} from "./SafeLobbyArt";

interface StartScreenProps {
  level: number;
  xpInLevel: number;
  xpPerLevel: number;
  completedCount: number;
  totalMissions: number;
  onPlay: () => void;
  onQuickStartAdaptive: () => void;
}

/** Full-width layered atmospheric skyline spanning the bottom of the start screen */
function HeroSkyline() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[42vh] min-h-[220px] max-h-[420px] overflow-hidden"
      aria-hidden="true"
    >
      {/* Horizon cyan + violet bloom behind buildings */}
      <div
        className="absolute inset-x-0 bottom-0 h-full"
        style={{
          background:
            "radial-gradient(52% 65% at 50% 88%, rgba(147, 51, 234, 0.34) 0%, rgba(56, 189, 248, 0.14) 44%, transparent 78%)",
        }}
      />
      <svg
        viewBox="0 0 1440 280"
        className="absolute inset-x-0 bottom-0 h-full w-full"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        {/* Far distant towers */}
        <path
          d="M0 280V172H48V122H86V148H132V98H142V64H148V98H188V154H244V112H302V162H362V88H418V140H468V118H534V168H596V94H652V128H716V76H776V134H838V102H904V158H962V84H1016V142H1076V110H1134V164H1196V92H1254V146H1312V104H1376V156H1440V280H0Z"
          fill="#0a1d48"
          opacity="0.62"
        />
        {/* Mid towers */}
        <path
          d="M0 280V200H68V146H122V186H194V128H264V192H328V150H392V208H456V136H522V188H588V152H648V198H724V126H792V194H862V148H926V206H992V132H1064V186H1138V144H1208V200H1284V138H1358V192H1440V280H0Z"
          fill="#0b153a"
          opacity="0.82"
        />
        {/* Foreground dark silhouettes */}
        <path
          d="M0 280V226H90V184H156V232H248V196H342V238H448V188H538V234H624V204H742V238H836V190H934V234H1026V196H1128V238H1232V186H1324V228H1440V280H0Z"
          fill="#050b21"
        />
        {/* Subtle glowing windows across skyline */}
        <g opacity="0.45">
          {/* Cyan windows left/right */}
          <rect x="60" y="160" width="6" height="8" fill="#38bdf8" />
          <rect x="74" y="160" width="6" height="8" fill="#38bdf8" />
          <rect x="148" y="120" width="6" height="8" fill="#38bdf8" />
          <rect x="206" y="142" width="6" height="8" fill="#60a5fa" />
          <rect x="218" y="156" width="6" height="8" fill="#38bdf8" />
          <rect x="378" y="108" width="6" height="8" fill="#38bdf8" />
          <rect x="392" y="108" width="6" height="8" fill="#38bdf8" />
          <rect x="378" y="126" width="6" height="8" fill="#38bdf8" />
          <rect x="1088" y="126" width="6" height="8" fill="#38bdf8" />
          <rect x="1210" y="114" width="6" height="8" fill="#38bdf8" />
          <rect x="1224" y="114" width="6" height="8" fill="#38bdf8" />
          <rect x="1328" y="126" width="6" height="8" fill="#38bdf8" />
          {/* Purple center windows */}
          <rect x="532" y="148" width="6" height="8" fill="#c084fc" />
          <rect x="608" y="114" width="6" height="8" fill="#a855f7" />
          <rect x="622" y="114" width="6" height="8" fill="#c084fc" />
          <rect x="734" y="96" width="6" height="8" fill="#e879f9" />
          <rect x="748" y="96" width="6" height="8" fill="#a855f7" />
          <rect x="734" y="114" width="6" height="8" fill="#c084fc" />
          <rect x="854" y="122" width="6" height="8" fill="#c084fc" />
          <rect x="976" y="106" width="6" height="8" fill="#a855f7" />
          <rect x="990" y="106" width="6" height="8" fill="#c084fc" />
        </g>
      </svg>
      {/* Smooth bottom floor fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-24"
        style={{
          background: "linear-gradient(180deg, transparent 0%, #020612 96%)",
        }}
      />
    </div>
  );
}

export function StartScreen({
  level,
  xpInLevel,
  xpPerLevel,
  completedCount,
  totalMissions,
  onPlay,
  onQuickStartAdaptive,
}: StartScreenProps) {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="safelobby-shell relative min-h-screen w-full text-slate-100 flex flex-col overflow-hidden">
      {/* Ambient sky sparks */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <span className="absolute left-[14%] top-[18%] h-1.5 w-1.5 rounded-full bg-cyan-300/65 blur-[1px]" />
        <span className="absolute left-[28%] top-[34%] h-2 w-2 rounded-full bg-sky-300/50 blur-[2px]" />
        <span className="absolute left-[72%] top-[22%] h-2 w-2 rounded-full bg-purple-300/65 blur-[2px]" />
        <span className="absolute left-[86%] top-[38%] h-1.5 w-1.5 rounded-full bg-cyan-200/55 blur-[1px]" />
        <span className="absolute left-[50%] top-[12%] h-1.5 w-1.5 rounded-full bg-cyan-200/80 blur-[1px]" />
      </div>

      {/* Full-width glowing skyline horizon */}
      <HeroSkyline />

      {/* Center Start Screen Arena */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-10 pb-12 text-center">
        {/* Subtle lurking hooded phantom silhouette peeking behind crest */}
        <div className="pointer-events-none mb-1 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <div
              className="absolute h-44 w-44 rounded-full blur-3xl opacity-55"
              style={{
                background:
                  "radial-gradient(circle, rgba(168,85,247,0.7) 0%, rgba(56,189,248,0.28) 55%, transparent 78%)",
              }}
              aria-hidden="true"
            />
            <HoodedPhantomArt className="w-32 h-32 sm:w-36 sm:h-36 opacity-95" />
          </div>
        </div>

        {/* Brand Logo + Title Lockup */}
        <div className="flex flex-col items-center gap-3 -mt-3">
          <div className="flex items-center justify-center gap-3.5 sm:gap-4">
            <SafeLobbyLogo className="w-12 h-12 sm:w-16 sm:h-16" />
            <h1
              className="font-display text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white leading-none"
              style={{
                textShadow:
                  "0 0 28px rgba(56, 189, 248, 0.45), 0 4px 20px rgba(2, 6, 23, 0.9)",
              }}
            >
              Safe<span className="text-sky-100 font-bold">Lobby</span>
            </h1>
          </div>

          <p className="max-w-xl text-base sm:text-lg font-medium text-sky-100/85 leading-relaxed [text-wrap:balance]">
            Inspect incoming players. Uncover hidden scams. Keep the lobby safe.
          </p>
        </div>

        {/* Primary Game Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md">
          <button
            onClick={onPlay}
            className="sl-btn-purple sl-btn-sheen flex h-14 w-full sm:w-auto sm:min-w-[210px] items-center justify-center gap-2.5 rounded-xl px-8 font-display text-2xl font-extrabold tracking-wide text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <Play className="h-5 w-5 fill-white text-white" />
            <span>{completedCount > 0 ? "Continue" : "Play Game"}</span>
          </button>

          <button
            onClick={() => setShowGuide(true)}
            className="sl-btn-blue sl-btn-sheen flex h-14 w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 text-sm sm:text-base font-bold text-cyan-100 hover:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <HelpCircle className="h-5 w-5" />
            <span>How to Play</span>
          </button>
        </div>

        {/* Quiet returning-player progress link */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-sky-200/75 tabular-nums">
          <span>Level {level}</span>
          <span aria-hidden="true">·</span>
          <span>
            {xpInLevel} / {xpPerLevel} XP
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {completedCount} / {totalMissions} Missions Cleared
          </span>
        </div>

        {/* Direct Jump Shortcut */}
        <button
          onClick={onQuickStartAdaptive}
          className="mt-3 text-xs sm:text-sm font-semibold text-purple-200/90 underline decoration-purple-400/60 underline-offset-4 transition hover:text-white hover:decoration-cyan-300"
        >
          Jump straight into Adaptive Mission
        </button>
      </main>

      {/* Bottom 4 Safety Pillars Row (Clean unboxed typography) */}
      <footer className="relative z-10 border-t border-blue-400/20 bg-[#030918]/65 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-7 gap-y-3 px-6 py-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200/85"
            >
              <CategoryHexIcon category={cat.id} className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>{cat.label}</span>
            </div>
          ))}
        </div>
      </footer>

      {/* How to Play Guide Modal */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-title"
        >
          <div className="mission-card mission-card-blue relative w-full max-w-lg p-6 sm:p-7">
            <span className="corner-spark corner-spark-tl text-sky-300" aria-hidden="true" />
            <span className="corner-spark corner-spark-tr text-sky-300" aria-hidden="true" />
            <span className="corner-spark corner-spark-bl text-sky-300" aria-hidden="true" />
            <span className="corner-spark corner-spark-br text-sky-300" aria-hidden="true" />

            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/10 pb-3.5 mb-5">
              <div>
                <h2
                  id="guide-title"
                  className="font-display text-3xl font-extrabold text-white tracking-wide"
                >
                  How to Play
                </h2>
                <p className="text-sm text-sky-200/80">
                  Three quick steps to protect your lobby.
                </p>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
                aria-label="Close guide"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative z-10 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/50 bg-sky-500/15 text-sky-300">
                  <Search className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base">
                    1. Review Incoming Requests
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Select each account in the lobby queue to read their message, link, or trade offer.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-purple-400/50 bg-purple-500/15 text-purple-200">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base">
                    2. Inspect Clues & Threat Level
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Use Profile, Link, Trade, and Security Database checks to uncover fake admins, phishing URLs, and rigged swaps.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/50 bg-emerald-500/15 text-emerald-300">
                  <Stamp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base">
                    3. Stamp Your Verdict
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Choose <strong>Accept</strong>, <strong>Deny / Ignore</strong>, or <strong>Report &amp; Block</strong> to earn XP, unlock badges, and clear the Final Check.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowGuide(false)}
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowGuide(false);
                  onPlay();
                }}
                className="sl-btn-purple sl-btn-sheen rounded-lg px-5 py-2 text-sm font-bold text-white"
              >
                Go to Missions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
