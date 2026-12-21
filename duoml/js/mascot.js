// DuoML — "Grad" v2: Chibi-Duo Geometric Fox Mascot (60fps pure CSS animations on SVG layers)
// + 13 unique flat-vector ML Unit Props for the serpentine path!
(function () {
  const SKINS = {
    classic: {
      fur: '#FF9600',
      furDark: '#E07A00',
      furDeep: '#B85D00',
      furLight: '#FFB83D',
      belly: '#FFF6E8',
      earInner: '#FFD99B',
      cheek: '#FF7B7B',
      accent: '#58CC02'
    },
    duoGreen: {
      fur: '#58CC02',
      furDark: '#46A302',
      furDeep: '#2F7500',
      furLight: '#82E62E',
      belly: '#EEFFDF',
      earInner: '#C9FA9F',
      cheek: '#FF8585',
      accent: '#FFC800'
    },
    cyber: {
      fur: '#1CB0F6',
      furDark: '#1285C4',
      furDeep: '#0B5D8C',
      furLight: '#66D1FF',
      belly: '#EAF8FF',
      earInner: '#B8EAFF',
      cheek: '#FF7EB6',
      accent: '#CE82FF'
    },
    golden: {
      fur: '#FFC800',
      furDark: '#E5A200',
      furDeep: '#A87400',
      furLight: '#FFE36E',
      belly: '#FFFCEB',
      earInner: '#FFF0AD',
      cheek: '#FF8A65',
      accent: '#FF9600'
    },
    midnight: {
      fur: '#8465FF',
      furDark: '#6242E6',
      furDeep: '#4225B5',
      furLight: '#B09BFF',
      belly: '#F3EFFF',
      earInner: '#DBD0FF',
      cheek: '#FF80AB',
      accent: '#00CD9C'
    }
  };

  function renderAccessory(accId) {
    switch (accId) {
      case 'glasses':
        return `
          <g class="grad-acc" stroke="#22303C" stroke-width="3.4" fill="rgba(255,255,255,0.22)">
            <rect x="33" y="54" width="23" height="20" rx="8"/>
            <rect x="64" y="54" width="23" height="20" rx="8"/>
            <path d="M56 63 H64" fill="none" stroke-linecap="round"/>
            <path d="M27 61 L33 62 M87 62 L93 61" fill="none" stroke-linecap="round"/>
          </g>`;
      case 'gradcap':
        return `
          <g class="grad-acc">
            <polygon points="60,8 94,20 60,31 26,20" fill="#263645" stroke="#16202A" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M41,25 L41,34 C41,38 79,38 79,34 L79,25 Z" fill="#1D2A36"/>
            <path d="M87,22 L91,37" stroke="#FFC800" stroke-width="3" stroke-linecap="round"/>
            <circle cx="91" cy="39" r="3.6" fill="#FFC800"/>
          </g>`;
      case 'crown':
        return `
          <g class="grad-acc">
            <path d="M40,32 L43,15 L52,24 L60,11 L68,24 L77,15 L80,32 Z" fill="#FFC800" stroke="#C98E00" stroke-width="2.2" stroke-linejoin="round"/>
            <circle cx="60" cy="24" r="2.8" fill="#FF4B4B"/>
            <circle cx="49" cy="26.5" r="2.1" fill="#1CB0F6"/>
            <circle cx="71" cy="26.5" r="2.1" fill="#58CC02"/>
          </g>`;
      case 'headphones':
        return `
          <g class="grad-acc">
            <path d="M25,62 C25,24 95,24 95,62" fill="none" stroke="#1CB0F6" stroke-width="6" stroke-linecap="round"/>
            <rect x="17" y="52" width="12" height="24" rx="6" fill="#1899D6" stroke="#116C99" stroke-width="2"/>
            <rect x="91" y="52" width="12" height="24" rx="6" fill="#1899D6" stroke="#116C99" stroke-width="2"/>
          </g>`;
      case 'scarf':
        return `
          <g class="grad-acc">
            <path d="M34,88 Q60,98 86,88 L88,99 Q60,108 32,99 Z" fill="#FF4B4B" stroke="#CC2929" stroke-width="2"/>
            <rect x="69" y="94" width="12" height="17" rx="4.5" fill="#FF4B4B" stroke="#CC2929" stroke-width="2"/>
            <line x1="71.5" y1="103" x2="78.5" y2="103" stroke="#FFC800" stroke-width="2.5" stroke-linecap="round"/>
          </g>`;
      default:
        return '';
    }
  }

  function renderFace(mood, p) {
    if (mood === 'happy' || mood === 'legendary') {
      return `
        <!-- Joyful Duo-style curved eyes -->
        <path d="M36,64 Q44,54 52,64" fill="none" stroke="#1B2631" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M68,64 Q76,54 84,64" fill="none" stroke="#1B2631" stroke-width="4.6" stroke-linecap="round"/>
        <ellipse cx="33" cy="72" rx="6.2" ry="3.4" fill="${p.cheek}" opacity="0.55"/>
        <ellipse cx="87" cy="72" rx="6.2" ry="3.4" fill="${p.cheek}" opacity="0.55"/>
        <!-- Cute button nose + open smile -->
        <path d="M55,71 Q60,68 65,71 Q60,77 55,71 Z" fill="#1B2631"/>
        <path d="M51,78 Q60,89 69,78 Z" fill="#232F3E"/>
        <path d="M55,83.5 Q60,87.5 65,83.5 Q60,81 55,83.5 Z" fill="#FF6B81"/>
        ${mood === 'legendary' ? `
          <g class="grad-sparkles">
            <path d="M16,32 L18.8,25 L21.6,32 L28.5,34.8 L21.6,37.6 L18.8,44.5 L16,37.6 L9,34.8 Z" fill="#FFC800"/>
            <path d="M101,26 L103,20.5 L105,26 L110.5,28 L105,30 L103,35.5 L101,30 L95.5,28 Z" fill="#FFC800"/>
          </g>` : ''}`;
    }

    if (mood === 'oops') {
      return `
        <!-- Glossy surprised kawaii eyes -->
        <ellipse cx="44" cy="64" rx="7.2" ry="8" fill="#1B2631"/>
        <ellipse cx="76" cy="64" rx="7.2" ry="8" fill="#1B2631"/>
        <circle cx="46.4" cy="61.2" r="2.7" fill="#FFFFFF"/>
        <circle cx="78.4" cy="61.2" r="2.7" fill="#FFFFFF"/>
        <circle cx="41.8" cy="66.8" r="1.3" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="73.8" cy="66.8" r="1.3" fill="#FFFFFF" opacity="0.85"/>
        <!-- Worried eyebrows -->
        <path d="M35,52 Q43,49 50,53.5" fill="none" stroke="${p.furDeep}" stroke-width="3" stroke-linecap="round"/>
        <path d="M85,52 Q77,49 70,53.5" fill="none" stroke="${p.furDeep}" stroke-width="3" stroke-linecap="round"/>
        <!-- Nose & wavy oops mouth -->
        <path d="M55,72 Q60,69 65,72 Q60,77 55,72 Z" fill="#1B2631"/>
        <path d="M53,82 Q56.5,78 60,81.5 Q63.5,85 67,80.5" fill="none" stroke="#1B2631" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Animated sweat drop -->
        <path class="grad-sweat" d="M95,43 C95,43 101,51 101,55 C101,58.3 98.3,61 95,61 C91.7,61 89,58.3 89,55 C89,51 95,43 95,43 Z" fill="#1CB0F6"/>`;
    }

    if (mood === 'thinking') {
      return `
        <!-- Curious glancing glossy eyes -->
        <ellipse cx="44" cy="63" rx="7.4" ry="8.2" fill="#1B2631"/>
        <ellipse cx="76" cy="63" rx="7.4" ry="8.2" fill="#1B2631"/>
        <circle cx="47.2" cy="59.8" r="2.9" fill="#FFFFFF"/>
        <circle cx="79.2" cy="59.8" r="2.9" fill="#FFFFFF"/>
        <circle cx="42.5" cy="66" r="1.3" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="74.5" cy="66" r="1.3" fill="#FFFFFF" opacity="0.8"/>
        <path d="M36,51 L51,53" stroke="${p.furDeep}" stroke-width="3" stroke-linecap="round"/>
        <path d="M69,50.5 Q77,47 85,51" fill="none" stroke="${p.furDeep}" stroke-width="3" stroke-linecap="round"/>
        <path d="M55,71.5 Q60,68.5 65,71.5 Q60,77 55,71.5 Z" fill="#1B2631"/>
        <path d="M54,80.5 Q60,82 66.5,79" fill="none" stroke="#1B2631" stroke-width="3.2" stroke-linecap="round"/>`;
    }

    // Default idle: big glossy Duo-style eyes with CSS blink animation!
    return `
      <g class="grad-eyes-blink">
        <ellipse cx="44" cy="63.5" rx="7.6" ry="8.6" fill="#1B2631"/>
        <ellipse cx="76" cy="63.5" rx="7.6" ry="8.6" fill="#1B2631"/>
        <circle cx="46.5" cy="60.2" r="3" fill="#FFFFFF"/>
        <circle cx="78.5" cy="60.2" r="3" fill="#FFFFFF"/>
        <circle cx="41.8" cy="66.5" r="1.4" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="73.8" cy="66.5" r="1.4" fill="#FFFFFF" opacity="0.85"/>
      </g>
      <ellipse cx="33" cy="72" rx="5.5" ry="3" fill="${p.cheek}" opacity="0.48"/>
      <ellipse cx="87" cy="72" rx="5.5" ry="3" fill="${p.cheek}" opacity="0.48"/>
      <path d="M55,71.5 Q60,68.5 65,71.5 Q60,77 55,71.5 Z" fill="#1B2631"/>
      <path d="M52,79 Q60,86 68,79" fill="none" stroke="#1B2631" stroke-width="3.4" stroke-linecap="round"/>`;
  }

  function renderPaws(mood, p) {
    if (mood === 'happy' || mood === 'legendary') {
      return `
        <!-- Raised celebrating paws -->
        <ellipse cx="26" cy="84" rx="9" ry="7.5" transform="rotate(-28 26 84)" fill="${p.furDark}"/>
        <ellipse cx="94" cy="84" rx="9" ry="7.5" transform="rotate(28 94 84)" fill="${p.furDark}"/>`;
    }
    if (mood === 'thinking') {
      return `
        <ellipse cx="36" cy="100" rx="8.5" ry="6.5" fill="${p.furDark}"/>
        <!-- Right paw raised near chin -->
        <ellipse cx="76" cy="86" rx="8" ry="6.8" transform="rotate(-18 76 86)" fill="${p.furDark}"/>`;
    }
    return `
      <ellipse cx="37" cy="99" rx="8.5" ry="6.5" fill="${p.furDark}"/>
      <ellipse cx="83" cy="99" rx="8.5" ry="6.5" fill="${p.furDark}"/>`;
  }

  function renderGrad(options = {}) {
    const mood = options.mood || 'idle';
    const skinKey = options.skin || (window.DuoState ? window.DuoState.get().equipped.skin : 'classic');
    const accessory = options.accessory !== undefined
      ? options.accessory
      : (window.DuoState ? window.DuoState.get().equipped.accessory : null);
    const size = options.size || 88;
    const p = SKINS[skinKey] || SKINS.classic;

    return `
      <svg class="grad-svg grad-mood-${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Grad la volpe ML">
        <!-- Soft shadow -->
        <ellipse cx="60" cy="113" rx="30" ry="5" fill="rgba(0,0,0,0.1)"/>

        <!-- Animated fluffy tail behind body -->
        <g class="grad-tail">
          <path d="M80,96 C103,95 115,81 110,64 C101,67 93,74 84,81 Z" fill="${p.fur}"/>
          <path d="M110,64 C112,71 108,79 101,82 C100,74 103,68 110,64 Z" fill="${p.belly}"/>
        </g>

        <!-- Main animated body+head group (breathing / bounce / tilt) -->
        <g class="grad-body-group">
          <!-- Rounded Chibi Ears -->
          <g class="grad-ear-l">
            <path d="M27,54 C21,36 22,19 29,17 C36,15 47,26 53,36 Z" fill="${p.furDark}"/>
            <path d="M31,47 C27,35 28,25 32,23 C36,22 43,29 47,36 Z" fill="${p.earInner}"/>
          </g>
          <g class="grad-ear-r">
            <path d="M93,54 C99,36 98,19 91,17 C84,15 73,26 67,36 Z" fill="${p.furDark}"/>
            <path d="M89,47 C93,35 92,25 88,23 C84,22 77,29 73,36 Z" fill="${p.earInner}"/>
          </g>

          <!-- Compact Duo-like Teardrop Body+Head fused silhouette -->
          <path d="M23,68 C23,39 38,27 60,27 C82,27 97,39 97,68 C97,94 84,111 60,111 C36,111 23,94 23,68 Z" fill="${p.fur}"/>

          <!-- Forehead tuft & highlight -->
          <path d="M51,28 Q60,18 65,27 Q70,22 69,30 Q60,36 51,28 Z" fill="${p.furLight}"/>

          <!-- Cream belly + iconic fox cheeks (clean W contour) -->
          <path d="M24,69 C32,66 43,69 50,75 C55,79 65,79 70,75 C77,69 88,66 96,69 C95,93 82,110 60,110 C38,110 25,93 24,69 Z" fill="${p.belly}"/>

          <!-- Little feet -->
          <ellipse cx="44" cy="110" rx="10" ry="5" fill="${p.furDeep}"/>
          <ellipse cx="76" cy="110" rx="10" ry="5" fill="${p.furDeep}"/>

          <!-- Chest gradient badge -->
          <circle cx="60" cy="98" r="8" fill="${p.accent}"/>
          <text x="60" y="102" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="11" fill="#FFFFFF">∇</text>

          <!-- Expressive face -->
          ${renderFace(mood, p)}

          <!-- Chibi paws -->
          ${renderPaws(mood, p)}

          <!-- Shop accessory -->
          ${renderAccessory(accessory)}
        </g>
      </svg>`;
  }

  // Unique flat-vector themed side illustrations for the 13 ML units!
  const UNIT_PROP_LABELS = {
    1: 'Curva ROC',
    2: 'Iperpiano',
    3: 'Voronoi 1-NN',
    4: 'Shattering VC',
    5: 'Bias–Varianza',
    6: 'Double CV',
    7: 'Sigmoide',
    8: 'MLP & Backprop',
    9: 'Early Stopping',
    10: 'Margine SVM',
    11: 'Convoluzione',
    12: 'Griglia SOM',
    13: 'Grafo GNN'
  };

  function renderUnitProp(unitId, color = '#58CC02') {
    const props = {
      1: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><line x1="18" y1="60" x2="62" y2="60" stroke="var(--text-muted)" stroke-width="2.5" stroke-linecap="round"/><line x1="18" y1="60" x2="18" y2="18" stroke="var(--text-muted)" stroke-width="2.5" stroke-linecap="round"/><line x1="18" y1="60" x2="60" y2="18" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="4 4"/><path d="M18,60 C22,26 36,18 60,18" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/><circle cx="18" cy="18" r="4.5" fill="#FFC800"/></svg>`,
      2: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><line x1="16" y1="60" x2="64" y2="20" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/><circle cx="24" cy="28" r="5" fill="#FF9600"/><circle cx="35" cy="22" r="5" fill="#FF9600"/><circle cx="52" cy="56" r="5" fill="#58CC02"/><circle cx="60" cy="42" r="5" fill="#58CC02"/></svg>`,
      3: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><polygon points="10,10 44,10 36,42 10,48" fill="${color}" opacity="0.22"/><polygon points="44,10 70,10 70,48 36,42" fill="#FF9600" opacity="0.22"/><polyline points="44,10 36,42 46,70" fill="none" stroke="${color}" stroke-width="3.2"/><circle cx="26" cy="26" r="4.5" fill="${color}"/><circle cx="55" cy="28" r="4.5" fill="#FF9600"/><circle cx="26" cy="57" r="4.5" fill="${color}"/></svg>`,
      4: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><circle cx="40" cy="23" r="5.5" fill="#58CC02"/><circle cx="23" cy="55" r="5.5" fill="#FF4B4B"/><circle cx="57" cy="55" r="5.5" fill="#FF4B4B"/><line x1="16" y1="40" x2="64" y2="40" stroke="${color}" stroke-width="4" stroke-dasharray="5 3" stroke-linecap="round"/></svg>`,
      5: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><path d="M16,26 Q40,64 64,24" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/><path d="M16,58 Q42,55 64,34" fill="none" stroke="#1CB0F6" stroke-width="2.8" stroke-dasharray="4 3"/><circle cx="40" cy="44" r="5" fill="#FFC800"/></svg>`,
      6: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><rect x="15" y="20" width="32" height="12" rx="4" fill="${color}"/><rect x="50" y="20" width="15" height="12" rx="4" fill="#FFC800"/><rect x="15" y="36" width="15" height="12" rx="4" fill="#FFC800"/><rect x="33" y="36" width="32" height="12" rx="4" fill="${color}"/><rect x="15" y="52" width="50" height="11" rx="4" fill="#1CB0F6"/></svg>`,
      7: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><line x1="16" y1="40" x2="64" y2="40" stroke="var(--border-strong)" stroke-width="1.8" stroke-dasharray="3 3"/><path d="M16,60 C32,60 34,20 64,20" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/><circle cx="40" cy="40" r="5" fill="#FFC800"/></svg>`,
      8: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><g stroke="var(--border-strong)" stroke-width="2.2"><line x1="20" y1="27" x2="40" y2="20"/><line x1="20" y1="27" x2="40" y2="40"/><line x1="20" y1="53" x2="40" y2="40"/><line x1="20" y1="53" x2="40" y2="60"/><line x1="40" y1="20" x2="60" y2="40"/><line x1="40" y1="40" x2="60" y2="40"/><line x1="40" y1="60" x2="60" y2="40"/></g><circle cx="20" cy="27" r="5" fill="#1CB0F6"/><circle cx="20" cy="53" r="5" fill="#1CB0F6"/><circle cx="40" cy="20" r="5" fill="${color}"/><circle cx="40" cy="40" r="5" fill="${color}"/><circle cx="40" cy="60" r="5" fill="${color}"/><circle cx="60" cy="40" r="5.5" fill="#58CC02"/></svg>`,
      9: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><path d="M16,22 Q34,56 64,58" fill="none" stroke="#1CB0F6" stroke-width="3.6" stroke-linecap="round"/><path d="M16,20 Q36,48 44,44 T64,24" fill="none" stroke="#FF4B4B" stroke-width="3.6" stroke-linecap="round"/><line x1="42" y1="15" x2="42" y2="64" stroke="${color}" stroke-width="2.8" stroke-dasharray="4 3"/></svg>`,
      10: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><polygon points="16,48 48,16 64,32 32,64" fill="${color}" opacity="0.18"/><line x1="20" y1="60" x2="60" y2="20" stroke="${color}" stroke-width="4.2"/><line x1="15" y1="48" x2="48" y2="15" stroke="${color}" stroke-width="2.2" stroke-dasharray="4 3"/><line x1="32" y1="65" x2="65" y2="32" stroke="${color}" stroke-width="2.2" stroke-dasharray="4 3"/><circle cx="27" cy="35" r="5" fill="#FF9600" stroke="#fff" stroke-width="1.6"/><circle cx="53" cy="45" r="5" fill="#58CC02" stroke="#fff" stroke-width="1.6"/></svg>`,
      11: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><rect x="16" y="18" width="26" height="26" rx="6" fill="${color}" opacity="0.28" stroke="${color}" stroke-width="2.6"/><rect x="29" y="29" width="26" height="26" rx="6" fill="${color}" opacity="0.48" stroke="${color}" stroke-width="2.6"/><rect x="42" y="40" width="22" height="22" rx="6" fill="${color}"/></svg>`,
      12: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><g stroke="var(--border-strong)" stroke-width="2"><line x1="22" y1="22" x2="58" y2="22"/><line x1="22" y1="40" x2="58" y2="40"/><line x1="22" y1="58" x2="58" y2="58"/><line x1="22" y1="22" x2="22" y2="58"/><line x1="40" y1="22" x2="40" y2="58"/><line x1="58" y1="22" x2="58" y2="58"/></g><circle cx="40" cy="40" r="6.5" fill="${color}"/><circle cx="22" cy="40" r="4.5" fill="#FF9600"/><circle cx="58" cy="40" r="4.5" fill="#FF9600"/><circle cx="40" cy="22" r="4.5" fill="#FF9600"/><circle cx="40" cy="58" r="4.5" fill="#FF9600"/></svg>`,
      13: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><g stroke="var(--border-strong)" stroke-width="2.6"><line x1="22" y1="27" x2="54" y2="22"/><line x1="22" y1="27" x2="34" y2="56"/><line x1="54" y1="22" x2="58" y2="56"/><line x1="34" y1="56" x2="58" y2="56"/><line x1="54" y1="22" x2="34" y2="56"/></g><circle cx="22" cy="27" r="6" fill="${color}"/><circle cx="54" cy="22" r="6" fill="#1CB0F6"/><circle cx="34" cy="56" r="6" fill="#FF9600"/><circle cx="58" cy="56" r="6" fill="#CE82FF"/></svg>`
    };
    const label = UNIT_PROP_LABELS[unitId] || `Unità ${unitId}`;
    return `
      <div class="unit-prop-badge">
        ${props[unitId] || props[1]}
        <span class="unit-prop-label">${label}</span>
      </div>`;
  }

  window.DuoMascot = {
    render: renderGrad,
    renderUnitProp,
    SKINS
  };
})();
