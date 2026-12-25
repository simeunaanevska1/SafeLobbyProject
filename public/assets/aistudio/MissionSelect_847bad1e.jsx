import React, { useState } from "react";

const MISSIONS = [
  {
    id: "initial",
    step: 1,
    title: "INITIAL ASSESSMENT",
    subtitle: "Test your current knowledge.",
    meta: "5 Scenarios",
    subMeta: null,
    cta: "Start",
    locked: false,
    recommended: false,
    accent: "blue",
  },
  {
    id: "adaptive",
    step: 2,
    title: "ADAPTIVE MISSION",
    subtitle: "Investigate the lobby. Protect the players.",
    meta: "Dynamic Difficulty",
    subMeta: null,
    cta: "Start",
    locked: false,
    recommended: true,
    accent: "purple",
  },
  {
    id: "final",
    step: 3,
    title: "FINAL CHECK",
    subtitle: "Prove your skills.",
    meta: "10 Scenarios",
    subMeta: "(min. 80% to pass)",
    cta: "Locked",
    locked: true,
    recommended: false,
    accent: "slate",
  },
];

const CATEGORIES = [
  { label: "Phishing & Scams", color: "bg-rose-500" },
  { label: "Identity Verification", color: "bg-amber-500" },
  { label: "Personal Data", color: "bg-yellow-400" },
  { label: "Safe Trading", color: "bg-emerald-500" },
];

// Small inline icons (no extra packages needed)
const Svg = ({ children, className = "w-5 h-5", box = "0 0 24 24" }) => (
  <svg viewBox={box} className={className} fill="currentColor" aria-hidden="true">{children}</svg>
);

const NAV = [
  { id: "missions", label: "Missions", path: "M7 7h10a5 5 0 015 5l-1 5c-.5 2-2.5 2-4 0l-1-1H8l-1 1c-1.500 2-3.500 2-4 0l-1-5a5 5 0 015-5zm0 2v2H5v2h2v2h2v-2h2v-2H9V9zm9 1a1.500 1.500 0 100 3 1.500 1.500 0 000-3z" },
  { id: "achievements", label: "Achievements", path: "M7 3h10v2h4v2a5 5 0 01-4.500 5 5 5 0 01-3.500 3v3h3v3H8v-3h3v-3a5 5 0 01-3.500-3A5 5 0 013 7V5h4zm-2 4a3 3 0 002 3V7zm14 0h-2v3a3 3 0 002-3z" },
  { id: "profile", label: "Profile", path: "M12 3a4.500 4.500 0 110 9 4.500 4.500 0 010-9zM4 21c0-5 3.500-7 8-7s8 2 8 7z" },
];

const ART = {
  initial: (
    <Svg box="0 0 64 64" className="w-24 h-24">
      <rect x="10" y="8" width="38" height="50" rx="4" fill="#dbeafe" />
      <rect x="20" y="4" width="18" height="9" rx="2" fill="#38bdf8" />
      <path d="M16 23l3 3 5-6M16 35l3 3 5-6M16 47l3 3 5-6M29 24h13M29 36h13M29 48h8" stroke="#1d4ed8" strokeWidth="3" fill="none" />
      <path d="M57 28l5 4-15 22-7 4 2-8z" fill="#38bdf8" />
    </Svg>
  ),
  adaptive: (
    <Svg box="0 0 64 64" className="w-28 h-28">
      <path d="M32 3C17 6 13 20 14 33L6 62h52l-8-29C51 20 47 6 32 3z" fill="#4c1d95" />
      <path d="M32 13c-9 2-12 10-11 19 2 8 7 11 11 11s9-3 11-11c1-9-2-17-11-19z" fill="#0b0620" />
      <path d="M23 27l7 2-1 3-5-1zm18 0l-7 2 1 3 5-1z" fill="#67e8f9" />
      <path d="M24 44l8 8 8-8M32 52v10" stroke="#a78bfa" strokeWidth="2" fill="none" />
    </Svg>
  ),
  final: (
    <Svg box="0 0 64 64" className="w-24 h-24">
      <path d="M18 8h28v16c0 10-6 16-11 17v8h8v5H21v-5h8v-8c-5-1-11-7-11-17z" fill="#fbbf24" />
      <path d="M18 13H9c0 10 4 15 12 16M46 13h9c0 10-4 15-12 16" stroke="#f59e0b" strokeWidth="4" fill="none" />
      <rect x="17" y="54" width="30" height="7" rx="2" fill="#b45309" />
      <path d="M32 14l3 6 6 1-4 4 1 7-6-3-6 3 1-7-4-4 6-1z" fill="#fef3c7" />
    </Svg>
  ),
};

