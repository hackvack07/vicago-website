interface NotFoundIllustrationProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function NotFoundIllustration({
  className = "w-full max-w-[460px] h-auto mx-auto",
}: NotFoundIllustrationProps) {
  return (
    <svg
      viewBox="0 0 560 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="404 Agricultural Trade Route Not Found"
      role="img"
    >
      <defs>
        {/* Soft Radial Ambient Glow */}
        <radialGradient
          id="ambient-glow"
          cx="50%"
          cy="50%"
          r="50%"
          fx="50%"
          fy="50%"
        >
          <stop offset="0%" stopColor="#F3F7F1" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#FAF3EE" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        {/* Number 4 Gradient (Brown) */}
        <linearGradient
          id="brown-digit-grad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#A87050" />
          <stop offset="50%" stopColor="#815331" />
          <stop offset="100%" stopColor="#633C1E" />
        </linearGradient>

        {/* Number 4 Gradient (Green) */}
        <linearGradient
          id="green-digit-grad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#679550" />
          <stop offset="50%" stopColor="#3C5B2F" />
          <stop offset="100%" stopColor="#2B4122" />
        </linearGradient>

        {/* Crate Top Face Gradient */}
        <linearGradient id="crate-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4D5" />
          <stop offset="100%" stopColor="#E5C7AD" />
        </linearGradient>

        {/* Crate Left Face Gradient */}
        <linearGradient id="crate-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D8AF8D" />
          <stop offset="100%" stopColor="#B68762" />
        </linearGradient>

        {/* Crate Right Face Gradient */}
        <linearGradient id="crate-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B37C52" />
          <stop offset="100%" stopColor="#8C5C35" />
        </linearGradient>

        {/* Sprout Leaf Gradient */}
        <linearGradient id="leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8DC070" />
          <stop offset="100%" stopColor="#446E31" />
        </linearGradient>

        {/* Drop Shadow for Ground Plane */}
        <radialGradient id="ground-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2B4122" stopOpacity="0.14" />
          <stop offset="60%" stopColor="#815331" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        {/* Pin Badge Glow */}
        <filter id="badge-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="6"
            floodColor="#2B4122"
            floodOpacity="0.12"
          />
        </filter>
      </defs>

      {/* ── 1. Background Grid & Coordinates ── */}
      <ellipse cx="280" cy="205" rx="250" ry="150" fill="url(#ambient-glow)" />

      {/* Navigational Concentric Coordinate Rings */}
      <ellipse
        cx="280"
        cy="200"
        rx="220"
        ry="110"
        stroke="#E4E4E7"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <ellipse
        cx="280"
        cy="200"
        rx="150"
        ry="75"
        stroke="#D5EACA"
        strokeWidth="1.2"
        strokeDasharray="3 5"
      />

      {/* Subtle Coordinate Crosshair lines */}
      <line
        x1="60"
        y1="200"
        x2="500"
        y2="200"
        stroke="#F0D9C8"
        strokeWidth="1"
        strokeDasharray="3 7"
      />
      <line
        x1="280"
        y1="65"
        x2="280"
        y2="335"
        stroke="#F0D9C8"
        strokeWidth="1"
        strokeDasharray="3 7"
      />

      {/* Waypoint Coordinates Monospace Label */}
      <g
        opacity="0.65"
        className="text-[10px] font-mono select-none"
        fill="#71717A"
      >
        <text x="32" y="58" letterSpacing="1.5">
          LAT 09°04&apos;N LON 07°29&apos;E
        </text>
        <text x="408" y="58" letterSpacing="1.2">
          REF: VIC-404-ERR
        </text>
      </g>

      {/* Ground Depth Shadow */}
      <ellipse cx="280" cy="305" rx="190" ry="24" fill="url(#ground-shadow)" />

      {/* ── 2. Dotted Trade Route Line across the scene ── */}
      <path
        d="M 68 270 C 130 310, 180 230, 260 275 C 330 315, 380 220, 480 250"
        fill="none"
        stroke="#A87050"
        strokeWidth="2"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />

      {/* Route Point A (Origin - Green Check) */}
      <g transform="translate(68, 270)">
        <circle
          cx="0"
          cy="0"
          r="10"
          fill="#FFFFFF"
          stroke="#2B4122"
          strokeWidth="2.5"
        />
        <circle cx="0" cy="0" r="5" fill="#679550" />
      </g>

      {/* Route Point B (Transit Hub) */}
      <g transform="translate(260, 275)">
        <circle
          cx="0"
          cy="0"
          r="7"
          fill="#FFFFFF"
          stroke="#815331"
          strokeWidth="2"
        />
        <circle cx="0" cy="0" r="3" fill="#815331" />
      </g>

      {/* ── 3. First Digit: "4" (Earthy Brown, Isometric Bevel) ── */}
      <g transform="translate(90, 115)">
        {/* Shadow under 4 */}
        <path
          d="M 60 160 L 95 160 L 105 170 L 45 170 Z"
          fill="#3C2217"
          opacity="0.15"
        />

        {/* 3D Extrusion Side Faces */}
        <path d="M 65 20 L 78 10 L 78 110 L 65 120 Z" fill="#533118" />
        <path d="M 65 120 L 78 110 L 108 110 L 95 120 Z" fill="#633C1E" />
        <path d="M 95 120 L 108 110 L 108 150 L 95 160 Z" fill="#442512" />

        {/* Front Face: Modern Clean "4" */}
        <path
          d="M 52 15 
             L 15 105 
             L 65 105 
             L 65 15 
             Z 
             M 65 105 
             L 95 105 
             L 95 160 
             L 65 160 
             L 65 120 
             L 5 120 
             L 5 100 
             L 52 15 
             Z"
          fill="url(#brown-digit-grad)"
          stroke="#442512"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Subtle Highlight line on 4 */}
        <path
          d="M 52 17 L 9 104 L 63 104"
          fill="none"
          stroke="#FAF3EE"
          strokeWidth="1.5"
          opacity="0.45"
        />
      </g>

      {/* ── 4. Middle Digit "0": Agricultural Cargo Export Crate ── */}
      <g transform="translate(210, 110)">
        {/* Crate Base Drop Shadow */}
        <ellipse cx="70" cy="180" rx="65" ry="16" fill="url(#ground-shadow)" />

        {/* Isometric Crate Geometry */}
        {/* Left Face */}
        <polygon
          points="70,75 10,110 10,175 70,140"
          fill="url(#crate-left)"
          stroke="#5A3A1F"
          strokeWidth="1.5"
        />
        {/* Left Face Planks Details */}
        <line
          x1="10"
          y1="132"
          x2="70"
          y2="97"
          stroke="#5A3A1F"
          strokeWidth="1.2"
          opacity="0.6"
        />
        <line
          x1="10"
          y1="154"
          x2="70"
          y2="119"
          stroke="#5A3A1F"
          strokeWidth="1.2"
          opacity="0.6"
        />
        {/* Left Cross-brace */}
        <line
          x1="10"
          y1="112"
          x2="70"
          y2="138"
          stroke="#3D2614"
          strokeWidth="2.5"
          opacity="0.4"
        />

        {/* Right Face */}
        <polygon
          points="70,75 130,110 130,175 70,140"
          fill="url(#crate-right)"
          stroke="#5A3A1F"
          strokeWidth="1.5"
        />
        {/* Right Face Planks Details */}
        <line
          x1="70"
          y1="97"
          x2="130"
          y2="132"
          stroke="#442512"
          strokeWidth="1.2"
          opacity="0.6"
        />
        <line
          x1="70"
          y1="119"
          x2="130"
          y2="154"
          stroke="#442512"
          strokeWidth="1.2"
          opacity="0.6"
        />
        {/* Right Cross-brace */}
        <line
          x1="70"
          y1="138"
          x2="130"
          y2="112"
          stroke="#2B170B"
          strokeWidth="2.5"
          opacity="0.4"
        />

        {/* Top Face */}
        <polygon
          points="70,75 130,40 70,5 10,40"
          fill="url(#crate-top)"
          stroke="#6E4524"
          strokeWidth="1.5"
        />
        {/* Top Face Planks Details */}
        <line
          x1="30"
          y1="22"
          x2="90"
          y2="57"
          stroke="#8C5C35"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="50"
          y1="14"
          x2="110"
          y2="48"
          stroke="#8C5C35"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Corner Metal Reinforced Brackets */}
        <polygon points="10,40 18,36 18,48 10,52" fill="#3C2217" />
        <polygon points="70,5 70,16 64,13 64,2" fill="#3C2217" />
        <polygon points="130,40 122,36 122,48 130,52" fill="#2B170B" />
        <polygon points="70,140 70,126 62,130 62,144" fill="#3C2217" />

        {/* Stamped Agricultural Wheat/Crop Emblem on Crate Front */}
        <g transform="translate(68, 116) scale(0.85)">
          <ellipse
            cx="2"
            cy="2"
            rx="16"
            ry="12"
            fill="#FAF3EE"
            opacity="0.85"
          />
          <path
            d="M 2 -8 C 2 -2, 2 8, 2 12 M 2 -4 C -3 -6, -5 -2, 2 0 M 2 -4 C 7 -6, 9 -2, 2 0 M 2 2 C -3 0, -5 4, 2 6 M 2 2 C 7 0, 9 4, 2 6"
            stroke="#815331"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* Green Sprout Flourishing from Crate Top */}
        <g transform="translate(70, 8)">
          {/* Sprout Stem */}
          <path
            d="M 0 0 C 0 -12, 4 -22, 10 -30"
            fill="none"
            stroke="#2B4122"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Left Leaf */}
          <path
            d="M 6 -16 C -6 -24, -12 -14, -6 -6 C 0 -12, 4 -14, 6 -16 Z"
            fill="url(#leaf-grad)"
            stroke="#192715"
            strokeWidth="1"
          />
          {/* Right Leaf */}
          <path
            d="M 10 -30 C 22 -34, 26 -20, 16 -16 C 12 -22, 10 -26, 10 -30 Z"
            fill="url(#leaf-grad)"
            stroke="#192715"
            strokeWidth="1"
          />
          {/* Sprout Bud */}
          <circle cx="10" cy="-30" r="3" fill="#A5D688" />
        </g>

        {/* Small "FRAGILE / EXPORT" Badge On Crate */}
        <rect
          x="24"
          y="136"
          width="28"
          height="12"
          rx="2"
          fill="#FAF3EE"
          stroke="#A87050"
          strokeWidth="0.8"
          transform="skewY(-15)"
        />
        <text
          x="26"
          y="145"
          fill="#815331"
          fontSize="6"
          fontFamily="sans-serif"
          fontWeight="700"
          letterSpacing="0.8"
          transform="skewY(-15)"
        >
          AGRI-EXP
        </text>
      </g>

      {/* ── 5. Second Digit: "4" (Vicago Forest Green) ── */}
      <g transform="translate(355, 115)">
        {/* Shadow under 4 */}
        <path
          d="M 60 160 L 95 160 L 105 170 L 45 170 Z"
          fill="#192715"
          opacity="0.15"
        />

        {/* 3D Extrusion Side Faces */}
        <path d="M 65 20 L 78 10 L 78 110 L 65 120 Z" fill="#192715" />
        <path d="M 65 120 L 78 110 L 108 110 L 95 120 Z" fill="#2B4122" />
        <path d="M 95 120 L 108 110 L 108 150 L 95 160 Z" fill="#142011" />

        {/* Front Face: Forest Green "4" */}
        <path
          d="M 52 15 
             L 15 105 
             L 65 105 
             L 65 15 
             Z 
             M 65 105 
             L 95 105 
             L 95 160 
             L 65 160 
             L 65 120 
             L 5 120 
             L 5 100 
             L 52 15 
             Z"
          fill="url(#green-digit-grad)"
          stroke="#192715"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Highlight Line */}
        <path
          d="M 52 17 L 9 104 L 63 104"
          fill="none"
          stroke="#D5EACA"
          strokeWidth="1.5"
          opacity="0.45"
        />
      </g>

      {/* ── 6. Navigational Waypoint Pin C (Missing Route Destination) ── */}
      <g transform="translate(480, 225)" filter="url(#badge-shadow)">
        {/* Animated Beacon Rings */}
        <circle
          cx="0"
          cy="0"
          r="22"
          fill="#FAF3EE"
          stroke="#A87050"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.75"
        />
        <circle
          cx="0"
          cy="0"
          r="15"
          fill="#FAF3EE"
          stroke="#DEBA9E"
          strokeWidth="1.5"
        />

        {/* Pin Body in Vicago Brown */}
        <path
          d="M 0 -18 
             C -9 -18, -14 -11, -14 -3 
             C -14 7, 0 20, 0 20 
             C 0 20, 14 7, 14 -3 
             C 14 -11, 9 -18, 0 -18 Z"
          fill="#815331"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        {/* Inner Question Mark on Pin */}
        <text
          x="0"
          y="3"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          ?
        </text>

        {/* "OUT OF BOUNDS" Floating Tag */}
        <g transform="translate(18, -12)">
          <rect x="0" y="-8" width="60" height="18" rx="9" fill="#18181B" />
          <text
            x="30"
            y="4"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            OFF-ROUTE
          </text>
        </g>
      </g>

      {/* ── 7. Decorative Natural Elements (Seeds, Leaves & Sparkles) ── */}
      {/* Floating Cashew/Seed 1 (Top Left) */}
      <g transform="translate(140, 68) rotate(-18)">
        <path
          d="M 0 0 C 8 -8, 18 0, 14 12 C 10 20, 0 16, 0 0 Z"
          fill="#FAF3EE"
          stroke="#815331"
          strokeWidth="1.5"
        />
        <line
          x1="7"
          y1="2"
          x2="8"
          y2="12"
          stroke="#A87050"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Floating Leaf 2 (Right Side) */}
      <g transform="translate(470, 95) rotate(24)">
        <path
          d="M 0 0 C 14 -10, 24 2, 16 16 C 6 22, -4 12, 0 0 Z"
          fill="#F3F7F1"
          stroke="#679550"
          strokeWidth="1.5"
        />
        <path
          d="M 0 0 C 8 8, 14 14, 16 16"
          stroke="#2B4122"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Small Clean Geometric Crosses */}
      <g stroke="#A87050" strokeWidth="1.2" opacity="0.6">
        <path d="M 180 85 L 188 85 M 184 81 L 184 89" />
        <path d="M 380 75 L 388 75 M 384 71 L 384 79" />
        <path d="M 100 240 L 106 240 M 103 237 L 103 243" />
      </g>

      {/* Delicate Golden Sparkles */}
      <circle cx="215" cy="55" r="2" fill="#F59E0B" />
      <circle cx="340" cy="90" r="2.5" fill="#8DC070" />
      <circle cx="495" cy="155" r="2" fill="#DEBA9E" />
    </svg>
  );
}
