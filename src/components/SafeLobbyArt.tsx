import React from "react";

/** Glowing SafeLobby shield + controller brand mark */
export function SafeLobbyLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 10px rgba(40, 220, 255, 0.72))" }}
    >
      <defs>
        <linearGradient id="slShieldFill" x1="24" y1="3" x2="24" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0e3a73" />
          <stop offset="1" stopColor="#061938" />
        </linearGradient>
        <linearGradient id="slShieldStroke" x1="6" y1="4" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7df9ff" />
          <stop offset="0.55" stopColor="#26b8ff" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <path
        d="M24 3.5L41 9.8V22.4C41 32.8 33.8 40.3 24 44.5C14.2 40.3 7 32.8 7 22.4V9.8L24 3.5Z"
        fill="url(#slShieldFill)"
        stroke="url(#slShieldStroke)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 6.8L37.5 11.8V22.2C37.5 30.8 31.7 37.1 24 40.7C16.3 37.1 10.5 30.8 10.5 22.2V11.8L24 6.8Z"
        stroke="#7df9ff"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {/* Crisp white game controller */}
      <path
        d="M17.5 18.2H30.5C33.2 18.2 35.1 20.1 35.6 22.8L36.5 27.9C36.9 30.1 35.2 31.6 33.5 30.9C32.5 30.5 31.6 29.6 30.8 28.4L29.6 26.8H18.4L17.2 28.4C16.4 29.6 15.5 30.5 14.5 30.9C12.8 31.6 11.1 30.1 11.5 27.9L12.4 22.8C12.9 20.1 14.8 18.2 17.5 18.2Z"
        fill="#f0f9ff"
      />
      <path d="M17.3 20.7V24.7M15.3 22.7H19.3" stroke="#08244f" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="29.5" cy="21.4" r="1.25" fill="#08244f" />
      <circle cx="31.7" cy="23.6" r="1.25" fill="#08244f" />
    </svg>
  );
}

/** Faceted 3D golden XP star */
export function XpStarIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 10px rgba(251, 191, 36, 0.7))" }}
    >
      <defs>
        <linearGradient id="xpStarMain" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff3a8" />
          <stop offset="0.45" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path
        d="M24 3.5L30.2 16.2L44.2 18.2L34.1 28L36.5 42L24 35.4L11.5 42L13.9 28L3.8 18.2L17.8 16.2L24 3.5Z"
        fill="url(#xpStarMain)"
        stroke="#fef08a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Faceted inner shading */}
      <path d="M24 3.5V24L17.8 16.2L24 3.5Z" fill="#fffbeb" fillOpacity="0.55" />
      <path d="M24 24L44.2 18.2L34.1 28L24 24Z" fill="#d97706" fillOpacity="0.45" />
      <path d="M24 24L36.5 42L24 35.4V24Z" fill="#92400e" fillOpacity="0.5" />
      <path d="M24 24L3.8 18.2L17.8 16.2L24 24Z" fill="#fde68a" fillOpacity="0.35" />
      <path d="M24 24L11.5 42L13.9 28L24 24Z" fill="#b45309" fillOpacity="0.4" />
    </svg>
  );
}

/** Layered city skyline silhouette used inside each mission card */
export function CitySkyline({ tone }: { tone: "blue" | "purple" | "slate" | "gold" }) {
  const palette = {
    blue: {
      back: "#0a2a68",
      mid: "#082052",
      front: "#061942",
      window: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.25)",
      mist: "rgba(14, 116, 224, 0.26)",
    },
    purple: {
      back: "#3f1c87",
      mid: "#2d136b",
      front: "#1c0a4a",
      window: "#c084fc",
      glow: "rgba(192, 132, 252, 0.35)",
      mist: "rgba(168, 85, 247, 0.38)",
    },
    slate: {
      back: "#102348",
      mid: "#0b1b3a",
      front: "#07122a",
      window: "#60a5fa",
      glow: "rgba(96, 165, 250, 0.14)",
      mist: "rgba(30, 58, 138, 0.2)",
    },
    gold: {
      back: "#3b2810",
      mid: "#241914",
      front: "#141222",
      window: "#fbbf24",
      glow: "rgba(251, 191, 36, 0.25)",
      mist: "rgba(245, 158, 11, 0.22)",
    },
  }[tone];

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden rounded-b-[12px]" aria-hidden="true">
      {/* Horizon mist */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{ background: `radial-gradient(85% 90% at 50% 85%, ${palette.mist} 0%, transparent 75%)` }}
      />
      <svg
        viewBox="0 0 320 140"
        className="absolute inset-x-0 bottom-0 h-full w-full"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        {/* Back towers */}
        <path
          d="M0 140V84H22V58H34V42H38V58H50V90H72V50H94V34H98V50H104V76H130V62H154V46H172V70H194V52H222V68H246V42H266V64H284V56H306V78H320V140H0Z"
          fill={palette.back}
          opacity="0.58"
        />
        {/* Mid towers */}
        <path
          d="M0 140V96H16V74H42V104H64V66H84V100H116V78H140V108H176V72H206V98H232V60H258V92H278V76H302V102H320V140H0Z"
          fill={palette.mid}
          opacity="0.78"
        />
        {/* Front dark base skyline */}
        <path
          d="M0 140V116H28V104H52V118H80V98H106V120H148V106H172V122H214V100H242V116H272V104H298V118H320V140H0Z"
          fill={palette.front}
          opacity="0.92"
        />
        {/* Subtle lit pixel windows */}
        <g fill={palette.window} opacity="0.5">
          <rect x="26" y="68" width="4" height="4" />
          <rect x="34" y="68" width="4" height="4" />
          <rect x="26" y="78" width="4" height="4" />
          <rect x="76" y="58" width="4" height="5" />
          <rect x="84" y="66" width="4" height="5" />
          <rect x="72" y="82" width="4" height="4" />
          <rect x="136" y="70" width="4" height="4" />
          <rect x="144" y="70" width="4" height="4" />
          <rect x="184" y="80" width="4" height="5" />
          <rect x="192" y="80" width="4" height="5" />
          <rect x="240" y="68" width="4" height="5" />
          <rect x="248" y="68" width="4" height="5" />
          <rect x="240" y="78" width="4" height="5" />
          <rect x="284" y="84" width="4" height="4" />
          <rect x="292" y="84" width="4" height="4" />
          <rect x="10" y="102" width="3" height="3" />
          <rect x="298" y="96" width="3" height="3" />
        </g>
        {/* Distant soft neon light beams */}
        <g fill={palette.window} opacity={tone === "purple" ? "0.28" : "0.14"}>
          <rect x="52" y="84" width="8" height="42" />
          <rect x="264" y="74" width="6" height="48" />
        </g>
      </svg>
      {/* Subtle floor blend */}
      <div
        className="absolute inset-x-0 bottom-0 h-16"
        style={{ background: `linear-gradient(180deg, transparent 0%, ${palette.front} 96%)` }}
      />
    </div>
  );
}

