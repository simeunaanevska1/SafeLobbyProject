import React from "react";

/** Card 1 Art: Angled cyber laptop with glowing crimson warning triangle */
export function VirusLaptopArt({ className = "w-28 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 14px rgba(56, 189, 248, 0.45))" }}
    >
      {/* Ambient red/blue aura */}
      <ellipse cx="62" cy="46" rx="40" ry="30" fill="#2563eb" fillOpacity="0.22" />
      <ellipse cx="60" cy="42" rx="18" ry="16" fill="#ef4444" fillOpacity="0.24" />
      {/* Alert spark ticks around screen */}
      <path d="M22 25L15 20M21 35L13 35M96 22L103 17M99 33L106 32" stroke="#f43f5e" strokeWidth="2.8" strokeLinecap="round" />
      {/* Screen lid */}
      <path
        d="M30 14L90 10C93 10 95 12 94.5 15L88 61L24 58L27 17C27.2 15.2 28.4 14.1 30 14Z"
        fill="#081b3b"
        stroke="#38bdf8"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Inner screen */}
      <path d="M32 18L89 14.5L83.5 55L29 53L32 18Z" fill="#0d295c" />
      {/* Crimson warning triangle */}
      <path
        d="M59.5 22L74.5 47H43.5L59.5 22Z"
        fill="#ef4444"
        stroke="#fca5a5"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.8))" }}
      />
      <path d="M59 31V38.5" stroke="#fff1f2" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="59" cy="42.5" r="1.9" fill="#fff1f2" />
      {/* Laptop keyboard base */}
      <path
        d="M22 59L89 62L106 76C108 77.6 106.8 80 104.5 80H14.5C11.8 80 10.6 77.2 12.6 75.5L22 59Z"
        fill="#1e3a8a"
        stroke="#60a5fa"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M24 63L87 65.5L96 74H18L24 63Z" fill="#0b1f47" />
      <path d="M27 67H84M24 70.5H89" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 3" />
      {/* Edge bevel highlight */}
      <path d="M14 78H104" stroke="#93c5fd" strokeWidth="1.5" strokeOpacity="0.6" strokeLinecap="round" />
    </svg>
  );
}

/** Card 2 Art: Glowing cyan envelope caught on a metallic phishing hook */
export function PhishingHookArt({ className = "w-28 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 14px rgba(45, 212, 191, 0.5))" }}
    >
      {/* Swirl aura behind */}
      <ellipse cx="60" cy="48" rx="40" ry="30" fill="#14b8a6" fillOpacity="0.2" />
      <path
        d="M32 69C19 56 22 31 38 20"
        stroke="#2dd4bf"
        strokeOpacity="0.55"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M90 28C101 41 99 65 82 77"
        stroke="#2dd4bf"
        strokeOpacity="0.5"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Angled glowing envelope */}
      <g transform="rotate(-11 52 54)">
        <rect
          x="22"
          y="33"
          width="58"
          height="39"
          rx="5"
          fill="#0ea5e9"
          fillOpacity="0.32"
          stroke="#a5f3fc"
          strokeWidth="2.8"
        />
        <rect x="25" y="36" width="52" height="33" rx="3" fill="#bae6fd" fillOpacity="0.88" />
        <path
          d="M25 37L51 56L77 37"
          fill="none"
          stroke="#0c4a6e"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M26 67L42 52M76 67L60 52" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Metallic fishhook catching the envelope */}
      <path
        d="M84 10V47C84 57 76.5 64 67.5 64C59 64 53.5 58 53.5 50.5C53.5 45.5 56 41.5 60 39.5"
        stroke="#062038"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d="M84 10V47C84 57 76.5 64 67.5 64C59 64 53.5 58 53.5 50.5C53.5 45.5 56 41.5 60 39.5"
        stroke="#cbd5e1"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M83 14V46C83 54.5 76.5 61 68.5 61"
        stroke="#f8fafc"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Hook barb tip */}
      <path d="M58 36L63 40L57 44" fill="#e2e8f0" stroke="#062038" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="84" cy="11" r="3.2" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
    </svg>
  );
}

