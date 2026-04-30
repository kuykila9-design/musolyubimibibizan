// All SVG art is generated here as strings (inline = sharp on retina + tiny payload).
// Each rune and avatar uses currentColor so it inherits the member's accent.

const NS = 'http://www.w3.org/2000/svg';

export function svgEl(str) {
  const tpl = document.createElement('template');
  tpl.innerHTML = str.trim();
  return tpl.content.firstElementChild;
}

// — Eye of Providence (used in hero + footer + sudebey signature)
export function eyeSvg({ size = 220 } = {}) {
  return `<svg xmlns="${NS}" viewBox="0 0 220 220" width="${size}" height="${size}" aria-hidden="true">
    <defs>
      <radialGradient id="eyeRg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffeaa1"/>
        <stop offset="60%" stop-color="#d4af37"/>
        <stop offset="100%" stop-color="#3a2c0a"/>
      </radialGradient>
    </defs>
    <polygon points="110,16 204,196 16,196" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
    <polygon points="110,40 184,184 36,184" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35"/>
    <ellipse cx="110" cy="138" rx="56" ry="22" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="110" cy="138" r="16" fill="url(#eyeRg)"/>
    <circle cx="110" cy="138" r="6" fill="#0a0a14"/>
    <circle cx="106" cy="134" r="2" fill="#fff" opacity="0.85"/>
    <g stroke="currentColor" stroke-width="0.8" opacity="0.4">
      <line x1="110" y1="80" x2="110" y2="100"/>
      <line x1="160" y1="138" x2="180" y2="138"/>
      <line x1="40" y1="138" x2="60" y2="138"/>
      <line x1="110" y1="176" x2="110" y2="196"/>
    </g>
  </svg>`;
}

// — Triangle (small brand mark)
export function triangleSvg() {
  return `<svg xmlns="${NS}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <polygon points="12,2 22,21 2,21" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="12" cy="14" r="2" fill="currentColor"/>
  </svg>`;
}

