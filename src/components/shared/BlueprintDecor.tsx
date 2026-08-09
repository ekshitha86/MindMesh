/**
 * BlueprintDecor — Fixed SVG wireframe decoration layer
 *
 * Recreates the "blueprint schematic" look from the reference image:
 * white thin-line UI mockup outlines + connection lines + node dots
 * sitting behind all page content.
 */
export function BlueprintDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* White wireframe lines — dark mode */}
          <style>{`
            /* Light mode — dark sketch lines */
            .bp-major  { stroke: oklch(0.14 0.008 255); fill: none; stroke-width: 1.2;  opacity: 0.18; }
            .bp-minor  { stroke: oklch(0.14 0.008 255); fill: none; stroke-width: 0.85; opacity: 0.10; }
            .bp-inner  { stroke: oklch(0.14 0.008 255); fill: none; stroke-width: 0.6;  opacity: 0.07; }
            .bp-conn   { stroke: oklch(0.14 0.008 255); fill: none; stroke-width: 1;    opacity: 0.20; stroke-linecap: round; }
            .bp-dot    { fill: oklch(0.14 0.008 255);   opacity: 0.70; }
            .bp-dot-sm { fill: oklch(0.14 0.008 255);   opacity: 0.35; }

            /* Dark mode — light sketch lines */
            .dark .bp-major  { stroke: oklch(0.92 0.005 255); opacity: 0.20; }
            .dark .bp-minor  { stroke: oklch(0.92 0.005 255); opacity: 0.11; }
            .dark .bp-inner  { stroke: oklch(0.92 0.005 255); opacity: 0.07; }
            .dark .bp-conn   { stroke: oklch(0.88 0.14 85);   opacity: 0.25; }
            .dark .bp-dot    { fill: oklch(0.88 0.14 85);     opacity: 0.85; }
            .dark .bp-dot-sm { fill: oklch(0.92 0.005 255);   opacity: 0.40; }
          `}</style>

          {/* Animated dash for connection lines */}
          <marker id="conn-dot" markerWidth="6" markerHeight="6" refX="3" refY="3">
            <circle cx="3" cy="3" r="2.5" className="bp-dot" />
          </marker>
        </defs>

        {/* ── LEFT PANEL — browser/app mockup ──────────────────────── */}
        {/* Outer frame */}
        <rect x="28"  y="55"  width="270" height="420" rx="6" className="bp-major" />
        {/* Title bar */}
        <line x1="28" y1="90"  x2="298" y2="90"  className="bp-minor" />
        {/* 3 dots (traffic lights) */}
        <circle cx="50"  cy="72" r="4" className="bp-dot-sm" />
        <circle cx="64"  cy="72" r="4" className="bp-dot-sm" />
        <circle cx="78"  cy="72" r="4" className="bp-dot-sm" />

        {/* Inner image block */}
        <rect x="48"  y="106" width="110" height="80" rx="3" className="bp-minor" />
        {/* Grid lines inside image block */}
        <line x1="48"  y1="133" x2="158" y2="133" className="bp-inner" />
        <line x1="48"  y1="160" x2="158" y2="160" className="bp-inner" />
        <line x1="103" y1="106" x2="103" y2="186" className="bp-inner" />

        {/* List items */}
        <rect x="48"  y="200" width="222" height="10" rx="2" className="bp-inner" />
        <rect x="48"  y="218" width="170" height="10" rx="2" className="bp-inner" />
        <rect x="48"  y="236" width="200" height="10" rx="2" className="bp-inner" />
        <rect x="48"  y="254" width="140" height="10" rx="2" className="bp-inner" />

        {/* Grid table area */}
        <rect x="48"  y="280" width="222" height="170" rx="2" className="bp-minor" />
        <line x1="48"  y1="310" x2="270" y2="310" className="bp-inner" />
        <line x1="48"  y1="340" x2="270" y2="340" className="bp-inner" />
        <line x1="48"  y1="370" x2="270" y2="370" className="bp-inner" />
        <line x1="48"  y1="400" x2="270" y2="400" className="bp-inner" />
        <line x1="123" y1="280" x2="123" y2="450" className="bp-inner" />
        <line x1="196" y1="280" x2="196" y2="450" className="bp-inner" />

        {/* ── CENTER PANEL — main card/content area ───────────────── */}
        <rect x="360" y="32"  width="480" height="580" rx="6" className="bp-major" />
        {/* Header bar */}
        <line x1="360" y1="76"  x2="840" y2="76"  className="bp-minor" />
        {/* Dots */}
        <circle cx="385" cy="54" r="4" className="bp-dot-sm" />
        <circle cx="401" cy="54" r="4" className="bp-dot-sm" />
        <circle cx="417" cy="54" r="4" className="bp-dot-sm" />

        {/* Large media/image placeholder */}
        <rect x="388" y="100" width="424" height="295" rx="4" className="bp-minor" />
        {/* Mountain / chart shape inside */}
        <polyline
          points="388,395 460,280 530,340 620,200 700,310 760,250 812,320 812,395"
          className="bp-minor"
          style={{ opacity: 0.12 }}
        />
        {/* Gradient blob shapes */}
        <rect x="420" y="240" width="130" height="120" rx="60" className="bp-inner" />

        {/* Bottom bar inside center panel */}
        <rect x="388" y="410" width="424" height="50" rx="3" className="bp-minor" />
        <line x1="530" y1="410" x2="530" y2="460" className="bp-inner" />
        <line x1="670" y1="410" x2="670" y2="460" className="bp-inner" />

        {/* Tab items row */}
        <rect x="388" y="476" width="130" height="30" rx="3" className="bp-inner" />
        <rect x="528" y="476" width="130" height="30" rx="3" className="bp-inner" />
        <rect x="668" y="476" width="144" height="30" rx="3" className="bp-inner" />

        {/* ── RIGHT PANEL — phone / widget stack ──────────────────── */}
        {/* Phone frame */}
        <rect x="944" y="32"  width="160" height="275" rx="18" className="bp-major" />
        {/* Phone camera notch */}
        <rect x="1004" y="42" width="40"  height="8"   rx="4"  className="bp-inner" />
        {/* Phone screen content */}
        <rect x="960"  y="68"  width="128" height="200" rx="4"  className="bp-inner" />
        <line x1="960"  y1="120" x2="1088" y2="120" className="bp-inner" />
        <line x1="960"  y1="160" x2="1088" y2="160" className="bp-inner" />
        <rect x="968"  y="130" width="60"  height="22"  rx="2"  className="bp-inner" />

        {/* Star rating widget */}
        <rect x="944"  y="330" width="160" height="55"  rx="6"  className="bp-major" />
        {/* 5 star placeholders */}
        {[960, 982, 1004, 1026, 1048].map((x, i) => (
          <rect key={i} x={x} y="348" width="16" height="16" rx="2" className="bp-inner" />
        ))}
        {/* Rating button outline */}
        <rect x="1080" y="348" width="18" height="16" rx="3" className="bp-minor" />

        {/* Play / media widget */}
        <rect x="944"  y="402" width="160" height="55"  rx="6"  className="bp-major" />
        {/* Play button triangle */}
        <polygon points="976,415 976,445 1006,430" className="bp-minor" />
        <rect x="1018" y="418" width="70"  height="8"   rx="2"  className="bp-inner" />
        <rect x="1018" y="434" width="50"  height="6"   rx="2"  className="bp-inner" />

        {/* Two small button widgets */}
        <rect x="944"  y="475" width="72"  height="38"  rx="6"  className="bp-major" />
        <rect x="1030" y="475" width="74"  height="38"  rx="6"  className="bp-major" />
        <line x1="960"  y1="494" x2="1000" y2="494" className="bp-inner" />
        <line x1="1045" y1="494" x2="1090" y2="494" className="bp-inner" />

        {/* ── CONNECTION LINES + NODE DOTS ──────────────────────── */}
        {/* Left panel → Center panel */}
        <path
          d="M 298 240 C 325 240, 335 240, 360 240"
          className="bp-conn"
        />
        <circle cx="298" cy="240" r="4.5" className="bp-dot" />
        <circle cx="360" cy="240" r="3.5" className="bp-dot" />

        {/* Center panel → Right phone */}
        <path
          d="M 840 200 C 882 200, 900 200, 944 200"
          className="bp-conn"
        />
        <circle cx="840" cy="200" r="4.5" className="bp-dot" />
        <circle cx="944" cy="200" r="3.5" className="bp-dot" />

        {/* Center panel → bottom node */}
        <path
          d="M 600 612 Q 600 650, 640 660"
          className="bp-conn"
        />
        <circle cx="600" cy="612" r="4.5" className="bp-dot" />

        {/* Center → Star widget */}
        <path
          d="M 840 358 C 890 358, 910 358, 944 358"
          className="bp-conn"
          style={{ opacity: 0.14 }}
        />
        <circle cx="840" cy="358" r="3.5" className="bp-dot" />

        {/* Extra ambient nodes */}
        <circle cx="180" cy="500" r="3" className="bp-dot-sm" />
        <circle cx="1104" cy="130" r="3" className="bp-dot-sm" />
        <circle cx="840"  cy="530" r="3" className="bp-dot-sm" />

        {/* Subtle horizontal guide line across center-bottom */}
        <line x1="0" y1="680" x2="1440" y2="680" className="bp-inner" style={{ opacity: 0.04 }} />
        <line x1="0" y1="760" x2="1440" y2="760" className="bp-inner" style={{ opacity: 0.04 }} />
      </svg>
    </div>
  );
}