/** Card 3 Art: Hooded scammer with glowing red eyes behind a laptop */
export function ScammerLaptopArt({ className = "w-28 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 14px rgba(245, 158, 11, 0.35))" }}
    >
      {/* Warm gold circuit background aura */}
      <ellipse cx="60" cy="48" rx="42" ry="30" fill="#d97706" fillOpacity="0.2" />
      <g fill="#fbbf24" opacity="0.28">
        <rect x="20" y="20" width="8" height="8" rx="1" />
        <rect x="92" y="24" width="6" height="6" rx="1" />
        <rect x="86" y="42" width="5" height="5" rx="1" />
        <rect x="24" y="44" width="4" height="4" rx="1" />
      </g>
      {/* Hooded figure silhouette */}
      <path
        d="M60 12C43 13 33 27 32 45L26 66H94L88 45C87 27 77 13 60 12Z"
        fill="#111827"
        stroke="#f59e0b"
        strokeOpacity="0.6"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Hood folds */}
      <path d="M36 42C38 28 46 18 60 16C74 18 82 28 84 42" stroke="#38bdf8" strokeOpacity="0.22" strokeWidth="1.6" />
      {/* Dark face void */}
      <path d="M60 22C49 24 44 33 44 45C44 55 51 60 60 60C69 60 76 55 76 45C76 33 71 24 60 22Z" fill="#030712" />
      {/* Menacing glowing red eyes */}
      <path
        d="M49 41L56.5 43.2L55.2 46L48.5 43.8Z"
        fill="#ff3b4e"
        style={{ filter: "drop-shadow(0 0 6px rgba(239, 68, 68, 0.95))" }}
      />
      <path
        d="M71 41L63.5 43.2L64.8 46L71.5 43.8Z"
        fill="#ff3b4e"
        style={{ filter: "drop-shadow(0 0 6px rgba(239, 68, 68, 0.95))" }}
      />
      {/* Front laptop facing viewer */}
      <rect
        x="34"
        y="53"
        width="52"
        height="31"
        rx="4"
        fill="#1e293b"
        stroke="#64748b"
        strokeWidth="2"
      />
      <rect x="37" y="56" width="46" height="25" rx="2" fill="#0f172a" />
      <rect x="24" y="83" width="72" height="5" rx="2.5" fill="#334155" stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="60" cy="68.5" r="3" fill="#475569" opacity="0.55" />
    </svg>
  );
}

/** Card 4 Art: Glowing cyan chain link + red warning triangle */
export function CheckLinksArt({ className = "w-28 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      className={className}
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 14px rgba(168, 85, 247, 0.5))" }}
    >
      <ellipse cx="60" cy="48" rx="40" ry="30" fill="#9333ea" fillOpacity="0.22" />
      {/* Interlocking diagonal cyan chain links */}
      <g transform="rotate(-42 54 46)">
        {/* Back link */}
        <rect
          x="18"
          y="34"
          width="40"
          height="22"
          rx="11"
          fill="none"
          stroke="#0f172a"
          strokeWidth="12"
        />
        <rect
          x="18"
          y="34"
          width="40"
          height="22"
          rx="11"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="7.5"
        />
        {/* Front link */}
        <rect
          x="44"
          y="34"
          width="40"
          height="22"
          rx="11"
          fill="none"
          stroke="#0f172a"
          strokeWidth="12"
        />
        <rect
          x="44"
          y="34"
          width="40"
          height="22"
          rx="11"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="7.5"
        />
        <path d="M52 36H74" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      </g>
      {/* Overlapping warning triangle */}
      <path
        d="M78 44L99 80H57L78 44Z"
        fill="#ef4444"
        stroke="#fecaca"
        strokeWidth="2.4"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 0 10px rgba(239, 68, 68, 0.8))" }}
      />
      <path d="M78 55V66.5" stroke="#fff1f2" strokeWidth="4" strokeLinecap="round" />
      <circle cx="78" cy="72.5" r="2.4" fill="#fff1f2" />
    </svg>
  );
}

/** Small pixel-art glowing blue envelope for the Fun Fact card */
export function PixelMailArt({ className = "w-11 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 18"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 0 8px rgba(56, 189, 248, 0.65))" }}
    >
      <rect x="0" y="1" width="22" height="16" fill="#0f172a" />
      <rect x="1" y="2" width="20" height="14" fill="#1d4ed8" />
      <rect x="2" y="3" width="18" height="12" fill="#93c5fd" />
      <rect x="2" y="3" width="18" height="2" fill="#dbeafe" />
      <path d="M2 4h2v2h2v2h2v2h6V8h2V6h2V4h2v1H2V4z" fill="#60a5fa" opacity="0.35" />
      <path d="M2 4h2v1h2v1h2v1h2v1h2V7h2V6h2V5h2V4h2v2h-2v1h-2v1h-2v1h-2v1h-2V9H8V8H6V7H4V6H2V4z" fill="#1e3a8a" />
      <rect x="2" y="14" width="18" height="1" fill="#3b82f6" />
    </svg>
  );
}
