'use strict';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const stats = JSON.parse(fs.readFileSync(path.join(rootDir, 'data', 'github-stats.json'), 'utf8'));
const featured = JSON.parse(fs.readFileSync(path.join(rootDir, 'data', 'featured-projects.json'), 'utf8'));

const dirs = [
  'assets/banners',
  'assets/cards',
  'assets/icons',
  'assets/projects'
];
for (const d of dirs) fs.mkdirSync(path.join(rootDir, d), { recursive: true });

const esc = s => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const FONT_SANS = "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif";
const FONT_MONO = "'Cascadia Code', 'Fira Code', Consolas, 'Courier New', monospace";

function writeSvg(relPath, content) {
  const full = path.join(rootDir, relPath);
  fs.writeFileSync(full, content.trim() + '\n', 'utf8');
}

// Load hero avatar as base64 JPEG (fallback to empty if missing)
let avatarDataUri = '';
const avatarJpgPath = path.join(rootDir, 'assets', 'images', 'cartoon-avatar-hero.jpg');
if (fs.existsSync(avatarJpgPath)) {
  const b64 = fs.readFileSync(avatarJpgPath).toString('base64');
  avatarDataUri = `data:image/jpeg;base64,${b64}`;
}

// 1. HERO BANNER (1200 x 470)
function buildHero() {
  const typingLines = [
    "Hi There! I'm Abhishek Kumar",
    'Software Engineer',
    'Founder of IntelliCore',
    'Full Stack Developer',
    'MERN Stack Developer',
    'Open Source Enthusiast',
    'Building Technology That Matters'
  ];
  const dur = 21; // 3s per line
  const typingSvg = typingLines.map((line, i) => {
    const t0 = (i / typingLines.length).toFixed(4);
    const t1 = ((i + 0.06) / typingLines.length).toFixed(4);
    const t2 = ((i + 0.86) / typingLines.length).toFixed(4);
    const t3 = ((i + 0.96) / typingLines.length).toFixed(4);
    const values = i === 0 ? `0;1;1;0;0` : `0;0;1;1;0;0`;
    const keyTimes = i === 0 ? `0;${t1};${t2};${t3};1` : `0;${t0};${t1};${t2};${t3};1`;
    const lineEndX = Math.min(565, 62 + line.length * 9.6);
    const cursorDur = (dur / typingLines.length).toFixed(2);
    return `<g opacity="0">
      <animate attributeName="opacity" values="${values}" keyTimes="${keyTimes}" dur="${dur}s" repeatCount="indefinite"/>
      <text x="58" y="182" font-family="${FONT_MONO}" font-size="16" font-weight="600" fill="url(#typingGrad)">${esc(line)}</text>
      <rect x="${lineEndX.toFixed(1)}" y="168" width="2.5" height="17" fill="#00E5FF">
        <animate attributeName="opacity" values="1;0;1" dur="0.8s" repeatCount="indefinite"/>
      </rect>
    </g>`;
  }).join('\n    ');

  const badges = [
    ['Full Stack Developer', 44, 240, 162, '#A855F7'],
    ['Software Engineer', 216, 240, 148, '#3B82F6'],
    ['Founder of IntelliCore', 374, 240, 170, '#00E5FF'],
    ['MERN Developer', 44, 282, 138, '#00E5FF'],
    ['Java Learner', 192, 282, 120, '#A855F7'],
    ['Open Source Enthusiast', 322, 282, 186, '#D946EF']
  ];
  const badgesSvg = badges.map(([label, x, y, w, c]) => `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="#11162B" fill-opacity="0.88" stroke="${c}" stroke-opacity="0.65" stroke-width="1.2"/>
      <circle cx="${x + 15}" cy="${y + 15}" r="3.5" fill="${c}">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.6s" repeatCount="indefinite"/>
      </circle>
      <text x="${x + 26}" y="${y + 19.5}" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#E2E8F0">${esc(label)}</text>
    </g>`).join('');

  const stars = [
    [90, 42, 1.4, '#00E5FF', '3.1s'], [210, 88, 1.1, '#A855F7', '4.2s'], [350, 32, 1.6, '#F8FAFC', '2.8s'],
    [540, 56, 1.2, '#3B82F6', '3.7s'], [650, 120, 1.5, '#00E5FF', '4.5s'], [710, 34, 1.3, '#D946EF', '3.3s'],
    [1140, 48, 1.5, '#00E5FF', '2.9s'], [1080, 415, 1.2, '#A855F7', '3.8s'], [480, 415, 1.3, '#3B82F6', '4.1s']
  ].map(([cx, cy, r, fill, d]) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}">
      <animate attributeName="opacity" values="0.2;0.95;0.2" dur="${d}" repeatCount="indefinite"/>
    </circle>`).join('');

  writeSvg('assets/banners/hero.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 470" width="1200" height="470" role="img" aria-label="Abhishek Kumar — Software Engineer and Founder of IntelliCore">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080B16"/>
      <stop offset="55%" stop-color="#0D1224"/>
      <stop offset="100%" stop-color="#11162B"/>
    </linearGradient>
    <linearGradient id="nameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00E5FF">
        <animate attributeName="stop-color" values="#00E5FF;#3B82F6;#A855F7;#D946EF;#00E5FF" dur="6s" repeatCount="indefinite"/>
      </stop>
      <stop offset="50%" stop-color="#3B82F6">
        <animate attributeName="stop-color" values="#3B82F6;#A855F7;#D946EF;#00E5FF;#3B82F6" dur="6s" repeatCount="indefinite"/>
      </stop>
      <stop offset="100%" stop-color="#A855F7">
        <animate attributeName="stop-color" values="#A855F7;#D946EF;#00E5FF;#3B82F6;#A855F7" dur="6s" repeatCount="indefinite"/>
      </stop>
    </linearGradient>
    <linearGradient id="typingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00E5FF"/>
      <stop offset="55%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#C084FC"/>
    </linearGradient>
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00E5FF"/>
      <stop offset="50%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#D946EF"/>
    </linearGradient>
    <linearGradient id="founderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#221738"/>
      <stop offset="100%" stop-color="#151E3B"/>
    </linearGradient>
    <radialGradient id="ambientPurple" cx="30%" cy="35%" r="55%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#080B16" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="ambientCyan" cx="78%" cy="55%" r="48%">
      <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#080B16" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="avatarClip">
      <rect x="700" y="34" width="464" height="348" rx="22"/>
    </clipPath>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect width="1200" height="470" rx="22" fill="url(#bgGrad)"/>
  <rect width="1200" height="470" rx="22" fill="url(#ambientPurple)"/>
  <rect width="1200" height="470" rx="22" fill="url(#ambientCyan)"/>

  ${stars}

  <!-- Animated neon waves -->
  <path fill="none" stroke="#A855F7" stroke-opacity="0.35" stroke-width="2"
    d="M0,385 C220,335 420,425 650,375 C880,325 1040,410 1200,365">
    <animate attributeName="d" dur="8s" repeatCount="indefinite"
      values="M0,385 C220,335 420,425 650,375 C880,325 1040,410 1200,365;
              M0,365 C220,415 420,335 650,390 C880,430 1040,340 1200,385;
              M0,385 C220,335 420,425 650,375 C880,325 1040,410 1200,365"/>
  </path>
  <path fill="none" stroke="#00E5FF" stroke-opacity="0.28" stroke-width="1.6"
    d="M0,412 C260,445 480,365 720,408 C940,442 1080,375 1200,405">
    <animate attributeName="d" dur="10s" repeatCount="indefinite"
      values="M0,412 C260,445 480,365 720,408 C940,442 1080,375 1200,405;
              M0,395 C260,365 480,440 720,385 C940,360 1080,435 1200,392;
              M0,412 C260,445 480,365 720,408 C940,442 1080,375 1200,405"/>
  </path>

  <!-- Floating particles -->
  <circle cx="620" cy="145" r="3" fill="#00E5FF" opacity="0.6">
    <animateTransform attributeName="transform" type="translate" values="0,0; 8,-14; 0,0" dur="5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="660" cy="310" r="2.5" fill="#A855F7" opacity="0.7">
    <animateTransform attributeName="transform" type="translate" values="0,0; -10,-12; 0,0" dur="6s" repeatCount="indefinite"/>
  </circle>
  <circle cx="1165" cy="408" r="3" fill="#3B82F6" opacity="0.7">
    <animateTransform attributeName="transform" type="translate" values="0,0; -6,-10; 0,0" dur="4.5s" repeatCount="indefinite"/>
  </circle>

  <!-- Terminal label -->
  <rect x="44" y="34" width="142" height="32" rx="16" fill="#0D1224" stroke="#00E5FF" stroke-opacity="0.7" stroke-width="1.3"/>
  <text x="61" y="55" font-family="${FONT_MONO}" font-size="14" font-weight="700" fill="#00E5FF">&gt;_</text>
  <text x="86" y="55" font-family="${FONT_MONO}" font-size="14" font-weight="700" fill="#F8FAFC">ctrlabhi</text>

  <!-- Main Heading (razor-sharp gradient text, no blur) -->
  <text x="44" y="114" font-family="${FONT_SANS}" font-size="38" font-weight="800" fill="#F8FAFC">Hi 👋, I'm </text>
  <text x="246" y="114" font-family="${FONT_SANS}" font-size="38" font-weight="800" fill="url(#nameGrad)">Abhishek Kumar</text>

  <!-- Subtitle -->
  <text x="44" y="146" font-family="${FONT_SANS}" font-size="15" font-weight="500" fill="#AAB4CC">Software Engineer | Founder of IntelliCore | Passionate Software Developer from India</text>
  <!-- Vector India Flag -->
  <g transform="translate(642, 134)">
    <rect width="18" height="12" rx="2" fill="#FFFFFF"/>
    <rect width="18" height="4" rx="1" fill="#FF9933"/>
    <rect y="8" width="18" height="4" rx="1" fill="#138808"/>
    <circle cx="9" cy="6" r="1.4" fill="#000080"/>
  </g>

  <!-- Integrated Typing Terminal Strip -->
  <rect x="44" y="160" width="540" height="32" rx="8" fill="#0B1022" stroke="#3B82F6" stroke-opacity="0.45" stroke-width="1"/>
  ${typingSvg}

  <!-- Role Badges -->
  ${badgesSvg}

  <!-- Founder @ IntelliCore Pulsating Badge -->
  <g>
    <rect x="44" y="330" width="248" height="40" rx="20" fill="url(#founderGrad)" stroke="#FFD700" stroke-width="1.5">
      <animate attributeName="stroke-opacity" values="0.45;1;0.45" dur="2.5s" repeatCount="indefinite"/>
    </rect>
    <text x="64" y="355" font-family="${FONT_SANS}" font-size="15" font-weight="700" fill="#FFD700">👑</text>
    <text x="92" y="355" font-family="${FONT_SANS}" font-size="14.5" font-weight="700" fill="#F8FAFC">Founder @ </text>
    <text x="174" y="355" font-family="${FONT_SANS}" font-size="14.5" font-weight="800" fill="#00E5FF">IntelliCore</text>
  </g>

  <!-- Right Side: Floating Cartoon Avatar Workstation -->
  <g>
    <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="5.2s" repeatCount="indefinite"/>
    <rect x="696" y="30" width="472" height="356" rx="24" fill="none" stroke="url(#borderGrad)" stroke-width="1.8" stroke-opacity="0.75"/>
    ${avatarDataUri
      ? `<image href="${avatarDataUri}" x="700" y="34" width="464" height="348" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatarClip)"/>`
      : `<rect x="700" y="34" width="464" height="348" rx="22" fill="#11162B"/><text x="932" y="210" text-anchor="middle" font-family="${FONT_SANS}" font-size="18" fill="#AAB4CC">Abhishek Kumar</text>`
    }
    <!-- Subtle vignette border inside frame -->
    <rect x="700" y="34" width="464" height="348" rx="22" fill="none" stroke="#080B16" stroke-opacity="0.4" stroke-width="6"/>
  </g>

  <!-- Outer Card Neon Border -->
  <rect x="1" y="1" width="1198" height="468" rx="21" fill="none" stroke="url(#borderGrad)" stroke-opacity="0.7" stroke-width="1.8"/>
