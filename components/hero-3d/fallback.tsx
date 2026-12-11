/**
 * Fallback estático del hero 3D (SVG).
 * Escena de playa con sol poniente, para SSR y móviles/reduce-motion.
 */
export function HeroFallback() {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 w-full h-full opacity-90"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="hf-sun" cx="30%" cy="60%" r="40%">
          <stop offset="0" stopColor="#ff7a3d" />
          <stop offset="1" stopColor="#ff5a1a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hf-ocean" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0a1a3a" />
          <stop offset="1" stopColor="#1a1a2e" />
        </linearGradient>
        <linearGradient id="hf-sand" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a1a24" />
          <stop offset="1" stopColor="#0a0a14" />
        </linearGradient>
      </defs>

      {/* Sol poniente */}
      <circle cx="340" cy="430" r="90" fill="#ff5a1a" />
      <circle cx="340" cy="430" r="150" fill="url(#hf-sun)" opacity="0.4" />

      {/* Océano */}
      <rect x="0" y="470" width="1200" height="180" fill="url(#hf-ocean)" />

      {/* Reflejo del sol en el agua (línea cálida) */}
      <path
        d="M 230 480 L 450 480 L 380 520 L 300 520 Z"
        fill="#ff7a3d"
        opacity="0.35"
      />

      {/* Arena */}
      <rect x="0" y="640" width="1200" height="160" fill="url(#hf-sand)" />

      {/* Palmeras izquierda */}
      <g transform="translate(90, 520)">
        <rect x="-4" y="0" width="8" height="140" fill="#2a1a0e" />
        <g transform="translate(0,-10)">
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <path
                key={i}
                d={`M 0 0 Q ${Math.cos(a) * 25} ${
                  -10 + Math.sin(a) * 8
                } ${Math.cos(a) * 55} ${Math.sin(a) * 18}`}
                stroke="#0a2420"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            );
          })}
        </g>
      </g>

      {/* Palmera derecha */}
      <g transform="translate(1080, 540)">
        <rect x="-4" y="0" width="8" height="120" fill="#2a1a0e" />
        <g transform="translate(0,-5)">
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <path
                key={i}
                d={`M 0 0 Q ${Math.cos(a) * 22} ${
                  -10 + Math.sin(a) * 7
                } ${Math.cos(a) * 50} ${Math.sin(a) * 16}`}
                stroke="#0a2420"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            );
          })}
        </g>
      </g>
    </svg>
  );
}
