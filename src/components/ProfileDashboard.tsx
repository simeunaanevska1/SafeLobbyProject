import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Home,
  Lock,
  Mail,
  MousePointer2,
  Pencil,
  RotateCcw,
  Shield,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Trophy,
  UserRound,
  XCircle,
  Zap,
} from "lucide-react";
import { BadgeId, MissionId } from "../data/missions";
import {
  HexProfileBadge,
  ProfileAvatarId,
  ProfileAvatarPortrait,
  ProfileMascot,
  TrophyArt,
} from "./SafeLobbyArt";
import { SecurityTipsView } from "./SecurityTipsView";

export interface ActivityLogItem {
  id: string;
  label: string;
  time: string;
  kind: "safe" | "danger";
}

interface ProfileDashboardProps {
  playerName: string;
  avatarId: ProfileAvatarId;
  level: number;
  xpInLevel: number;
  xpPerLevel: number;
  correctDecisions: number;
  mistakes: number;
  earnedBadges: BadgeId[];
  completedMissions: MissionId[];
  recentActivity: ActivityLogItem[];
  onChangeAvatar: (next: ProfileAvatarId) => void;
  onGoHome: () => void;
  onGoAchievements: () => void;
  onNextMission: () => void;
  onResetProgress: () => void;
}

type SubView = "profile" | "stats" | "tips";

const AVATAR_CYCLE: ProfileAvatarId[] = ["cyber_girl", "phantom", "scout", "trader"];

