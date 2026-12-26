import React, { useEffect, useState } from "react";
import {
  Gamepad2,
  Trophy,
  User,
  Zap,
  ChevronRight,
  Lock,
  CheckCircle2,
  GitBranch,
} from "lucide-react";
import {
  BADGES,
  BadgeId,
  CATEGORIES,
  CategoryId,
  MISSIONS,
  MissionDef,
  MissionId,
  INSPECTION_CASES,
  FINAL_CHECK_QUESTIONS,
} from "../data/missions";
import {
  BadgeCrest,
  CategoryHexIcon,
  CitySkyline,
  ClipboardArt,
  HoodedPhantomArt,
  ProfileAvatarId,
  SafeLobbyLogo,
  TrophyArt,
  XpStarIcon,
} from "./SafeLobbyArt";
import { InspectionLobby } from "./InspectionLobby";
import { StartScreen } from "./StartScreen";
import { ActivityLogItem, ProfileDashboard } from "./ProfileDashboard";
import { FinalCheckView } from "./FinalCheckView";
import { RoadmapView } from "./RoadmapView";
import { DEFAULT_ROADMAP_STATS, ROADMAP_NODES, RoadmapNodeStat } from "../data/roadmap";

type NavTab = "missions" | "roadmap" | "achievements" | "profile";
type ScreenMode = "start" | "hub";

interface ProgressState {
  xp: number;
  completed: MissionId[];
  earnedBadges: BadgeId[];
  bestScores: Partial<Record<MissionId, number>>;
  avatarId: ProfileAvatarId;
  correctDecisions: number;
  mistakes: number;
  recentActivity: ActivityLogItem[];
  roadmapStats: Record<string, RoadmapNodeStat>;
}

const PLAYER_NAME = "AnonymousWinner";
const STORAGE_KEY = "safelobby_progress_v1";

const DEFAULT_ACTIVITY: ActivityLogItem[] = [
  { id: "act-1", label: "Marked a message as Not Scam", time: "2 min ago", kind: "safe" },
  { id: "act-2", label: "Identified a phishing link", time: "5 min ago", kind: "danger" },
  { id: "act-3", label: "Marked a message as Not Spam", time: "8 min ago", kind: "safe" },
];

const DEFAULT_PROGRESS: ProgressState = {
  xp: 120,
  completed: [],
  earnedBadges: ["shield", "crown"],
  bestScores: {},
  avatarId: "cyber_girl",
  correctDecisions: 12,
  mistakes: 3,
  recentActivity: DEFAULT_ACTIVITY,
  roadmapStats: DEFAULT_ROADMAP_STATS,
};

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "missions", label: "Missions", icon: Gamepad2 },
  { id: "roadmap", label: "Roadmap", icon: GitBranch },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "profile", label: "Profile", icon: User },
];