</svg>`);
}

// 2. ABOUT ME CARD (580 x 320)
function buildAboutCard() {
  const rows = [
    ['🔭', 'Currently Working On:', 'Software Development', '#00E5FF'],
    ['🌱', 'Currently Learning:', 'Java', '#A855F7'],
    ['💬', 'Ask Me About:', 'Android, MERN', '#3B82F6'],
    ['🚀', 'Founder of:', 'IntelliCore', '#FFD700'],
    ['📫', 'Reach Me At:', 'ctrlabhishek@gmail.com', '#00E5FF'],
    ['📍', 'Location:', 'India', '#F8FAFC'],
    ['⚡', 'Fun Fact:', "I'm Cool 😎", '#D946EF']
  ];
  const rowsSvg = rows.map(([icon, label, val, col], idx) => {
    const y = 78 + idx * 24;
    const flagSvg = label === 'Location:'
      ? `<g transform="translate(244, ${y - 10})"><rect width="18" height="12" rx="2" fill="#FFFFFF"/><rect width="18" height="4" rx="1" fill="#FF9933"/><rect y="8" width="18" height="4" rx="1" fill="#138808"/><circle cx="9" cy="6" r="1.4" fill="#000080"/></g>`
      : '';
    return `
      <text x="26" y="${y}" font-family="${FONT_SANS}" font-size="13">${icon}</text>
      <text x="50" y="${y}" font-family="${FONT_SANS}" font-size="13" font-weight="600" fill="#AAB4CC">${esc(label)}</text>
      <text x="206" y="${y}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${col}">${esc(val)}</text>${flagSvg}`;
  }).join('');

  writeSvg('assets/cards/about.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 330" width="580" height="330" role="img" aria-label="About Abhishek Kumar">
  <defs>
    <linearGradient id="aboutBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A855F7"/>
      <stop offset="50%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#00E5FF"/>
    </linearGradient>
    <linearGradient id="aboutBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#11162B"/>
      <stop offset="100%" stop-color="#0D1224"/>
    </linearGradient>
  </defs>
  <rect width="580" height="330" rx="18" fill="url(#aboutBg)"/>
  <circle cx="535" cy="40" r="24" fill="#A855F7" fill-opacity="0.12">
    <animate attributeName="r" values="20;28;20" dur="4.5s" repeatCount="indefinite"/>
  </circle>
  <text x="26" y="42" font-family="${FONT_SANS}" font-size="20" font-weight="800" fill="#F8FAFC">👨‍💻 About Me</text>
  <line x1="26" y1="54" x2="554" y2="54" stroke="#A855F7" stroke-opacity="0.35" stroke-width="1"/>
  ${rowsSvg}
  <rect x="24" y="252" width="532" height="60" rx="10" fill="#080B16" fill-opacity="0.7" stroke="#7C3AED" stroke-opacity="0.45" stroke-width="1"/>
  <text x="36" y="272" font-family="${FONT_SANS}" font-size="11.5" fill="#CBD5E1">“I'm a passionate Software Engineer and Founder of IntelliCore, focused on building</text>
  <text x="36" y="289" font-family="${FONT_SANS}" font-size="11.5" fill="#CBD5E1">innovative, scalable, and user-centric digital solutions — contributing to open source</text>
  <text x="36" y="305" font-family="${FONT_SANS}" font-size="11.5" fill="#CBD5E1">and transforming ideas into meaningful products.”</text>
  <rect x="1" y="1" width="578" height="328" rx="17" fill="none" stroke="url(#aboutBorder)" stroke-width="1.6"/>
</svg>`);
}