/** Card 1 Artwork: Crisp checklist clipboard + cyan angled pencil */
export function ClipboardArt({ className = "w-36 h-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 18px rgba(56, 189, 248, 0.45))" }}
    >
      {/* Ambient cyan halo behind */}
      <ellipse cx="46" cy="54" rx="28" ry="28" fill="#1d9bf0" fillOpacity="0.22" />
      {/* Clipboard outer frame */}
      <rect x="20" y="14" width="46" height="62" rx="6" fill="#071936" stroke="#1e293b" strokeWidth="2.5" />
      {/* Crisp blue border */}
      <rect x="22" y="16" width="42" height="58" rx="4.5" fill="#d9ecff" stroke="#3b82f6" strokeWidth="2.5" />
      {/* Subtle right-side shading on sheet */}
      <path d="M58 18H61.5C62.6 18 63.5 18.9 63.5 20V70C63.5 71.1 62.6 72 61.5 72H58V18Z" fill="#b4d5fa" />
      {/* Top metallic clip */}
      <rect x="36" y="8" width="14" height="8" rx="4" fill="#93c5fd" stroke="#071936" strokeWidth="2.2" />
      <rect x="31" y="12" width="24" height="9" rx="3" fill="#4aa8ff" stroke="#071936" strokeWidth="2.2" />
      <rect x="34" y="14" width="18" height="2.4" rx="1.2" fill="#e0f2fe" fillOpacity="0.7" />
      {/* Checkmark row 1 */}
      <path d="M28 33L31.5 36.5L37.5 29.5" stroke="#0a254d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="41" y="31" width="16" height="4" rx="1.5" fill="#123a6d" />
      {/* Checkmark row 2 */}
      <path d="M28 46L31.5 49.5L37.5 42.5" stroke="#0a254d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="41" y="44" width="16" height="4" rx="1.5" fill="#123a6d" />
      {/* Checkmark row 3 */}
      <path d="M28 59L31.5 62.5L37.5 55.5" stroke="#0a254d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="41" y="57" width="11" height="4" rx="1.5" fill="#123a6d" />
      {/* Highlight blue pencil hovering diagonally */}
      <g transform="rotate(-46 66 56)">
        <rect x="46" y="50" width="32" height="10" rx="2" fill="#0ea5e9" stroke="#071936" strokeWidth="2.4" />
        <rect x="48" y="52" width="27" height="3" fill="#7dd3fc" />
        <rect x="74" y="50" width="5" height="10" rx="1.5" fill="#bae6fd" stroke="#071936" strokeWidth="2.2" />
        <path d="M46 50L37 55L46 60V50Z" fill="#e0f2fe" stroke="#071936" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M40.5 53L37 55L40.5 57V53Z" fill="#071936" />
      </g>
    </svg>
  );
}

