import React, { useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Info,
  RotateCcw,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { FinalCheckChoice, FinalCheckQuestion } from "../data/missions";
import { ProfileMascot, TrophyArt } from "./SafeLobbyArt";

interface FinalCheckViewProps {
  questions: FinalCheckQuestion[];
  onBack: () => void;
  onComplete: (xpEarned: number, scorePct: number, correctCount: number, mistakeCount: number) => void;
}

/** Golden shield holding a trophy icon for the Final Check header */
function TrophyShieldBadge() {
  return (
    <svg
      viewBox="0 0 56 62"
      className="h-14 w-14 shrink-0"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 14px rgba(251, 191, 36, 0.65))" }}
    >
      <defs>
        <linearGradient id="fcShieldBg" x1="28" y1="4" x2="28" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4c2f06" />
          <stop offset="1" stopColor="#1b1204" />
        </linearGradient>
        <linearGradient id="fcShieldRim" x1="8" y1="6" x2="48" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fef08a" />
          <stop offset="0.55" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path
        d="M28 4L49 12.2V28.8C49 41.4 40 50.8 28 57.5C16 50.8 7 41.4 7 28.8V12.2L28 4Z"
        fill="url(#fcShieldBg)"
        stroke="url(#fcShieldRim)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M28 8.5L44.5 15V28.5C44.5 38.6 37.5 46.2 28 52C18.5 46.2 11.5 38.6 11.5 28.5V15L28 8.5Z"
        fill="none"
        stroke="#fef08a"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      {/* Golden mini trophy inside shield */}
      <path d="M19 19H37V28C37 34.2 33 38.5 28 39C23 38.5 19 34.2 19 28V19Z" fill="#fbbf24" />
      <path d="M19 22H15C15 27 16.8 30 20.5 31" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M37 22H41C41 27 39.2 30 35.5 31" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <rect x="26" y="38" width="4" height="5" fill="#d97706" />
      <rect x="21" y="42.5" width="14" height="3.5" rx="1.2" fill="#f59e0b" />
    </svg>
  );
}

/** Envelope + pink gift + red exclamation alert artwork matching Q1 reference */
function ScenarioAlertArt({ icon }: { icon: FinalCheckQuestion["icon"] }) {
  const isDanger = icon === "gift" || icon === "link" || icon === "trade" || icon === "mod" || icon === "download" || icon === "personal" || icon === "patch";

  return (
    <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 shrink-0 items-center justify-center">
      <div
        className="pointer-events-none absolute h-24 w-24 rounded-full blur-2xl opacity-55"
        style={{
          background: isDanger
            ? "radial-gradient(circle, rgba(244,63,94,0.6) 0%, rgba(56,189,248,0.28) 60%, transparent 80%)"
            : "radial-gradient(circle, rgba(52,211,153,0.55) 0%, rgba(56,189,248,0.28) 60%, transparent 80%)",
        }}
        aria-hidden="true"
      />
      <svg viewBox="0 0 112 104" className="relative h-full w-full" fill="none" aria-hidden="true">
        {/* Soft faint ring behind envelope */}
        <circle cx="54" cy="54" r="42" stroke="#38bdf8" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Envelope */}
        <g transform="rotate(-8 48 56)">
          <rect
            x="16"
            y="32"
            width="64"
            height="44"
            rx="6"
            fill="#c7ddf9"
            stroke="#60a5fa"
            strokeWidth="2.6"
          />
          <path
            d="M18 35L48 57L78 35"
            fill="#e0eeff"
            stroke="#3b82f6"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M18 74L37 56M78 74L59 56" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Bottom-right action badge */}
        <circle
          cx="76"
          cy="62"
          r="21"
          fill={isDanger ? "#e11d48" : "#10b981"}
          stroke={isDanger ? "#fda4af" : "#a7f3d0"}
          strokeWidth="2.8"
          style={{
            filter: isDanger
              ? "drop-shadow(0 0 10px rgba(244,63,94,0.7))"
              : "drop-shadow(0 0 10px rgba(16,185,129,0.7))",
          }}
        />
        {isDanger ? (
          /* Crisp white gift box icon */
          <g fill="#ffffff">
            <rect x="65" y="59" width="22" height="14" rx="2" />
            <rect x="63" y="54" width="26" height="6" rx="1.5" />
            <rect x="74.5" y="54" width="3" height="19" fill="#e11d48" />
            <path d="M76 54C72 48 67 51 70 54H76ZM76 54C80 48 85 51 82 54H76Z" fill="#ffe4e6" />
          </g>
        ) : (
          /* Crisp white checkmark */
          <path
            d="M66.5 62.5L73 69L86 55"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Top red exclamation alert circle for suspicious items */}
        {isDanger && (
          <g style={{ filter: "drop-shadow(0 0 8px rgba(239,68,68,0.85))" }}>
            <circle cx="75" cy="24" r="13" fill="#ef4444" stroke="#fecaca" strokeWidth="2.4" />
            <path d="M75 17V25" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="75" cy="29.5" r="1.8" fill="#ffffff" />
          </g>
        )}
      </svg>
    </div>
  );
}