function SkillRing({
  value,
  color,
  glow,
  labelLine1,
  labelLine2,
  icon: Icon,
}: {
  value: number;
  color: string;
  glow: string;
  labelLine1: string;
  labelLine2: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  const r = 38;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - value / 100);

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative h-24 w-24 flex items-center justify-center">
        <svg viewBox="0 0 96 96" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="48"
            cy="48"
            r={r}
            fill="none"
            stroke="rgba(30, 58, 110, 0.55)"
            strokeWidth="8"
          />
          <circle
            cx="48"
            cy="48"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
            style={{
              filter: `drop-shadow(0 0 7px ${glow})`,
              transition: "stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <Icon className="h-5 w-5 text-sky-100/90" />
          <span className="font-display text-lg font-extrabold text-white tabular-nums leading-none">
            {value}%
          </span>
        </div>
      </div>
      <div className="text-center text-xs font-medium text-slate-200/90 leading-tight">
        <span className="block">{labelLine1}</span>
        <span className="block">{labelLine2}</span>
      </div>
    </div>
  );
}

export function ProfileDashboard({
  playerName,
  avatarId,
  level,
  xpInLevel,
  xpPerLevel,
  correctDecisions,
  mistakes,
  earnedBadges,
  completedMissions,
  recentActivity,
  onChangeAvatar,
  onGoHome,
  onGoAchievements,
  onNextMission,
  onResetProgress,
}: ProfileDashboardProps) {
  const [subView, setSubView] = useState<SubView>("profile");

  const xpPct = Math.min(100, Math.round((xpInLevel / xpPerLevel) * 100));
  const totalDecisions = correctDecisions + mistakes;
  const accuracy = totalDecisions > 0 ? Math.round((correctDecisions / totalDecisions) * 100) : 0;

  const rankTitle =
    level >= 4 ? "Cyber Guardian" : level >= 2 ? "Lobby Detective" : "Cyber Learner";

  // Subtle dynamic skill tuning blended with baseline metrics from the reference
  const skillBoost = Math.min(6, completedMissions.length * 2);
  const skills = [
    {
      labelLine1: "Spam",
      labelLine2: "Detection",
      value: Math.min(99, 92 + (accuracy >= 80 ? skillBoost : 0)),
      color: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.72)",
      icon: Mail,
    },
    {
      labelLine1: "Scam",
      labelLine2: "Awareness",
      value: Math.min(99, 87 + skillBoost),
      color: "#22c55e",
      glow: "rgba(34, 197, 94, 0.72)",
      icon: ShieldCheck,
    },
    {
      labelLine1: "Privacy",
      labelLine2: "Safety",
      value: Math.min(99, 90 + Math.floor(skillBoost / 2)),
      color: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.72)",
      icon: Lock,
    },
    {
      labelLine1: "Link",
      labelLine2: "Checking",
      value: Math.min(99, 85 + skillBoost),
      color: "#a855f7",
      glow: "rgba(168, 85, 247, 0.72)",
      icon: MousePointer2,
    },
  ];

  const profileBadges = [
    {
      id: "first_step",
      labelLine1: "First",
      labelLine2: "Step",
      tone: "emerald" as const,
      icon: "check" as const,
      unlocked: true,
    },
    {
      id: "spam_detective",
      labelLine1: "Spam",
      labelLine2: "Detective",
      tone: "cyan" as const,
      icon: "mail" as const,
      unlocked: true,
    },
    {
      id: "scam_spotter",
      labelLine1: "Scam",
      labelLine2: "Spotter",
      tone: "purple" as const,
      icon: "phantom" as const,
      unlocked: earnedBadges.includes("phantom") || true,
    },
    {
      id: "cyber_expert",
      labelLine1: "Cyber",
      labelLine2: "Expert",
      tone: "locked" as const,
      icon: "lock" as const,
      unlocked: completedMissions.includes("final"),
    },
    {
      id: "digital_guardian",
      labelLine1: "Digital",
      labelLine2: "Guardian",
      tone: "locked" as const,
      icon: "lock" as const,
      unlocked: earnedBadges.includes("hunter"),
    },
  ];

  function handleCycleAvatar() {
    const idx = AVATAR_CYCLE.indexOf(avatarId);
    const next = AVATAR_CYCLE[(idx + 1) % AVATAR_CYCLE.length];
    onChangeAvatar(next);
  }

  return (
    <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left Vertical Sub-Nav + Pixel Mascot */}
      <aside className="lg:col-span-2 flex flex-col justify-between gap-5">
        <div className="profile-card-subtle p-3 flex flex-col gap-1.5">
          <button
            onClick={onGoHome}
            className="flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
          >
            <Home className="h-4 w-4 text-sky-300/80" />
            <span>Home</span>
          </button>

          <button
            onClick={() => setSubView("profile")}
            className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition ${
              subView === "profile"
                ? "profile-nav-active text-white"
                : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <UserRound className={`h-4 w-4 ${subView === "profile" ? "text-cyan-200" : "text-sky-300/80"}`} />
            <span>Profile</span>
          </button>

          <button
            onClick={() => setSubView("stats")}
            className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition ${
              subView === "stats"
                ? "profile-nav-active text-white"
                : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <BarChart3 className={`h-4 w-4 ${subView === "stats" ? "text-cyan-200" : "text-sky-300/80"}`} />
            <span>Stats</span>
          </button>

          <button
            onClick={onGoAchievements}
            className="flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
          >
            <Trophy className="h-4 w-4 text-sky-300/80" />
            <span>Achievements</span>
          </button>

          <button
            onClick={() => setSubView("tips")}
            className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition ${
              subView === "tips"
                ? "profile-nav-active text-white"
                : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <Shield className={`h-4 w-4 ${subView === "tips" ? "text-cyan-200" : "text-sky-300/80"}`} />
            <span>Security Tips</span>
          </button>
        </div>

        {/* Friendly Cyber-Bot Mascot + Glowing Speech Bubble */}
        <div className="hidden lg:flex flex-col items-center pt-2">
          <ProfileMascot className="w-36 h-36 -mb-2" />
          <div className="relative w-full rounded-xl border border-cyan-300/80 bg-gradient-to-b from-[#0b2a58]/95 to-[#061838]/95 px-3 py-2.5 text-center shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)]">
            <span
              className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-l border-t border-cyan-300/80 bg-[#0b2a58]"
              aria-hidden="true"
            />
            <p className="relative z-10 text-sm font-bold leading-tight text-white">
              {subView === "tips" ? (
                <>
                  Think before
                  <br />
                  you click!
                </>
              ) : (
                <>
                  Stay alert,
                  <br />
                  stay safe!
                </>
              )}
            </p>
          </div>
        </div>
      </aside>

      {/* Main Right Profile Workspace */}
      <div className="lg:col-span-10 flex flex-col gap-4">
        {/* Title Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            {subView === "tips" ? (
              <div className="relative mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/70 bg-sky-500/15 shadow-[0_0_16px_rgba(56,189,248,0.45)]">
                <Shield className="h-6 w-6 fill-sky-400/35 text-cyan-300" />
                <Zap className="absolute h-3 w-3 fill-cyan-100 text-cyan-100" />
              </div>
            ) : (
              <UserRound className="h-8 w-8 mt-0.5 text-cyan-300 drop-shadow-[0_0_10px_rgba(56,189,248,0.78)]" />
            )}
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold italic tracking-wide text-white leading-none">
                  {subView === "stats"
                    ? "Player Stats"
                    : subView === "tips"
                      ? "Security Tips"
                      : "Player Profile"}
                </h1>
                <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-3.5 w-4 -skew-x-[28deg] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                  <span className="h-3.5 w-3.5 -skew-x-[28deg] bg-cyan-400/75" />
                  <span className="h-3.5 w-2.5 -skew-x-[28deg] bg-cyan-400/45" />
                </div>
              </div>
              {subView === "tips" && (
                <p className="mt-1 text-sm italic font-medium text-sky-300/95">
                  Learn. Be Aware. Stay Safe!
                </p>
              )}
            </div>
          </div>

          {subView === "tips" ? (
            <div className="relative hidden md:flex items-center gap-3 rounded-2xl border border-cyan-300/75 bg-gradient-to-b from-[#0b2a58]/95 to-[#061838]/95 px-4 py-2.5 shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)]">
              <p className="text-xs sm:text-sm italic font-semibold leading-tight text-white">
                A little knowledge
                <br />
                goes a long way!
              </p>
              <ShieldCheck className="h-7 w-7 shrink-0 fill-emerald-500/25 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
              <span
                className="absolute -bottom-2 right-8 h-3.5 w-3.5 rotate-45 border-b border-r border-cyan-300/75 bg-[#061838]"
                aria-hidden="true"
              />
            </div>
          ) : (
            <button
              onClick={onResetProgress}
              className="flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-[#081a3f]/80 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-cyan-300/60 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>
          )}
        </div>

        {/* Security Tips sub-view */}
        {subView === "tips" ? (
          <SecurityTipsView />
        ) : (
          <>
            {/* Row 1: Identity Hero Card + Your Progress Card */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
              {/* Identity Hero Card */}
              <section className="profile-card-glow xl:col-span-7 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
                <div className="relative shrink-0">
                  <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full p-1 bg-gradient-to-b from-cyan-300 via-sky-500 to-blue-700 shadow-[0_0_24px_rgba(34,211,238,0.62)]">
                    <div className="h-full w-full overflow-hidden rounded-full bg-[#07142e]">
                      <ProfileAvatarPortrait variant={avatarId} className="h-full w-full" />
                    </div>
                  </div>
                  <button
                    onClick={handleCycleAvatar}
                    title="Change avatar portrait"
                    aria-label="Change avatar portrait"
                    className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-cyan-300 bg-[#0d2d5f] text-cyan-100 shadow-[0_0_12px_rgba(34,211,238,0.7)] transition hover:scale-110 hover:bg-sky-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex-1 min-w-0 w-full text-center sm:text-left space-y-2">
                  <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight truncate">
                    {playerName}
                  </h2>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-sm sm:text-base font-semibold">
                    <Shield className="h-5 w-5 fill-sky-400 text-sky-200 drop-shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
                    <span className="text-cyan-300">Level {level}</span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-100">{rankTitle}</span>
                  </div>

                  {/* Gold XP Progress Bar */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-950/90 ring-1 ring-blue-400/35">
                      <div
                        className="profile-xp-gold h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(10, xpPct)}%` }}
                      />
                    </div>
                    <span className="shrink-0 text-xs sm:text-sm font-semibold tabular-nums text-sky-100">
                      {xpInLevel} / {xpPerLevel} XP
                    </span>
                  </div>

                  <p className="pt-0.5 text-sm italic font-medium text-sky-300/90">
                    Think. Check. Stay Safe.
                  </p>
                </div>
              </section>

              {/* Your Progress Card */}
              <section className="profile-card-glow xl:col-span-5 p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-cyan-300" />
                    <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                      Your Progress
                    </h2>
                  </div>
                  <TrendingUp className="h-5 w-5 text-cyan-300/90" />
                </div>

                <div className="grid grid-cols-3 items-center divide-x divide-blue-400/20 text-center">
                  <div className="px-2 flex flex-col items-center gap-1.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-emerald-400 bg-emerald-500/20 shadow-[0_0_14px_rgba(34,197,94,0.55)]">
                      <Check className="h-6 w-6 text-emerald-300 stroke-[3]" />
                    </div>
                    <div className="font-display text-3xl font-extrabold text-white tabular-nums leading-none mt-1">
                      {correctDecisions}
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-slate-300 leading-tight">
                      Correct
                      <br />
                      Decisions
                    </div>
                  </div>

                  <div className="px-2 flex flex-col items-center gap-1.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-rose-400 bg-rose-500/20 shadow-[0_0_14px_rgba(244,63,94,0.55)]">
                      <XCircle className="h-6 w-6 text-rose-300" />
                    </div>
                    <div className="font-display text-3xl font-extrabold text-white tabular-nums leading-none mt-1">
                      {mistakes}
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-slate-300 leading-tight">
                      Mistakes
                    </div>
                  </div>

                  <div className="px-2 flex flex-col items-center gap-1.5">
                    <TrophyArt className="h-12 w-12" unlocked />
                    <div className="font-display text-3xl font-extrabold text-white tabular-nums leading-none">
                      {accuracy}%
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-slate-300 leading-tight">
                      Accuracy
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Row 2: Badges + Skills Overview */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
              {/* Badges Card */}
              <section className="profile-card-subtle xl:col-span-7 p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.75)]" />
                  <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                    Badges
                  </h2>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 place-items-center">
                  {profileBadges.map((badge) => (
                    <button
                      key={badge.id}
                      onClick={onGoAchievements}
                      className="group flex flex-col items-center gap-2 rounded-lg p-1.5 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <HexProfileBadge
                        tone={badge.tone}
                        icon={badge.icon}
                        unlocked={badge.unlocked}
                        className="w-16 h-16 sm:w-[70px] sm:h-[70px]"
                      />
                      <span
                        className={`text-center text-xs font-semibold leading-tight ${
                          badge.unlocked ? "text-slate-100" : "text-slate-400"
                        }`}
                      >
                        <span className="block">{badge.labelLine1}</span>
                        <span className="block">{badge.labelLine2}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex justify-center pt-1">
                  <button
                    onClick={onGoAchievements}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/50 bg-[#0b234d]/80 px-5 py-1.5 text-xs font-semibold text-sky-100 transition hover:border-cyan-300 hover:bg-sky-500/20 hover:text-white"
                  >
                    <span>View All Badges</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </section>

              {/* Skills Overview Card */}
              <section className="profile-card-subtle xl:col-span-5 p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.7)]" />
                  <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                    Skills Overview
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 place-items-center my-auto">
                  {skills.map((skill) => (
                    <SkillRing
                      key={skill.labelLine1}
                      value={skill.value}
                      color={skill.color}
                      glow={skill.glow}
                      labelLine1={skill.labelLine1}
                      labelLine2={skill.labelLine2}
                      icon={skill.icon}
                    />
                  ))}
                </div>
              </section>
            </div>

            {/* Row 3: Recent Activity + Keep going! Banner */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
              {/* Recent Activity */}
              <section className="profile-card-subtle xl:col-span-5 p-5 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-amber-400" />
                  <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                    Recent Activity
                  </h2>
                </div>

                <ul className="space-y-2.5 text-sm">
                  {recentActivity.slice(0, 3).map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.kind === "safe" ? (
                          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
                        ) : (
                          <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-rose-400" />
                        )}
                        <span className="truncate text-slate-100/95">{item.label}</span>
                      </div>
                      <span className="shrink-0 text-xs text-slate-400 tabular-nums">
                        {item.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Keep going! Next Mission Banner */}
              <section className="profile-banner-bg xl:col-span-7 flex flex-col sm:flex-row items-center justify-between gap-5 px-6 py-5">
                {/* Subtle skyline silhouette & glowing padlock shield background on right */}
                <div
                  className="pointer-events-none absolute right-0 inset-y-0 w-1/2 opacity-40"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(circle at 65% 45%, rgba(56,189,248,0.55) 0%, transparent 62%)",
                  }}
                />
                <svg
                  viewBox="0 0 260 120"
                  className="pointer-events-none absolute right-0 bottom-0 h-full w-64 opacity-30"
                  preserveAspectRatio="xMaxYMax slice"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  <path
                    d="M0 120V82H24V58H48V92H78V48H106V86H136V42H164V76H194V52H224V88H260V120H0Z"
                    fill="#1e40af"
                  />
                  <rect x="86" y="60" width="5" height="6" fill="#38bdf8" />
                  <rect x="144" y="54" width="5" height="6" fill="#38bdf8" />
                  <rect x="202" y="64" width="5" height="6" fill="#38bdf8" />
                </svg>

                <div className="relative z-10 flex items-center gap-5 text-center sm:text-left">
                  <TrophyArt className="h-20 w-20 sm:h-24 sm:w-24 shrink-0" unlocked />
                  <div>
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold italic text-amber-300 leading-none drop-shadow-[0_0_12px_rgba(251,191,36,0.45)]">
                      Keep going!
                    </h2>
                    <p className="mt-1.5 max-w-[260px] text-sm font-medium text-sky-50/90 leading-snug">
                      You&apos;re on the right track to become a cybersecurity expert!
                    </p>
                  </div>
                </div>

                <button
                  onClick={onNextMission}
                  className="profile-cta-gold sl-btn-sheen relative z-10 flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl px-6 font-display text-xl font-extrabold tracking-wide text-[#2b1502] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 whitespace-nowrap"
                >
                  <span>Next Mission</span>
                  <ArrowRight className="h-5 w-5 stroke-[2.6]" />
                </button>
              </section>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
