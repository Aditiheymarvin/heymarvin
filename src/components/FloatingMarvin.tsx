// Recreation of the Figma "Workspaces" mascot mark (node 1021:1791 — "floating marvin" +
// "Component 32" orbit rings). The exact vector bytes for that node could not be pulled into
// this repo (Figma asset hosts are blocked by the environment's egress policy), so the mascot
// is redrawn here from the rendered reference using this repo's existing `marvin` palette.

export function FloatingMarvin({ size = 160 }: { size?: number }) {
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Orbit rings ("Component 32") */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 animate-marvin-orbit"
        style={{ width: size, height: size }}
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="#E0E7FF"
          strokeWidth="1.5"
          strokeDasharray="2 8"
        />
      </svg>
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 animate-marvin-orbit-reverse"
        style={{ width: size, height: size }}
      >
        <circle
          cx="100"
          cy="100"
          r="74"
          fill="none"
          stroke="#C7D2FE"
          strokeWidth="1.5"
          strokeDasharray="1 10"
        />
      </svg>

      {/* Floating mascot */}
      <svg
        viewBox="0 0 200 200"
        className="relative animate-marvin-float"
        style={{ width: size * 0.62, height: size * 0.62 }}
      >
        {/* ears */}
        <circle cx="58" cy="82" r="30" fill="#6366F1" />
        <circle cx="142" cy="82" r="30" fill="#6366F1" />

        {/* antenna */}
        <path d="M96 55 C88 42, 80 34, 74 26" stroke="#4338CA" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="73" cy="24" r="6" fill="#4338CA" />

        {/* body with scalloped feet */}
        <rect x="40" y="55" width="120" height="95" rx="42" fill="#4F46E5" />
        <circle cx="58" cy="150" r="13" fill="#4F46E5" />
        <circle cx="86" cy="154" r="13" fill="#4F46E5" />
        <circle cx="114" cy="154" r="13" fill="#4F46E5" />
        <circle cx="142" cy="150" r="13" fill="#4F46E5" />

        {/* eyes */}
        {[78, 122].map(cx => (
          <g key={cx}>
            <circle cx={cx} cy="98" r="21" fill="#FFFFFF" />
            <circle cx={cx} cy="98" r="21" fill="none" stroke="#FDA4AF" strokeWidth="2" />
            <circle cx={cx} cy="98" r="12" fill="#F43F5E" />
            <circle cx={cx - 3} cy="95" r="3.5" fill="#1E1B4B" />
          </g>
        ))}
      </svg>
    </div>
  )
}