/** Tiny hooded scammer icon for the Scam choice button */
function MiniScamIcon() {
  return (
    <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" aria-hidden="true">
      <path d="M14 3C8 5 5 11 5 19L3 24H25L23 19C23 11 20 5 14 3Z" fill="#7c3aed" stroke="#e9d5ff" strokeWidth="1.4" />
      <path d="M14 8C10 9 8.5 13 8.5 17C8.5 20.5 11 22 14 22C17 22 19.5 20.5 19.5 17C19.5 13 18 9 14 8Z" fill="#090315" />
      <path d="M10.5 14.5L13.2 15.5L12.7 16.8L10.3 15.9Z" fill="#38f2ff" />
      <path d="M17.5 14.5L14.8 15.5L15.3 16.8L17.7 15.9Z" fill="#38f2ff" />
    </svg>
  );
}

const CHOICE_OPTIONS: {
  id: FinalCheckChoice;
  label: string;
  renderIcon: () => React.ReactNode;
}[] = [
  {
    id: "not_spam",
    label: "Not Spam",
    renderIcon: () => (
      <ShieldCheck className="h-7 w-7 shrink-0 fill-emerald-500 text-emerald-100 drop-shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
    ),
  },
  {
    id: "spam",
    label: "Spam",
    renderIcon: () => (
      <AlertTriangle className="h-7 w-7 shrink-0 fill-rose-500 text-rose-100 drop-shadow-[0_0_8px_rgba(244,63,94,0.7)]" />
    ),
  },
  {
    id: "scam",
    label: "Scam",
    renderIcon: () => <MiniScamIcon />,
  },
  {
    id: "not_scam",
    label: "Not Scam",
    renderIcon: () => (
      <Info className="h-7 w-7 shrink-0 fill-sky-500 text-white drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
    ),
  },
];