/** Card 2 Artwork: Pixel-art hooded cyber phantom with glowing cyan rectangular eyes */
export function HoodedPhantomArt({ className = "w-44 h-44" }: { className?: string }) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Radiant magenta-violet halo */}
      <div
        className="pointer-events-none absolute h-32 w-32 rounded-full opacity-75 blur-2xl"
        style={{ background: "radial-gradient(circle, rgba(192,132,252,0.75) 0%, rgba(126,34,206,0.35) 55%, transparent 78%)" }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 32 32"
        className={`${className} relative animate-float-slow`}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Outer black pixel outline */}
        <path
          d="M12 4h8v1h2v1h1v2h1v2h1v4h1v5h1v2h1v2h1v2h1v5H2v-5h1v-2h1v-2h1v-2h1v-5h1v-4h1V8h1V6h1V5h2V4z"
          fill="#070212"
        />
        {/* Main dark violet hood body */}
        <path
          d="M13 5h6v1h2v1h1v2h1v3h1v4h1v5h1v2h1v2h1v5H4v-5h1v-2h1v-2h1v-2h1v-5h1v-4h1V9h1V7h1V6h1V5z"
          fill="#3b1675"
        />
        {/* Left/top bright lavender rim highlight */}
        <rect x="13" y="5" width="5" height="1" fill="#a855f7" />
        <rect x="11" y="6" width="2" height="1" fill="#a855f7" />
        <rect x="10" y="7" width="2" height="2" fill="#9333ea" />
        <rect x="9" y="9" width="2" height="3" fill="#7e22ce" />
        <rect x="8" y="12" width="2" height="5" fill="#7e22ce" />
        {/* Right hood highlight */}
        <rect x="18" y="6" width="3" height="1" fill="#7e22ce" />
        <rect x="21" y="7" width="1" height="3" fill="#6b21a8" />
        <rect x="22" y="10" width="1" height="5" fill="#581c87" />
        {/* Shoulder cape folds */}
        <path d="M5 25h3v-2h2v-2h2v1h8v-1h2v2h2v2h3v5H5v-5z" fill="#4c1d95" />
        <rect x="5" y="25" width="2" height="5" fill="#6d28d9" />
        <rect x="25" y="25" width="2" height="5" fill="#2e1065" />
        <rect x="8" y="23" width="2" height="7" fill="#5b21b6" />
        <rect x="22" y="23" width="2" height="7" fill="#3b1675" />
        {/* Center dark lapel shadow */}
        <rect x="11" y="23" width="10" height="7" fill="#180a36" />
        <rect x="10" y="23" width="1" height="7" fill="#0b031c" />
        <rect x="21" y="23" width="1" height="7" fill="#0b031c" />
        <rect x="13" y="24" width="6" height="6" fill="#0f0524" />
        {/* Shoulder neon rim highlights */}
        <rect x="6" y="22" width="2" height="1" fill="#c084fc" />
        <rect x="24" y="22" width="2" height="1" fill="#9333ea" />
        {/* Deep void face opening inside hood */}
        <path
          d="M13 10h6v1h1v1h1v7h-1v1h-1v1h-1v1h-4v-1h-1v-1h-1v-1h-1v-7h1v-1h1v-1z"
          fill="#06020e"
        />
        {/* Subtle hood inner bevel */}
        <rect x="12" y="9" width="8" height="1" fill="#581c87" />
        <rect x="10" y="13" width="1" height="6" fill="#6b21a8" />
        <rect x="21" y="13" width="1" height="6" fill="#4c1d95" />
        {/* Bottom cloak dark separator lines */}
        <rect x="7" y="27" width="1" height="3" fill="#14062b" />
        <rect x="24" y="27" width="1" height="3" fill="#14062b" />
        <rect x="15" y="27" width="2" height="3" fill="#070212" />
        {/* Glowing rectangular cyan pixel eyes */}
        <g className="animate-eye-pulse">
          <rect x="12.5" y="15.5" width="3" height="2" fill="#22d3ee" />
          <rect x="13" y="16" width="2" height="1" fill="#e0faff" />
          <rect x="16.5" y="15.5" width="3" height="2" fill="#22d3ee" />
          <rect x="17" y="16" width="2" height="1" fill="#e0faff" />
        </g>
      </svg>
    </div>
  );
}

/** Card 3 Artwork: Detailed golden metallic trophy cup */
export function TrophyArt({ className = "w-32 h-32", unlocked = false }: { className?: string; unlocked?: boolean }) {
  return (
    <svg
      viewBox="0 0 88 88"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{
        filter: unlocked
          ? "drop-shadow(0 0 22px rgba(251, 191, 36, 0.72))"
          : "drop-shadow(0 0 16px rgba(245, 158, 11, 0.34))",
        opacity: unlocked ? 1 : 0.9,
      }}
    >
      <defs>
        <linearGradient id="trophyCupGrad" x1="22" y1="16" x2="66" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffe878" />
          <stop offset="0.38" stopColor="#f6ad1c" />
          <stop offset="0.72" stopColor="#c76e0d" />
          <stop offset="1" stopColor="#8e4309" />
        </linearGradient>
        <linearGradient id="trophyStemGrad" x1="38" y1="52" x2="50" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fcd34d" />
          <stop offset="0.55" stopColor="#b45309" />
          <stop offset="1" stopColor="#78350f" />
        </linearGradient>
      </defs>
      {/* Subtle warm halo behind */}
      <ellipse cx="44" cy="42" rx="26" ry="20" fill="#fbbf24" fillOpacity={unlocked ? "0.24" : "0.1"} />
      {/* Left & right curved handles */}
      <path
        d="M27 24H18C17.5 34 21 41 29.5 42.5"
        stroke="#e09419"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M61 24H70C70.5 34 67 41 58.5 42.5"
        stroke="#a85a0c"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M27 25H19.5C19 32.5 21.5 38.5 28.5 40.5" stroke="#fde68a" strokeWidth="1.2" strokeOpacity="0.65" />
      {/* Cup body */}
      <path
        d="M26 18H62V31C62 43.2 54.4 51.8 44 52.8C33.6 51.8 26 43.2 26 31V18Z"
        fill="url(#trophyCupGrad)"
        stroke="#5c2808"
        strokeWidth="1.8"
      />
      {/* Rim lip */}
      <rect x="23" y="16" width="42" height="5" rx="2.5" fill="#fde047" stroke="#5c2808" strokeWidth="1.5" />
      <rect x="25" y="17.2" width="22" height="1.8" rx="0.9" fill="#fffbeb" fillOpacity="0.7" />
      {/* Vertical glossy reflection */}
      <path d="M31 22H36V33C36 40 38 45.5 41 48.5C34.5 46 31 39 31 31V22Z" fill="#fffbeb" fillOpacity="0.32" />
      {/* Stem */}
      <path d="M39.5 52H48.5L50 64H38L39.5 52Z" fill="url(#trophyStemGrad)" stroke="#4a2006" strokeWidth="1.5" />
      {/* Stepped pedestal base */}
      <rect x="33" y="63" width="22" height="5.5" rx="1.8" fill="#d97706" stroke="#4a2006" strokeWidth="1.5" />
      <rect x="27" y="68" width="34" height="8" rx="2.2" fill="#8b4513" stroke="#4a2006" strokeWidth="1.6" />
      <rect x="29" y="69.5" width="30" height="2" rx="1" fill="#fbbf24" fillOpacity="0.55" />
    </svg>
  );
}