// 3. INTELLICORE FOUNDER SPOTLIGHT CARD (1200 x 235)
function buildFounderCard() {
  const focus = [
    ['Custom Software Development', 40, 146, 232, '#00E5FF'],
    ['Web & Mobile Applications', 284, 146, 224, '#3B82F6'],
    ['Artificial Intelligence & Data', 520, 146, 226, '#A855F7'],
    ['UI/UX Design', 40, 184, 152, '#D946EF'],
    ['Cloud Solutions', 204, 184, 168, '#00E5FF'],
    ['Digital Transformation', 384, 184, 200, '#3B82F6']
  ];
  const focusSvg = focus.map(([label, x, y, w, c]) => `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="#080B16" stroke="${c}" stroke-opacity="0.55" stroke-width="1.1"/>
      <circle cx="${x + 14}" cy="${y + 14}" r="3" fill="${c}"/>
      <text x="${x + 25}" y="${y + 18.5}" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#E2E8F0">${esc(label)}</text>
    </g>`).join('');

  writeSvg('assets/cards/founder.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 235" width="1200" height="235" role="img" aria-label="Founder of IntelliCore — Intelligence at the Core, Innovation at the Fore.">
  <defs>
    <linearGradient id="fBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0D1224"/>
      <stop offset="50%" stop-color="#11162B"/>
      <stop offset="100%" stop-color="#161433"/>
    </linearGradient>
    <linearGradient id="fBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00E5FF">
        <animate attributeName="stop-color" values="#00E5FF;#A855F7;#FFD700;#00E5FF" dur="7s" repeatCount="indefinite"/>
      </stop>
      <stop offset="50%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="icGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00E5FF"/>
      <stop offset="100%" stop-color="#A855F7"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="235" rx="18" fill="url(#fBg)"/>
  <!-- Futuristic right-side core graphic -->
  <g transform="translate(970, 118)" opacity="0.9">
    <circle r="74" fill="none" stroke="#A855F7" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="6 6">
      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="22s" repeatCount="indefinite"/>
    </circle>
    <circle r="54" fill="none" stroke="#00E5FF" stroke-opacity="0.38" stroke-width="1.4" stroke-dasharray="10 5">
      <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="14s" repeatCount="indefinite"/>
    </circle>
    <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="#0D1224" stroke="url(#icGrad)" stroke-width="2.4"/>
    <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="url(#icGrad)"/>
  </g>

  <rect x="40" y="24" width="186" height="24" rx="12" fill="#1D1536" stroke="#FFD700" stroke-opacity="0.7" stroke-width="1"/>
  <text x="53" y="40" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="#FFD700">FOUNDER &amp; ENTREPRENEUR</text>

  <text x="40" y="84" font-family="${FONT_SANS}" font-size="34" font-weight="800" fill="#F8FAFC">Intelli</text>
  <text x="131" y="84" font-family="${FONT_SANS}" font-size="34" font-weight="800" fill="url(#icGrad)">Core</text>
  <text x="40" y="114" font-family="${FONT_SANS}" font-size="15.5" font-weight="500" fill="#AAB4CC">“Intelligence at the Core, Innovation at the Fore.”</text>

  ${focusSvg}

  <!-- Visit Website Pill -->
  <rect x="770" y="168" width="278" height="36" rx="18" fill="#171E3A" stroke="#00E5FF" stroke-width="1.4"/>
  <text x="909" y="191" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="#00E5FF">🌐 Visit intellicoretechnologies.in →</text>

  <rect x="1" y="1" width="1198" height="233" rx="17" fill="none" stroke="url(#fBorder)" stroke-width="1.8"/>
</svg>`);
}

// 4. SOCIAL CARDS (8 independently clickable cards)
function buildSocialIcons() {
  const socials = [
    ['github', 'GitHub', '#A855F7', 'M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48 0-.24-.01-1.02-.01-1.85-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z'],
    ['linkedin', 'LinkedIn', '#3B82F6', 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z'],
    ['twitter', 'Twitter / X', '#00E5FF', 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'],
    ['facebook', 'Facebook', '#3B82F6', 'M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z'],
    ['instagram', 'Instagram', '#D946EF', 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z'],
    ['leetcode', 'LeetCode', '#FFA116', 'M13.48 0L7.28 6.2 5.45 4.37 3.7 6.12l3.58 3.58L15.23 1.75 13.48 0zM6.1 10.95L2 15.05l4.1 4.1 1.75-1.75-2.35-2.35 2.35-2.35-1.75-1.75zm11.8 0l-1.75 1.75 2.35 2.35-2.35 2.35 1.75 1.75 4.1-4.1-4.1-4.1zM8.5 18.5h7v2h-7v-2z'],
    ['portfolio', 'Portfolio', '#00E5FF', 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm7.93 9h-3.95a15.3 15.3 0 0 0-1.38-5.02A8.03 8.03 0 0 1 19.93 11zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14a8.1 8.1 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4zm.81 1h3.95a15.3 15.3 0 0 0 1.38 5.02A8.03 8.03 0 0 1 5.07 15zm3.95-6H5.07a8.03 8.03 0 0 1 5.33-5.02A15.3 15.3 0 0 0 9.02 9zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66a14.4 14.4 0 0 1 0-4h4.68a14.4 14.4 0 0 1 0 4zm.25 5.98A15.3 15.3 0 0 0 15.98 15h3.95a8.03 8.03 0 0 1-5.34 4.98zM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.1 8.1 0 0 1 0 4z'],
    ['email', 'Email', '#A855F7', 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z']
  ];

  for (const [id, label, color, pathData] of socials) {
    writeSvg(`assets/icons/social-${id}.svg`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 76" width="112" height="76" role="img" aria-label="${esc(label)}">
  <rect x="1" y="1" width="110" height="74" rx="12" fill="#11162B" stroke="${color}" stroke-width="1.4" stroke-opacity="0.72">
    <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="3.4s" repeatCount="indefinite"/>
  </rect>
  <rect x="37" y="10" width="38" height="34" rx="9" fill="#080B16" stroke="${color}" stroke-opacity="0.4" stroke-width="1"/>
  <g transform="translate(44, 15)">
    <path d="${pathData}" fill="${color}"/>
  </g>
  <text x="56" y="62" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#F8FAFC">${esc(label)}</text>
</svg>`);
  }

  // Connect With Me compact header banner for the right column
  writeSvg('assets/cards/connect-header.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 54" width="540" height="54" role="img" aria-label="Connect with me">
  <defs>
    <linearGradient id="chBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#A855F7"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="538" height="52" rx="14" fill="#11162B" stroke="url(#chBorder)" stroke-width="1.5"/>
  <text x="22" y="34" font-family="${FONT_SANS}" font-size="19" font-weight="800" fill="#F8FAFC">🔗 Connect with me</text>
  <text x="518" y="33" text-anchor="end" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="#00E5FF">8 Platforms</text>
</svg>`);
}

// 5. TECH CARDS (35 official technologies from existing README + requirements)
function buildTechCards() {
  const techs = [
    ['java', 'Java', 'JV', '#F89820'],
    ['javascript', 'JavaScript', 'JS', '#F7DF1E'],
    ['typescript', 'TypeScript', 'TS', '#3178C6'],
    ['python', 'Python', 'PY', '#3776AB'],
    ['c', 'C', 'C', '#A8B9CC'],
    ['cpp', 'C++', 'C++', '#00599C'],
    ['kotlin', 'Kotlin', 'KT', '#7F52FF'],
    ['php', 'PHP', 'PHP', '#777BB4'],
    ['nim', 'Nim', 'NIM', '#FFE953'],
    ['html5', 'HTML5', 'H5', '#E34F26'],
    ['css3', 'CSS3', 'C3', '#1572B6'],
    ['react', 'React', '⚛', '#61DAFB'],
    ['angular', 'Angular', 'NG', '#DD0031'],
    ['angularjs', 'AngularJS', 'AJS', '#E23237'],
    ['d3js', 'D3.js', 'D3', '#F9A03C'],
    ['canvasjs', 'CanvasJS', 'CJ', '#00E5FF'],
    ['nodejs', 'Node.js', 'NJ', '#339933'],
    ['express', 'Express.js', 'ex', '#E2E8F0'],
    ['android', 'Android', 'AD', '#3DDC84'],
    ['flutter', 'Flutter', 'FL', '#02569B'],
    ['reactnative', 'React Native', 'RN', '#61DAFB'],
    ['nativescript', 'NativeScript', 'NS', '#3655FF'],
    ['mongodb', 'MongoDB', 'MG', '#47A248'],
    ['mysql', 'MySQL', 'SQL', '#4479A1'],
    ['mssql', 'MSSQL', 'MS', '#CC2927'],
    ['oracle', 'Oracle', 'OR', '#F80000'],
    ['realm', 'Realm', 'RL', '#F25192'],
    ['aws', 'AWS', 'AWS', '#FF9900'],
    ['azure', 'Azure', 'AZ', '#0078D4'],
    ['git', 'Git', 'GIT', '#F05032'],
    ['github', 'GitHub', 'GH', '#A855F7'],
    ['docker', 'Docker', 'DK', '#2496ED'],
    ['firebase', 'Firebase', 'FB', '#FFCA28'],
    ['pandas', 'Pandas', 'PD', '#C084FC'],
    ['opencv', 'OpenCV', 'CV', '#00E5FF']
  ];

  const techArt = {
    java: `<path d="M54 27c0 4 10 4 10 0M52 24h13v5a6 6 0 0 1-13 0v-5zm13 1h2a2 2 0 0 1 0 4h-2M56 17c1 2-1 3 0 5M60 17c1 2-1 3 0 5" fill="none" stroke="#F89820" stroke-width="1.6" stroke-linecap="round"/><path d="M51 37h15" stroke="#3B82F6" stroke-width="1.8" stroke-linecap="round"/>`,
    javascript: `<rect x="46" y="14" width="26" height="26" rx="4" fill="#F7DF1E"/><text x="61" y="34" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="900" fill="#080B16">JS</text>`,
    typescript: `<rect x="46" y="14" width="26" height="26" rx="4" fill="#3178C6"/><text x="59" y="34" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="900" fill="#FFFFFF">TS</text>`,
    python: `<path d="M59 15c-5 0-5 3-5 5v2h6v1H52c-3 0-4 2-4 5s1 5 4 5h2v-3c0-2 2-3 4-3h6c2 0 3-1 3-3v-4c0-3-2-5-8-5z" fill="#3776AB"/><path d="M59 39c5 0 5-3 5-5v-2h-6v-1h8c3 0 4-2 4-5s-1-5-4-5h-2v3c0 2-2 3-4 3h-6c-2 0-3 1-3 3v4c0 3 2 5 8 5z" fill="#FFD43B"/>`,
    c: `<polygon points="59,14 70,20 70,34 59,40 48,34 48,20" fill="#283593" stroke="#5C6BC0" stroke-width="1.2"/><text x="59" y="32" text-anchor="middle" font-family="${FONT_SANS}" font-size="15" font-weight="900" fill="#FFFFFF">C</text>`,
    cpp: `<polygon points="59,14 70,20 70,34 59,40 48,34 48,20" fill="#00599C" stroke="#659AD2" stroke-width="1.2"/><text x="59" y="31" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="900" fill="#FFFFFF">C++</text>`,
    kotlin: `<polygon points="48,16 70,16 59,27 70,38 48,38" fill="url(#ktG)"/><defs><linearGradient id="ktG" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#0095D5"/><stop offset="50%" stop-color="#7F52FF"/><stop offset="100%" stop-color="#C757BC"/></linearGradient></defs>`,
    php: `<ellipse cx="59" cy="27" rx="14" ry="9" fill="#777BB4" stroke="#B0B3D6" stroke-width="1"/><text x="59" y="31" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="900" fill="#FFFFFF">php</text>`,
    nim: `<path d="M47 32l4-10 8 5 8-5 4 10-12 4z" fill="#FFE953"/>`,
    html5: `<polygon points="49,15 69,15 67,36 59,39 51,36" fill="#E34F26"/><text x="59" y="31" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="900" fill="#FFFFFF">5</text>`,
    css3: `<polygon points="49,15 69,15 67,36 59,39 51,36" fill="#1572B6"/><text x="59" y="31" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="900" fill="#FFFFFF">3</text>`,
    react: `<circle cx="59" cy="27" r="2.6" fill="#61DAFB"/><ellipse cx="59" cy="27" rx="12" ry="4.5" fill="none" stroke="#61DAFB" stroke-width="1.4"/><ellipse cx="59" cy="27" rx="12" ry="4.5" fill="none" stroke="#61DAFB" stroke-width="1.4" transform="rotate(60 59 27)"/><ellipse cx="59" cy="27" rx="12" ry="4.5" fill="none" stroke="#61DAFB" stroke-width="1.4" transform="rotate(120 59 27)"/>`,
    angular: `<polygon points="59,14 70,18 68,34 59,39 50,34 48,18" fill="#DD0031"/><path d="M59 18l-6 14h2.5l1.2-3h4.6l1.2 3H65l-6-14zm0 5l1.6 4h-3.2L59 23z" fill="#FFFFFF"/>`,
    angularjs: `<polygon points="59,14 70,18 68,34 59,39 50,34 48,18" fill="#E23237"/><text x="59" y="32" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="900" fill="#FFFFFF">A</text>`,
    d3js: `<circle cx="54" cy="27" r="7" fill="none" stroke="#F9A03C" stroke-width="2.4"/><path d="M61 20a7 7 0 0 1 0 14" fill="none" stroke="#F68E4E" stroke-width="2.4"/>`,
    canvasjs: `<rect x="47" y="17" width="24" height="20" rx="3" fill="#080B16" stroke="#00E5FF" stroke-width="1.3"/><path d="M51 33v-6m5 6V23m5 10v-8m5 8V21" stroke="#00E5FF" stroke-width="2.2" stroke-linecap="round"/>`,
    nodejs: `<polygon points="59,14 70,20 70,34 59,40 48,34 48,20" fill="#339933"/><text x="59" y="31" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="900" fill="#FFFFFF">JS</text>`,
    express: `<text x="59" y="32" text-anchor="middle" font-family="${FONT_SANS}" font-size="17" font-weight="700" fill="#F8FAFC">ex</text>`,
    android: `<path d="M50 25a9 9 0 0 1 18 0z" fill="#3DDC84"/><path d="M53 17l-2-3m14 3l2-3" stroke="#3DDC84" stroke-width="1.5" stroke-linecap="round"/><rect x="50" y="26" width="18" height="10" rx="2" fill="#3DDC84"/><circle cx="55" cy="22" r="1.2" fill="#080B16"/><circle cx="63" cy="22" r="1.2" fill="#080B16"/>`,
    flutter: `<polygon points="59,14 48,25 52,29 66,14" fill="#54C5F8"/><polygon points="59,25 53,31 59,37 66,37 60,31 66,25" fill="#01579B"/>`,
    reactnative: `<circle cx="59" cy="27" r="2.6" fill="#61DAFB"/><ellipse cx="59" cy="27" rx="12" ry="4.5" fill="none" stroke="#61DAFB" stroke-width="1.4"/><ellipse cx="59" cy="27" rx="12" ry="4.5" fill="none" stroke="#61DAFB" stroke-width="1.4" transform="rotate(60 59 27)"/><ellipse cx="59" cy="27" rx="12" ry="4.5" fill="none" stroke="#61DAFB" stroke-width="1.4" transform="rotate(120 59 27)"/>`,
    nativescript: `<circle cx="59" cy="27" r="11" fill="#3655FF"/><path d="M54 33V21l10 12V21" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    mongodb: `<path d="M59 14c4 5 6 10 6 15 0 4-2 7-6 9-4-2-6-5-6-9 0-5 2-10 6-15z" fill="#47A248"/><line x1="59" y1="22" x2="59" y2="39" stroke="#C8E6C9" stroke-width="1.4"/>`,
    mysql: `<path d="M48 31c3-8 10-13 18-11-3 2-5 5-5 8 3 1 6 3 8 6-4-1-8 0-11 2-3-2-6-3-10-5z" fill="none" stroke="#00E5FF" stroke-width="1.8" stroke-linejoin="round"/>`,
    mssql: `<ellipse cx="59" cy="20" rx="10" ry="3.5" fill="#CC2927"/><path d="M49 20v13c0 2 4.5 3.5 10 3.5s10-1.5 10-3.5V20" fill="none" stroke="#EF5350" stroke-width="1.8"/><path d="M49 26.5c0 2 4.5 3.5 10 3.5s10-1.5 10-3.5" fill="none" stroke="#EF5350" stroke-width="1.5"/>`,
    oracle: `<rect x="46" y="21" width="26" height="12" rx="6" fill="none" stroke="#F80000" stroke-width="3"/>`,
    realm: `<circle cx="59" cy="27" r="11" fill="#F25192"/><path d="M51 28c4-4 12-4 16 0M53 32c3-3 9-3 12 0" fill="none" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/>`,
    aws: `<text x="59" y="29" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="900" fill="#FFFFFF">aws</text><path d="M48 34c7 4 15 4 22 0" fill="none" stroke="#FF9900" stroke-width="2" stroke-linecap="round"/>`,
    azure: `<polygon points="57,15 48,36 56,36 61,24" fill="#3CCBF4"/><polygon points="58,19 63,31 54,36 70,36" fill="#0078D4"/>`,
    git: `<polygon points="59,14 72,27 59,40 46,27" fill="#F05032"/><circle cx="59" cy="23" r="2" fill="#FFFFFF"/><circle cx="59" cy="31" r="2" fill="#FFFFFF"/><circle cx="64" cy="27" r="2" fill="#FFFFFF"/><path d="M59 23v8m0-6l5 2" stroke="#FFFFFF" stroke-width="1.5"/>`,
    github: `<path transform="translate(47, 15)" fill="#A855F7" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48 0-.24-.01-1.02-.01-1.85-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/>`,
    docker: `<rect x="49" y="22" width="4" height="4" fill="#2496ED"/><rect x="54" y="22" width="4" height="4" fill="#2496ED"/><rect x="59" y="22" width="4" height="4" fill="#2496ED"/><rect x="54" y="17" width="4" height="4" fill="#2496ED"/><path d="M46 28h25c0 6-5 10-12.5 10S46 34 46 28z" fill="#2496ED"/>`,
    firebase: `<polygon points="51,34 54,16 61,24" fill="#FFA000"/><polygon points="51,34 64,20 67,34 59,39" fill="#FFCA28"/>`,
    pandas: `<rect x="50" y="16" width="3" height="10" fill="#E2E8F0"/><rect x="50" y="29" width="3" height="9" fill="#E2E8F0"/><rect x="56" y="18" width="3" height="14" fill="#FFCA00"/><rect x="62" y="16" width="3" height="22" fill="#E70488"/><rect x="68" y="20" width="3" height="10" fill="#E2E8F0"/>`,
    opencv: `<circle cx="59" cy="19" r="5" fill="none" stroke="#FF3B30" stroke-width="3"/><circle cx="52" cy="32" r="5" fill="none" stroke="#34C759" stroke-width="3"/><circle cx="66" cy="32" r="5" fill="none" stroke="#007AFF" stroke-width="3"/>`
  };

  techs.forEach(([id, name, badge, color], idx) => {
    const delay = ((idx % 7) * 0.45).toFixed(2);
    const fs = badge.length >= 3 ? 11.5 : 14;
    const art = techArt[id] || `<text x="59" y="32" text-anchor="middle" font-family="${FONT_MONO}" font-size="${fs}" font-weight="800" fill="${color}">${esc(badge)}</text>`;
    writeSvg(`assets/icons/tech-${id}.svg`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 78" width="118" height="78" role="img" aria-label="${esc(name)}">
  <rect x="1" y="1" width="116" height="76" rx="12" fill="#11162B" stroke="${color}" stroke-opacity="0.55" stroke-width="1.3">
    <animate attributeName="stroke-opacity" values="0.38;0.95;0.38" dur="3.8s" begin="${delay}s" repeatCount="indefinite"/>
  </rect>
  ${art}
  <text x="59" y="63" text-anchor="middle" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#F8FAFC">${esc(name)}</text>
</svg>`);
  });
}

