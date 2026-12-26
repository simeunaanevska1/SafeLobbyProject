import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  Ban,
  Check,
  CheckCircle2,
  ChevronRight,
  Database,
  Info,
  Link2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import {
  InspectToolId,
  InspectionCase,
  MissionDef,
  RiskLevel,
  VerdictType,
} from "../data/missions";
import { PlayerAvatar } from "./SafeLobbyArt";

interface CaseResult {
  verdict: VerdictType;
  correct: boolean;
  xpEarned: number;
}

interface InspectionLobbyProps {
  mission: MissionDef;
  cases: InspectionCase[];
  onExit: () => void;
  onComplete: (
    missionId: MissionDef["id"],
    xpEarned: number,
    scorePct: number,
    correctCount: number,
    mistakeCount: number
  ) => void;
}

const INSPECT_TOOLS: {
  id: InspectToolId;
  labelLine1: string;
  labelLine2: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "profile", labelLine1: "Inspect", labelLine2: "Profile", icon: UserRound },
  { id: "link", labelLine1: "Inspect", labelLine2: "Link", icon: Link2 },
  { id: "trade", labelLine1: "Inspect", labelLine2: "Trade", icon: ArrowLeftRight },
  { id: "database", labelLine1: "Security", labelLine2: "Database", icon: Database },
];

const RISK_META: Record<
  RiskLevel,
  {
    label: string;
    short: string;
    badgeCls: string;
    textCls: string;
    arcColor: string;
    arcPct: number;
    glow: string;
  }
> = {
  high: {
    label: "High Risk",
    short: "HIGH",
    badgeCls: "bg-[#4d1424]/90 border-[#ef4444]/60 text-[#ff9aa8]",
    textCls: "text-rose-400",
    arcColor: "#ef4444",
    arcPct: 0.92,
    glow: "rgba(239, 68, 68, 0.72)",
  },
  med: {
    label: "Med Risk",
    short: "MED",
    badgeCls: "bg-[#472c0b]/90 border-[#f59e0b]/60 text-[#fde68a]",
    textCls: "text-amber-300",
    arcColor: "#f59e0b",
    arcPct: 0.56,
    glow: "rgba(245, 158, 11, 0.65)",
  },
  low: {
    label: "Low Risk",
    short: "LOW",
    badgeCls: "bg-[#0d3b32]/90 border-[#10b981]/60 text-[#a7f3d0]",
    textCls: "text-emerald-300",
    arcColor: "#10b981",
    arcPct: 0.28,
    glow: "rgba(16, 185, 129, 0.6)",
  },
};

function ThreatGauge({ risk }: { risk: RiskLevel }) {
  const meta = RISK_META[risk];
  const r = 46;
  const startAngle = -205;
  const sweep = 230;
  const cx = 64;
  const cy = 62;

  const toXY = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const arcPath = (pct: number) => {
    const endDeg = startAngle + sweep * pct;
    const s = toXY(startAngle);
    const e = toXY(endDeg);
    const largeArc = sweep * pct > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`;
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[108px] w-[128px] flex items-center justify-center">
        <svg viewBox="0 0 128 108" className="h-full w-full overflow-visible" aria-hidden="true">
          <path
            d={arcPath(1)}
            fill="none"
            stroke="rgba(30, 58, 110, 0.65)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d={arcPath(meta.arcPct)}
            fill="none"
            stroke={meta.arcColor}
            strokeWidth="10"
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 8px ${meta.glow})`,
              transition: "all 320ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-5">
          {risk === "low" ? (
            <ShieldCheck className="h-8 w-8 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
          ) : (
            <AlertTriangle
              className={`h-8 w-8 ${
                risk === "high"
                  ? "text-rose-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.85)]"
                  : "text-amber-400 drop-shadow-[0_0_10px_rgba(245,158,11,0.75)]"
              }`}
            />
          )}
          <span
            className={`mt-1 font-display text-lg font-extrabold tracking-wider leading-none ${
              risk === "high"
                ? "text-rose-400"
                : risk === "med"
                  ? "text-amber-300"
                  : "text-emerald-300"
            }`}
          >
            {meta.short}
          </span>
        </div>
      </div>
    </div>
  );
}