export function FinalCheckView({ questions, onBack, onComplete }: FinalCheckViewProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { choice: FinalCheckChoice; correct: boolean }>>({});
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const answer = answers[current.id];
  const isAnswered = Boolean(answer);

  function handleSelect(choice: FinalCheckChoice) {
    if (isAnswered) return;
    const validChoices = current.acceptable ?? [current.correct];
    const correct = validChoices.includes(choice);
    setAnswers((prev) => ({ ...prev, [current.id]: { choice, correct } }));
  }

  function handleNext() {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      return;
    }

    const correctCount = Object.values(answers).filter((a) => a.correct).length;
    const mistakeCount = questions.length - correctCount;
    const scorePct = Math.round((correctCount / questions.length) * 100);
    const xpEarned = correctCount * 30 + (scorePct >= 80 ? 100 : 0);
    onComplete(xpEarned, scorePct, correctCount, mistakeCount);
    setFinished(true);
  }

  function handleRestart() {
    setIndex(0);
    setAnswers({});
    setFinished(false);
  }

  const correctCount = Object.values(answers).filter((a) => a.correct).length;
  const finalPct = Math.round((correctCount / questions.length) * 100);
  const passed = finalPct >= 80;

  if (finished) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center py-6">
        <div className="profile-card-glow relative w-full p-8 text-center space-y-6">
          <div className="mx-auto flex justify-center">
            <TrophyArt className="h-28 w-28" unlocked={passed} />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-cyan-300">
              Final Check Results
            </div>
            <h1 className="mt-1 font-display text-4xl font-extrabold italic text-white">
              {passed ? "Exam Passed!" : "Almost There!"}
            </h1>
            <p className="mt-2 text-sm text-sky-100/85">
              You scored{" "}
              <strong className="tabular-nums text-white">
                {correctCount} / {questions.length}
              </strong>{" "}
              ({finalPct}%). {passed ? "Zero-Trap Master badge unlocked!" : "Reach 80% to earn the Zero-Trap Master badge."}
            </p>
          </div>

          <div className="flex items-center justify-center gap-8 rounded-xl border border-blue-400/25 bg-slate-950/60 px-6 py-4">
            <div>
              <div className="text-xs text-slate-400">XP Earned</div>
              <div className="font-display text-3xl font-bold tabular-nums text-amber-300">
                +{correctCount * 30 + (passed ? 100 : 0)} XP
              </div>
            </div>
            <div className="h-10 w-px bg-white/15" />
            <div>
              <div className="text-xs text-slate-400">Pass Target</div>
              <div className={`font-display text-3xl font-bold ${passed ? "text-emerald-300" : "text-amber-300"}`}>
                {passed ? "Cleared" : "80% Needed"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
            <button
              onClick={onBack}
              className="profile-cta-gold sl-btn-sheen rounded-xl px-6 py-2.5 font-display text-xl font-extrabold text-[#2b1502]"
            >
              Back to Missions
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <TrophyShieldBadge />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold italic tracking-wide text-white leading-none">
                Final Check
              </h1>
              <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3.5 w-4 -skew-x-[28deg] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
                <span className="h-3.5 w-3.5 -skew-x-[28deg] bg-cyan-400/75" />
                <span className="h-3.5 w-2.5 -skew-x-[28deg] bg-cyan-400/45" />
              </div>
            </div>
            <p className="mt-1 text-xs sm:text-sm italic text-sky-200/85">
              Show what you&apos;ve learned! Complete all {questions.length} challenges to prove your cybersecurity skills.
            </p>
          </div>
        </div>

        {/* Question X / 10 Counter Pill */}
        <div className="rounded-full border-2 border-cyan-300/80 bg-gradient-to-b from-[#0b2a58]/95 to-[#061838]/95 px-5 py-2 shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)] whitespace-nowrap">
          <span className="text-sm sm:text-base font-semibold text-white">Question </span>
          <span className="font-display text-2xl sm:text-[26px] italic font-extrabold text-cyan-300 tabular-nums mx-0.5 leading-none">
            {current.id}
          </span>
          <span className="text-sm sm:text-base font-semibold text-slate-300 tabular-nums">
            / {questions.length}
          </span>
        </div>
      </div>

      {/* Main Content: Mascot Left + Question Card Right */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left Mascot Column */}
        <aside className="hidden lg:flex lg:col-span-3 flex-col items-center justify-center relative">
          {/* Glowing circular radar ring behind mascot */}
          <div
            className="pointer-events-none absolute h-52 w-52 rounded-full border border-cyan-400/20"
            style={{
              boxShadow: "inset 0 0 40px rgba(56,189,248,0.12), 0 0 32px rgba(56,189,248,0.1)",
            }}
            aria-hidden="true"
          />

          {/* Floating ! bubble above mascot */}
          <div className="relative z-10 ml-24 -mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-cyan-300/85 bg-[#08244d]/95 font-display text-3xl font-extrabold text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.65)]">
            !
            <span
              className="absolute -bottom-2 left-3 h-3 w-3 rotate-45 border-b-2 border-r-2 border-cyan-300/85 bg-[#08244d]"
              aria-hidden="true"
            />
          </div>

          <ProfileMascot className="relative z-10 h-44 w-44" />

          {/* Tilted speech bubble below mascot */}
          <div className="relative z-10 -mt-2 -rotate-2 rounded-2xl border-2 border-cyan-300/85 bg-gradient-to-b from-[#0b2a58]/95 to-[#061838]/95 px-5 py-3 text-center shadow-[0_0_22px_-4px_rgba(34,211,238,0.7)]">
            <span
              className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-cyan-300/85 bg-[#0b2a58]"
              aria-hidden="true"
            />
            <p className="relative z-10 text-sm italic font-bold leading-tight text-white">
              {isAnswered ? (
                answer.correct ? (
                  <>
                    Sharp eye!
                    <br />
                    Keep it up!
                  </>
                ) : (
                  <>
                    Good try!
                    <br />
                    Check the clue.
                  </>
                )
              ) : (
                <>
                  Think carefully...
                  <br />
                  You&apos;ve got this!
                </>
              )}
            </p>
          </div>
        </aside>

        {/* Right Glowing Question Card */}
        <section className="profile-card-glow lg:col-span-9 p-6 sm:p-8 flex flex-col gap-6">
          {/* Scenario Icon + Quoted Message */}
          <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7">
            <ScenarioAlertArt icon={current.icon} />

            <div className="flex-1 text-center sm:text-left space-y-2.5">
              <div className="text-lg sm:text-xl font-bold text-white">
                {current.leadIn}
              </div>
              <p className="text-base sm:text-xl leading-snug text-sky-100/95 font-medium">
                {current.quote}
              </p>
              <p className="pt-1 text-base sm:text-lg font-bold text-white">
                {current.prompt}
              </p>
            </div>
          </div>

          {/* 2x2 Choice Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {CHOICE_OPTIONS.map((opt) => {
              const isChosen = answer?.choice === opt.id;
              const isValid = (current.acceptable ?? [current.correct]).includes(opt.id);

              let btnStyle =
                "border-cyan-400/55 bg-gradient-to-b from-[#0b2b5c]/80 to-[#061838]/90 text-white hover:border-cyan-200 hover:bg-[#113a78]/85 hover:shadow-[0_0_20px_-4px_rgba(56,189,248,0.65)]";

              if (isAnswered) {
                if (isValid) {
                  btnStyle =
                    "border-emerald-400 bg-emerald-950/65 text-emerald-100 shadow-[0_0_20px_-4px_rgba(16,185,129,0.65)]";
                } else if (isChosen) {
                  btnStyle =
                    "border-rose-400 bg-rose-950/65 text-rose-100 shadow-[0_0_20px_-4px_rgba(244,63,94,0.65)]";
                } else {
                  btnStyle =
                    "border-blue-500/20 bg-slate-950/40 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelect(opt.id)}
                  disabled={isAnswered}
                  className={`flex min-h-[60px] w-full items-center justify-center gap-3.5 rounded-xl border-2 px-5 py-3 text-base sm:text-lg font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:cursor-not-allowed ${btnStyle}`}
                >
                  {opt.renderIcon()}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Inline feedback after selecting an answer */}
          {isAnswered && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                answer.correct
                  ? "border-emerald-400/45 bg-emerald-950/45 text-emerald-100"
                  : "border-rose-400/45 bg-rose-950/45 text-rose-100"
              }`}
            >
              <strong className="mr-2 text-white">
                {answer.correct ? "Correct!" : "Not quite:"}
              </strong>
              {current.explanation}
            </div>
          )}
        </section>
      </div>

      {/* Bottom Bar: Back | 1..10 Progress Orbs | Next Question */}
      <footer className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          onClick={onBack}
          className="inline-flex h-11 items-center gap-1.5 rounded-xl border-2 border-cyan-400/65 bg-[#071d44]/85 px-5 text-sm sm:text-base font-bold text-cyan-100 transition hover:border-cyan-200 hover:bg-sky-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <ChevronLeft className="h-5 w-5" />
          <span>Back</span>
        </button>

        {/* Numbered 1 - 10 step indicators */}
        <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Question progress">
          {questions.map((q, idx) => {
            const qAns = answers[q.id];
            const isActive = idx === index;
            const dotCls = isActive
              ? "bg-gradient-to-b from-cyan-300 to-sky-500 border-cyan-100 text-[#04142c] shadow-[0_0_16px_rgba(34,211,238,0.9)] scale-110"
              : qAns
                ? qAns.correct
                  ? "bg-emerald-500/30 border-emerald-400 text-emerald-200"
                  : "bg-rose-500/30 border-rose-400 text-rose-200"
                : "bg-[#091c42]/85 border-blue-400/45 text-slate-300 hover:border-cyan-300/70";

            return (
              <button
                key={q.id}
                onClick={() => setIndex(idx)}
                aria-label={`Question ${q.id}`}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-display text-base font-extrabold tabular-nums transition ${dotCls}`}
              >
                {q.id}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleNext}
          disabled={!isAnswered}
          className="profile-cta-gold sl-btn-sheen inline-flex h-12 items-center gap-1.5 rounded-xl px-6 font-display text-xl font-extrabold tracking-wide text-[#2b1502] transition disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 whitespace-nowrap"
        >
          <span>{index + 1 < questions.length ? "Next Question" : "Finish Exam"}</span>
          <ChevronRight className="h-5 w-5 stroke-[2.8]" />
        </button>
      </footer>
    </div>
  );
}
