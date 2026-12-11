import { StoreItem } from '../types/store';

function makeVectorIcon(
  bg1: string,
  bg2: string,
  accent: string,
  shape: 'shield' | 'bolt' | 'grid' | 'ball' | 'chess' | 'chat' | 'note' | 'play' | 'wrench' | 'chart'
): string {
  let glyph = '';
  switch (shape) {
    case 'shield':
      glyph = `<path d="M60 24L88 36V60C88 79 75 93 60 98C45 93 32 79 32 60V36L60 24Z" fill="none" stroke="${accent}" stroke-width="5" stroke-linejoin="round"/><path d="M60 36L76 43V60C76 72 68 81 60 85C52 81 44 72 44 60V43L60 36Z" fill="${accent}" fill-opacity="0.25"/>`;
      break;
    case 'bolt':
      glyph = `<path d="M65 24L38 62H58L53 96L82 56H62L65 24Z" fill="${accent}" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="2" stroke-linejoin="round"/>`;
      break;
    case 'grid':
      glyph = `<rect x="30" y="30" width="26" height="26" rx="6" fill="${accent}"/><rect x="64" y="30" width="26" height="26" rx="6" fill="#FFFFFF" fill-opacity="0.28"/><rect x="30" y="64" width="26" height="26" rx="6" fill="#FFFFFF" fill-opacity="0.28"/><rect x="64" y="64" width="26" height="26" rx="6" fill="${accent}" fill-opacity="0.7"/>`;
      break;
    case 'ball':
      glyph = `<circle cx="60" cy="60" r="32" fill="none" stroke="${accent}" stroke-width="5"/><path d="M36 42C48 52 72 52 84 42M36 78C48 68 72 68 84 78M60 28V92" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`;
      break;
    case 'chess':
      glyph = `<path d="M40 88H80V96H40V88ZM44 82L48 50L38 42L44 30L60 36L76 30L82 42L72 50L76 82H44Z" fill="${accent}" fill-opacity="0.9"/><circle cx="60" cy="26" r="5" fill="#FFFFFF"/>`;
      break;
    case 'chat':
      glyph = `<path d="M30 40C30 33.4 35.4 28 42 28H78C84.6 28 90 33.4 90 40V68C90 74.6 84.6 80 78 80H52L34 92V80C31.7 78.6 30 74.6 30 68V40Z" fill="${accent}"/><circle cx="48" cy="54" r="4" fill="#0F172A"/><circle cx="60" cy="54" r="4" fill="#0F172A"/><circle cx="72" cy="54" r="4" fill="#0F172A"/>`;
      break;
    case 'note':
      glyph = `<rect x="34" y="26" width="52" height="68" rx="10" fill="#FFFFFF" fill-opacity="0.14" stroke="${accent}" stroke-width="3.5"/><line x1="45" y1="44" x2="75" y2="44" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><line x1="45" y1="58" x2="75" y2="58" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round"/><line x1="45" y1="72" x2="64" y2="72" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'play':
      glyph = `<circle cx="60" cy="60" r="32" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="4"/><path d="M51 44L78 60L51 76V44Z" fill="${accent}"/>`;
      break;
    case 'wrench':
      glyph = `<path d="M78 34C71 27 60 28 54 35C50 40 49 46 51 52L31 72C28 75 28 80 31 83L37 89C40 92 45 92 48 89L68 69C74 71 80 70 85 66C92 60 93 49 86 42L76 52L68 44L78 34Z" fill="${accent}"/>`;
      break;
    case 'chart':
      glyph = `<rect x="32" y="64" width="12" height="26" rx="4" fill="#FFFFFF" fill-opacity="0.45"/><rect x="54" y="46" width="12" height="44" rx="4" fill="${accent}" fill-opacity="0.75"/><rect x="76" y="30" width="12" height="60" rx="4" fill="${accent}"/><path d="M32 52L58 34L84 22" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>`;
      break;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="28" fill="url(#bg)"/>
    ${glyph}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function makeSceneShot(
  title: string,
  subtitle: string,
  bg1: string,
  bg2: string,
  accent: string,
  variant: 1 | 2 | 3
): string {
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle);
  const visual =
    variant === 1
      ? `<rect x="64" y="196" width="320" height="190" rx="16" fill="#0F172A" fill-opacity="0.85" stroke="${accent}" stroke-opacity="0.4"/>
         <rect x="86" y="222" width="120" height="14" rx="7" fill="${accent}"/>
         <rect x="86" y="252" width="240" height="10" rx="5" fill="#94A3B8" fill-opacity="0.45"/>
         <rect x="86" y="274" width="190" height="10" rx="5" fill="#94A3B8" fill-opacity="0.3"/>
         <rect x="86" y="318" width="110" height="40" rx="10" fill="${accent}"/>
         <rect x="416" y="196" width="320" height="190" rx="16" fill="#0F172A" fill-opacity="0.85" stroke="#334155"/>
         <circle cx="576" cy="272" r="46" fill="none" stroke="${accent}" stroke-width="8" stroke-dasharray="210 80"/>
         <rect x="476" y="340" width="200" height="12" rx="6" fill="#334155"/>`
      : variant === 2
      ? `<rect x="64" y="196" width="672" height="190" rx="16" fill="#0F172A" fill-opacity="0.88" stroke="#334155"/>
         <path d="M96 346 L210 278 L330 308 L460 232 L590 256 L700 212" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
         <circle cx="460" cy="232" r="7" fill="#FFFFFF"/>
         <circle cx="700" cy="212" r="7" fill="${accent}"/>
         <rect x="96" y="220" width="140" height="12" rx="6" fill="#475569"/>`
      : `<rect x="64" y="196" width="210" height="190" rx="16" fill="#0F172A" fill-opacity="0.88" stroke="#334155"/>
         <rect x="295" y="196" width="210" height="190" rx="16" fill="#0F172A" fill-opacity="0.88" stroke="${accent}" stroke-opacity="0.5"/>
         <rect x="526" y="196" width="210" height="190" rx="16" fill="#0F172A" fill-opacity="0.88" stroke="#334155"/>
         <rect x="92" y="232" width="154" height="84" rx="10" fill="${accent}" fill-opacity="0.22"/>
         <rect x="323" y="232" width="154" height="84" rx="10" fill="${accent}" fill-opacity="0.45"/>
         <rect x="554" y="232" width="154" height="84" rx="10" fill="${accent}" fill-opacity="0.22"/>
         <rect x="92" y="336" width="110" height="12" rx="6" fill="#64748B"/>
         <rect x="323" y="336" width="110" height="12" rx="6" fill="#E2E8F0"/>
         <rect x="554" y="336" width="110" height="12" rx="6" fill="#64748B"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#g)"/>
    <circle cx="720" cy="60" r="180" fill="${accent}" fill-opacity="0.09"/>
    <text x="64" y="108" font-family="system-ui, sans-serif" font-size="38" font-weight="700" fill="#F8FAFC">${safeTitle}</text>
    <text x="64" y="148" font-family="system-ui, sans-serif" font-size="20" fill="#CBD5E1">${safeSubtitle}</text>
    ${visual}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SEED_APPS: StoreItem[] = [
  {
    id: 'apex-vanguard',
    name: 'Apex Vanguard: Tactical Strike',
    developer: 'IronForge Interactive',
    category: 'Game',
    subCategory: 'Action',
    rating: 4.9,
    ratingCount: 482100,
    downloadsCount: 25_000_000,
    downloadsLabel: '25M+',
    fileSize: '1.8 GB',
    version: '4.2.0',
    updatedAt: 'Dec 8, 2026',
    releaseTimestamp: 1796700000000,
    iconUrl: '/src/assets/images/icon_apex_vanguard_1796984240050.jpg',
    heroBannerUrl: '/src/assets/images/hero_apex_vanguard_1796984240366.jpg',
    screenshots: [
      '/src/assets/images/hero_apex_vanguard_1796984240366.jpg',
      makeSceneShot('120 FPS Tactical Gunplay', 'Zero-latency squad combat across dynamic weather', '#0F172A', '#132A2E', '#10B981', 1),
      makeSceneShot('Loadout & Armor Forge', 'Customize ballistic rigs and optical visors', '#0B1120', '#1E293B', '#34D399', 3),
    ],
    description:
      'Lead a four-operator strike squad across high-altitude sci-fi strongholds in console-grade 120 FPS tactical warfare. Apex Vanguard features physically simulated ballistics, destructible cover, cross-squad voice comms, and seasonal ranked operations built specifically for flagship Android GPUs.',
    shortTagline: '120 FPS squad tactical shooter with destructible arenas',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Apex%20Vanguard%20v4.2.0',
    apkFileName: 'apex-vanguard-v4.2.0.apk',
    featuredInHero: true,
    reviews: [
      {
        id: 'rev-av-1',
        author: 'Daniel Park',
        rating: 5,
        date: 'Dec 9, 2026',
        comment: 'Runs locked at 120Hz on Snapdragon 8 Gen devices. Gunfeel and sound design are unmatched on Android.',
      },
      {
        id: 'rev-av-2',
        author: 'Rhea Kapoor',
        rating: 5,
        date: 'Dec 5, 2026',
        comment: 'Ranked squad operations feel fair with zero pay-to-win gear.',
      },
    ],
  },
  {
    id: 'velocity-gt',
    name: 'Velocity GT: Alpine Apex',
    developer: 'ShiftWorks Motorsport',
    category: 'Game',
    subCategory: 'Racing',
    rating: 4.8,
    ratingCount: 319400,
    downloadsCount: 18_500_000,
    downloadsLabel: '18M+',
    fileSize: '1.4 GB',
    version: '3.6.1',
    updatedAt: 'Dec 10, 2026',
    releaseTimestamp: 1796900000000,
    iconUrl: '/src/assets/images/icon_velocity_gt_1796984240021.jpg',
    heroBannerUrl: '/src/assets/images/hero_velocity_gt_1796984239482.jpg',
    screenshots: [
      '/src/assets/images/hero_velocity_gt_1796984239482.jpg',
      makeSceneShot('Dynamic Wet Asphalt Physics', 'Real-time tire grip and brake heat simulation', '#18181B', '#27272A', '#F59E0B', 2),
      makeSceneShot('Telemetry & Garage Tuning', 'Adjust gear ratios, downforce, and camber', '#0F172A', '#1E1B4B', '#F97316', 1),
    ],
    description:
      'Master rain-slicked alpine switchbacks and night endurance circuits in Velocity GT. Powered by a custom tire-temperature and hydroplaning physics engine, every hypercar reacts authentically to throttle modulation, trail braking, and elevation shifts.',
    shortTagline: 'Simulation-grade hypercar racing on wet alpine passes',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Velocity%20GT%20v3.6.1',
    apkFileName: 'velocity-gt-v3.6.1.apk',
    featuredInHero: true,
    reviews: [
      {
        id: 'rev-vg-1',
        author: 'Marco Rossi',
        rating: 5,
        date: 'Dec 10, 2026',
        comment: 'Controller support and wet-track reflections look breathtaking.',
      },
      {
        id: 'rev-vg-2',
        author: 'Tariq Al-Mansoor',
        rating: 4,
        date: 'Dec 4, 2026',
        comment: 'Physics feel weighty and rewarding once you dial in suspension settings.',
      },
    ],
  },
  {
    id: 'lumina-studio-pro',
    name: 'Lumina Studio Pro',
    developer: 'OpticLab Software',
    category: 'App',
    subCategory: 'Editing',
    rating: 4.9,
    ratingCount: 164200,
    downloadsCount: 9_200_000,
    downloadsLabel: '9.2M+',
    fileSize: '185 MB',
    version: '5.1.2',
    updatedAt: 'Dec 7, 2026',
    releaseTimestamp: 1796600000000,
    iconUrl: '/src/assets/images/icon_lumina_pro_1796984241990.jpg',
    heroBannerUrl: '/src/assets/images/hero_lumina_studio_1796984239715.jpg',
    screenshots: [
      '/src/assets/images/hero_lumina_studio_1796984239715.jpg',
      makeSceneShot('16-Bit RAW Color Grading', 'Precision RGB tone curves and HSL wheels', '#0F172A', '#1E293B', '#10B981', 2),
      makeSceneShot('Non-Destructive Layer Stack', 'Hardware-accelerated masks and LUT presets', '#111827', '#064E3B', '#38BDF8', 3),
    ],
    description:
      'Desktop-class RAW photo development and 4K color grading built for Android tablets and flagship phones. Edit 16-bit DNG files with zero lag using GPU-accelerated tone curves, selective brush masking, film emulation LUTs, and batch export.',
    shortTagline: '16-bit RAW photo editor & hardware-accelerated color suite',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Lumina%20Studio%20Pro%20v5.1.2',
    apkFileName: 'lumina-studio-pro-v5.1.2.apk',
    featuredInHero: true,
    reviews: [
      {
        id: 'rev-ls-1',
        author: 'Hannah Lin',
        rating: 5,
        date: 'Dec 8, 2026',
        comment: 'Replaced my laptop workflow when traveling. Curves and masking are instant.',
      },
    ],
  },
  {
    id: 'solaris-royale',
    name: 'Solaris Drop: 100-Player Royale',
    developer: 'Vanguard Interactive',
    category: 'Game',
    subCategory: 'Battle Royale',
    rating: 4.7,
    ratingCount: 512000,
    downloadsCount: 42_000_000,
    downloadsLabel: '42M+',
    fileSize: '2.1 GB',
    version: '2.9.4',
    updatedAt: 'Dec 6, 2026',
    releaseTimestamp: 1796500000000,
    iconUrl: makeVectorIcon('#0F172A', '#1E3A8A', '#38BDF8', 'shield'),
    screenshots: [
      makeSceneShot('100-Player Orbital Drop', 'Massive 8x8 km island with dynamic sandstorms', '#0F172A', '#1E3A8A', '#38BDF8', 1),
      makeSceneShot('Squad Tactical Ping System', 'Instant spatial callouts and vehicle convoys', '#0B1120', '#0F172A', '#10B981', 3),
    ],
    description:
      'Drop with 99 rivals onto an evolving desert archipelago. Scavenge modular optics, pilot armored hover-craft, and outmaneuver closing thermal zones with crisp 90Hz frame pacing and dedicated regional servers.',
    shortTagline: '100-player battle royale with modular weapons and vehicles',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Solaris%20Drop%20v2.9.4',
    apkFileName: 'solaris-drop-v2.9.4.apk',
    reviews: [
      {
        id: 'rev-sr-1',
        author: 'Lucas Meyer',
        rating: 5,
        date: 'Dec 6, 2026',
        comment: 'Matchmaking takes under 5 seconds and ping stays rock solid.',
      },
    ],
  },
  {
    id: 'monolith-puzzles',
    name: 'Monolith: Spatial Logic',
    developer: 'Kinetix Lab',
    category: 'Game',
    subCategory: 'Puzzle',
    rating: 4.9,
    ratingCount: 44100,
    downloadsCount: 3_100_000,
    downloadsLabel: '3.1M+',
    fileSize: '142 MB',
    version: '1.8.0',
    updatedAt: 'Dec 2, 2026',
    releaseTimestamp: 1796200000000,
    iconUrl: makeVectorIcon('#1E293B', '#0F766E', '#5EEAD4', 'grid'),
    screenshots: [
      makeSceneShot('140 Handcrafted Chambers', 'Rotate optical prisms and gravity switches', '#0F172A', '#115E59', '#2DD4BF', 3),
      makeSceneShot('Minimalist Tactile Audio', 'Zero timers, pure architectural problem solving', '#1E293B', '#0F172A', '#5EEAD4', 1),
    ],
    description:
      'A serene architectural puzzle experience across 140 interconnected chambers. Manipulate light beams, rotating monoliths, and counterweights at your own pace with crisp haptic feedback and zero intrusive ads.',
    shortTagline: 'Architectural optical puzzle chambers with offline play',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Monolith%20v1.8.0',
    apkFileName: 'monolith-spatial-v1.8.0.apk',
    reviews: [
      {
        id: 'rev-mp-1',
        author: 'Sana Ahmed',
        rating: 5,
        date: 'Dec 3, 2026',
        comment: 'Clever level design that respects your intelligence. Great for flights.',
      },
    ],
  },
  {
    id: 'premier-pitch-26',
    name: 'Premier Pitch 26',
    developer: 'Touchline Studios',
    category: 'Game',
    subCategory: 'Sports',
    rating: 4.6,
    ratingCount: 229000,
    downloadsCount: 15_000_000,
    downloadsLabel: '15M+',
    fileSize: '1.1 GB',
    version: '26.1.0',
    updatedAt: 'Dec 9, 2026',
    releaseTimestamp: 1796800000000,
    iconUrl: makeVectorIcon('#064E3B', '#0F172A', '#34D399', 'ball'),
    screenshots: [
      makeSceneShot('Motion-Captured Ball Physics', 'Full manual passing, curlers, and keeper duels', '#064E3B', '#0F172A', '#34D399', 1),
      makeSceneShot('Club Career & Tactical Board', 'Scout youth academies and adjust live formations', '#0F172A', '#1E293B', '#10B981', 2),
    ],
    description:
      'Build your club from lower-tier divisions to continental silverware. Premier Pitch 26 combines responsive gesture-and-stick controls, realistic stamina curves, and deep squad transfer negotiations.',
    shortTagline: 'Authentic 11v11 football simulation with career mode',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Premier%20Pitch%2026',
    apkFileName: 'premier-pitch-26.apk',
    reviews: [
      {
        id: 'rev-pp-1',
        author: 'Mateo Silva',
        rating: 5,
        date: 'Dec 9, 2026',
        comment: 'Best career mode depth on mobile without artificial energy timers.',
      },
    ],
  },
  {
    id: 'citadel-command',
    name: 'Citadel Command: Grand Strategy',
    developer: 'Northstar Interactive',
    category: 'Game',
    subCategory: 'Strategy',
    rating: 4.8,
    ratingCount: 89500,
    downloadsCount: 4_800_000,
    downloadsLabel: '4.8M+',
    fileSize: '740 MB',
    version: '3.0.5',
    updatedAt: 'Nov 28, 2026',
    releaseTimestamp: 1795900000000,
    iconUrl: makeVectorIcon('#1E1B4B', '#312E81', '#FBBF24', 'chess'),
    screenshots: [
      makeSceneShot('Real-Time Supply Line Warfare', 'Control terrain elevation, artillery, and logistics', '#1E1B4B', '#0F172A', '#FBBF24', 2),
      makeSceneShot('Co-Op & Ranked Campaigns', 'Play 2v2 tactical skirmishes across 18 maps', '#0F172A', '#1E293B', '#F59E0B', 3),
    ],
    description:
      'Command mechanized divisions and fortified supply hubs across sprawling hex-free battlefields. Victory depends on reconnaissance, terrain advantage, and synchronized combined-arms maneuvers rather than unit spam.',
    shortTagline: 'Deep tactical RTS with supply lines and co-op campaigns',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Citadel%20Command',
    apkFileName: 'citadel-command-v3.0.5.apk',
    reviews: [
      {
        id: 'rev-cc-1',
        author: 'Viktor Novak',
        rating: 5,
        date: 'Nov 30, 2026',
        comment: 'Finally a real strategy game designed properly for touch screens.',
      },
    ],
  },
  {
    id: 'folio-workspace',
    name: 'Folio: Docs, Tasks & Vault',
    developer: 'ClearMind Labs',
    category: 'App',
    subCategory: 'Productivity',
    rating: 4.8,
    ratingCount: 112000,
    downloadsCount: 6_400_000,
    downloadsLabel: '6.4M+',
    fileSize: '48 MB',
    version: '3.4.0',
    updatedAt: 'Dec 11, 2026',
    releaseTimestamp: 1796950000000,
    iconUrl: makeVectorIcon('#0F172A', '#1E293B', '#10B981', 'note'),
    screenshots: [
      makeSceneShot('Local-First Markdown & Kanban', 'Instant search across thousands of offline notes', '#0F172A', '#1E293B', '#10B981', 3),
      makeSceneShot('End-to-End Encrypted Sync', 'Zero-knowledge backup across Android and desktop', '#111827', '#064E3B', '#34D399', 1),
    ],
    description:
      'Organize project specs, daily sprints, and encrypted personal notes in one ultra-fast workspace. Built on an offline-first local database that launches in under 150ms and syncs cleanly across devices.',
    shortTagline: 'Fast offline-first notes, boards, and encrypted docs',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Folio%20v3.4.0',
    apkFileName: 'folio-workspace-v3.4.0.apk',
    reviews: [
      {
        id: 'rev-fw-1',
        author: 'Claire Bennett',
        rating: 5,
        date: 'Dec 11, 2026',
        comment: 'Snappiest productivity app I have ever used on Android.',
      },
    ],
  },
  {
    id: 'kith-messenger',
    name: 'Kith: Private Circles',
    developer: 'Beacon Guild',
    category: 'App',
    subCategory: 'Social',
    rating: 4.7,
    ratingCount: 95400,
    downloadsCount: 7_500_000,
    downloadsLabel: '7.5M+',
    fileSize: '62 MB',
    version: '2.11.0',
    updatedAt: 'Dec 4, 2026',
    releaseTimestamp: 1796350000000,
    iconUrl: makeVectorIcon('#065F46', '#047857', '#A7F3D0', 'chat'),
    screenshots: [
      makeSceneShot('Ad-Free Group Channels', 'Chronological feeds for close friends and teams', '#0F172A', '#064E3B', '#34D399', 1),
      makeSceneShot('Lossless Media & Voice Drops', 'Share uncompressed photos and crisp audio threads', '#1E293B', '#0F172A', '#10B981', 3),
    ],
    description:
      'Stay close with small groups, clubs, and family without algorithmic feeds or tracking pixels. Kith offers end-to-end encrypted group rooms, shared photo albums, and lightweight voice rooms.',
    shortTagline: 'Algorithm-free private group messaging & photo circles',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20Kith%20v2.11.0',
    apkFileName: 'kith-messenger-v2.11.0.apk',
    reviews: [
      {
        id: 'rev-km-1',
        author: 'Noah Lindqvist',
        rating: 5,
        date: 'Dec 5, 2026',
        comment: 'Our entire cycling club switched here. Clean UI and great photo quality.',
      },
    ],
  },
  {
    id: 'pulsecast-player',
    name: 'PulseCast Hi-Fi & Podcasts',
    developer: 'Waveform Audio',
    category: 'App',
    subCategory: 'Entertainment',
    rating: 4.8,
    ratingCount: 141200,
    downloadsCount: 11_000_000,
    downloadsLabel: '11M+',
    fileSize: '54 MB',
    version: '4.5.3',
    updatedAt: 'Dec 3, 2026',
    releaseTimestamp: 1796300000000,
    iconUrl: makeVectorIcon('#31102F', '#1E1B4B', '#FB7185', 'play'),
    screenshots: [
      makeSceneShot('Bit-Perfect FLAC & Parametric EQ', '10-band studio equalizer with DAC bypass', '#1E1B4B', '#31102F', '#FB7185', 2),
      makeSceneShot('Smart Chapter & Silence Trim', 'Seamless podcast queuing and offline caching', '#0F172A', '#1E293B', '#F43F5E', 1),
    ],
    description:
      'Listen to high-resolution local FLAC libraries and your favorite podcasts in one cohesive audio engine. Includes parametric EQ presets for 400+ headphone models, silence trimming, and Android Auto integration.',
    shortTagline: 'Lossless FLAC music & smart podcast player with EQ',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20PulseCast%20v4.5.3',
    apkFileName: 'pulsecast-v4.5.3.apk',
    reviews: [
      {
        id: 'rev-pc-1',
        author: 'Owen Grant',
        rating: 5,
        date: 'Dec 4, 2026',
        comment: 'USB DAC passthrough works effortlessly and the EQ profiles are spot on.',
      },
    ],
  },
  {
    id: 'sysbench-toolkit',
    name: 'SysBench: Device & Net Tools',
    developer: 'KernelCraft',
    category: 'App',
    subCategory: 'Tools',
    rating: 4.9,
    ratingCount: 73600,
    downloadsCount: 4_100_000,
    downloadsLabel: '4.1M+',
    fileSize: '24 MB',
    version: '6.0.1',
    updatedAt: 'Dec 9, 2026',
    releaseTimestamp: 1796850000000,
    iconUrl: makeVectorIcon('#1E293B', '#0F172A', '#38BDF8', 'wrench'),
    screenshots: [
      makeSceneShot('Wi-Fi Spectrum & Ping Diagnostics', 'Real-time packet loss and channel congestion map', '#0F172A', '#1E293B', '#38BDF8', 2),
      makeSceneShot('GPU Frame Time & Thermal Monitor', 'Track battery wattage and CPU clock stability', '#0B1120', '#0F172A', '#10B981', 1),
    ],
    description:
      'Essential diagnostics for Android power users and developers. Inspect real-time CPU/GPU thermals, battery charge wattage, Wi-Fi channel interference, DNS latency, and APK signature hashes without root access.',
    shortTagline: 'Hardware diagnostics, network analyzer & thermal monitor',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20SysBench%20v6.0.1',
    apkFileName: 'sysbench-toolkit-v6.0.1.apk',
    reviews: [
      {
        id: 'rev-sb-1',
        author: 'Devon Cole',
        rating: 5,
        date: 'Dec 9, 2026',
        comment: 'Lightweight, accurate wattage readout, and zero bloatware.',
      },
    ],
  },
  {
    id: 'ledgerflow-finance',
    name: 'LedgerFlow: Net Worth & Budget',
    developer: 'Metric Financial',
    category: 'App',
    subCategory: 'Finance',
    rating: 4.8,
    ratingCount: 84900,
    downloadsCount: 5_600_000,
    downloadsLabel: '5.6M+',
    fileSize: '39 MB',
    version: '2.7.0',
    updatedAt: 'Dec 5, 2026',
    releaseTimestamp: 1796400000000,
    iconUrl: makeVectorIcon('#064E3B', '#111827', '#10B981', 'chart'),
    screenshots: [
      makeSceneShot('Multi-Currency Portfolio Tracking', 'Automatic cashflow categorization and forecasts', '#0F172A', '#064E3B', '#10B981', 2),
      makeSceneShot('Zero-Based Envelope Budgeting', 'Track recurring bills and savings milestones', '#111827', '#1E293B', '#34D399', 3),
    ],
    description:
      'Gain complete clarity over monthly cashflow, recurring subscriptions, and multi-currency net worth. LedgerFlow keeps your financial ledger encrypted on-device with instant CSV import/export and biometric lock.',
    shortTagline: 'Private budget planner, cashflow & net worth tracker',
    downloadUrl: 'data:text/plain;charset=utf-8,PlayVault%20APK%20Package%20-%20LedgerFlow%20v2.7.0',
    apkFileName: 'ledgerflow-v2.7.0.apk',
    reviews: [
      {
        id: 'rev-lf-1',
        author: 'Priya Nair',
        rating: 5,
        date: 'Dec 6, 2026',
        comment: 'Cleanest finance charts on Android and I love that CSV export is free.',
      },
    ],
  },
];
