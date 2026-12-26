import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  Ban,
  Check,
  CheckCircle2,
  FileWarning,
  Link2,
  Lock,
  Mail,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import {
  ROADMAP_NODES,
  RoadmapAnswer,
  RoadmapNodeDef,
  RoadmapNodeStat,
} from "../data/roadmap";
import { ProfileAvatarId, ProfileAvatarPortrait } from "./SafeLobbyArt";

interface RoadmapViewProps {
  playerName: string;
  avatarId: ProfileAvatarId;
  level: number;
  nodeStats: Record<string, RoadmapNodeStat>;
  onNodeResult: (nodeId: string, correct: boolean, xpEarned: number) => void;
}

const NODE_ICONS: Record<
  RoadmapNodeDef["icon"],
  React.ComponentType<{ className?: string }>
> = {
  mail: Mail,
  link: Link2,
  blast: Sparkles,
  shield: ShieldAlert,
  lock: Lock,
  file: FileWarning,
  swap: ArrowLeftRight,
  alert: AlertTriangle,
  user: UserCheck,
};

const CORE_POS = { x: 500, y: 468 };

export function RoadmapView({
  playerName,
  avatarId,
  level,
  nodeStats,
  onNodeResult,
}: RoadmapViewProps) {
  const [selectedId, setSelectedId] = useState<string>("rm-skin-bait");
  const [spamOnly, setSpamOnly] = useState(false);
  const [replayNode, setReplayNode] = useState<RoadmapNodeDef | null>(null);
  const [choice, setChoice] = useState<RoadmapAnswer | null>(null);

  const selectedNode = useMemo(
    () => ROADMAP_NODES.find((n) => n.id === selectedId) ?? ROADMAP_NODES[0],
    [selectedId]
  );

  const masteredCount = ROADMAP_NODES.filter(
    (n) => nodeStats[n.id]?.mastered
  ).length;
  const struggledNodes = useMemo(
    () =>
      ROADMAP_NODES.filter((n) => {
        const s = nodeStats[n.id];
        return !s?.mastered || (s?.misses ?? 0) > 0;
      }).sort((a, b) => (nodeStats[b.id]?.misses ?? 0) - (nodeStats[a.id]?.misses ?? 0)),
    [nodeStats]
  );
  const needsReviewCount = ROADMAP_NODES.filter(
    (n) => !nodeStats[n.id]?.mastered
  ).length;
  const totalReplays = Object.values(nodeStats).reduce(
    (sum, s) => sum + s.replays,
    0
  );

  function openReplay(node: RoadmapNodeDef) {
    setSelectedId(node.id);
    setChoice(null);
    setReplayNode(node);
  }

  function handleAnswer(selected: RoadmapAnswer) {
    if (!replayNode || choice) return;
    setChoice(selected);
    const valid = replayNode.acceptable ?? [replayNode.correct];
    const isCorrect = valid.includes(selected);
    onNodeResult(replayNode.id, isCorrect, isCorrect ? replayNode.xp : 10);
  }

  function getConnectorPos(parentId: string | "core") {
    if (parentId === "core") return CORE_POS;
    const p = ROADMAP_NODES.find((n) => n.id === parentId);
    return p ? { x: p.x, y: p.y } : CORE_POS;
  }

  const isCorrectReplay =
    replayNode && choice
      ? (replayNode.acceptable ?? [replayNode.correct]).includes(choice)
      : false;

  return (
    <div className="grid flex-1 grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
      {/* Left Status & Recommended to Replay Panel (inspired by reference left rail) */}
      <aside className="profile-card-subtle xl:col-span-3 flex flex-col gap-4 p-4">
        {/* Player Mini Header */}
        <div className="flex items-center justify-between gap-3 border-b border-blue-400/20 pb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-cyan-300/60 bg-slate-950/70">
              <ProfileAvatarPortrait variant={avatarId} className="h-full w-full" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-white leading-tight">
                {playerName}
              </div>
              <div className="text-xs font-medium text-cyan-300 leading-tight mt-0.5">
                Level {level} · SafeLobby Guard
              </div>
            </div>
          </div>
        </div>

        {/* Mastery Telemetry */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Mastered Nodes</span>
            <span className="font-bold tabular-nums text-amber-300">
              {masteredCount} / {ROADMAP_NODES.length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Needs Review</span>
            <span
              className={`font-bold tabular-nums ${
                needsReviewCount > 0 ? "text-rose-400" : "text-emerald-300"
              }`}
            >
              {needsReviewCount}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Completed Replays</span>
            <span className="font-bold tabular-nums text-sky-200">
              {totalReplays}
            </span>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              const weakest = struggledNodes[0] ?? ROADMAP_NODES[0];
              openReplay(weakest);
            }}
            className="roadmap-btn-gold sl-btn-sheen flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-bold text-amber-100 transition"
          >
            <RotateCcw className="h-4 w-4 text-amber-300" />
            <span>Practice Weakest</span>
          </button>

          <button
            onClick={() => setSpamOnly((v) => !v)}
            className={`flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition ${
              spamOnly
                ? "border-cyan-300 bg-sky-500/25 text-white shadow-[0_0_16px_-4px_rgba(56,189,248,0.6)]"
                : "border-blue-400/35 bg-white/[0.04] text-slate-200 hover:border-cyan-300/60 hover:text-white"
            }`}
          >
            <Mail className="h-4 w-4" />
            <span>{spamOnly ? "Showing Spam Only" : "Highlight Spam Messages"}</span>
          </button>
        </div>

        {/* Recommended to Replay List */}
        <div className="border-t border-blue-400/20 pt-3.5 space-y-2.5 flex-1">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-sky-200/90">
            <span>Recommended to Replay</span>
            <span className="tabular-nums text-slate-400">
              {struggledNodes.length}
            </span>
          </div>

          <ul className="space-y-2">
            {struggledNodes.slice(0, 4).map((node) => {
              const stat = nodeStats[node.id] ?? { mastered: false, misses: 0, replays: 0 };
              const isSelected = selectedId === node.id;
              return (
                <li key={node.id}>
                  <button
                    onClick={() => openReplay(node)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${
                      isSelected
                        ? "border-amber-400/70 bg-amber-500/12 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-400/50 hover:bg-white/[0.07]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold leading-tight">
                        {node.title}
                      </div>
                      <div className="text-[11px] text-slate-400 leading-tight mt-0.5 truncate">
                        {node.kind} · {node.sender}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tabular-nums ${
                        !stat.mastered
                          ? "bg-rose-500/25 text-rose-300 border border-rose-400/40"
                          : "bg-amber-500/20 text-amber-300 border border-amber-400/40"
                      }`}
                    >
                      {stat.misses > 0 ? `${stat.misses}x miss` : "Review"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Selected Node Quick Launch */}
        <div className="rounded-xl border border-cyan-400/35 bg-[#07183a]/90 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-white truncate">
              {selectedNode.title}
            </span>
            <span
              className={`text-[10px] font-bold uppercase ${
                nodeStats[selectedNode.id]?.mastered
                  ? "text-emerald-300"
                  : "text-rose-300"
              }`}
            >
              {nodeStats[selectedNode.id]?.mastered ? "Mastered" : "Retry"}
            </span>
          </div>
          <p className="text-[11px] text-slate-300 line-clamp-2 leading-snug">
            {selectedNode.message}
          </p>
          <button
            onClick={() => openReplay(selectedNode)}
            className="sl-btn-blue sl-btn-sheen flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-bold text-cyan-100 hover:text-white"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Replay Scenario</span>
          </button>
        </div>
      </aside>

      {/* Main Cyber Skill-Tree Roadmap Canvas */}
      <section className="roadmap-canvas xl:col-span-9 flex flex-col justify-between p-4 sm:p-5 overflow-hidden">
        {/* Header Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold italic tracking-wide text-white leading-none">
              Security Roadmap
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-sky-200/80">
              Click any diamond node to replay tricky scenarios and turn red weak spots gold.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-amber-200">
              <span className="h-2.5 w-2.5 rotate-45 border border-amber-200 bg-amber-400" />
              Mastered
            </span>
            <span className="flex items-center gap-1.5 text-rose-200">
              <span className="h-2.5 w-2.5 rotate-45 border border-rose-200 bg-rose-500" />
              Needs Replay
            </span>
            <span className="flex items-center gap-1.5 text-sky-200">
              <span className="h-2.5 w-2.5 rotate-45 border border-cyan-200 bg-sky-500" />
              Spam Filter
            </span>
          </div>
        </div>

        {/* Interactive SVG Cyber Skill Tree */}
        <div className="relative z-10 w-full flex-1 flex items-center justify-center overflow-x-auto">
          <svg
            viewBox="0 0 1000 520"
            className="w-full min-w-[680px] h-auto max-h-[540px]"
            role="img"
            aria-label="SafeLobby interactive security skill tree roadmap"
          >
            {/* 3 Chamfered Skill Zone Panels */}
            {/* Left Zone: Phishing & Spam (warm crimson tint when weak spots remain) */}
            <path
              d="M 48 44 L 312 44 L 334 66 L 334 416 L 236 474 L 116 474 L 48 396 Z"
              fill={
                ROADMAP_NODES.some((n) => n.zone === "phishing" && !nodeStats[n.id]?.mastered)
                  ? "rgba(136, 19, 55, 0.24)"
                  : "rgba(12, 42, 86, 0.34)"
              }
              stroke={
                ROADMAP_NODES.some((n) => n.zone === "phishing" && !nodeStats[n.id]?.mastered)
                  ? "rgba(244, 63, 94, 0.45)"
                  : "rgba(56, 189, 248, 0.35)"
              }
              strokeWidth="1.8"
            />
            <text
              x="68"
              y="72"
              fill="#fda4af"
              fontSize="16"
              fontWeight="700"
              fontFamily="Barlow Condensed, sans-serif"
              letterSpacing="0.8"
            >
              PHISHING &amp; SPAM
            </text>

            {/* Center Zone: Identity & Data (deep electric blue) */}
            <path
              d="M 358 44 L 642 44 L 642 426 L 560 482 L 440 482 L 358 426 Z"
              fill="rgba(14, 52, 108, 0.32)"
              stroke="rgba(56, 189, 248, 0.45)"
              strokeWidth="1.8"
            />
            <text
              x="380"
              y="72"
              fill="#7dd3fc"
              fontSize="16"
              fontWeight="700"
              fontFamily="Barlow Condensed, sans-serif"
              letterSpacing="0.8"
            >
              IDENTITY &amp; DATA
            </text>

            {/* Right Zone: Safe Trading */}
            <path
              d="M 666 66 L 688 44 L 952 44 L 952 396 L 884 474 L 764 474 L 666 416 Z"
              fill={
                ROADMAP_NODES.some((n) => n.zone === "trading" && !nodeStats[n.id]?.mastered)
                  ? "rgba(120, 53, 15, 0.25)"
                  : "rgba(12, 42, 86, 0.34)"
              }
              stroke={
                ROADMAP_NODES.some((n) => n.zone === "trading" && !nodeStats[n.id]?.mastered)
                  ? "rgba(251, 191, 36, 0.48)"
                  : "rgba(56, 189, 248, 0.35)"
              }
              strokeWidth="1.8"
            />
            <text
              x="690"
              y="72"
              fill="#fde68a"
              fontSize="16"
              fontWeight="700"
              fontFamily="Barlow Condensed, sans-serif"
              letterSpacing="0.8"
            >
              SAFE TRADING
            </text>

            {/* Glowing Connector Lines */}
            {ROADMAP_NODES.map((node) => {
              const parent = getConnectorPos(node.parentId);
              const stat = nodeStats[node.id] ?? { mastered: false, misses: 0, replays: 0 };
              const lineStroke = stat.mastered
                ? "#fbbf24"
                : !stat.mastered && stat.misses > 0
                  ? "#fb7185"
                  : "#38bdf8";
              const midY = (parent.y + node.y) / 2;

              return (
                <path
                  key={`line-${node.id}`}
                  d={`M ${parent.x} ${parent.y} L ${parent.x} ${midY} L ${node.x} ${midY} L ${node.x} ${node.y}`}
                  fill="none"
                  stroke={lineStroke}
                  strokeWidth={stat.mastered ? "2.8" : "2.2"}
                  strokeOpacity={stat.mastered ? "0.9" : "0.72"}
                  style={{
                    filter: stat.mastered
                      ? "drop-shadow(0 0 6px rgba(251,191,36,0.65))"
                      : "drop-shadow(0 0 5px rgba(56,189,248,0.45))",
                  }}
                />
              );
            })}

            {/* Subtle cross-branch bridge lines matching reference feel */}
            <path
              d="M 245 112 L 430 195 M 575 145 L 760 112"
              stroke="rgba(56, 189, 248, 0.2)"
              strokeWidth="1.4"
              strokeDasharray="6 6"
              fill="none"
            />

            {/* Central SafeLobby Root Diamond Core */}
            <g transform={`translate(${CORE_POS.x}, ${CORE_POS.y})`}>
              <polygon
                points="0,-24 24,0 0,24 -24,0"
                fill="#0b2854"
                stroke="#38bdf8"
                strokeWidth="2.6"
                style={{ filter: "drop-shadow(0 0 12px rgba(56,189,248,0.8))" }}
              />
              <polygon points="0,-10 10,0 0,10 -10,0" fill="#7df9ff" />
              <text
                y="42"
                textAnchor="middle"
                fill="#e0f2fe"
                fontSize="16"
                fontWeight="700"
                fontFamily="Barlow Condensed, sans-serif"
                letterSpacing="1"
              >
                SafeLobby Core
              </text>
            </g>

            {/* Interactive Diamond Skill Nodes */}
            {ROADMAP_NODES.map((node) => {
              const Icon = NODE_ICONS[node.icon];
              const stat = nodeStats[node.id] ?? { mastered: false, misses: 0, replays: 0 };
              const isSelected = selectedId === node.id;
              const isSpam = node.kind === "Spam Email" || node.zone === "phishing";
              const dimmed = spamOnly && !isSpam;

              const strokeColor = stat.mastered
                ? "#fbbf24"
                : "#f43f5e";
              const fillColor = stat.mastered
                ? "#13294d"
                : "#2d0e22";
              const glow = stat.mastered
                ? "rgba(251, 191, 36, 0.72)"
                : "rgba(244, 63, 94, 0.85)";

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => openReplay(node)}
                  className="cursor-pointer transition-opacity duration-200"
                  style={{ opacity: dimmed ? 0.28 : 1 }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.title} — ${stat.mastered ? "Mastered" : "Needs replay"}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openReplay(node);
                    }
                  }}
                >
                  {/* Selection outer halo */}
                  {isSelected && (
                    <polygon
                      points="0,-49 49,0 0,49 -49,0"
                      fill="none"
                      stroke="#7df9ff"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      opacity="0.85"
                    />
                  )}

                  {/* Main Diamond Frame */}
                  <polygon
                    points="0,-40 40,0 0,40 -40,0"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? "3.4" : "2.6"}
                    style={{ filter: `drop-shadow(0 0 12px ${glow})` }}
                  />
                  {/* Inner Bevel Diamond */}
                  <polygon
                    points="0,-31 31,0 0,31 -31,0"
                    fill="none"
                    stroke={strokeColor}
                    strokeOpacity="0.38"
                    strokeWidth="1.2"
                  />

                  {/* Center Icon */}
                  <foreignObject x="-14" y="-14" width="28" height="28">
                    <div className="flex h-full w-full items-center justify-center">
                      <Icon
                        className={`h-6 w-6 ${
                          stat.mastered ? "text-amber-300" : "text-rose-200"
                        }`}
                      />
                    </div>
                  </foreignObject>

                  {/* Tiny status badge corner orb */}
                  <circle
                    cx="26"
                    cy="-24"
                    r="10"
                    fill={stat.mastered ? "#10b981" : "#e11d48"}
                    stroke="#040d21"
                    strokeWidth="2"
                  />
                  <text
                    x="26"
                    y="-20"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="800"
                  >
                    {stat.mastered ? "✓" : stat.misses > 0 ? stat.misses : "!"}
                  </text>

                  {/* Clean Label under node */}
                  <rect
                    x="-54"
                    y="45"
                    width="108"
                    height="20"
                    rx="5"
                    fill="rgba(3, 10, 26, 0.86)"
                    stroke="rgba(56, 189, 248, 0.25)"
                    strokeWidth="1"
                  />
                  <text
                    y="59"
                    textAnchor="middle"
                    fill={stat.mastered ? "#fef3c7" : "#ffe4e6"}
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Barlow, sans-serif"
                  >
                    {node.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      {/* Instant Scenario / Spam Replay Modal */}
      {replayNode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="replay-title"
        >
          <div className="profile-card-glow relative w-full max-w-xl p-6 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3.5">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  {replayNode.kind} · {replayNode.sender}
                </div>
                <h2
                  id="replay-title"
                  className="mt-1 font-display text-3xl font-extrabold italic text-white leading-none"
                >
                  {replayNode.title}
                </h2>
              </div>
              <button
                onClick={() => setReplayNode(null)}
                aria-label="Close replay"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="lobby-message-card rounded-xl px-4 py-3.5 text-sm sm:text-base font-medium leading-relaxed text-slate-900">
              {replayNode.message}
            </div>

            <div className="text-xs font-semibold text-amber-200 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Clue to check: {replayNode.clue}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                onClick={() => handleAnswer("accept")}
                disabled={Boolean(choice)}
                className="verdict-accept flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-white transition disabled:opacity-50"
              >
                <Check className="h-5 w-5 stroke-[3]" />
                <span>Accept</span>
              </button>
              <button
                onClick={() => handleAnswer("deny")}
                disabled={Boolean(choice)}
                className="verdict-deny flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-white transition disabled:opacity-50"
              >
                <Ban className="h-5 w-5" />
                <span>Deny / Ignore</span>
              </button>
              <button
                onClick={() => handleAnswer("report")}
                disabled={Boolean(choice)}
                className="verdict-report flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-white transition disabled:opacity-50"
              >
                <ShieldAlert className="h-5 w-5" />
                <span>Report &amp; Block</span>
              </button>
            </div>

            {choice && (
              <div
                className={`rounded-xl border p-4 text-sm leading-relaxed ${
                  isCorrectReplay
                    ? "border-emerald-400/50 bg-emerald-950/55 text-emerald-100"
                    : "border-rose-400/50 bg-rose-950/55 text-rose-100"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-white mb-1">
                  {isCorrectReplay ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400" />
                  ) : (
                    <ShieldCheck className="h-4.5 w-4.5 text-rose-300" />
                  )}
                  <span>
                    {isCorrectReplay
                      ? `Mastered! +${replayNode.xp} XP — Node turned gold!`
                      : `Keep practicing! Best call: ${replayNode.correct.toUpperCase()}`}
                  </span>
                </div>
                <p>{replayNode.explanation}</p>
              </div>
            )}

            <div className="flex justify-end gap-3">
              {choice && !isCorrectReplay && (
                <button
                  onClick={() => setChoice(null)}
                  className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10"
                >
                  Try Again
                </button>
              )}
              <button
                onClick={() => setReplayNode(null)}
                className="sl-btn-blue sl-btn-sheen rounded-lg px-5 py-2 text-sm font-bold text-white"
              >
                Back to Roadmap
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
