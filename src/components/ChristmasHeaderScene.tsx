import React from "react";

export const ChristmasBrandHat: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 36 28"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Drooping red felt Santa hat body */}
    <path
      d="M5 18 C7 8, 17 2, 26 6 C30 8, 31 12, 29 15 C27 13, 24 12, 21 15 L22 19 Z"
      fill="#dc2626"
      stroke="#991b1b"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    {/* Subtle highlight fold */}
    <path
      d="M9 15 C11 9, 17 5.5, 23 7.5"
      fill="none"
      stroke="#fca5a5"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.6"
    />
    {/* Fluffy white fur brim */}
    <rect
      x="3"
      y="16.5"
      width="21"
      height="5.5"
      rx="2.75"
      fill="#f8fafc"
      stroke="#cbd5e1"
      strokeWidth="0.7"
    />
    {/* White fluffy pom-pom */}
    <circle cx="30" cy="15.5" r="3.4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
  </svg>
);

export const ChristmasFestiveScene: React.FC<{ compact?: boolean; className?: string }> = React.memo(
  ({ compact = false, className = "inline-flex" }) => {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none items-center shrink-0 ${className}`}
      >
        <svg
          viewBox="0 0 212 44"
          className={compact ? "h-7 w-auto" : "h-7 lg:h-8 xl:h-9 w-auto"}
        >
          <defs>
            <linearGradient id="xmasSleighGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
            <linearGradient id="xmasTreeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
          </defs>

          {/* Subtle snowy ground under tree and presents */}
          <ellipse cx="174" cy="40.5" rx="34" ry="2.6" fill="rgba(224, 242, 254, 0.32)" />

          {/* Gliding Santa & Reindeers group */}
          <g className="xmas-sleigh-glide">
            {/* Reins connecting sleigh to reindeers */}
            <path
              d="M52 24 C66 22, 82 20, 108 18"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="0.9"
              strokeDasharray="2 1.5"
              opacity="0.85"
            />
            <path
              d="M52 27 C69 26, 86 23, 126 20"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.85"
              opacity="0.8"
            />

            {/* Sleigh + Santa */}
            <g transform="translate(6, 10)">
              {/* Sleigh runner */}
              <path
                d="M4 26 L36 26 C41 26, 44 23, 44 20"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <line x1="12" y1="22" x2="10" y2="26" stroke="#bae6fd" strokeWidth="1.4" />
              <line x1="29" y1="22" x2="29" y2="26" stroke="#bae6fd" strokeWidth="1.4" />

              {/* Gift bag in back of sleigh */}
              <circle cx="11" cy="15" r="5.5" fill="#15803d" stroke="#86efac" strokeWidth="0.7" />
              <rect x="10" y="9" width="3" height="2" rx="1" fill="#38bdf8" />

              {/* Santa torso & arm */}
              <circle cx="24" cy="14" r="5" fill="#dc2626" />
              <rect x="19" y="13.5" width="10" height="1.8" fill="#0f172a" />
              {/* Santa head, beard, hat */}
              <circle cx="25" cy="8.5" r="3.2" fill="#fed7aa" />
              <path d="M22 9.5 Q25 14 28 9.5 Z" fill="#ffffff" />
              <path d="M21.8 7 C22.5 3.2, 26.5 2.5, 29.2 5.2 L28.5 7 Z" fill="#dc2626" />
              <rect x="21.4" y="6.3" width="7.2" height="1.6" rx="0.8" fill="#ffffff" />
              <circle cx="29.5" cy="5.3" r="1.1" fill="#ffffff" />

              {/* Sleigh body */}
              <path
                d="M5 17 C6 22, 11 23, 20 23 L36 23 C40 23, 42 19, 41 16 L33 16 L31 19 L14 19 L8 15 Z"
                fill="url(#xmasSleighGrad)"
                stroke="#fecaca"
                strokeWidth="0.7"
              />
            </g>

            {/* Reindeer 1 (Back reindeer) */}
            <g transform="translate(72, 11)">
              <ellipse cx="10" cy="13" rx="6.5" ry="3.4" fill="#92400e" />
              {/* Leaping legs */}
              <path d="M5 15 L2 21 M8 15 L7 21 M13 15 L16 20 M15 15 L19 19" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" />
              {/* Neck & head */}
              <path d="M14 11 L17 6" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="19" cy="6.2" rx="3.4" ry="2.2" fill="#a16207" />
              {/* Antlers */}
              <path d="M17.5 4.2 L16.2 1 M17 2.5 L15 2 M19 4 L20.5 0.8 M19.6 2.3 L21.4 2" stroke="#e2e8f0" strokeWidth="1" strokeLinecap="round" />
              <circle cx="22" cy="6" r="1" fill="#0f172a" />
            </g>

            {/* Reindeer 2 (Rudolph lead reindeer with glowing red nose) */}
            <g transform="translate(102, 8)">
              <ellipse cx="10" cy="13" rx="6.8" ry="3.6" fill="#b45309" />
              {/* Festive collar */}
              <path d="M13 10.5 L16 12.5" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
              {/* Leaping legs */}
              <path d="M5 15 L1.5 21 M8 15 L7 21 M13.5 15 L17 19.5 M15.5 15 L20 18.5" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
              {/* Neck & head */}
              <path d="M14 11 L17.5 5.8" stroke="#b45309" strokeWidth="3.3" strokeLinecap="round" />
              <ellipse cx="19.5" cy="6" rx="3.6" ry="2.3" fill="#b45309" />
              {/* Antlers */}
              <path d="M18 4 L16.5 0.6 M17.3 2.2 L15.2 1.7 M19.5 3.8 L21.2 0.5 M20.2 2 L22 1.7" stroke="#f1f5f9" strokeWidth="1.05" strokeLinecap="round" />
              {/* Rudolph red nose */}
              <circle cx="23.2" cy="5.8" r="1.7" fill="#ef4444" />
              <circle cx="23.2" cy="5.8" r="3" fill="rgba(239, 68, 68, 0.35)" className="xmas-twinkle" />
            </g>
          </g>

          {/* Christmas Tree */}
          <g transform="translate(148, 2)">
            {/* Trunk */}
            <rect x="13.5" y="31" width="5" height="7" rx="1" fill="#78350f" />
            {/* Layered evergreen tiers */}
            <polygon points="16,4 7,16 25,16" fill="url(#xmasTreeGrad)" />
            <polygon points="16,11 4.5,24 27.5,24" fill="url(#xmasTreeGrad)" />
            <polygon points="16,18 2,33 30,33" fill="url(#xmasTreeGrad)" />
            {/* Star topper */}
            <polygon
              points="16,0.5 17.3,3.3 20.3,3.6 18,5.6 18.7,8.5 16,6.9 13.3,8.5 14,5.6 11.7,3.6 14.7,3.3"
              fill="#38bdf8"
              stroke="#e0f2fe"
              strokeWidth="0.5"
              className="xmas-twinkle"
            />
            {/* Festive ornaments & twinkling lights */}
            <circle cx="13" cy="13.5" r="1.35" fill="#ef4444" className="xmas-twinkle" />
            <circle cx="19" cy="14" r="1.2" fill="#38bdf8" />
            <circle cx="10.5" cy="21" r="1.4" fill="#ffffff" className="xmas-twinkle" />
            <circle cx="17" cy="20" r="1.35" fill="#ef4444" />
            <circle cx="22.5" cy="22" r="1.25" fill="#38bdf8" className="xmas-twinkle" />
            <circle cx="8" cy="29.5" r="1.45" fill="#38bdf8" />
            <circle cx="15" cy="28.5" r="1.5" fill="#ef4444" className="xmas-twinkle" />
            <circle cx="22.5" cy="30" r="1.45" fill="#ffffff" />
          </g>

          {/* Wrapped Presents beside/under the Christmas Tree */}
          <g transform="translate(178, 22)">
            {/* Tall sky-blue gift box */}
            <rect x="2" y="4" width="12" height="14" rx="1.6" fill="#0284c7" stroke="#bae6fd" strokeWidth="0.6" />
            <rect x="7" y="4" width="2.2" height="14" fill="#f8fafc" />
            <rect x="2" y="9.8" width="12" height="2.2" fill="#f8fafc" />
            <path d="M8.1 4 C6.5 1.5, 4 2.5, 6 4 M8.1 4 C9.7 1.5, 12.2 2.5, 10.2 4" fill="none" stroke="#f8fafc" strokeWidth="1.2" />

            {/* Front red gift box */}
            <rect x="11" y="9" width="13" height="9.5" rx="1.5" fill="#dc2626" stroke="#fecaca" strokeWidth="0.6" />
            <rect x="16.4" y="9" width="2.2" height="9.5" fill="#38bdf8" />
            <rect x="11" y="12.7" width="13" height="2" fill="#38bdf8" />
            <path d="M17.5 9 C16 6.8, 13.8 7.5, 15.6 9 M17.5 9 C19 6.8, 21.2 7.5, 19.4 9" fill="none" stroke="#38bdf8" strokeWidth="1.15" />

            {/* Small emerald accent gift box */}
            <rect x="22" y="12" width="8.5" height="6.5" rx="1.2" fill="#16a34a" stroke="#bbf7d0" strokeWidth="0.5" />
            <rect x="25.5" y="12" width="1.5" height="6.5" fill="#f8fafc" />
            <rect x="22" y="14.5" width="8.5" height="1.5" fill="#f8fafc" />
          </g>
        </svg>
      </div>
    );
  }
);

ChristmasFestiveScene.displayName = "ChristmasFestiveScene";
