import { useId } from 'react';
import { motion } from 'motion/react';

interface BananaLeafCanvasProps {
  variant?: 'tamil' | 'kerala' | 'andhra';
  isEmpty: boolean;
}

export default function BananaLeafCanvas({
  variant = 'tamil',
  isEmpty,
}: BananaLeafCanvasProps) {
  const uid = useId().replace(/:/g, '');
  const leafGradId = `leafGrad-${uid}`;
  const midribGradId = `midribGrad-${uid}`;
  const sheenGradId = `sheenGrad-${uid}`;
  const brassRimId = `brassRim-${uid}`;

  const leafColors = {
    tamil: {
      light: '#4E8E3E',
      mid: '#2E6B28',
      dark: '#194518',
      vein: 'rgba(182, 230, 148, 0.22)',
      midribLight: '#9AD06E',
      midribDark: '#538E39',
    },
    kerala: {
      light: '#458947',
      mid: '#27652D',
      dark: '#14411B',
      vein: 'rgba(176, 232, 162, 0.24)',
      midribLight: '#95CE76',
      midribDark: '#4B8943',
    },
    andhra: {
      light: '#5A8D38',
      mid: '#346922',
      dark: '#1B4214',
      vein: 'rgba(196, 232, 142, 0.22)',
      midribLight: '#A8D46B',
      midribDark: '#5B8C34',
    },
  }[variant];

  return (
    <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4 select-none pointer-events-none">
      {/* Dark Teakwood / Slate Dining Backdrop Sheen */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(198,166,107,0.11)_0%,_rgba(12,12,12,0.75)_75%,_rgba(8,8,8,0.95)_100%)]" />

      {/* Andhra Brass Thali Rim Underlay */}
      {variant === 'andhra' && (
        <div
          className="absolute inset-3 sm:inset-5 rounded-[46%_46%_44%_44%] border-2 border-[#C6A66B]/45 shadow-[inset_0_0_30px_rgba(198,166,107,0.18)]"
          aria-hidden="true"
        />
      )}

      {/* Kerala Subtle Kasavu Gold Border Runner Underlay */}
      {variant === 'kerala' && (
        <div
          className="absolute inset-x-4 inset-y-3 rounded-sm border border-[#E0C798]/25 bg-gradient-to-b from-[#E0C798]/[0.04] via-transparent to-[#E0C798]/[0.04]"
          aria-hidden="true"
        />
      )}

      {/* Realistic Botanical Banana Leaf SVG */}
      <svg
        viewBox="0 0 800 540"
        className="relative w-full h-full drop-shadow-[0_22px_36px_rgba(0,0,0,0.75)]"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={leafGradId} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor={leafColors.light} />
            <stop offset="48%" stopColor={leafColors.mid} />
            <stop offset="100%" stopColor={leafColors.dark} />
          </linearGradient>

          <linearGradient id={midribGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={leafColors.midribLight} stopOpacity="0.95" />
            <stop offset="65%" stopColor={leafColors.midribDark} stopOpacity="0.88" />
            <stop offset="100%" stopColor={leafColors.midribLight} stopOpacity="0.65" />
          </linearGradient>

          <radialGradient id={sheenGradId} cx="45%" cy="38%" r="55%">
            <stop offset="0%" stopColor="rgba(255, 255, 235, 0.2)" />
            <stop offset="60%" stopColor="rgba(255, 255, 255, 0.04)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0.18)" />
          </radialGradient>

          <linearGradient id={brassRimId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0C798" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#9E7D43" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Natural Banana Leaf Silhouette (tapered left tip as served in Tamil/Kerala tradition) */}
        <path
          d="M 42,272
             C 62,165 168,72 342,58
             C 510,45 695,78 756,142
             C 772,160 772,225 764,268
             C 772,315 768,382 746,406
             C 680,468 504,492 332,480
             C 162,468 62,374 42,272 Z"
          fill={`url(#${leafGradId})`}
          stroke="rgba(192, 235, 160, 0.28)"
          strokeWidth="2.5"
        />

        {/* Cut Petiole / Stem Stub on Right Edge */}
        <path
          d="M 758,255 C 778,254 790,260 792,270 C 790,280 778,285 758,284 Z"
          fill={leafColors.midribDark}
          opacity="0.9"
        />

        {/* Botanical Parallel Lateral Veins (Upper & Lower) */}
        <g stroke={leafColors.vein} strokeWidth="1.5" fill="none">
          {[140, 200, 260, 320, 380, 440, 500, 560, 620, 680].map((vx) => (
            <g key={vx}>
              <path d={`M ${vx},266 Q ${vx - 18},158 ${vx - 46},68`} />
              <path d={`M ${vx},274 Q ${vx - 16},382 ${vx - 44},474`} />
            </g>
          ))}
        </g>

        {/* Central Midrib (Tandu) */}
        <path
          d="M 46,272 Q 400,256 762,270"
          stroke={`url(#${midribGradId})`}
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 48,270 Q 400,254 760,268"
          stroke="rgba(235, 255, 210, 0.35)"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Glossy Water-Sprinkled Moisture Sheen */}
        <path
          d="M 42,272
             C 62,165 168,72 342,58
             C 510,45 695,78 756,142
             C 772,160 772,225 764,268
             C 772,315 768,382 746,406
             C 680,468 504,492 332,480
             C 162,468 62,374 42,272 Z"
          fill={`url(#${sheenGradId})`}
        />

        {/* Fresh Water Droplets */}
        <g fill="rgba(235, 255, 230, 0.36)">
          <circle cx="170" cy="175" r="2.6" />
          <circle cx="182" cy="186" r="1.5" />
          <circle cx="595" cy="148" r="2.8" />
          <circle cx="645" cy="378" r="2.4" />
          <circle cx="290" cy="396" r="2.2" />
        </g>

        {/* Subtle Placement Guide Hints when Leaf is Empty */}
        {isEmpty && (
          <g fill="rgba(245, 240, 232, 0.5)" fontSize="13" fontFamily="Inter, sans-serif" letterSpacing="1.5">
            <rect x="148" y="102" width="126" height="44" rx="22" fill="rgba(0,0,0,0.22)" stroke={`url(#${brassRimId})`} strokeDasharray="4 4" />
            <text x="211" y="128" textAnchor="middle" fontSize="11">PORIYAL / KOOTU</text>

            <rect x="330" y="98" width="144" height="46" rx="23" fill="rgba(0,0,0,0.22)" stroke={`url(#${brassRimId})`} strokeDasharray="4 4" />
            <text x="402" y="125" textAnchor="middle" fontSize="11">STARTERS / ROAST</text>

            <rect x="180" y="295" width="175" height="62" rx="31" fill="rgba(0,0,0,0.25)" stroke={`url(#${brassRimId})`} strokeDasharray="4 4" />
            <text x="267" y="330" textAnchor="middle" fontSize="12">MAIN MEALS &amp; RICE</text>

            <rect x="425" y="295" width="175" height="62" rx="31" fill="rgba(0,0,0,0.25)" stroke={`url(#${brassRimId})`} strokeDasharray="4 4" />
            <text x="512" y="330" textAnchor="middle" fontSize="12">BIRYANI / SPECIALS</text>

            <rect x="562" y="392" width="126" height="44" rx="22" fill="rgba(0,0,0,0.22)" stroke={`url(#${brassRimId})`} strokeDasharray="4 4" />
            <text x="625" y="418" textAnchor="middle" fontSize="11">PAYASAM</text>
          </g>
        )}
      </svg>

      {/* Subtle Ambient Entrance Glow */}
      {isEmpty && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 0.75, 0.4] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-black/65 border border-[#C6A66B]/35 text-[11px] sm:text-xs text-[#E0C798] whitespace-nowrap backdrop-blur-sm"
        >
          Tap “Add to Leaf” on any dish to serve it here
        </motion.div>
      )}
    </div>
  );
}