// ─── Runes (background sacred-geometry per member) ───
const runes = {
  eye: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="0.8" opacity=".5"/>
    <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" stroke-width="0.6" opacity=".35"/>
    <ellipse cx="100" cy="100" rx="80" ry="34" fill="none" stroke="currentColor" stroke-width="0.8"/>
    <circle cx="100" cy="100" r="14" fill="none" stroke="currentColor" stroke-width="1.2"/>
    <circle cx="100" cy="100" r="4" fill="currentColor"/>
  </svg>`,
  hex: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <polygon points="100,12 184,58 184,142 100,188 16,142 16,58" fill="none" stroke="currentColor" stroke-width="1"/>
    <polygon points="100,40 160,72 160,128 100,160 40,128 40,72" fill="none" stroke="currentColor" stroke-width="0.6" opacity=".5"/>
    <polygon points="100,68 136,86 136,114 100,132 64,114 64,86" fill="none" stroke="currentColor" stroke-width="1"/>
    <line x1="100" y1="12" x2="100" y2="188" stroke="currentColor" stroke-width="0.4" opacity=".4"/>
    <line x1="16" y1="58" x2="184" y2="142" stroke="currentColor" stroke-width="0.4" opacity=".4"/>
    <line x1="16" y1="142" x2="184" y2="58" stroke="currentColor" stroke-width="0.4" opacity=".4"/>
  </svg>`,
  star: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" stroke-width="0.6" opacity=".4"/>
    <polygon points="100,16 122,76 184,76 134,114 154,176 100,140 46,176 66,114 16,76 78,76" fill="none" stroke="currentColor" stroke-width="1"/>
    <polygon points="100,52 110,92 152,92 118,116 132,156 100,132 68,156 82,116 48,92 90,92" fill="none" stroke="currentColor" stroke-width="0.6" opacity=".5"/>
  </svg>`,
  pentagram: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="0.8"/>
    <polygon points="100,16 124,80 192,80 138,124 158,188 100,148 42,188 62,124 8,80 76,80" fill="none" stroke="currentColor" stroke-width="0.8" opacity=".7"/>
    <polygon points="100,40 192,80 138,124 100,40" fill="none" stroke="currentColor" stroke-width="0.5" opacity=".45"/>
    <polygon points="100,40 8,80 62,124 100,40" fill="none" stroke="currentColor" stroke-width="0.5" opacity=".45"/>
  </svg>`,
  circuit: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <rect x="20" y="20" width="160" height="160" fill="none" stroke="currentColor" stroke-width="1" rx="4"/>
    <rect x="44" y="44" width="112" height="112" fill="none" stroke="currentColor" stroke-width="0.5" opacity=".5" rx="4"/>
    <circle cx="100" cy="100" r="22" fill="none" stroke="currentColor" stroke-width="1"/>
    <line x1="100" y1="20" x2="100" y2="78" stroke="currentColor" stroke-width="0.6"/>
    <line x1="100" y1="122" x2="100" y2="180" stroke="currentColor" stroke-width="0.6"/>
    <line x1="20" y1="100" x2="78" y2="100" stroke="currentColor" stroke-width="0.6"/>
    <line x1="122" y1="100" x2="180" y2="100" stroke="currentColor" stroke-width="0.6"/>
    <circle cx="100" cy="20" r="3" fill="currentColor"/>
    <circle cx="100" cy="180" r="3" fill="currentColor"/>
    <circle cx="20" cy="100" r="3" fill="currentColor"/>
    <circle cx="180" cy="100" r="3" fill="currentColor"/>
  </svg>`,
  mandala: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" stroke-width="0.6"/>
    <circle cx="100" cy="100" r="76" fill="none" stroke="currentColor" stroke-width="0.6"/>
    <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" stroke-width="0.8"/>
    <circle cx="100" cy="100" r="36" fill="none" stroke="currentColor" stroke-width="1"/>
    <g stroke="currentColor" stroke-width="0.6" fill="none">
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const x1 = 100 + Math.cos(a) * 36, y1 = 100 + Math.sin(a) * 36;
        const x2 = 100 + Math.cos(a) * 94, y2 = 100 + Math.sin(a) * 94;
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      }).join('')}
    </g>
    <polygon points="100,46 142,124 58,124" fill="none" stroke="currentColor" stroke-width="1"/>
    <polygon points="100,154 58,76 142,76" fill="none" stroke="currentColor" stroke-width="1"/>
  </svg>`,
  rose: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" stroke-width="0.6"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      const cx = 100 + Math.cos(a) * 28;
      const cy = 100 + Math.sin(a) * 28;
      return `<circle cx="${cx}" cy="${cy}" r="36" fill="none" stroke="currentColor" stroke-width="0.6" opacity=".55"/>`;
    }).join('')}
    <circle cx="100" cy="100" r="36" fill="none" stroke="currentColor" stroke-width="1"/>
    <circle cx="100" cy="100" r="6" fill="currentColor"/>
  </svg>`,
  cross: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" stroke-width="0.8"/>
    <line x1="40" y1="40" x2="160" y2="160" stroke="currentColor" stroke-width="3"/>
    <line x1="160" y1="40" x2="40" y2="160" stroke="currentColor" stroke-width="3"/>
    <circle cx="100" cy="100" r="20" fill="none" stroke="currentColor" stroke-width="1"/>
    <circle cx="100" cy="100" r="6" fill="currentColor"/>
  </svg>`,
  diamond: () => `<svg xmlns="${NS}" viewBox="0 0 200 200">
    <polygon points="100,12 188,100 100,188 12,100" fill="none" stroke="currentColor" stroke-width="1"/>
    <polygon points="100,40 160,100 100,160 40,100" fill="none" stroke="currentColor" stroke-width="0.6" opacity=".55"/>
    <polygon points="100,68 132,100 100,132 68,100" fill="none" stroke="currentColor" stroke-width="1"/>
    <line x1="12" y1="100" x2="188" y2="100" stroke="currentColor" stroke-width="0.4" opacity=".4"/>
    <line x1="100" y1="12" x2="100" y2="188" stroke="currentColor" stroke-width="0.4" opacity=".4"/>
  </svg>`,
};

export function runeSvg(key) {
  return (runes[key] || runes.hex)();
}

