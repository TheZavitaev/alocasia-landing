// Stylised SVG leaf silhouettes for each variety.
// These are intentionally abstract — not botanical illustrations — readable at any size.

function LeafPolly({ size = 200, color = '#1f3a2e', vein = '#efece3' }) {
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-polly">
          <path d="M100 10 C 150 30, 186 90, 180 160 C 176 210, 140 250, 100 250 C 60 250, 24 210, 20 160 C 14 90, 50 30, 100 10 Z" />
        </clipPath>
      </defs>
      <path d="M100 10 C 150 30, 186 90, 180 160 C 176 210, 140 250, 100 250 C 60 250, 24 210, 20 160 C 14 90, 50 30, 100 10 Z"
        fill={color} />
      <g clipPath="url(#clip-polly)" stroke={vein} strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.85">
        <path d="M100 18 L100 248" />
        <path d="M100 60 C 70 80, 50 110, 38 150" />
        <path d="M100 60 C 130 80, 150 110, 162 150" />
        <path d="M100 110 C 70 125, 50 150, 40 180" />
        <path d="M100 110 C 130 125, 150 150, 160 180" />
        <path d="M100 160 C 78 175, 65 195, 60 215" />
        <path d="M100 160 C 122 175, 135 195, 140 215" />
        <path d="M100 40 C 88 52, 80 65, 74 80" />
        <path d="M100 40 C 112 52, 120 65, 126 80" />
      </g>
    </svg>
  );
}

function LeafDragonScale({ size = 200, color = '#4a6b52', vein = '#efece3' }) {
  const cells = [];
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 6; c++) {
      cells.push(<rect key={`${r}-${c}`} x={35 + c * 22} y={30 + r * 20 + (c % 2) * 10} width="18" height="16" rx="3" fill="none" stroke={vein} strokeWidth="0.8" opacity="0.5" />);
    }
  }
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-dragon">
          <path d="M100 14 C 158 28, 184 90, 178 150 C 172 214, 136 250, 100 250 C 64 250, 28 214, 22 150 C 16 90, 42 28, 100 14 Z" />
        </clipPath>
      </defs>
      <path d="M100 14 C 158 28, 184 90, 178 150 C 172 214, 136 250, 100 250 C 64 250, 28 214, 22 150 C 16 90, 42 28, 100 14 Z"
        fill={color} />
      <g clipPath="url(#clip-dragon)">{cells}</g>
      <g clipPath="url(#clip-dragon)" stroke={vein} strokeWidth="2" fill="none" opacity="0.95">
        <path d="M100 14 L100 248" />
        <path d="M100 80 C 65 105, 45 135, 35 170" />
        <path d="M100 80 C 135 105, 155 135, 165 170" />
        <path d="M100 140 C 72 160, 58 185, 52 210" />
        <path d="M100 140 C 128 160, 142 185, 148 210" />
      </g>
    </svg>
  );
}

function LeafStingray({ size = 200, color = '#4a6b52', vein = '#efece3' }) {
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-stingray">
          <path d="M100 20 C 150 25, 180 60, 172 100 C 165 135, 130 160, 115 170 L 112 200 L 125 240 L 100 225 L 75 240 L 88 200 L 85 170 C 70 160, 35 135, 28 100 C 20 60, 50 25, 100 20 Z" />
        </clipPath>
      </defs>
      <path d="M100 20 C 150 25, 180 60, 172 100 C 165 135, 130 160, 115 170 L 112 200 L 125 240 L 100 225 L 75 240 L 88 200 L 85 170 C 70 160, 35 135, 28 100 C 20 60, 50 25, 100 20 Z"
        fill={color} />
      <g clipPath="url(#clip-stingray)" stroke={vein} strokeWidth="1.4" fill="none" opacity="0.7">
        <path d="M100 30 L100 168" />
        <path d="M100 60 C 70 70, 50 85, 40 105" />
        <path d="M100 60 C 130 70, 150 85, 160 105" />
        <path d="M100 110 C 75 120, 60 135, 55 150" />
        <path d="M100 110 C 125 120, 140 135, 145 150" />
        <path d="M100 170 L100 230" />
      </g>
    </svg>
  );
}