export default function MissionSelect() {
  const [screen, setScreen] = useState<ScreenMode>("start");
  const [tab, setTab] = useState<NavTab>("missions");
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        return {
          xp: typeof parsed.xp === "number" ? parsed.xp : DEFAULT_PROGRESS.xp,
          completed: Array.isArray(parsed.completed) ? parsed.completed : [],
          earnedBadges: Array.isArray(parsed.earnedBadges)
            ? parsed.earnedBadges
            : DEFAULT_PROGRESS.earnedBadges,
          bestScores: parsed.bestScores ?? {},
          avatarId: parsed.avatarId ?? DEFAULT_PROGRESS.avatarId,
          correctDecisions:
            typeof parsed.correctDecisions === "number"
              ? parsed.correctDecisions
              : DEFAULT_PROGRESS.correctDecisions,
          mistakes:
            typeof parsed.mistakes === "number"
              ? parsed.mistakes
              : DEFAULT_PROGRESS.mistakes,
          recentActivity:
            Array.isArray(parsed.recentActivity) && parsed.recentActivity.length > 0
              ? parsed.recentActivity
              : DEFAULT_ACTIVITY,
          roadmapStats: parsed.roadmapStats ?? DEFAULT_ROADMAP_STATS,
        };
      }
    } catch {
      // Fallback cleanly to defaults
    }
    return DEFAULT_PROGRESS;
  });

  const [activeMission, setActiveMission] = useState<MissionDef | null>(null);
  const [lockedNotice, setLockedNotice] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [highlightedBadge, setHighlightedBadge] = useState<BadgeId | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  const xpPerLevel = 500;
  const level = Math.floor(progress.xp / xpPerLevel) + 1;
  const xpInLevel = progress.xp % xpPerLevel;
  const xpPct = Math.min(100, Math.round((xpInLevel / xpPerLevel) * 100));

  const isFinalUnlocked = true;

  function handleStartMission(mission: MissionDef) {
    setLockedNotice(false);
    setActiveMission(mission);
  }

  function handleCompleteMission(
    missionId: MissionId,
    xpEarned: number,
    scorePct: number,
    correctCount = 0,
    mistakeCount = 0
  ) {
    const missionLabel =
      MISSIONS.find((m) => m.id === missionId)?.title ?? "Mission";
    setProgress((prev) => {
      const completed = prev.completed.includes(missionId)
        ? prev.completed
        : [...prev.completed, missionId];
      const earnedBadges = new Set(prev.earnedBadges);
      if (missionId === "adaptive") {
        earnedBadges.add("phantom");
      }
      if (missionId === "final" && scorePct >= 80) {
        earnedBadges.add("hunter");
      }
      const newEntry: ActivityLogItem = {
        id: `act-${Date.now()}`,
        label: `Completed ${missionLabel} (${scorePct}%)`,
        time: "Just now",
        kind: scorePct >= 66 ? "safe" : "danger",
      };
      return {
        ...prev,
        xp: prev.xp + xpEarned,
        completed,
        earnedBadges: Array.from(earnedBadges),
        bestScores: {
          ...prev.bestScores,
          [missionId]: Math.max(prev.bestScores[missionId] ?? 0, scorePct),
        },
        correctDecisions: prev.correctDecisions + correctCount,
        mistakes: prev.mistakes + mistakeCount,
        recentActivity: [newEntry, ...prev.recentActivity].slice(0, 5),
      };
    });
  }

  function handleResetProgress() {
    setProgress(DEFAULT_PROGRESS);
    setHighlightedBadge(null);
    setSelectedCategory(null);
  }

  function handleNextMission() {
    const next =
      MISSIONS.find((m) => !progress.completed.includes(m.id) && (m.id !== "final" || isFinalUnlocked)) ??
      MISSIONS.find((m) => m.id === "adaptive") ??
      MISSIONS[0];
    setTab("missions");
    setActiveMission(next);
  }

  function handleRoadmapNodeResult(nodeId: string, correct: boolean, xpEarned: number) {
    const nodeTitle = ROADMAP_NODES.find((n) => n.id === nodeId)?.title ?? "Scenario";
    setProgress((prev) => {
      const cur = prev.roadmapStats[nodeId] ?? { mastered: false, misses: 0, replays: 0 };
      const updatedStat: RoadmapNodeStat = {
        mastered: correct ? true : cur.mastered,
        misses: correct ? cur.misses : cur.misses + 1,
        replays: cur.replays + 1,
      };
      const newEntry: ActivityLogItem = {
        id: `act-${Date.now()}`,
        label: correct ? `Mastered replay: ${nodeTitle}` : `Reviewed replay: ${nodeTitle}`,
        time: "Just now",
        kind: correct ? "safe" : "danger",
      };
      return {
        ...prev,
        xp: prev.xp + xpEarned,
        correctDecisions: prev.correctDecisions + (correct ? 1 : 0),
        mistakes: prev.mistakes + (correct ? 0 : 1),
        recentActivity: [newEntry, ...prev.recentActivity].slice(0, 5),
        roadmapStats: {
          ...prev.roadmapStats,
          [nodeId]: updatedStat,
        },
      };
    });
  }

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory) ?? null;

  if (screen === "start") {
    return (
      <StartScreen
        level={level}
        xpInLevel={xpInLevel}
        xpPerLevel={xpPerLevel}
        completedCount={progress.completed.length}
        totalMissions={MISSIONS.length}
        onPlay={() => {
          setTab("missions");
          setActiveMission(null);
          setScreen("hub");
        }}
        onQuickStartAdaptive={() => {
          const adaptive = MISSIONS.find((m) => m.id === "adaptive") ?? MISSIONS[0];
          setTab("missions");
          setActiveMission(adaptive);
          setScreen("hub");
        }}
      />
    );
  }

  return (
    <div className="safelobby-shell min-h-screen w-full text-slate-100 flex flex-col">
      {/* Subtle ambient glow sparks matching reference depth */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <span className="absolute left-[18%] top-[24%] h-1.5 w-1.5 rounded-full bg-cyan-300/60 blur-[1px]" />
        <span className="absolute left-[46%] top-[18%] h-2 w-2 rounded-full bg-cyan-200/75 blur-[2px]" />
        <span className="absolute left-[74%] top-[36%] h-1.5 w-1.5 rounded-full bg-purple-300/55 blur-[1px]" />
        <span className="absolute left-[62%] top-[78%] h-1.5 w-1.5 rounded-full bg-sky-300/45 blur-[1px]" />
        <span className="absolute left-[8%] top-[68%] h-1.5 w-1.5 rounded-full bg-blue-300/50 blur-[1px]" />
      </div>

      {/* ===== Top Navigation Bar ===== */}
      <header className="sl-header-frame relative z-20 border-b border-blue-400/35">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark (click to return to Start Screen) */}
          <button
            onClick={() => {
              setActiveMission(null);
              setTab("missions");
              setScreen("start");
            }}
            title="Back to Start Screen"
            className="flex items-center gap-2.5 py-2.5 text-left whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          >
            <SafeLobbyLogo className="w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-sans text-2xl sm:text-[26px] font-bold tracking-tight text-white">
              Safe<span className="text-sky-100 font-semibold">Lobby</span>
            </span>
          </button>

          {/* Zone 2: Navigation Tabs */}
          <nav className="flex items-end self-stretch gap-1 sm:gap-3 lg:gap-6" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = !activeMission ? tab === item.id : item.id === "missions";
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMission(null);
                    setTab(item.id);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2 px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 rounded-t-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? "sl-nav-active text-white"
                      : "text-slate-300/90 hover:text-white hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      active
                        ? "text-cyan-100 drop-shadow-[0_0_8px_rgba(125,249,255,0.85)]"
                        : "text-slate-300/80"
                    }`}
                  />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Player Level & XP Frame */}
          <div className="flex items-center gap-3 rounded-xl border border-blue-400/35 bg-[#071636]/90 px-3 sm:px-4 py-1.5 sm:py-2 my-1.5 shrink-0 shadow-[inset_0_1px_0_rgba(125,211,252,0.22),0_0_18px_-8px_rgba(56,189,248,0.5)] min-w-[168px] sm:min-w-[215px]">
            <div className="relative flex flex-col items-center shrink-0">
              <XpStarIcon className="w-9 h-9 sm:w-10 sm:h-10" />
              <span className="-mt-1 text-[10px] font-bold tabular-nums text-amber-200/90 leading-none">
                {level}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-amber-50 leading-tight whitespace-nowrap">
                Level {level}
              </div>
              <div className="text-xs font-medium text-sky-100/85 tabular-nums leading-tight mt-0.5 whitespace-nowrap">
                {xpInLevel} / {xpPerLevel} XP
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-950/90 ring-1 ring-blue-400/30">
                <div
                  className="sl-xp-bar-fill h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(8, xpPct)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== Main Content ===== */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 sm:px-6 lg:px-8 pt-5 pb-8">
        {activeMission ? (
          activeMission.id === "final" ? (
            <FinalCheckView
              questions={FINAL_CHECK_QUESTIONS}
              onBack={() => setActiveMission(null)}
              onComplete={(xpEarned, scorePct, correctCount, mistakeCount) =>
                handleCompleteMission("final", xpEarned, scorePct, correctCount, mistakeCount)
              }
            />
          ) : (
            <InspectionLobby
              mission={activeMission}
              cases={INSPECTION_CASES[activeMission.id]}
              onExit={() => setActiveMission(null)}
              onComplete={handleCompleteMission}
            />
          )
        ) : (
        <>
        {tab === "missions" && (
          <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Left/Center: Mission Selection Arena */}
            <section className="lg:col-span-9 xl:col-span-10 flex flex-col">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
                <h1 className="font-display text-3xl sm:text-[38px] font-bold tracking-tight text-white leading-none">
                  Choose Your Mission
                </h1>

                {lockedNotice && (
                  <p className="text-sm font-medium text-amber-200 transition-opacity">
                    Complete Initial Assessment or Adaptive Mission to unlock Final Check.
                  </p>
                )}
                {!lockedNotice && activeCategoryObj && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-xs font-medium text-cyan-200/90 hover:text-white transition"
                  >
                    {activeCategoryObj.label}: {activeCategoryObj.description}{" "}
                    <span className="underline ml-1">Dismiss</span>
                  </button>
                )}
              </div>

              <div className="grid flex-1 grid-cols-1 md:grid-cols-3 gap-5 xl:gap-6 items-stretch">
                {MISSIONS.map((m) => {
                  const isAdaptive = m.id === "adaptive";
                  const isInitial = m.id === "initial";
                  const isFinal = m.id === "final";
                  const isLocked = isFinal && !isFinalUnlocked;
                  const isCompleted = progress.completed.includes(m.id);

                  const cardVariantClass = isAdaptive
                    ? "mission-card-purple md:-my-2 z-10"
                    : isInitial
                      ? "mission-card-blue"
                      : isLocked
                        ? "mission-card-locked"
                        : "mission-card-gold";

                  const cornerColor = isAdaptive
                    ? "text-fuchsia-200"
                    : isInitial
                      ? "text-sky-300"
                      : isLocked
                        ? "text-blue-400/55"
                        : "text-amber-300";

                  return (
                    <article
                      key={m.id}
                      className={`mission-card flex flex-col justify-between px-5 sm:px-6 pt-5 pb-6 ${cardVariantClass}`}
                    >
                      {/* Corner light glint ticks */}
                      <span className={`corner-spark corner-spark-tl ${cornerColor}`} aria-hidden="true" />
                      <span className={`corner-spark corner-spark-tr ${cornerColor}`} aria-hidden="true" />
                      <span className={`corner-spark corner-spark-bl ${cornerColor}`} aria-hidden="true" />
                      <span className={`corner-spark corner-spark-br ${cornerColor}`} aria-hidden="true" />

                      {/* Cityscape background texture */}
                      <CitySkyline
                        tone={isAdaptive ? "purple" : isInitial ? "blue" : isLocked ? "slate" : "gold"}
                      />

                      {/* Floating Recommended tag on Adaptive card */}
                      {m.recommended && (
                        <span className="recommended-tag absolute -top-3.5 right-4 z-20 rounded-md px-3.5 py-1 text-sm font-bold text-[#2b1502] tracking-tight whitespace-nowrap">
                          Recommended
                        </span>
                      )}

                      {/* Completed indicator check */}
                      {isCompleted && (
                        <span
                          className="absolute top-3.5 right-4 z-20 flex items-center gap-1 text-xs font-semibold text-emerald-300"
                          title="Mission completed"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          <span className="tabular-nums">{progress.bestScores[m.id] ?? 100}%</span>
                        </span>
                      )}

                      {/* Top text stack */}
                      <div className="relative z-10 flex flex-col items-center text-center">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-2xl font-extrabold text-[#04142c] ${
                            isLocked ? "step-orb-muted" : "step-orb"
                          }`}
                        >
                          {m.step}
                        </div>

                        <h2
                          className={`mt-4 font-display text-2xl sm:text-[28px] font-bold tracking-wide uppercase leading-tight ${
                            isLocked ? "text-slate-100/90" : "text-white"
                          }`}
                        >
                          {m.title}
                        </h2>

                        <p
                          className={`mt-2 max-w-[230px] whitespace-pre-line text-sm sm:text-[15px] leading-snug min-h-[44px] ${
                            isAdaptive
                              ? "text-purple-100/90"
                              : isLocked
                                ? "text-slate-300/75"
                                : "text-sky-100/85"
                          }`}
                        >
                          {m.subtitle}
                        </p>
                      </div>

                      {/* Center artwork slot */}
                      <div className="relative z-10 my-4 flex min-h-[168px] sm:min-h-[192px] items-center justify-center">
                        {isInitial && <ClipboardArt className="w-36 h-36 sm:w-40 sm:h-40" />}
                        {isAdaptive && <HoodedPhantomArt className="w-44 h-44 sm:w-48 sm:h-48" />}
                        {isFinal && (
                          <TrophyArt className="w-32 h-32 sm:w-36 sm:h-36" unlocked={!isLocked} />
                        )}
                      </div>

                      {/* Bottom meta + action CTA */}
                      <div className="relative z-10 flex flex-col items-center text-center gap-3.5 mt-auto">
                        <div className="min-h-[42px] flex flex-col justify-center">
                          <div
                            className={`text-base sm:text-[17px] font-bold leading-snug ${
                              isLocked ? "text-slate-100/85" : "text-white"
                            }`}
                          >
                            {m.meta}
                          </div>
                          {m.subMeta && (
                            <div className="text-xs sm:text-sm text-slate-300/70 leading-tight mt-0.5">
                              {m.subMeta}
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => handleStartMission(m)}
                          aria-disabled={isLocked}
                          className={`flex h-12 w-full items-center justify-center gap-2 rounded-lg text-base sm:text-[17px] font-bold tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                            isLocked
                              ? "border border-slate-500/40 bg-slate-800/45 text-slate-400/90 hover:border-slate-400/60 hover:text-slate-300"
                              : isAdaptive
                                ? "sl-btn-purple sl-btn-sheen text-white"
                                : isInitial
                                  ? "sl-btn-blue sl-btn-sheen text-cyan-200 hover:text-white"
                                  : "sl-btn-gold sl-btn-sheen text-slate-950"
                          }`}
                        >
                          {isLocked ? (
                            <>
                              <Lock className="h-4 w-4 text-amber-300/80" />
                              <span>Locked</span>
                            </>
                          ) : (
                            <>
                              <Zap
                                className={`h-4 w-4 ${
                                  isAdaptive
                                    ? "fill-white text-white"
                                    : isInitial
                                      ? "fill-cyan-300 text-cyan-300"
                                      : "fill-slate-950 text-slate-950"
                                }`}
                              />
                              <span>{isCompleted ? "Replay" : m.cta}</span>
                              <ChevronRight className="h-4 w-4 -ml-0.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Right Sidebar: Your Badges + Categories */}
            <aside className="lg:col-span-3 xl:col-span-2 flex flex-col gap-5 justify-between lg:pt-[52px]">
              {/* Panel 1: Your Badges */}
              <div className="tech-panel p-4 sm:p-5">
                <h3 className="font-display text-xl font-bold tracking-wide text-white text-center mb-4">
                  Your Badges
                </h3>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 place-items-center">
                  {BADGES.map((badge) => {
                    const earned = progress.earnedBadges.includes(badge.id);
                    return (
                      <button
                        key={badge.id}
                        onClick={() => {
                          setHighlightedBadge(badge.id);
                          setTab("achievements");
                        }}
                        title={`${badge.name} — ${earned ? "Unlocked" : badge.requirement}`}
                        className="group relative flex items-center justify-center rounded-lg p-1 transition-transform duration-150 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <BadgeCrest
                          variant={badge.id}
                          earned={earned}
                          className="w-14 h-14 xl:w-[58px] xl:h-[58px]"
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="tech-panel-glow-bar" aria-hidden="true" />
              </div>

              {/* Panel 2: Categories */}
              <div className="tech-panel flex-1 p-4 sm:p-5">
                <h3 className="font-display text-xl font-bold tracking-wide text-white mb-4">
                  Categories
                </h3>
                <ul className="space-y-3">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <li key={cat.id}>
                        <button
                          onClick={() => setSelectedCategory(active ? null : cat.id)}
                          className={`flex w-full items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-left text-[13px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                            active
                              ? "bg-white/10 text-white"
                              : "text-slate-200/90 hover:bg-white/[0.06] hover:text-white"
                          }`}
                        >
                          <CategoryHexIcon category={cat.id} className="w-5 h-5" />
                          <span className="leading-tight">{cat.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        )}

        {tab === "roadmap" && (
          <RoadmapView
            playerName={PLAYER_NAME}
            avatarId={progress.avatarId}
            level={level}
            nodeStats={progress.roadmapStats}
            onNodeResult={handleRoadmapNodeResult}
          />
        )}

        {tab === "achievements" && (
          <section className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl sm:text-[38px] font-bold tracking-tight text-white leading-none">
                  Achievements
                </h1>
                <p className="mt-2 text-sm text-slate-300">
                  {progress.earnedBadges.length} of {BADGES.length} safety badges earned
                </p>
              </div>
              <button
                onClick={() => setTab("missions")}
                className="sl-btn-blue sl-btn-sheen rounded-lg px-5 py-2.5 text-sm font-bold text-cyan-100 hover:text-white"
              >
                Back to Missions
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BADGES.map((badge) => {
                const earned = progress.earnedBadges.includes(badge.id);
                const selected = highlightedBadge === badge.id;
                return (
                  <div
                    key={badge.id}
                    className={`mission-card p-6 flex flex-col items-center text-center gap-4 ${
                      selected
                        ? "mission-card-purple"
                        : earned
                          ? "mission-card-blue"
                          : "mission-card-locked"
                    }`}
                  >
                    <BadgeCrest variant={badge.id} earned={earned} className="w-24 h-24" />
                    <div className="relative z-10 space-y-1.5">
                      <h2 className="font-display text-2xl font-bold text-white">{badge.name}</h2>
                      <div
                        className={`text-xs font-semibold uppercase tracking-wide ${
                          earned ? "text-cyan-300" : "text-slate-400"
                        }`}
                      >
                        {earned ? "Unlocked" : badge.requirement}
                      </div>
                      <p className="pt-1 text-sm text-slate-300 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === "profile" && (
          <ProfileDashboard
            playerName={PLAYER_NAME}
            avatarId={progress.avatarId}
            level={level}
            xpInLevel={xpInLevel}
            xpPerLevel={xpPerLevel}
            correctDecisions={progress.correctDecisions}
            mistakes={progress.mistakes}
            earnedBadges={progress.earnedBadges}
            completedMissions={progress.completed}
            recentActivity={progress.recentActivity}
            onChangeAvatar={(next) =>
              setProgress((prev) => ({ ...prev, avatarId: next }))
            }
            onGoHome={() => {
              setActiveMission(null);
              setScreen("start");
            }}
            onGoAchievements={() => setTab("achievements")}
            onNextMission={handleNextMission}
            onResetProgress={handleResetProgress}
          />
        )}
        </>
        )}
      </main>
    </div>
  );
}