/** 4 detailed shield/crest badges matching the Your Badges sidebar */
export function BadgeCrest({
  variant,
  earned = true,
  className = "w-14 h-14",
}: {
  variant: "shield" | "crown" | "phantom" | "hunter";
  earned?: boolean;
  className?: string;
}) {
  const dimStyle = earned ? undefined : { opacity: 0.58, filter: "saturate(0.7)" };

  if (variant === "shield") {
    return (
      <svg
        viewBox="0 0 56 60"
        className={className}
        style={{ filter: "drop-shadow(0 0 8px rgba(56, 189, 248, 0.55))", ...dimStyle }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="badgeShieldBg" x1="28" y1="4" x2="28" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1e9bff" />
            <stop offset="1" stopColor="#0e45b5" />
          </linearGradient>
        </defs>
        <path
          d="M28 4L48 11.5V28.5C48 40.5 39.5 49.5 28 55C16.5 49.5 8 40.5 8 28.5V11.5L28 4Z"
          fill="url(#badgeShieldBg)"
          stroke="#7dd3fc"
          strokeWidth="2.5"
        />
        <path
          d="M28 9L43 14.8V28C43 37.2 36.6 44.3 28 49C19.4 44.3 13 37.2 13 28V14.8L28 9Z"
          fill="none"
          stroke="#e0f2fe"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M28 17.5L31.4 24.4L39 25.5L33.5 30.8L34.8 38.4L28 34.8L21.2 38.4L22.5 30.8L17 25.5L24.6 24.4L28 17.5Z"
          fill="#f8fafc"
        />
      </svg>
    );
  }

  if (variant === "crown") {
    return (
      <svg
        viewBox="0 0 56 60"
        className={className}
        style={{ filter: "drop-shadow(0 0 8px rgba(251, 191, 36, 0.48))", ...dimStyle }}
        aria-hidden="true"
      >
        <path
          d="M28 4L48 11.5V28.5C48 40.5 39.5 49.5 28 55C16.5 49.5 8 40.5 8 28.5V11.5L28 4Z"
          fill="#1b1b3a"
          stroke="#8a5a19"
          strokeWidth="2.5"
        />
        <path
          d="M14 23L20.5 29L28 17L35.5 29L42 23L39.5 38H16.5L14 23Z"
          fill="#fbbf24"
          stroke="#fef08a"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <rect x="16.5" y="38.5" width="23" height="4" rx="1.2" fill="#d97706" />
        <circle cx="14" cy="22" r="2.2" fill="#fde047" />
        <circle cx="28" cy="16" r="2.4" fill="#fef08a" />
        <circle cx="42" cy="22" r="2.2" fill="#fde047" />
      </svg>
    );
  }

  if (variant === "phantom") {
    return (
      <svg
        viewBox="0 0 56 60"
        className={className}
        style={{ filter: "drop-shadow(0 0 9px rgba(168, 85, 247, 0.55))", ...dimStyle }}
        aria-hidden="true"
      >
        <path
          d="M28 4L48 11.5V28.5C48 40.5 39.5 49.5 28 55C16.5 49.5 8 40.5 8 28.5V11.5L28 4Z"
          fill="#190e38"
          stroke="#9333ea"
          strokeWidth="2.4"
        />
        <path d="M28 13C19 16 14 25 14 38V44L28 50L42 44V38C42 25 37 16 28 13Z" fill="#4c1d95" />
        <path d="M28 19C22.5 21 20 26.5 20 34C20 38.5 23 41 28 42C33 41 36 38.5 36 34C36 26.5 33.5 21 28 19Z" fill="#080314" />
        <rect x="22.5" y="29" width="4" height="2.6" fill="#38e0ff" />
        <rect x="29.5" y="29" width="4" height="2.6" fill="#38e0ff" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 56 60"
      className={className}
      style={{ filter: "drop-shadow(0 0 7px rgba(56, 189, 248, 0.35))", ...dimStyle }}
      aria-hidden="true"
    >
      <path
        d="M28 4L48 11.5V28.5C48 40.5 39.5 49.5 28 55C16.5 49.5 8 40.5 8 28.5V11.5L28 4Z"
        fill="#0d2342"
        stroke="#2a79a8"
        strokeWidth="2.4"
      />
      <path d="M28 13L39 22L42 40L28 49L14 40L17 22L28 13Z" fill="#1b4d78" />
      <path d="M28 18L35 25L33 36L28 40L23 36L21 25L28 18Z" fill="#081a30" />
      <path d="M21 27L26.5 29L25.5 31L21 29.5V27Z" fill="#7dd3fc" />
      <path d="M35 27L29.5 29L30.5 31L35 29.5V27Z" fill="#7dd3fc" />
    </svg>
  );
}

/** Category miniature hexagon shield emblems matching the Categories panel */
export function CategoryHexIcon({
  category,
  className = "w-5 h-5",
}: {
  category: "phishing" | "identity" | "personal" | "trading";
  className?: string;
}) {
  const colors = {
    phishing: { fill: "#d93d54", stroke: "#fda4af", inner: "#3b0a18" },
    identity: { fill: "#e07a34", stroke: "#fdba74", inner: "#3d1a06" },
    personal: { fill: "#e5a922", stroke: "#fde68a", inner: "#3f2604" },
    trading: { fill: "#28b865", stroke: "#86efac", inner: "#06331b" },
  }[category];

  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <path
        d="M12 2L20.5 6.8V17.2L12 22L3.5 17.2V6.8L12 2Z"
        fill={colors.fill}
        stroke={colors.stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {category === "phishing" && (
        <path d="M12 7.5V12.5M12 15.8V16.2" stroke={colors.inner} strokeWidth="2.2" strokeLinecap="round" />
      )}
      {category === "identity" && (
        <path
          d="M12 8.2A2.3 2.3 0 1112 12.8A2.3 2.3 0 0112 8.2ZM8 16.5C8.5 14.3 10.2 13.5 12 13.5C13.8 13.5 15.5 14.3 16 16.5"
          stroke={colors.inner}
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {category === "personal" && (
        <path
          d="M9.5 11V9.5A2.5 2.5 0 0114.5 9.5V11M8.5 11H15.5V16.2H8.5V11Z"
          stroke={colors.inner}
          strokeWidth="1.7"
          strokeLinejoin="round"
          fill={colors.inner}
          fillOpacity="0.2"
        />
      )}
      {category === "trading" && (
        <path d="M8.5 12.2L11 14.8L15.8 9.6" stroke={colors.inner} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      )}
    </svg>
  );
}

export type AvatarVariant =
  | "phantom"
  | "headset"
  | "gamer_brown"
  | "trader_cyan"
  | "admin_gold"
  | "cool_violet"
  | "scout_teal"
  | "knight_rose";

/** Crisp pixel-art portraits for the Incoming Activity queue & Inspection Booth */
export function PlayerAvatar({
  variant,
  className = "w-12 h-12",
  large = false,
}: {
  variant: AvatarVariant;
  className?: string;
  large?: boolean;
}) {
  if (variant === "phantom") {
    return (
      <div
        className={`relative overflow-hidden rounded-lg bg-gradient-to-b from-[#1a224d] via-[#26164f] to-[#0f132e] ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(circle at 50% 62%, rgba(168, 85, 247, 0.55) 0%, transparent 70%)",
          }}
        />
        <svg viewBox="0 0 24 24" className="relative h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
          {/* Slight diagonal neon backdrop bars when large */}
          {large && (
            <g opacity="0.24" fill="#60a5fa">
              <rect x="0" y="14" width="3" height="10" />
              <rect x="20" y="11" width="4" height="13" />
              <rect x="4" y="17" width="2" height="7" />
            </g>
          )}
          {/* Black outline */}
          <path d="M8 3h8v1h2v2h1v4h1v4h2v2h1v8H1v-8h1v-2h2v-4h1V6h1V4h2V3z" fill="#070212" />
          {/* Purple hood */}
          <path d="M9 4h6v1h2v2h1v4h1v4h2v2h1v7H2v-7h1v-2h2v-4h1V7h1V5h2V4z" fill="#3b1675" />
          {/* Rim highlights */}
          <rect x="9" y="4" width="5" height="1" fill="#a855f7" />
          <rect x="7" y="5" width="2" height="2" fill="#9333ea" />
          <rect x="6" y="7" width="2" height="4" fill="#7e22ce" />
          <rect x="16" y="5" width="1" height="3" fill="#6b21a8" />
          {/* Void face */}
          <path d="M9 8h6v1h1v6h-1v1H9v-1H8V9h1V8z" fill="#06020e" />
          {/* Cloak lapels */}
          <rect x="3" y="18" width="4" height="6" fill="#5b21b6" />
          <rect x="17" y="18" width="4" height="6" fill="#2e1065" />
          <rect x="8" y="17" width="8" height="7" fill="#180a36" />
          <rect x="10" y="18" width="4" height="6" fill="#0f0524" />
          <rect x="11" y="17" width="2" height="7" fill="#3b82f6" opacity="0.25" />
          {/* Glowing pixel eyes */}
          <g className={large ? "animate-eye-pulse" : ""}>
            <rect x="9.5" y="11.5" width="2" height="1.4" fill="#38f2ff" />
            <rect x="12.8" y="11.5" width="2" height="1.4" fill="#38f2ff" />
          </g>
        </svg>
      </div>
    );
  }

  const palettes: Record<
    Exclude<AvatarVariant, "phantom">,
    { bg: string; hair: string; hairHi: string; skin: string; shirt: string; accent: string; headset?: boolean }
  > = {
    headset: {
      bg: "from-[#122652] to-[#0b1530]",
      hair: "#1e1b4b",
      hairHi: "#38bdf8",
      skin: "#f3c6a5",
      shirt: "#2563eb",
      accent: "#38bdf8",
      headset: true,
    },
    gamer_brown: {
      bg: "from-[#2d1e5a] to-[#131432]",
      hair: "#5c2b29",
      hairHi: "#9a4f3b",
      skin: "#f1be98",
      shirt: "#4f46e5",
      accent: "#a855f7",
      headset: true,
    },
    trader_cyan: {
      bg: "from-[#0e2d52] to-[#081933]",
      hair: "#38bdf8",
      hairHi: "#bae6fd",
      skin: "#e0f2fe",
      shirt: "#0284c7",
      accent: "#7dd3fc",
    },
    admin_gold: {
      bg: "from-[#3d2912] to-[#1a1830]",
      hair: "#f59e0b",
      hairHi: "#fde68a",
      skin: "#f6c9a0",
      shirt: "#334155",
      accent: "#fbbf24",
    },
    cool_violet: {
      bg: "from-[#251f52] to-[#10142f]",
      hair: "#6d28d9",
      hairHi: "#c4b5fd",
      skin: "#d6d9e8",
      shirt: "#4338ca",
      accent: "#818cf8",
    },
    scout_teal: {
      bg: "from-[#0c353a] to-[#09192a]",
      hair: "#0f766e",
      hairHi: "#5eead4",
      skin: "#f0c29e",
      shirt: "#14b8a6",
      accent: "#99f6e4",
    },
    knight_rose: {
      bg: "from-[#3f162c] to-[#18122b]",
      hair: "#be123c",
      hairHi: "#fda4af",
      skin: "#f5ccb0",
      shirt: "#475569",
      accent: "#fb7185",
    },
  };

  const p = palettes[variant];

  return (
    <div className={`relative overflow-hidden rounded-lg bg-gradient-to-b ${p.bg} ${className}`}>
      <svg viewBox="0 0 24 24" className="h-full w-full" shapeRendering="crispEdges" aria-hidden="true">
        {/* Shoulders / shirt outline */}
        <path d="M5 17h14v1h2v6H3v-6h2v-1z" fill="#090d1a" />
        <path d="M6 18h12v6H6v-6z" fill={p.shirt} />
        <rect x="4" y="19" width="2" height="5" fill={p.shirt} />
        <rect x="18" y="19" width="2" height="5" fill={p.shirt} />
        <rect x="10" y="18" width="4" height="2" fill={p.accent} />
        {/* Hair & head outline */}
        <path d="M6 5h12v1h1v3h1v4h-1v3h-2v2H7v-2H5v-3H4V9h1V6h1V5z" fill="#090d1a" />
        {/* Hair base */}
        <path d="M6 6h12v3h1v5h-2V9H7v5H5V9h1V6z" fill={p.hair} />
        <rect x="7" y="5" width="7" height="1" fill={p.hairHi} />
        <rect x="6" y="7" width="3" height="1" fill={p.hairHi} />
        {/* Face */}
        <path d="M7 9h10v6h-1v2H8v-2H7V9z" fill={p.skin} />
        {/* Fringe bangs */}
        <rect x="7" y="9" width="4" height="2" fill={p.hair} />
        <rect x="14" y="9" width="3" height="1" fill={p.hair} />
        {/* Eyes */}
        <rect x="9" y="12" width="2" height="2" fill="#0b1224" />
        <rect x="14" y="12" width="2" height="2" fill="#0b1224" />
        <rect x="9" y="12" width="1" height="1" fill="#ffffff" />
        <rect x="14" y="12" width="1" height="1" fill="#ffffff" />
        {/* Subtle mouth */}
        <rect x="11" y="15" width="2" height="1" fill="#7c2d12" opacity="0.55" />
        {/* Optional gaming headset */}
        {p.headset && (
          <>
            <rect x="5" y="10" width="2" height="4" fill="#0f172a" />
            <rect x="5" y="11" width="1" height="2" fill={p.accent} />
            <rect x="18" y="10" width="2" height="4" fill="#0f172a" />
            <rect x="19" y="11" width="1" height="2" fill={p.accent} />
            <rect x="5" y="14" width="3" height="1" fill={p.accent} />
          </>
        )}
      </svg>
    </div>
  );
}

/** Friendly pixel-art hooded cyber-bot mascot giving a thumbs up */
export function ProfileMascot({ className = "w-36 h-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 38"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 16px rgba(56, 189, 248, 0.36))" }}
    >
      {/* Hood & body dark outline */}
      <path d="M11 4h11v1h2v2h1v3h1v8h-1v2h2v2h1v10h-2v5H8v-5H6V22h2v-2h1v-2H8v-8h1V7h1V5h1V4z" fill="#060e26" />
      {/* Blue hoodie dome */}
      <path d="M12 5h9v1h2v2h1v9h-1v1H10v-1H9V8h1V6h2V5z" fill="#1d4ed8" />
      <rect x="12" y="5" width="7" height="1" fill="#60a5fa" />
      <rect x="10" y="7" width="2" height="5" fill="#3b82f6" />
      <rect x="22" y="7" width="1" height="5" fill="#1e3a8a" />
      {/* Visor face cavity */}
      <path d="M11 9h11v1h1v6h-1v1H11v-1h-1v-6h1V9z" fill="#050b1f" />
      <rect x="11" y="9" width="11" height="1" fill="#172554" />
      {/* Glowing smiling cyan eyes & mouth */}
      <g className="animate-eye-pulse">
        <rect x="13" y="12" width="2" height="1" fill="#67e8f9" />
        <rect x="12" y="13" width="1" height="1" fill="#22d3ee" />
        <rect x="15" y="13" width="1" height="1" fill="#22d3ee" />
        <rect x="18" y="12" width="2" height="1" fill="#67e8f9" />
        <rect x="17" y="13" width="1" height="1" fill="#22d3ee" />
        <rect x="20" y="13" width="1" height="1" fill="#22d3ee" />
        <rect x="15" y="15" width="3" height="1" fill="#38bdf8" />
      </g>
      {/* Headset band accents */}
      <rect x="8" y="10" width="2" height="5" fill="#0f172a" />
      <rect x="8" y="11" width="1" height="3" fill="#38bdf8" />
      <rect x="23" y="10" width="2" height="5" fill="#0f172a" />
      <rect x="24" y="11" width="1" height="3" fill="#38bdf8" />
      {/* Hoodie torso */}
      <path d="M9 19h15v2h2v10H7V21h2v-2z" fill="#2563eb" />
      <rect x="9" y="19" width="3" height="12" fill="#3b82f6" />
      <rect x="21" y="19" width="3" height="12" fill="#1e3a8a" />
      {/* Hood drawstrings */}
      <rect x="13" y="19" width="1" height="5" fill="#93c5fd" />
      <rect x="19" y="19" width="1" height="5" fill="#93c5fd" />
      {/* Tiny gold/blue shield patch on chest */}
      <path d="M15 24h3v4h-1v1h-1v-1h-1v-4z" fill="#fbbf24" />
      <rect x="16" y="25" width="1" height="2" fill="#0ea5e9" />
      {/* Bottom hoodie hem */}
      <rect x="9" y="31" width="15" height="2" fill="#1e40af" />
      {/* Thumbs up hand on right */}
      <path d="M26 19h2v2h3v5h-5v-7z" fill="#060e26" />
      <rect x="27" y="19" width="1" height="3" fill="#67e8f9" />
      <rect x="27" y="22" width="3" height="3" fill="#38bdf8" />
      <rect x="27" y="23" width="2" height="1" fill="#e0f2fe" />
    </svg>
  );
}

export type ProfileAvatarId = "phantom" | "cyber_girl" | "scout" | "trader";

/** Circular gamer avatar portrait for the Player Profile hero card */
export function ProfileAvatarPortrait({
  variant,
  className = "w-32 h-32",
}: {
  variant: ProfileAvatarId;
  className?: string;
}) {
  if (variant === "cyber_girl") {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <radialGradient id="pgBg" cx="50%" cy="45%" r="58%">
            <stop offset="0%" stopColor="#1e428a" />
            <stop offset="68%" stopColor="#0e224d" />
            <stop offset="100%" stopColor="#07122b" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="58" fill="url(#pgBg)" />
        {/* Hair back */}
        <path d="M26 58C26 30 42 18 61 18C81 18 93 34 92 56C91 74 87 88 80 96H34C27 84 26 70 26 58Z" fill="#2e1a1a" />
        {/* Ponytail swoop left */}
        <path d="M36 32C18 38 14 60 22 76C26 68 30 56 36 48Z" fill="#4f2a22" />
        <path d="M34 34C24 40 20 52 22 63" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" opacity="0.55" fill="none" />
        {/* Hoodie shoulders */}
        <path d="M18 112C22 92 37 82 60 82C83 82 98 92 102 112Z" fill="#1e293b" stroke="#0b1224" strokeWidth="3" />
        <path d="M40 86C46 96 52 101 60 101C68 101 74 96 80 86L72 82H48L40 86Z" fill="#334155" />
        <path d="M48 92V110M72 92V110" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        {/* Neck & face */}
        <rect x="52" y="72" width="16" height="16" rx="6" fill="#f2c4a0" />
        <path d="M40 48C40 34 50 28 62 28C74 28 83 36 83 51C83 67 74 79 62 79C50 79 40 67 40 48Z" fill="#f7cfb0" />
        {/* Warm cheek tint */}
        <ellipse cx="48" cy="63" rx="4.5" ry="2.2" fill="#fb7185" opacity="0.32" />
        <ellipse cx="75" cy="63" rx="4.5" ry="2.2" fill="#fb7185" opacity="0.32" />
        {/* Eyes */}
        <ellipse cx="51" cy="56" rx="4.8" ry="5.5" fill="#0f172a" />
        <ellipse cx="71" cy="56" rx="4.8" ry="5.5" fill="#0f172a" />
        <ellipse cx="51" cy="57" rx="3.5" ry="3.2" fill="#38bdf8" />
        <ellipse cx="71" cy="57" rx="3.5" ry="3.2" fill="#38bdf8" />
        <circle cx="52.6" cy="53.6" r="1.9" fill="#ffffff" />
        <circle cx="72.6" cy="53.6" r="1.9" fill="#ffffff" />
        {/* Smile */}
        <path d="M56 67C59 70 64 70 67 67" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Front bangs */}
        <path d="M38 48C38 30 50 21 63 22C77 23 86 33 85 50C80 41 74 37 68 42C66 36 61 35 56 44C52 38 46 39 38 48Z" fill="#4f2a22" />
        <path d="M46 27C56 23 68 24 76 30" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" fill="none" />
        {/* Glowing cyber headset */}
        <path d="M34 54C34 32 45 20 61 20C77 20 88 32 88 54" stroke="#0f172a" strokeWidth="6" fill="none" />
        <path d="M35 52C35 33 46 22 61 22C76 22 87 33 87 52" stroke="#38bdf8" strokeWidth="1.8" fill="none" opacity="0.7" />
        <rect x="28" y="48" width="12" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="34" cy="59" r="3.5" fill="#22d3ee" />
        <rect x="82" y="48" width="11" height="22" rx="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="87.5" cy="59" r="3" fill="#22d3ee" />
        {/* Mic boom */}
        <path d="M34 69C38 76 47 77 54 74" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="55" cy="73.5" r="2.2" fill="#38bdf8" />
      </svg>
    );
  }

  if (variant === "phantom") {
    return (
      <div className={`flex items-center justify-center rounded-full bg-gradient-to-b from-[#2b1463] to-[#0b061d] p-2 ${className}`}>
        <HoodedPhantomArt className="h-full w-full" />
      </div>
    );
  }

  return (
    <PlayerAvatar
      variant={variant === "trader" ? "trader_cyan" : "scout_teal"}
      large
      className={`rounded-full ${className}`}
    />
  );
}

/** Hexagon badge icons used on the Profile dashboard Badges row */
export function HexProfileBadge({
  tone,
  icon,
  unlocked,
  className = "w-16 h-16",
}: {
  tone: "emerald" | "cyan" | "purple" | "locked";
  icon: "check" | "mail" | "phantom" | "lock";
  unlocked: boolean;
  className?: string;
}) {
  const palette = unlocked
    ? {
        emerald: {
          fill: "#0f4f32",
          fill2: "#0a2b20",
          stroke: "#4ade80",
          glow: "rgba(34, 197, 94, 0.58)",
          iconColor: "#86efac",
        },
        cyan: {
          fill: "#0f467a",
          fill2: "#082042",
          stroke: "#38bdf8",
          glow: "rgba(56, 189, 248, 0.58)",
          iconColor: "#7dd3fc",
        },
        purple: {
          fill: "#3b1775",
          fill2: "#180a36",
          stroke: "#c084fc",
          glow: "rgba(192, 132, 252, 0.62)",
          iconColor: "#e879f9",
        },
        locked: {
          fill: "#162442",
          fill2: "#0c162b",
          stroke: "#475569",
          glow: "rgba(15, 23, 42, 0.3)",
          iconColor: "#64748b",
        },
      }[tone]
    : {
        fill: "#162442",
        fill2: "#0c162b",
        stroke: "#475569",
        glow: "rgba(15, 23, 42, 0.35)",
        iconColor: "#64748b",
      };

  const gradId = `hexGrad_${tone}_${unlocked ? "on" : "off"}_${icon}`;

  return (
    <svg
      viewBox="0 0 64 70"
      className={className}
      aria-hidden="true"
      style={{ filter: unlocked ? `drop-shadow(0 0 10px ${palette.glow})` : undefined }}
    >
      <defs>
        <linearGradient id={gradId} x1="32" y1="4" x2="32" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor={palette.fill} />
          <stop offset="1" stopColor={palette.fill2} />
        </linearGradient>
      </defs>
      <path
        d="M32 3L59 18.5V51.5L32 67L5 51.5V18.5L32 3Z"
        fill={`url(#${gradId})`}
        stroke={palette.stroke}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M32 8.5L54 21.2V48.8L32 61.5L10 48.8V21.2L32 8.5Z"
        fill="none"
        stroke={palette.stroke}
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      {icon === "check" && (
        <path
          d="M32 17L45 22.5V35C45 43.2 39.2 49.4 32 53C24.8 49.4 19 43.2 19 35V22.5L32 17Z"
          fill={palette.stroke}
          fillOpacity="0.25"
          stroke={palette.iconColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {icon === "check" && (
        <path
          d="M25.5 34.5L30.2 39.2L39 29.8"
          fill="none"
          stroke="#dcfce7"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {icon === "mail" && (
        <g>
          <rect x="17" y="24" width="30" height="22" rx="3" fill={palette.iconColor} fillOpacity="0.22" stroke={palette.iconColor} strokeWidth="2.6" />
          <path d="M18.5 26L32 36.5L45.5 26" fill="none" stroke={palette.iconColor} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {icon === "phantom" && (
        <g>
          <path d="M32 16C22 19 17 29 17 42L21 50H43L47 42C47 29 42 19 32 16Z" fill="#090315" stroke={palette.iconColor} strokeWidth="2.2" />
          <rect x="24" y="32" width="5.5" height="3" fill="#38f2ff" />
          <rect x="34.5" y="32" width="5.5" height="3" fill="#38f2ff" />
          <path d="M25 43L32 47L39 43" fill="none" stroke={palette.iconColor} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {icon === "lock" && (
        <g>
          <path d="M25 32V27A7 7 0 0139 27V32" fill="none" stroke={palette.iconColor} strokeWidth="3.2" strokeLinecap="round" />
          <rect x="21" y="32" width="22" height="17" rx="3.5" fill={palette.iconColor} fillOpacity="0.28" stroke={palette.iconColor} strokeWidth="2.4" />
          <circle cx="32" cy="39.5" r="2.2" fill={palette.iconColor} />
          <rect x="30.9" y="40.5" width="2.2" height="4.5" rx="1" fill={palette.iconColor} />
        </g>
      )}
    </svg>
  );
}