export function InspectionLobby({ mission, cases, onExit, onComplete }: InspectionLobbyProps) {
  const [activeCaseId, setActiveCaseId] = useState<string>(cases[0].id);
  const [activeTool, setActiveTool] = useState<InspectToolId | null>(null);
  const [inspectedByCase, setInspectedByCase] = useState<Record<string, InspectToolId[]>>({});
  const [results, setResults] = useState<Record<string, CaseResult>>({});
  const [finished, setFinished] = useState(false);

  const activeCase = useMemo(
    () => cases.find((c) => c.id === activeCaseId) ?? cases[0],
    [cases, activeCaseId]
  );

  const inspectedTools = inspectedByCase[activeCase.id] ?? [];
  const currentResult = results[activeCase.id];
  const pendingCount = cases.filter((c) => !results[c.id]).length;

  // Reveal the true risk level once the inspector checks profile, link, trade, or database
  const evidenceUncovered = inspectedTools.some((t) => {
    const status = activeCase.inspections[t].status;
    return status === "danger" || status === "warn" || status === "safe";
  });
  const displayRisk: RiskLevel =
    currentResult || inspectedTools.length >= 2 || (activeCase.revealedRisk !== activeCase.initialRisk && evidenceUncovered)
      ? activeCase.revealedRisk
      : activeCase.initialRisk;
  const riskMeta = RISK_META[displayRisk];

  function handleSelectCase(caseId: string) {
    setActiveCaseId(caseId);
    setActiveTool(null);
  }

  function handleInspect(toolId: InspectToolId) {
    setActiveTool((prev) => (prev === toolId ? null : toolId));
    setInspectedByCase((prev) => {
      const existing = prev[activeCase.id] ?? [];
      if (existing.includes(toolId)) return prev;
      return { ...prev, [activeCase.id]: [...existing, toolId] };
    });
  }

  function handleVerdict(verdict: VerdictType) {
    if (currentResult) return;
    const acceptable = activeCase.acceptableVerdicts ?? [activeCase.bestVerdict];
    const correct = acceptable.includes(verdict);
    const inspectionBonus = Math.min(15, inspectedTools.length * 5);
    const xpEarned = correct ? activeCase.xp + inspectionBonus : 10;

    setResults((prev) => ({
      ...prev,
      [activeCase.id]: { verdict, correct, xpEarned },
    }));
  }

  function handleNextCase() {
    const nextPending = cases.find((c) => !results[c.id]);
    if (nextPending) {
      setActiveCaseId(nextPending.id);
      setActiveTool(null);
      return;
    }

    const totalCorrect = Object.values(results).filter((r) => r.correct).length;
    const totalMistakes = cases.length - totalCorrect;
    const totalXp = Object.values(results).reduce((sum, r) => sum + r.xpEarned, 0);
    const scorePct = Math.round((totalCorrect / cases.length) * 100);
    onComplete(mission.id, totalXp, scorePct, totalCorrect, totalMistakes);
    setFinished(true);
  }

  function handleRestart() {
    setResults({});
    setInspectedByCase({});
    setActiveCaseId(cases[0].id);
    setActiveTool(null);
    setFinished(false);
  }

  const evidence = activeTool ? activeCase.inspections[activeTool] : null;
  const totalCorrect = Object.values(results).filter((r) => r.correct).length;
  const totalXp = Object.values(results).reduce((sum, r) => sum + r.xpEarned, 0);
  const finalPct = Math.round((totalCorrect / cases.length) * 100);

  if (finished) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center py-8">
        <div className="lobby-panel relative w-full p-8 text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-cyan-300/75 bg-cyan-500/20 shadow-[0_0_26px_rgba(56,189,248,0.5)]">
            <ShieldCheck className="h-9 w-9 text-cyan-200" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
              {mission.title}
            </p>
            <h1 className="mt-1 font-display text-4xl font-extrabold text-white">
              Shift Complete
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              You reviewed{" "}
              <strong className="tabular-nums text-white">{cases.length}</strong> lobby accounts and
              made{" "}
              <strong className="tabular-nums text-emerald-300">
                {totalCorrect} / {cases.length}
              </strong>{" "}
              safe calls ({finalPct}%).
            </p>
          </div>

          <div className="flex items-center justify-center gap-8 rounded-xl border border-blue-400/25 bg-slate-950/60 px-6 py-4">
            <div>
              <div className="text-xs text-slate-400">XP Earned</div>
              <div className="font-display text-3xl font-bold tabular-nums text-amber-300">
                +{totalXp} XP
              </div>
            </div>
            <div className="h-10 w-px bg-white/15" />
            <div>
              <div className="text-xs text-slate-400">Lobby Grade</div>
              <div className="font-display text-3xl font-bold text-cyan-300">
                {finalPct >= 80 ? "A · Trusted" : finalPct >= 60 ? "B · Solid" : "C · Practice"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Run Again</span>
            </button>
            <button
              onClick={onExit}
              className="sl-btn-purple sl-btn-sheen rounded-lg px-6 py-2.5 text-sm font-bold text-white"
            >
              Back to Missions
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-3.5">
      {/* Compact Mission Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="flex items-center gap-1.5 rounded-lg border border-blue-400/35 bg-[#091b42]/80 px-3 py-1.5 text-xs sm:text-sm font-semibold text-sky-100 transition hover:border-cyan-300/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Missions</span>
          </button>
          <div>
            <h1 className="font-display text-2xl sm:text-[26px] font-bold tracking-wide text-white leading-none">
              {mission.title}
            </h1>
          </div>
        </div>
        <div className="text-xs sm:text-sm font-medium text-sky-200/85 tabular-nums">
          {cases.length - pendingCount} / {cases.length} Reviewed ·{" "}
          <span className="text-amber-300 font-semibold">+{totalXp} XP</span>
        </div>
      </div>

      {/* Main 3-Column Papers, Please Lobby Console */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Column 1: Incoming Activity Queue */}
        <aside className="lobby-panel lg:col-span-3 flex flex-col p-3.5">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="font-display text-xl font-bold tracking-wide text-white">
              Incoming Activity ({pendingCount})
            </h2>
          </div>

          <ul className="flex flex-col gap-2.5 flex-1">
            {cases.map((item) => {
              const isSelected = item.id === activeCase.id;
              const itemResult = results[item.id];
              const shortRisk = RISK_META[itemResult ? item.revealedRisk : item.initialRisk];
              const riskTextColor =
                (itemResult ? item.revealedRisk : item.initialRisk) === "high"
                  ? "text-rose-300"
                  : (itemResult ? item.revealedRisk : item.initialRisk) === "med"
                    ? "text-amber-300"
                    : "text-emerald-300";

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleSelectCase(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                      isSelected
                        ? "queue-row-active"
                        : "border border-transparent bg-white/[0.025] hover:border-blue-400/35 hover:bg-white/[0.06]"
                    }`}
                  >
                    <PlayerAvatar
                      variant={item.queueAvatar ?? item.avatar}
                      className={`h-11 w-11 shrink-0 ring-1 ${
                        isSelected ? "ring-sky-200/80" : "ring-white/15"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-bold text-white leading-tight">
                        {item.username}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs leading-tight">
                        <span className={isSelected ? "text-sky-100/90" : "text-slate-300/80"}>
                          {item.requestType}
                        </span>
                        <span className="opacity-60">·</span>
                        <span className={`font-semibold ${isSelected && shortRisk.short === "HIGH" ? "text-rose-200" : riskTextColor}`}>
                          {shortRisk.short === "HIGH"
                            ? "High Risk"
                            : shortRisk.short === "MED"
                              ? "Med"
                              : "Low"}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 pr-0.5">
                      {itemResult ? (
                        itemResult.correct ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        ) : (
                          <Ban className="h-5 w-5 text-rose-400" />
                        )
                      ) : isSelected && item.initialRisk === "high" ? (
                        <AlertTriangle className="h-5 w-5 fill-rose-500 text-rose-950 drop-shadow-[0_0_6px_rgba(244,63,94,0.8)]" />
                      ) : (
                        <ChevronRight
                          className={`h-5 w-5 ${
                            isSelected ? "text-white" : "text-amber-400/90"
                          }`}
                        />
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Column 2: Active Inspection Booth */}
        <section className="lg:col-span-6 xl:col-span-7 flex flex-col gap-3.5">
          <div className="lobby-panel flex flex-1 flex-col justify-between p-4 sm:p-5 gap-4">
            {/* Upper Account + Message Area */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
              {/* Large pixel-art account portrait */}
              <div className="lobby-portrait-frame shrink-0 p-0.5 bg-slate-950/60 mx-auto sm:mx-0">
                <PlayerAvatar
                  variant={activeCase.avatar}
                  large
                  className="h-32 w-32 sm:h-36 sm:w-36"
                />
              </div>

              {/* Account header & message bubble */}
              <div className="flex-1 min-w-0 w-full space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">
                      {activeCase.username}
                    </h2>
                    <div className="mt-0.5 text-sm text-slate-300/90 tabular-nums">
                      Level {activeCase.level} <span className="mx-1 opacity-60">·</span>{" "}
                      {activeCase.accountAge}
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-sm font-bold ${riskMeta.badgeCls}`}
                  >
                    {displayRisk === "low" ? (
                      <ShieldCheck className="h-4 w-4" />
                    ) : (
                      <AlertTriangle className="h-4 w-4" />
                    )}
                    <span>{riskMeta.label}</span>
                  </span>
                </div>

                {/* High-contrast light message card matching screenshot */}
                <div className="lobby-message-card rounded-xl px-4 py-3.5 text-sm sm:text-[15px] font-medium leading-relaxed text-slate-900">
                  <p>{activeCase.message}</p>
                  {activeCase.linkText && (
                    <button
                      onClick={() => handleInspect("link")}
                      className="mt-1.5 inline-block break-all text-left font-bold text-blue-700 underline decoration-blue-600/70 underline-offset-2 transition hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      title="Inspect this link safely without opening it"
                    >
                      {activeCase.linkText}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 4 Inspect Tools Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {INSPECT_TOOLS.map((tool) => {
                const Icon = tool.icon;
                const isOpen = activeTool === tool.id;
                const wasChecked = inspectedTools.includes(tool.id);
                const status = activeCase.inspections[tool.id].status;

                return (
                  <button
                    key={tool.id}
                    onClick={() => handleInspect(tool.id)}
                    className={`inspect-tool-btn relative flex items-center justify-center gap-2.5 px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                      isOpen ? "inspect-tool-btn-active" : ""
                    }`}
                  >
                    <Icon
                      className={`h-6 w-6 shrink-0 ${
                        isOpen
                          ? "text-cyan-200"
                          : wasChecked
                            ? status === "danger"
                              ? "text-rose-400"
                              : status === "warn"
                                ? "text-amber-300"
                                : "text-emerald-300"
                            : "text-sky-100"
                      }`}
                    />
                    <span className="text-xs sm:text-[13px] font-semibold leading-tight text-white">
                      <span className="block">{tool.labelLine1}</span>
                      <span className="block text-sky-100/90">{tool.labelLine2}</span>
                    </span>
                    {wasChecked && (
                      <span
                        className={`absolute right-2 top-2 h-2 w-2 rounded-full ${
                          status === "danger"
                            ? "bg-rose-400"
                            : status === "warn"
                              ? "bg-amber-300"
                              : "bg-emerald-400"
                        }`}
                        aria-label="Inspected"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Evidence Readout Panel (opens on inspect OR shows verdict result) */}
            {(evidence || currentResult) && (
              <div
                className={`rounded-xl border px-4 py-3 text-sm transition-all ${
                  currentResult
                    ? currentResult.correct
                      ? "border-emerald-400/50 bg-emerald-950/50 text-emerald-100"
                      : "border-rose-400/50 bg-rose-950/50 text-rose-100"
                    : evidence?.status === "danger"
                      ? "border-rose-400/50 bg-rose-950/45 text-rose-100"
                      : evidence?.status === "warn"
                        ? "border-amber-400/45 bg-amber-950/40 text-amber-100"
                        : "border-cyan-400/40 bg-slate-950/65 text-sky-100"
                }`}
              >
                {currentResult ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        {currentResult.correct ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-rose-400" />
                        )}
                        <span>
                          {currentResult.correct
                            ? `Correct call! +${currentResult.xpEarned} XP`
                            : `Risk missed · Recommended: ${activeCase.bestVerdict.toUpperCase()}`}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm opacity-90">
                        {activeCase.verdictExplanation}
                      </p>
                    </div>
                    <button
                      onClick={handleNextCase}
                      className="sl-btn-blue sl-btn-sheen shrink-0 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold text-white whitespace-nowrap"
                    >
                      {pendingCount > 0 ? "Next Account ›" : "View Shift Summary"}
                    </button>
                  </div>
                ) : (
                  evidence && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-bold text-white">{evidence.headline}</div>
                        <span className="text-[11px] uppercase tracking-wider opacity-75">
                          Inspection Log
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs sm:text-[13px]">
                        {evidence.details.map((row) => (
                          <div key={row.label} className="flex items-center justify-between gap-2">
                            <span className="text-slate-300/85">{row.label}:</span>
                            <span
                              className={`font-semibold text-right ${
                                row.tone === "danger"
                                  ? "text-rose-300"
                                  : row.tone === "warn"
                                    ? "text-amber-300"
                                    : "text-emerald-300"
                              }`}
                            >
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>

          {/* Bottom 3 Glowing Verdict Stamps */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => handleVerdict("accept")}
              disabled={Boolean(currentResult)}
              className={`verdict-accept flex items-center justify-center gap-3 rounded-xl px-4 py-3.5 text-left text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 disabled:cursor-not-allowed ${
                currentResult && currentResult.verdict !== "accept" ? "opacity-45" : ""
              }`}
            >
              <Check className="h-8 w-8 shrink-0 stroke-[3]" />
              <div>
                <div className="font-display text-2xl font-extrabold leading-none tracking-wide">
                  ACCEPT
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-emerald-50/90 leading-tight">
                  Interaction appears safe.
                </div>
              </div>
            </button>

            <button
              onClick={() => handleVerdict("deny")}
              disabled={Boolean(currentResult)}
              className={`verdict-deny flex items-center justify-center gap-3 rounded-xl px-4 py-3.5 text-left text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 disabled:cursor-not-allowed ${
                currentResult && currentResult.verdict !== "deny" ? "opacity-45" : ""
              }`}
            >
              <Ban className="h-8 w-8 shrink-0 stroke-[2.5]" />
              <div>
                <div className="font-display text-2xl font-extrabold leading-none tracking-wide">
                  DENY / IGNORE
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-amber-50/90 leading-tight">
                  Something doesn't look right.
                </div>
              </div>
            </button>

            <button
              onClick={() => handleVerdict("report")}
              disabled={Boolean(currentResult)}
              className={`verdict-report flex items-center justify-center gap-3 rounded-xl px-4 py-3.5 text-left text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200 disabled:cursor-not-allowed ${
                currentResult && currentResult.verdict !== "report" ? "opacity-45" : ""
              }`}
            >
              <ShieldAlert className="h-8 w-8 shrink-0 fill-white text-rose-700" />
              <div>
                <div className="font-display text-2xl font-extrabold leading-none tracking-wide">
                  REPORT &amp; BLOCK
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-rose-50/90 leading-tight">
                  Protect the community.
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* Column 3: Threat Level Gauge & Security Tips */}
        <aside className="lobby-panel lg:col-span-3 xl:col-span-2 flex flex-col justify-between p-4 gap-5">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold tracking-wide text-white text-center">
              Threat Level
            </h2>
            <ThreatGauge risk={displayRisk} />
            <div className="text-center text-xs text-slate-300/80 tabular-nums">
              {inspectedTools.length} / 4 tools checked
            </div>
          </div>

          <div className="border-t border-blue-400/20 pt-4 space-y-2.5 flex-1">
            <div className="flex items-center gap-2 text-sm font-bold text-sky-200">
              <Info className="h-4 w-4 text-sky-400 shrink-0" />
              <span>Security Tips:</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-[13px] leading-snug text-slate-200/90">
              {activeCase.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