function LeafRegal({ size = 200, color = '#1f3a2e', vein = '#efece3' }) {
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-regal">
          <path d="M100 14 C 168 26, 188 80, 180 140 C 172 210, 138 248, 100 248 C 62 248, 28 210, 20 140 C 12 80, 32 26, 100 14 Z" />
        </clipPath>
      </defs>
      <path d="M100 14 C 168 26, 188 80, 180 140 C 172 210, 138 248, 100 248 C 62 248, 28 210, 20 140 C 12 80, 32 26, 100 14 Z"
        fill={color} />
      <g clipPath="url(#clip-regal)" stroke={vein} strokeWidth="2.2" fill="none" opacity="0.9">
        <path d="M100 18 L100 246" />
        <path d="M100 50 C 60 75, 40 110, 28 150" />
        <path d="M100 50 C 140 75, 160 110, 172 150" />
        <path d="M100 110 C 68 135, 52 165, 44 200" />
        <path d="M100 110 C 132 135, 148 165, 156 200" />
        <path d="M100 170 C 80 195, 72 215, 68 230" />
        <path d="M100 170 C 120 195, 128 215, 132 230" />
      </g>
    </svg>
  );
}

function LeafSilverDragon({ size = 200, color = '#6b7a70', vein = '#0d1f17' }) {
  const cells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 6; c++) {
      cells.push(<path key={`${r}-${c}`} d={`M${40 + c * 20} ${35 + r * 22 + (c % 2) * 11} q 8 -4 16 0 q 4 8 0 16 q -8 4 -16 0 q -4 -8 0 -16 z`} fill="none" stroke={vein} strokeWidth="1" opacity="0.55" />);
    }
  }
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-silver">
          <path d="M100 16 C 156 30, 182 88, 176 148 C 170 210, 136 248, 100 248 C 64 248, 30 210, 24 148 C 18 88, 44 30, 100 16 Z" />
        </clipPath>
      </defs>
      <path d="M100 16 C 156 30, 182 88, 176 148 C 170 210, 136 248, 100 248 C 64 248, 30 210, 24 148 C 18 88, 44 30, 100 16 Z"
        fill={color} />
      <g clipPath="url(#clip-silver)">{cells}</g>
      <g clipPath="url(#clip-silver)" stroke={vein} strokeWidth="2" fill="none">
        <path d="M100 16 L100 246" />
        <path d="M100 90 C 65 115, 42 145, 32 175" />
        <path d="M100 90 C 135 115, 158 145, 168 175" />
      </g>
    </svg>
  );
}

function LeafZebrina({ size = 200, color = '#1f3a2e', vein = '#efece3' }) {
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-zeb">
          <path d="M100 20 C 145 24, 170 50, 165 90 C 160 130, 130 158, 118 170 L 115 230 L 120 252 L 100 244 L 80 252 L 85 230 L 82 170 C 70 158, 40 130, 35 90 C 30 50, 55 24, 100 20 Z" />
        </clipPath>
        <pattern id="stripes-zeb" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
          <rect width="14" height="14" fill={color} />
          <rect y="0" width="14" height="6" fill="#14171a" opacity="0.55" />
        </pattern>
      </defs>
      <path d="M100 20 C 145 24, 170 50, 165 90 C 160 130, 130 158, 118 170 L 115 230 L 120 252 L 100 244 L 80 252 L 85 230 L 82 170 C 70 158, 40 130, 35 90 C 30 50, 55 24, 100 20 Z"
        fill={color} />
      <rect x="80" y="170" width="40" height="82" fill="url(#stripes-zeb)" clipPath="url(#clip-zeb)" />
      <g clipPath="url(#clip-zeb)" stroke={vein} strokeWidth="1.4" fill="none" opacity="0.7">
        <path d="M100 30 L100 168" />
        <path d="M100 60 C 70 75, 50 95, 42 115" />
        <path d="M100 60 C 130 75, 150 95, 158 115" />
      </g>
    </svg>
  );
}