// 6. TOP LANGUAGES DONUT CHART (385 x 250)
function buildTopLanguages() {
  const langs = stats.languages || [];
  const r = 52;
  const C = 2 * Math.PI * r; // ~326.73
  let offset = 0;

  const segments = langs.map((l, idx) => {
    const segLen = Math.max(2, (l.percent / 100) * C);
    const dashArray = `${segLen.toFixed(2)} ${(C - segLen).toFixed(2)}`;
    const dashOffset = (-offset).toFixed(2);
    offset += segLen;
    return `<circle cx="95" cy="142" r="${r}" fill="none" stroke="${l.color}" stroke-width="15"
      stroke-dasharray="${dashArray}" stroke-dashoffset="${dashOffset}" transform="rotate(-90 95 142)">
      <animate attributeName="stroke-opacity" values="0.75;1;0.75" dur="${3 + idx * 0.4}s" repeatCount="indefinite"/>
    </circle>`;
  }).join('\n    ');

  const legends = langs.map((l, idx) => {
    const y = 92 + idx * 30;
    return `
    <circle cx="195" cy="${y - 4}" r="5" fill="${l.color}"/>
    <text x="208" y="${y}" font-family="${FONT_SANS}" font-size="13" font-weight="600" fill="#E2E8F0">${esc(l.name)}</text>
    <text x="362" y="${y}" text-anchor="end" font-family="${FONT_MONO}" font-size="13" font-weight="700" fill="#F8FAFC">${l.percent}%</text>`;
  }).join('');

  writeSvg('assets/cards/top-languages.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 385 250" width="385" height="250" role="img" aria-label="Top Languages on GitHub">
  <defs>
    <linearGradient id="tlBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
  </defs>
  <rect width="385" height="250" rx="18" fill="#11162B"/>
  <text x="22" y="38" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="#F8FAFC">📊 Top Languages</text>
  <text x="363" y="38" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="#AAB4CC">Live Repo Data</text>
  <line x1="22" y1="52" x2="363" y2="52" stroke="#A855F7" stroke-opacity="0.3" stroke-width="1"/>
  <circle cx="95" cy="142" r="${r}" fill="none" stroke="#1E2647" stroke-width="15"/>
  ${segments}
  <circle cx="95" cy="142" r="34" fill="#080B16"/>
  <text x="95" y="139" text-anchor="middle" font-family="${FONT_MONO}" font-size="12" font-weight="800" fill="#00E5FF">&lt;/&gt;</text>
  <text x="95" y="155" text-anchor="middle" font-family="${FONT_SANS}" font-size="9.5" font-weight="600" fill="#AAB4CC">CODE</text>
  ${legends}
  <rect x="1" y="1" width="383" height="248" rx="17" fill="none" stroke="url(#tlBorder)" stroke-width="1.6"/>
</svg>`);
}

// 7. GITHUB STATS CARD (415 x 250)
function buildGithubStats() {
  const s = stats.stats;
  const metrics = [
    ['Total Repositories', s.totalRepositories, 50, '#00E5FF'],
    ['Total Commits', s.commits ?? 'N/A', 600, '#A855F7'],
    ['Total Pull Requests', s.pullRequests ?? 'N/A', 30, '#3B82F6'],
    ['Total Stars Earned', s.stars, 25, '#FFD700'],
    ['Total Forks', s.forks, 25, '#D946EF'],
    ['Followers', s.followers, 40, '#00E5FF']
  ];
  const rows = metrics.map(([label, val, maxVal, col], idx) => {
    const y = 78 + idx * 27;
    const num = typeof val === 'number' ? val : 0;
    const barW = Math.max(10, Math.min(96, Math.round((num / maxVal) * 96)));
    return `
      <text x="22" y="${y}" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="#AAB4CC">${esc(label)}</text>
      <text x="195" y="${y}" text-anchor="end" font-family="${FONT_MONO}" font-size="13" font-weight="800" fill="#F8FAFC">${esc(String(val))}</text>
      <rect x="208" y="${y - 8}" width="96" height="6" rx="3" fill="#080B16"/>
      <rect x="208" y="${y - 8}" width="${barW}" height="6" rx="3" fill="${col}">
        <animate attributeName="width" from="0" to="${barW}" dur="1.1s" fill="freeze"/>
      </rect>`;
  }).join('');

  writeSvg('assets/cards/github-stats.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 415 250" width="415" height="250" role="img" aria-label="GitHub Statistics for ctrlabhi">
  <defs>
    <linearGradient id="gsBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#00E5FF"/>
    </linearGradient>
  </defs>
  <rect width="415" height="250" rx="18" fill="#11162B"/>
  <text x="22" y="38" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="#F8FAFC">📈 GitHub Stats</text>
  <text x="393" y="38" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="#00E5FF">@ctrlabhi</text>
  <line x1="22" y1="52" x2="393" y2="52" stroke="#3B82F6" stroke-opacity="0.3" stroke-width="1"/>
  ${rows}
  <!-- Neon Octocat silhouette -->
  <g transform="translate(322, 102)" opacity="0.9">
    <circle cx="36" cy="36" r="34" fill="#080B16" stroke="#A855F7" stroke-opacity="0.6" stroke-width="1.4"/>
    <path transform="translate(18, 18) scale(1.5)" fill="none" stroke="#00E5FF" stroke-width="1.3"
      d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48 0-.24-.01-1.02-.01-1.85-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/>
  </g>
  <rect x="1" y="1" width="413" height="248" rx="17" fill="none" stroke="url(#gsBorder)" stroke-width="1.6"/>
</svg>`);
}