// ─── Avatars (stylised emblems — currentColor inherits accent) ───
const avatars = {
  // sudebey — a single watching eye
  sudebey: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <ellipse cx="50" cy="50" rx="42" ry="20" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="50" cy="50" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="6" fill="currentColor"/>
    <circle cx="47" cy="47" r="1.5" fill="#fff" opacity="0.9"/>
    <line x1="8" y1="50" x2="20" y2="50" stroke="currentColor" stroke-width="1.2"/>
    <line x1="80" y1="50" x2="92" y2="50" stroke="currentColor" stroke-width="1.2"/>
  </svg>`,
  // baber — smiley with code brackets
  baber: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <text x="14" y="30" font-family="JetBrains Mono, monospace" font-size="18" fill="currentColor">{</text>
    <text x="78" y="30" font-family="JetBrains Mono, monospace" font-size="18" fill="currentColor">}</text>
    <circle cx="50" cy="56" r="26" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="40" cy="50" r="2.5" fill="currentColor"/>
    <circle cx="60" cy="50" r="2.5" fill="currentColor"/>
    <path d="M38 64 Q50 76 62 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  // anis — cat silhouette
  anis: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <path d="M22 38 L30 18 L42 36 M58 36 L70 18 L78 38" fill="none" stroke="currentColor" stroke-width="2"/>
    <ellipse cx="50" cy="58" rx="32" ry="26" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="40" cy="56" r="3" fill="currentColor"/>
    <circle cx="60" cy="56" r="3" fill="currentColor"/>
    <path d="M44 68 L50 72 L56 68" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="14" y1="64" x2="28" y2="62" stroke="currentColor" stroke-width="1"/>
    <line x1="14" y1="70" x2="28" y2="68" stroke="currentColor" stroke-width="1"/>
    <line x1="72" y1="62" x2="86" y2="64" stroke="currentColor" stroke-width="1"/>
    <line x1="72" y1="68" x2="86" y2="70" stroke="currentColor" stroke-width="1"/>
  </svg>`,
  // theosabama — twin orbits + crown
  theosabama: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <ellipse cx="50" cy="50" rx="42" ry="22" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(30 50 50)"/>
    <ellipse cx="50" cy="50" rx="42" ry="22" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(-30 50 50)"/>
    <circle cx="50" cy="50" r="14" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="50" cy="50" r="5" fill="currentColor"/>
    <path d="M30 22 L38 32 L50 18 L62 32 L70 22 L66 38 L34 38 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
  </svg>`,
  // savlat — terminal prompt
  savlat: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <rect x="14" y="22" width="72" height="56" fill="none" stroke="currentColor" stroke-width="2" rx="4"/>
    <line x1="14" y1="32" x2="86" y2="32" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="20" cy="27" r="1.5" fill="currentColor"/>
    <circle cx="26" cy="27" r="1.5" fill="currentColor"/>
    <circle cx="32" cy="27" r="1.5" fill="currentColor"/>
    <text x="22" y="56" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="currentColor">&gt;_</text>
    <rect x="46" y="48" width="10" height="3" fill="currentColor">
      <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/>
    </rect>
    <text x="40" y="72" font-family="JetBrains Mono, monospace" font-size="6" fill="currentColor" opacity="0.7">no_sleep</text>
  </svg>`,
  // wandrly — owl + crown of triangle (the friend)
  wandrly: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <polygon points="50,8 72,28 28,28" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <ellipse cx="50" cy="58" rx="30" ry="32" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="40" cy="52" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="60" cy="52" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="40" cy="52" r="3" fill="currentColor"/>
    <circle cx="60" cy="52" r="3" fill="currentColor"/>
    <polygon points="50,60 46,68 54,68" fill="currentColor"/>
    <path d="M30 76 L36 82 M50 78 L50 86 M70 76 L64 82" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="58" r="40" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.4" stroke-dasharray="2 4"/>
  </svg>`,
  // talent — heart with arrow
  talent: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <path d="M50 84 C20 64, 14 38, 32 28 C42 22, 50 32, 50 38 C50 32, 58 22, 68 28 C86 38, 80 64, 50 84 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="14" y1="22" x2="86" y2="78" stroke="currentColor" stroke-width="1.6"/>
    <polygon points="86,78 80,76 82,72" fill="currentColor"/>
    <polygon points="14,22 18,24 16,28" fill="currentColor"/>
  </svg>`,
  // pixie — masked grin
  pixie: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" stroke-width="3"/>
    <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" stroke-width="3"/>
    <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M36 56 Q50 70 64 56" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="40" cy="44" r="3" fill="currentColor"/>
    <circle cx="60" cy="44" r="3" fill="currentColor"/>
  </svg>`,
  // owner — crown + 67
  owner: () => `<svg xmlns="${NS}" viewBox="0 0 100 100">
    <path d="M18 44 L26 22 L40 38 L50 18 L60 38 L74 22 L82 44 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="18" y1="52" x2="82" y2="52" stroke="currentColor" stroke-width="2"/>
    <circle cx="26" cy="22" r="2.5" fill="currentColor"/>
    <circle cx="50" cy="18" r="2.5" fill="currentColor"/>
    <circle cx="74" cy="22" r="2.5" fill="currentColor"/>
    <text x="50" y="84" text-anchor="middle" font-family="Cinzel, serif" font-size="22" font-weight="700" fill="currentColor">6·7</text>
  </svg>`,
};

export function avatarSvg(key) {
  return (avatars[key] || avatars.sudebey)();
}