const BADGES = [
  { label: "Shield", ring: "text-sky-400", icon: "★" },
  { label: "Crown", ring: "text-amber-400", icon: "♛" },
  { label: "Phantom", ring: "text-violet-500", icon: "🥷" },
  { label: "Hunter", ring: "text-cyan-600", icon: "🎭" },
];

export default function MissionSelect({
  player = { name: "SimeunaA", level: 1, xp: 120, xpMax: 500 },
  onStartMission,
  onExitToLobby,
}) {
  const [tab, setTab] = useState("missions"); // "missions" | "achievements" | "profile"
  const xpPct = Math.min(100, Math.round((player.xp / player.xpMax) * 100));

  return (
    <div className="min-h-screen w-full bg-[#020715] bg-[radial-gradient(ellipse_at_top,#0a1838_0%,#020715_65%)] text-slate-100 flex flex-col p-3 md:p-4 select-none">
      {/* Top Navigation Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-500/30 pb-3 mb-4">
        <button
          onClick={onExitToLobby}
          className="flex items-center gap-2.5 text-left group"
          title="Back to Lobby"
        >
          <Svg className="w-11 h-11 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            <path d="M12 1l10 4v7c0 6-4 9-10 11C6 21 2 18 2 12V5z" fill="#0b2a5c" stroke="currentColor" strokeWidth="1.5" />
            <path d="M7 9h10l1.500 7h-3L14 14h-4l-1.500 2h-3z" />
          </Svg>
          <span className="text-xl md:text-2xl font-extrabold tracking-wide text-white group-hover:text-cyan-200">
            SafeLobby
          </span>
        </button>

        <nav className="flex items-center gap-2 md:gap-4">
          {NAV.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                aria-label={item.label}
                onClick={() => setTab(item.id)}
                className={`px-3 md:px-7 py-2.5 rounded-t-lg text-sm md:text-base font-semibold flex items-center gap-2 transition border ${
                  active
                    ? "bg-gradient-to-t from-blue-600/50 to-blue-900/30 border-transparent border-b-cyan-300 text-white shadow-[0_8px_16px_-6px_rgba(34,211,238,0.8)]"
                    : "bg-transparent border-transparent text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <Svg><path d={item.path} /></Svg>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 rounded-xl bg-[#0a1a40] border border-blue-500/40 px-3 py-1.5 min-w-[180px]">
          <span className="text-3xl text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]">★</span>
          <div className="flex-1">
          <div className="text-xs font-bold">
            <span className="block text-sm text-white">Level {player.level}</span>
            <span className="text-cyan-200">
              {player.xp} / {player.xpMax} XP
            </span>
          </div>
          <div className="mt-1 h-2 w-full rounded-full bg-slate-950 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-cyan-400"
              style={{ width: `${xpPct}%` }}
            />
          </div>
          </div>
        </div>
      </header>

      {tab === "missions" && (
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left + Center: Mission Selector */}
          <section className="lg:col-span-10 flex flex-col">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Choose Your Mission
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
              {MISSIONS.map((m) => {
                const isPurple = m.accent === "purple";
                const isBlue = m.accent === "blue";

                return (
                  <div
                    key={m.id}
                    className={`relative rounded-xl p-4 flex flex-col justify-between border-2 transition ${
                      isPurple
                        ? "bg-gradient-to-b from-[#2a1366] via-[#1a0f45] to-[#2b1470] border-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.65),inset_0_0_30px_rgba(168,85,247,0.3)]"
                        : isBlue
                        ? "bg-gradient-to-b from-[#0d2a63] to-[#08193c] border-blue-500/70 shadow-[inset_0_0_24px_rgba(59,130,246,0.25)]"
                        : "bg-gradient-to-b from-[#0c2150] to-[#08152f] border-blue-800/70"
                    }`}
                  >
                    {m.recommended && (
                      <span className="absolute -top-3 right-4 px-3 py-0.5 rounded-md bg-gradient-to-b from-amber-400 to-orange-500 text-slate-950 text-xs font-black z-10 tracking-wide shadow">
                        Recommended
                      </span>
                    )}

                    <div className="text-center space-y-2">
                      <div
                        className={`mx-auto w-9 h-9 rounded-full flex items-center justify-center text-lg font-black border-2 ${
                          isPurple
                            ? "bg-purple-500 border-purple-200 text-white shadow-[0_0_12px_#a855f7]"
                            : "bg-blue-500 border-sky-300 text-white shadow-[0_0_12px_#3b82f6]"
                        }`}
                      >
                        {m.step}
                      </div>
                      <h2 className="text-lg md:text-xl font-extrabold tracking-wide text-white">
                        {m.title}
                      </h2>
                      <p className="text-xs md:text-sm text-slate-300 min-h-[40px]">
                        {m.subtitle}
                      </p>
                    </div>

                    {/* Artwork with a simple city skyline behind it */}
                    <div className="relative my-3 h-36 flex items-center justify-center">
                      <div className="absolute inset-x-0 bottom-0 flex items-end gap-1 opacity-20" aria-hidden="true">
                        {[40, 72, 52, 96, 60, 34, 84, 48, 68, 44].map((h, i) => (
                          <span key={i} className="flex-1 bg-blue-400" style={{ height: h }} />
                        ))}
                      </div>
                      <div className="relative drop-shadow-[0_0_14px_rgba(96,165,250,0.6)]">{ART[m.id]}</div>
                    </div>

                    <div className="space-y-3 text-center">
                      <div>
                        <div className="text-sm font-bold text-cyan-100">
                          {m.meta}
                        </div>
                        {m.subMeta && (
                          <div className="text-xs text-slate-400">
                            {m.subMeta}
                          </div>
                        )}
                      </div>

                      <button
                        disabled={m.locked}
                        onClick={() => onStartMission?.(m.id)}
                        className={`w-full py-2.5 rounded-lg font-bold text-base tracking-wide border transition ${
                          m.locked
                            ? "bg-slate-700/40 border-slate-600 text-slate-400 cursor-not-allowed"
                            : isPurple
                            ? "bg-gradient-to-b from-purple-500 to-violet-700 hover:brightness-110 border-purple-300 text-white shadow-[0_0_18px_rgba(168,85,247,0.45)]"
                            : "bg-gradient-to-b from-blue-600/60 to-blue-900/60 hover:brightness-125 border-sky-400 text-white shadow-[0_0_14px_rgba(56,189,248,0.4)]"
                        }`}
                      >
                        {m.locked ? "🔒 Locked" : <><span className="text-cyan-300">✦ </span>{m.cta} ›</>}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right Sidebar: Your Badges + Categories */}
          <aside className="lg:col-span-2 flex flex-col gap-4">
            <div className="rounded-xl bg-[#0a1a40]/90 border border-blue-500/40 p-3">
              <h3 className="text-sm font-bold text-white mb-3">Your Badges</h3>
              <div className="grid grid-cols-2 gap-3">
                {BADGES.map((badge) => (
                  <div key={badge.label} title={badge.label} className="relative flex justify-center">
                    <Svg className={`w-full max-w-[64px] ${badge.ring}`}>
                      <path d="M12 1l10 5v9l-10 8-10-8V6z" fill="#0c224c" stroke="currentColor" strokeWidth="1.5" />
                    </Svg>
                    <span className={`absolute inset-0 flex items-center justify-center text-2xl ${badge.ring}`}>{badge.icon}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#0a1a40]/90 border border-blue-500/40 p-3 flex-1">
              <h3 className="text-sm font-bold text-white mb-3">Categories</h3>
              <ul className="space-y-2.5 text-xs text-slate-200">
                {CATEGORIES.map((cat) => (
                  <li key={cat.label} className="flex items-center gap-2.5">
                    <span className={`w-3.5 h-3.5 shrink-0 rounded-full ${cat.color}`} />
                    <span>{cat.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </main>
      )}

      {tab === "achievements" && (
        <div className="flex-1 rounded-2xl bg-[#071633] border border-cyan-500/30 p-6 flex items-center justify-center text-slate-300">
          Achievements view placeholder — unlock badges by completing missions.
        </div>
      )}

      {tab === "profile" && (
        <div className="flex-1 rounded-2xl bg-[#071633] border border-cyan-500/30 p-6 flex items-center justify-center text-slate-300">
          Profile view placeholder — {player.name} • Level {player.level}.
        </div>
      )}
    </div>
  );
}