// 8. STREAK STATS CARD (385 x 250)
function buildStreakCard() {
  const st = stats.streak;
  const dateLabel = stats.updatedAt ? stats.updatedAt.slice(0, 10) : 'Live';
  writeSvg('assets/cards/streak.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 385 250" width="385" height="250" role="img" aria-label="Contribution Streak Stats">
  <defs>
    <linearGradient id="stBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D946EF"/>
      <stop offset="100%" stop-color="#00E5FF"/>
    </linearGradient>
    <linearGradient id="stNum" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00E5FF"/>
      <stop offset="100%" stop-color="#A855F7"/>
    </linearGradient>
  </defs>
  <rect width="385" height="250" rx="18" fill="#11162B"/>
  <text x="22" y="38" font-family="${FONT_SANS}" font-size="17" font-weight="800" fill="#F8FAFC">🔥 Streak Stats</text>
  <text x="363" y="38" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="#AAB4CC">Updated ${esc(dateLabel)}</text>
  <line x1="22" y1="52" x2="363" y2="52" stroke="#D946EF" stroke-opacity="0.3" stroke-width="1"/>

  <!-- Left: Current Streak -->
  <rect x="22" y="68" width="164" height="106" rx="14" fill="#080B16" stroke="#A855F7" stroke-opacity="0.5" stroke-width="1.2"/>
  <text x="104" y="98" text-anchor="middle" font-family="${FONT_SANS}" font-size="22">⚡</text>
  <text x="104" y="132" text-anchor="middle" font-family="${FONT_SANS}" font-size="26" font-weight="800" fill="url(#stNum)">${st.currentStreak} Days</text>
  <text x="104" y="156" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#AAB4CC">Current Streak</text>

  <!-- Right: Longest Streak -->
  <rect x="199" y="68" width="164" height="106" rx="14" fill="#080B16" stroke="#FFD700" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="281" y="98" text-anchor="middle" font-family="${FONT_SANS}" font-size="22">🏆</text>
  <text x="281" y="132" text-anchor="middle" font-family="${FONT_SANS}" font-size="26" font-weight="800" fill="#FFD700">${st.longestStreak} Days</text>
  <text x="281" y="156" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="600" fill="#AAB4CC">Longest Streak</text>

  <!-- Bottom: Total Contributions -->
  <rect x="22" y="186" width="341" height="44" rx="12" fill="#0D1224" stroke="#00E5FF" stroke-opacity="0.45" stroke-width="1.1"/>
  <text x="40" y="213" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="#E2E8F0">Total Contributions (Last Year)</text>
  <text x="346" y="214" text-anchor="end" font-family="${FONT_MONO}" font-size="16" font-weight="800" fill="#00E5FF">${st.totalContributions}</text>

  <rect x="1" y="1" width="383" height="248" rx="17" fill="none" stroke="url(#stBorder)" stroke-width="1.6"/>
</svg>`);
}

// 9. CONTRIBUTION ACTIVITY HEATMAP (1200 x 210)
function buildContributionActivity() {
  const days = stats.calendarDays || [];
  const levelColors = ['#181F3D', '#3B1D6E', '#6D28D9', '#A855F7', '#00E5FF'];
  const cells = [];
  const cols = 52;
  const startX = 48;
  const startY = 66;
  const step = 21;
  for (let w = 0; w < cols; w++) {
    for (let d = 0; d < 7; d++) {
      const idx = w * 7 + d;
      const item = days[idx] || { level: 0 };
      const col = levelColors[item.level] || levelColors[0];
      cells.push(`<rect x="${startX + w * step}" y="${startY + d * 15}" width="12" height="12" rx="3" fill="${col}"/>`);
    }
  }

  writeSvg('assets/cards/contribution-activity.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 210" width="1200" height="210" role="img" aria-label="GitHub Contribution Heatmap for ctrlabhi">
  <defs>
    <linearGradient id="caBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#00E5FF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="210" rx="18" fill="#11162B"/>
  <text x="48" y="38" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="#F8FAFC">📅 Contribution Heatmap</text>
  <text x="1142" y="38" text-anchor="end" font-family="${FONT_MONO}" font-size="12" font-weight="700" fill="#00E5FF">${stats.streak.totalContributions} contributions in the last year</text>
  <line x1="48" y1="50" x2="1142" y2="50" stroke="#A855F7" stroke-opacity="0.28" stroke-width="1"/>
  ${cells.join('')}
  <text x="48" y="190" font-family="${FONT_SANS}" font-size="11.5" fill="#AAB4CC">Live GitHub contribution calendar for @ctrlabhi</text>
  <text x="995" y="190" font-family="${FONT_SANS}" font-size="11" fill="#AAB4CC">Less</text>
  ${levelColors.map((c, i) => `<rect x="${1028 + i * 16}" y="180" width="11" height="11" rx="2.5" fill="${c}"/>`).join('')}
  <text x="1114" y="190" font-family="${FONT_SANS}" font-size="11" fill="#AAB4CC">More</text>
  <rect x="1" y="1" width="1198" height="208" rx="17" fill="none" stroke="url(#caBorder)" stroke-width="1.5"/>
</svg>`);
}

