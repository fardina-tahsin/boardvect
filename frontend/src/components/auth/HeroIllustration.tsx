export default function HeroIllustration() {
  return (
    <>
      <svg className="absolute inset-0 z-0 h-full w-full" viewBox="0 0 600 720" preserveAspectRatio="none">
        <defs>
          <pattern id="dotgrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#A9BEDD" opacity="0.35" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="600" height="720" fill="url(#dotgrid)" />

        <g stroke="#FFF785" strokeWidth="2" opacity="0.55" fill="none" strokeLinecap="round">
          <path d="M28 60 V28 H60" />
          <path d="M28 660 V692 H60" />
          <path d="M572 28 H540 M572 28 V60" />
        </g>

        <path d="M180 392 L165 430" stroke="#A9BEDD" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />

        <polygon points="90,262 182,236 252,292 228,382 128,392 66,332"
          fill="#6082B6" fillOpacity="0.10" stroke="#FFF785" strokeWidth="1.6" strokeDasharray="6 5" />
        <circle cx="90" cy="262" r="4" fill="#A9BEDD" />
        <circle cx="252" cy="292" r="4" fill="#A9BEDD" />
        <circle cx="228" cy="382" r="4" fill="#A9BEDD" />
        <circle cx="128" cy="392" r="4" fill="#A9BEDD" />
        <circle cx="66" cy="332" r="4" fill="#A9BEDD" />

        <circle cx="182" cy="236" r="14" fill="#FFF785" opacity="0.18">
          <animate attributeName="r" values="10;16;10" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.28;0.05;0.28" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="182" cy="236" r="5" fill="#FFF785" />

        <g opacity="0.9">
          <rect x="70" y="470" width="52" height="168" rx="10" fill="#041130" fillOpacity="0.28" stroke="#A9BEDD" strokeOpacity="0.4" />
          <rect x="80" y="486" width="32" height="10" rx="3" fill="#A9BEDD" opacity="0.4" />
          <rect x="80" y="504" width="32" height="10" rx="3" fill="#A9BEDD" opacity="0.4" />

          <rect x="136" y="430" width="52" height="208" rx="10" fill="#041130" fillOpacity="0.28" stroke="#A9BEDD" strokeOpacity="0.4" />
          <rect x="146" y="446" width="32" height="10" rx="3" fill="#A9BEDD" opacity="0.4" />
          <rect x="146" y="464" width="32" height="10" rx="3" fill="#A9BEDD" opacity="0.4" />
          <rect x="146" y="482" width="32" height="10" rx="3" fill="#A9BEDD" opacity="0.4" />

          <rect x="202" y="500" width="52" height="138" rx="10" fill="#041130" fillOpacity="0.28" stroke="#FFF785" strokeOpacity="0.5" />
          <rect x="212" y="516" width="32" height="10" rx="3" fill="#FFF785" opacity="0.55" />
        </g>
      </svg>

      <div className="absolute left-7.5 top-6.5 z-2 flex items-center gap-4.75 font-mono text-[10px] tracking-[0.08em] text-glaucous-light/65">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-solar-flare shadow-[0_0_6px_1px_rgba(255,247,133,0.8)]" />
        SYSTEM ONLINE
      </div>
    </>
  );
}