function LeafBlackVelvet({ size = 200, color = '#14171a', vein = '#c9cdbf' }) {
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-velvet">
          <path d="M100 14 C 158 30, 184 85, 178 145 C 172 212, 138 248, 100 248 C 62 248, 28 212, 22 145 C 16 85, 42 30, 100 14 Z" />
        </clipPath>
        <radialGradient id="velvet-sheen" cx="50%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#2a3038" />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      <path d="M100 14 C 158 30, 184 85, 178 145 C 172 212, 138 248, 100 248 C 62 248, 28 212, 22 145 C 16 85, 42 30, 100 14 Z"
        fill="url(#velvet-sheen)" />
      <g clipPath="url(#clip-velvet)" stroke={vein} strokeWidth="1.8" fill="none" opacity="0.9">
        <path d="M100 18 L100 240" />
        <path d="M100 50 C 60 75, 38 110, 26 150" />
        <path d="M100 50 C 140 75, 162 110, 174 150" />
        <path d="M100 110 C 65 135, 48 170, 40 200" />
        <path d="M100 110 C 135 135, 152 170, 160 200" />
      </g>
    </svg>
  );
}

function LeafCuprea({ size = 200, color = '#5a4a68', vein = '#c9b8d4' }) {
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-cup">
          <path d="M100 16 C 156 28, 182 84, 176 146 C 170 210, 136 248, 100 248 C 64 248, 30 210, 24 146 C 18 84, 44 28, 100 16 Z" />
        </clipPath>
        <linearGradient id="cuprea-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a5f85" />
          <stop offset="100%" stopColor="#2e2238" />
        </linearGradient>
      </defs>
      <path d="M100 16 C 156 28, 182 84, 176 146 C 170 210, 136 248, 100 248 C 64 248, 30 210, 24 146 C 18 84, 44 28, 100 16 Z"
        fill="url(#cuprea-grad)" />
      <g clipPath="url(#clip-cup)" stroke={vein} strokeWidth="2" fill="none" opacity="0.85">
        <path d="M100 18 L100 244" />
        <path d="M100 60 C 65 85, 45 120, 35 160" />
        <path d="M100 60 C 135 85, 155 120, 165 160" />
        <path d="M100 130 C 70 155, 55 190, 48 220" />
        <path d="M100 130 C 130 155, 145 190, 152 220" />
      </g>
    </svg>
  );
}

function LeafFrydek({ size = 200, color = '#1f3a2e', vein = '#efece3' }) {
  return (
    <svg viewBox="0 0 200 260" width={size} style={{ display: 'block' }}>
      <defs>
        <clipPath id="clip-fry">
          <path d="M100 12 C 160 28, 186 90, 180 150 C 174 214, 138 250, 100 250 C 62 250, 26 214, 20 150 C 14 90, 40 28, 100 12 Z" />
        </clipPath>
      </defs>
      <path d="M100 12 C 160 28, 186 90, 180 150 C 174 214, 138 250, 100 250 C 62 250, 26 214, 20 150 C 14 90, 40 28, 100 12 Z"
        fill={color} />
      <g clipPath="url(#clip-fry)" stroke={vein} strokeWidth="3.5" fill="none" strokeLinecap="round">
        <path d="M100 16 L100 246" />
        <path d="M100 60 L 40 140" />
        <path d="M100 60 L 160 140" />
        <path d="M100 120 L 50 200" />
        <path d="M100 120 L 150 200" />
        <path d="M100 180 L 75 230" />
        <path d="M100 180 L 125 230" />
      </g>
    </svg>
  );
}

window.LeafSVG = function LeafSVG({ id, size = 200, palette }) {
  const color = palette?.leaf || '#1f3a2e';
  const color2 = palette?.leaf2 || '#4a6b52';
  const vein = palette?.text || '#efece3';
  const map = {
    'polly': <LeafPolly size={size} color={color} vein={vein} />,
    'dragon-scale': <LeafDragonScale size={size} color={color2} vein={vein} />,
    'stingray': <LeafStingray size={size} color={color2} vein={vein} />,
    'regal-shield': <LeafRegal size={size} color={color} vein={vein} />,
    'silver-dragon': <LeafSilverDragon size={size} color={color2} vein={palette?.bg || '#0d1f17'} />,
    'zebrina': <LeafZebrina size={size} color={color} vein={vein} />,
    'black-velvet': <LeafBlackVelvet size={size} color={palette?.bg2 || '#14171a'} vein={vein} />,
    'cuprea': <LeafCuprea size={size} color={color} vein={vein} />,
    'frydek': <LeafFrydek size={size} color={color} vein={vein} />,
  };
  return map[id] || map['polly'];
};