// 10. FEATURED PROJECT CARDS (385 x 195 each)
function buildProjects() {
  const accentMap = {
    purple: ['#A855F7', '#7C3AED'],
    cyan: ['#00E5FF', '#3B82F6'],
    blue: ['#3B82F6', '#A855F7']
  };

  for (const proj of featured.projects) {
    const [c1, c2] = accentMap[proj.accent] || accentMap.purple;
    const desc = proj.description.length > 94 ? proj.description.slice(0, 91) + '...' : proj.description;
    const mid = Math.ceil(desc.length / 2);
    const splitAt = desc.lastIndexOf(' ', 52);
    const line1 = splitAt > 20 ? desc.slice(0, splitAt) : desc.slice(0, 48);
    const line2 = splitAt > 20 ? desc.slice(splitAt + 1) : desc.slice(48);
    const slug = proj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    writeSvg(`assets/projects/${slug}.svg`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 385 195" width="385" height="195" role="img" aria-label="${esc(proj.name)}">
  <defs>
    <linearGradient id="pBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="385" height="195" rx="16" fill="#11162B"/>
  <rect x="20" y="20" width="34" height="34" rx="10" fill="#080B16" stroke="${c1}" stroke-opacity="0.7" stroke-width="1.2"/>
  <text x="37" y="42" text-anchor="middle" font-family="${FONT_MONO}" font-size="14" font-weight="800" fill="${c1}">&lt;/&gt;</text>
  <text x="66" y="42" font-family="${FONT_SANS}" font-size="18" font-weight="800" fill="#F8FAFC">${esc(proj.name)}</text>
  <text x="20" y="82" font-family="${FONT_SANS}" font-size="12.5" fill="#AAB4CC">${esc(line1)}</text>
  <text x="20" y="100" font-family="${FONT_SANS}" font-size="12.5" fill="#AAB4CC">${esc(line2)}</text>

  <rect x="20" y="120" width="112" height="24" rx="12" fill="#080B16" stroke="${c1}" stroke-opacity="0.55" stroke-width="1"/>
  <circle cx="34" cy="132" r="4" fill="${c1}"/>
  <text x="45" y="136" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="#E2E8F0">${esc(proj.language)}</text>

  <text x="20" y="172" font-family="${FONT_MONO}" font-size="12.5" font-weight="700" fill="#FFD700">★ ${proj.stars}</text>
  <text x="76" y="172" font-family="${FONT_MONO}" font-size="12.5" font-weight="700" fill="#AAB4CC">⑂ ${proj.forks}</text>
  <text x="365" y="172" text-anchor="end" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${c1}">View Repository →</text>

  <rect x="1" y="1" width="383" height="193" rx="15" fill="none" stroke="url(#pBorder)" stroke-width="1.6"/>
</svg>`);
  }
}

// 11. ACHIEVEMENTS CARD (1200 x 135)
function buildAchievements() {
  const items = [
    ['👑', 'Founder of IntelliCore', 'Leading IntelliCore Technologies', '#FFD700'],
    ['💻', 'Software Engineer', 'Full Stack, MERN & Mobile Apps', '#00E5FF'],
    ['🌐', 'Open Source Enthusiast', 'Active public repos & contributions', '#A855F7'],
    ['🚀', `${stats.stats.totalRepositories} Public Repositories`, `${stats.stats.commits ?? 0}+ Commits · Collaboration`, '#3B82F6']
  ];
  const cards = items.map(([icon, title, sub, col], idx) => {
    const x = 22 + idx * 292;
    return `
    <rect x="${x}" y="22" width="278" height="90" rx="14" fill="#0D1224" stroke="${col}" stroke-opacity="0.6" stroke-width="1.3"/>
    <text x="${x + 20}" y="58" font-family="${FONT_SANS}" font-size="22">${icon}</text>
    <text x="${x + 54}" y="56" font-family="${FONT_SANS}" font-size="14" font-weight="800" fill="#F8FAFC">${esc(title)}</text>
    <text x="${x + 54}" y="78" font-family="${FONT_SANS}" font-size="11.5" fill="#AAB4CC">${esc(sub)}</text>`;
  }).join('');

  writeSvg('assets/cards/achievements.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 135" width="1200" height="135" role="img" aria-label="Profile Highlights and Achievements">
  <rect width="1200" height="135" rx="18" fill="#11162B" stroke="#7C3AED" stroke-opacity="0.55" stroke-width="1.5"/>
  ${cards}
</svg>`);
}

// 12. ANIMATED FOOTER BANNER (1200 x 185)
function buildFooter() {
  writeSvg('assets/banners/footer.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 185" width="1200" height="185" role="img" aria-label="Code, Build, Innovate, Lead — Abhishek Kumar">
  <defs>
    <linearGradient id="ftBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080B16"/>
      <stop offset="50%" stop-color="#0D1224"/>
      <stop offset="100%" stop-color="#11162B"/>
    </linearGradient>
    <linearGradient id="ftText" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00E5FF">
        <animate attributeName="stop-color" values="#00E5FF;#A855F7;#D946EF;#00E5FF" dur="6s" repeatCount="indefinite"/>
      </stop>
      <stop offset="100%" stop-color="#A855F7">
        <animate attributeName="stop-color" values="#A855F7;#D946EF;#00E5FF;#A855F7" dur="6s" repeatCount="indefinite"/>
      </stop>
    </linearGradient>
    <linearGradient id="ftBorder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="50%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#00E5FF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="185" rx="18" fill="url(#ftBg)"/>
  <path fill="none" stroke="#A855F7" stroke-opacity="0.38" stroke-width="2"
    d="M0,145 C240,105 460,175 720,130 C940,95 1080,165 1200,130">
    <animate attributeName="d" dur="8s" repeatCount="indefinite"
      values="M0,145 C240,105 460,175 720,130 C940,95 1080,165 1200,130;
              M0,130 C240,170 460,105 720,148 C940,175 1080,110 1200,145;
              M0,145 C240,105 460,175 720,130 C940,95 1080,165 1200,130"/>
  </path>
  <path fill="none" stroke="#00E5FF" stroke-opacity="0.3" stroke-width="1.5"
    d="M0,162 C280,180 540,120 820,162 C1000,182 1120,135 1200,155">
    <animate attributeName="d" dur="10s" repeatCount="indefinite"
      values="M0,162 C280,180 540,120 820,162 C1000,182 1120,135 1200,155;
              M0,150 C280,125 540,178 820,140 C1000,125 1120,170 1200,148;
              M0,162 C280,180 540,120 820,162 C1000,182 1120,135 1200,155"/>
  </path>

  <circle cx="150" cy="48" r="2.5" fill="#00E5FF" opacity="0.7">
    <animateTransform attributeName="transform" type="translate" values="0,0; 6,-8; 0,0" dur="4.2s" repeatCount="indefinite"/>
  </circle>
  <circle cx="1050" cy="52" r="2.5" fill="#D946EF" opacity="0.7">
    <animateTransform attributeName="transform" type="translate" values="0,0; -8,-8; 0,0" dur="4.8s" repeatCount="indefinite"/>
  </circle>

  <text x="600" y="64" text-anchor="middle" font-family="${FONT_MONO}" font-size="22" font-weight="800" fill="url(#ftText)">&lt;/&gt;  Code • Build • Innovate • Lead  &lt;/&gt;</text>
  <text x="600" y="96" text-anchor="middle" font-family="${FONT_SANS}" font-size="14" font-weight="500" fill="#AAB4CC">Building the Future, One Line of Code at a Time.</text>
  <text x="600" y="136" text-anchor="middle" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="#F8FAFC">Designed &amp; Developed by Abhishek Kumar  ·  <tspan fill="#FFD700">Founder of IntelliCore</tspan></text>

  <rect x="1" y="1" width="1198" height="183" rx="17" fill="none" stroke="url(#ftBorder)" stroke-width="1.6"/>
</svg>`);
}

function buildContributionSnake() {
  fs.mkdirSync(path.join(rootDir, 'assets', 'animations'), { recursive: true });
  const days = stats.calendarDays || [];
  const renderSnake = (dark) => {
    const bg = dark ? '#080B16' : '#FFFFFF';
    const colors = dark
      ? ['#161B33', '#3B1D6E', '#6D28D9', '#A855F7', '#00E5FF']
      : ['#EBEDF0', '#C4B5FD', '#8B5CF6', '#6D28D9', '#00B4D8'];
    const border = dark ? '#3B82F6' : '#D0D7DE';
    const cells = [];
    for (let w = 0; w < 52; w++) {
      for (let d = 0; d < 7; d++) {
        const item = days[w * 7 + d] || { level: 0 };
        cells.push(`<rect x="${24 + w * 16}" y="${22 + d * 16}" width="12" height="12" rx="3" fill="${colors[item.level] || colors[0]}"/>`);
      }
    }
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 156" width="880" height="156" role="img" aria-label="Animated GitHub Contribution Snake">
  <rect width="880" height="156" rx="14" fill="${bg}" stroke="${border}" stroke-opacity="0.45" stroke-width="1.2"/>
  ${cells.join('')}
  <path id="snakeTrack" fill="none" stroke="none"
    d="M30,28 H846 V44 H30 V60 H846 V76 H30 V92 H846 V108 H30 V124 H846"/>
  <circle r="6" fill="#00E5FF">
    <animateMotion dur="18s" repeatCount="indefinite" path="M30,28 H846 V44 H30 V60 H846 V76 H30 V92 H846 V108 H30 V124 H846"/>
  </circle>
  <circle r="5" fill="#A855F7" opacity="0.85">
    <animateMotion dur="18s" begin="-0.16s" repeatCount="indefinite" path="M30,28 H846 V44 H30 V60 H846 V76 H30 V92 H846 V108 H30 V124 H846"/>
  </circle>
  <circle r="4.2" fill="#D946EF" opacity="0.7">
    <animateMotion dur="18s" begin="-0.32s" repeatCount="indefinite" path="M30,28 H846 V44 H30 V60 H846 V76 H30 V92 H846 V108 H30 V124 H846"/>
  </circle>
</svg>`;
  };
  writeSvg('assets/animations/github-contribution-grid-snake.svg', renderSnake(false));
  writeSvg('assets/animations/github-contribution-grid-snake-dark.svg', renderSnake(true));
}

buildHero();
buildAboutCard();
buildFounderCard();
buildSocialIcons();
buildTechCards();
buildTopLanguages();
buildGithubStats();
buildStreakCard();
buildContributionActivity();
buildProjects();
buildAchievements();
buildFooter();
buildContributionSnake();
console.log('All animated SVG banners, cards, social icons, tech cards, and project cards generated!');
