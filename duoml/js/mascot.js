// DuoML — "Grad" v3: Sleek Chibi Tuxedo Cat Mascot (modeled on approved Nano Banana concept)
// 60fps gentle CSS animations on SVG layers + all 5 skins & 5 shop accessories + 13 ML Unit Props!
(function () {
  const SKINS = {
    classic: {
      fur: '#282C3C',
      furDark: '#1C1F2D',
      furLight: '#3C4259',
      belly: '#FFF9EE',
      chinShade: '#EFE4D2',
      earInner: '#FF7B93',
      earInnerDark: '#EB5E79',
      eyeIris: '#16C172',
      eyePupil: '#141923',
      nose: '#FF6B8B',
      accent: '#58CC02'
    },
    duoGreen: {
      fur: '#58CC02',
      furDark: '#439E00',
      furLight: '#7EE32D',
      belly: '#F4FFE8',
      chinShade: '#DFF5C6',
      earInner: '#FFD166',
      earInnerDark: '#F2B632',
      eyeIris: '#1CB0F6',
      eyePupil: '#142029',
      nose: '#FF7B93',
      accent: '#FFC800'
    },
    cyber: {
      fur: '#1A9AE8',
      furDark: '#1174B5',
      furLight: '#56C4FF',
      belly: '#EEF9FF',
      chinShade: '#D3EEFF',
      earInner: '#CE82FF',
      earInnerDark: '#AC5EE0',
      eyeIris: '#00E5B0',
      eyePupil: '#101B29',
      nose: '#FF7EB6',
      accent: '#CE82FF'
    },
    golden: {
      fur: '#F5B700',
      furDark: '#CC9400',
      furLight: '#FFD95A',
      belly: '#FFFDF0',
      chinShade: '#F5E8BD',
      earInner: '#FF8A65',
      earInnerDark: '#E66B45',
      eyeIris: '#16C172',
      eyePupil: '#241B0A',
      nose: '#FF7066',
      accent: '#FF9600'
    },
    midnight: {
      fur: '#684AE0',
      furDark: '#4B30BA',
      furLight: '#8E73FF',
      belly: '#F4F0FF',
      chinShade: '#DFD6FA',
      earInner: '#FF80AB',
      earInnerDark: '#E65E8C',
      eyeIris: '#00E5B0',
      eyePupil: '#18112E',
      nose: '#FF80AB',
      accent: '#00CD9C'
    }
  };

  function renderAccessory(accId) {
    switch (accId) {
      case 'glasses':
        return `
          <g class="grad-acc" stroke="#18202B" stroke-width="3.2" fill="rgba(255,255,255,0.22)">
            <circle cx="43.5" cy="54.5" r="11.5"/>
            <circle cx="76.5" cy="54.5" r="11.5"/>
            <path d="M55 54 H65" fill="none" stroke-linecap="round"/>
            <path d="M27 52 L32 53.5 M88 53.5 L93 52" fill="none" stroke-linecap="round"/>
          </g>`;
      case 'gradcap':
        return `
          <g class="grad-acc">
            <polygon points="60,5 94,16 60,26 26,16" fill="#1E2B38" stroke="#111820" stroke-width="2" stroke-linejoin="round"/>
            <path d="M41,21 L41,29 C41,33 79,33 79,29 L79,21 Z" fill="#16212C"/>
            <path d="M87,18 L91,33" stroke="#FFC800" stroke-width="2.8" stroke-linecap="round"/>
            <circle cx="91" cy="35" r="3.4" fill="#FFC800"/>
          </g>`;
      case 'crown':
        return `
          <g class="grad-acc">
            <path d="M42,27 L44.5,11 L52.5,19.5 L60,7.5 L67.5,19.5 L75.5,11 L78,27 Z" fill="#FFC800" stroke="#C98E00" stroke-width="2" stroke-linejoin="round"/>
            <circle cx="60" cy="20" r="2.6" fill="#FF4B4B"/>
            <circle cx="50" cy="22" r="2" fill="#1CB0F6"/>
            <circle cx="70" cy="22" r="2" fill="#58CC02"/>
          </g>`;
      case 'headphones':
        return `
          <g class="grad-acc">
            <path d="M25,53 C25,18 95,18 95,53" fill="none" stroke="#1CB0F6" stroke-width="5.6" stroke-linecap="round"/>
            <rect x="17" y="44" width="11.5" height="22" rx="5.5" fill="#1899D6" stroke="#116C99" stroke-width="1.8"/>
            <rect x="91.5" y="44" width="11.5" height="22" rx="5.5" fill="#1899D6" stroke="#116C99" stroke-width="1.8"/>
          </g>`;
      case 'scarf':
        return `
          <g class="grad-acc">
            <path d="M37,75 Q60,84 83,75 L85,84.5 Q60,92 35,84.5 Z" fill="#FF4B4B" stroke="#CC2929" stroke-width="1.8"/>
            <rect x="68" y="80.5" width="11" height="16.5" rx="4.2" fill="#FF4B4B" stroke="#CC2929" stroke-width="1.8"/>
            <line x1="70.5" y1="89.5" x2="76.5" y2="89.5" stroke="#FFC800" stroke-width="2.4" stroke-linecap="round"/>
          </g>`;
      default:
        return '';
    }
  }

  function renderFace(mood, p) {
    if (mood === 'happy' || mood === 'legendary') {
      return `
        <!-- Joyful curved cat eyes -->
        <path d="M36,54.5 Q43.5,45.5 51,54.5" fill="none" stroke="${p.eyeIris}" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M69,54.5 Q76.5,45.5 84,54.5" fill="none" stroke="${p.eyeIris}" stroke-width="4.4" stroke-linecap="round"/>
        <ellipse cx="34" cy="61.5" rx="5" ry="2.6" fill="${p.earInner}" opacity="0.45"/>
        <ellipse cx="86" cy="61.5" rx="5" ry="2.6" fill="${p.earInner}" opacity="0.45"/>
        <!-- Cute pink nose + open cat smile -->
        <path d="M56.5,60.5 Q60,59 63.5,60.5 Q60,64.8 56.5,60.5 Z" fill="${p.nose}"/>
        <path d="M51.5,65.5 Q55.8,69.8 60,65.2 Q64.2,69.8 68.5,65.5" fill="none" stroke="#222836" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M55.5,68.2 Q60,74 64.5,68.2 Q60,67.2 55.5,68.2 Z" fill="#FF7B93"/>
        ${mood === 'legendary' ? `
          <g class="grad-sparkles">
            <path d="M14,27 L16.6,20.5 L19.2,27 L25.5,29.6 L19.2,32.2 L16.6,38.5 L14,32.2 L7.5,29.6 Z" fill="#FFC800"/>
            <path d="M103,23 L105,17.8 L107,23 L112,25 L107,27 L105,32.2 L103,27 L98,25 Z" fill="#FFC800"/>
          </g>` : ''}`;
    }

    if (mood === 'oops') {
      return `
        <!-- Wide surprised emerald eyes -->
        <circle cx="43.5" cy="54.5" r="8.8" fill="${p.eyeIris}"/>
        <circle cx="76.5" cy="54.5" r="8.8" fill="${p.eyeIris}"/>
        <circle cx="43.5" cy="54.5" r="5.4" fill="${p.eyePupil}"/>
        <circle cx="76.5" cy="54.5" r="5.4" fill="${p.eyePupil}"/>
        <circle cx="41.2" cy="51.8" r="2.2" fill="#FFFFFF"/>
        <circle cx="74.2" cy="51.8" r="2.2" fill="#FFFFFF"/>
        <!-- Tiny pink nose + wavy oops mouth -->
        <path d="M56.5,61 Q60,59.5 63.5,61 Q60,65 56.5,61 Z" fill="${p.nose}"/>
        <path d="M54,69 Q57,66 60,68.6 Q63,71.2 66,68" fill="none" stroke="#222836" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Animated sweat drop -->
        <path class="grad-sweat" d="M93,34 C93,34 98.5,41 98.5,44.6 C98.5,47.6 96,50 93,50 C90,50 87.5,47.6 87.5,44.6 C87.5,41 93,34 93,34 Z" fill="#1CB0F6"/>`;
    }

    if (mood === 'thinking') {
      return `
        <!-- Curious glancing emerald eyes -->
        <circle cx="43.5" cy="54" r="9.2" fill="${p.eyeIris}"/>
        <circle cx="76.5" cy="54" r="9.2" fill="${p.eyeIris}"/>
        <circle cx="45.2" cy="53" r="6.3" fill="${p.eyePupil}"/>
        <circle cx="78.2" cy="53" r="6.3" fill="${p.eyePupil}"/>
        <circle cx="43.2" cy="50.5" r="2.4" fill="#FFFFFF"/>
        <circle cx="76.2" cy="50.5" r="2.4" fill="#FFFFFF"/>
        <!-- Pink nose + thoughtful cat mouth -->
        <path d="M56.5,60.5 Q60,59 63.5,60.5 Q60,64.8 56.5,60.5 Z" fill="${p.nose}"/>
        <path d="M55,67.5 Q60,68.8 65.5,66.2" fill="none" stroke="#222836" stroke-width="2.6" stroke-linecap="round"/>`;
    }

    // Default idle: iconic big emerald-green Tuxedo Cat eyes with natural CSS blink!
    return `
      <g class="grad-eyes-blink">
        <circle cx="43.5" cy="54.2" r="9.4" fill="${p.eyeIris}"/>
        <circle cx="76.5" cy="54.2" r="9.4" fill="${p.eyeIris}"/>
        <circle cx="43.5" cy="54.2" r="6.6" fill="${p.eyePupil}"/>
        <circle cx="76.5" cy="54.2" r="6.6" fill="${p.eyePupil}"/>
        <circle cx="41" cy="51.2" r="2.6" fill="#FFFFFF"/>
        <circle cx="74" cy="51.2" r="2.6" fill="#FFFFFF"/>
        <circle cx="46.2" cy="57" r="1.2" fill="#FFFFFF" opacity="0.8"/>
        <circle cx="79.2" cy="57" r="1.2" fill="#FFFFFF" opacity="0.8"/>
      </g>
      <!-- Cute pink nose + classic :3 cat smile -->
      <path d="M56.3,60.6 Q60,59 63.7,60.6 Q60,65 56.3,60.6 Z" fill="${p.nose}"/>
      <path d="M60,64.2 V65.8 M52.5,66.2 Q56.2,70.2 60,65.8 Q63.8,70.2 67.5,66.2" fill="none" stroke="#222836" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function renderArms(mood, p) {
    if (mood === 'happy' || mood === 'legendary') {
      return `
        <!-- Raised celebrating cat paws (clearly visible outside cheeks) -->
        <g class="grad-arm-l">
          <path d="M40,82 C29,78 21,72 19,65 C17.5,61 23,58.5 27,63 C31,67 36,72 42,76 Z" fill="${p.fur}"/>
          <circle cx="22.5" cy="63.5" r="4.8" fill="${p.belly}"/>
        </g>
        <g class="grad-arm-r">
          <path d="M80,82 C91,78 99,72 101,65 C102.5,61 97,58.5 93,63 C89,67 84,72 78,76 Z" fill="${p.fur}"/>
          <circle cx="97.5" cy="63.5" r="4.8" fill="${p.belly}"/>
        </g>`;
    }
    if (mood === 'thinking') {
      return `
        <path d="M41,80 C34,85 31,91 32,96 C33,99 38,99 40,95 L44,86 Z" fill="${p.fur}"/>
        <ellipse cx="35.5" cy="96.2" rx="4.4" ry="3.8" fill="${p.belly}"/>
        <!-- Right paw raised out thoughtfully near lower cheek -->
        <path d="M79,82 C88,82 95,77 94,71 C93,67 87,67 84,71 L77,77 Z" fill="${p.fur}"/>
        <circle cx="90.5" cy="70.5" r="4.6" fill="${p.belly}"/>`;
    }
    return `
      <!-- Relaxed cute arms matching reference -->
      <path d="M41,79 C33,84 29,92 31,97 C32.5,100.5 38,100 40,95.5 L44,86 Z" fill="${p.fur}"/>
      <ellipse cx="34.5" cy="96.5" rx="4.5" ry="4" fill="${p.belly}"/>
      <path d="M79,79 C87,84 91,92 89,97 C87.5,100.5 82,100 80,95.5 L76,86 Z" fill="${p.fur}"/>
      <ellipse cx="85.5" cy="96.5" rx="4.5" ry="4" fill="${p.belly}"/>`;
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
      <svg class="grad-svg grad-mood-${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Grad il gatto ML">
        <!-- Soft floor shadow -->
        <ellipse cx="60" cy="113.5" rx="26" ry="4.2" fill="rgba(0,0,0,0.1)"/>

        <!-- Curled upright cat tail (gentle sinuous sway) -->
        <g class="grad-tail">
          <path d="M77,100 C95,100 101,88 99,73 C98,64 102,59 107,60 C110,60.5 111,64 109,66.5 C106.5,69.5 106,74 106,80 C106,96 96,107 76,106 Z" fill="${p.fur}"/>
        </g>

        <!-- Main animated body+head group (gentle breathe / celebrate bounce / thinking tilt) -->
        <g class="grad-body-group">
          <!-- Compact Tuxedo Body -->
          <path d="M40,76 C37,88 39,103 44,109 L54,109 L56,104 L64,104 L66,109 L76,109 C81,103 83,88 80,76 Z" fill="${p.fur}"/>
          <!-- Crisp cream oval tuxedo belly -->
          <ellipse cx="60" cy="92.5" rx="14.5" ry="13.5" fill="${p.belly}"/>
          <!-- Soft chin shadow purely inside upper cream chest -->
          <ellipse cx="60" cy="80.8" rx="10.8" ry="3.4" fill="${p.chinShade}" opacity="0.72"/>

          <!-- Cute little cream paws at feet -->
          <ellipse cx="48.5" cy="110.2" rx="7.2" ry="4.2" fill="${p.belly}"/>
          <ellipse cx="71.5" cy="110.2" rx="7.2" ry="4.2" fill="${p.belly}"/>
          <path d="M46.5,112.5 V109.5 M50.5,112.5 V109.5 M69.5,112.5 V109.5 M73.5,112.5 V109.5" stroke="${p.chinShade}" stroke-width="1.3" stroke-linecap="round"/>

          <!-- Cat arms -->
          ${renderArms(mood, p)}

          <!-- Rounded Triangular Cat Ears with coral inner ear -->
          <g class="grad-ear-l">
            <path d="M30,45 C26,31 27,18 32,16.5 C37,15 47,21 53,28 Z" fill="${p.fur}"/>
            <path d="M33,40 C30.5,31 31.5,23 34.5,22 C37.5,21 44,25.5 48,30.5 Z" fill="${p.earInner}"/>
          </g>
          <g class="grad-ear-r">
            <path d="M90,45 C94,31 93,18 88,16.5 C83,15 73,21 67,28 Z" fill="${p.fur}"/>
            <path d="M87,40 C89.5,31 88.5,23 85.5,22 C82.5,21 76,25.5 72,30.5 Z" fill="${p.earInner}"/>
          </g>

          <!-- Big Chibi Round Cat Head -->
          <path d="M26,53 C26,33 41,24 60,24 C79,24 94,33 94,53 C94,69 80,78.5 60,78.5 C40,78.5 26,69 26,53 Z" fill="${p.fur}"/>

          <!-- Iconic Tuxedo Cream Muzzle & Lower Cheeks (exact inverted-Y mask from reference!) -->
          <path d="M28.5,61 C36,64 46,64 52,58 C55,54.5 57.5,46 60,46 C62.5,46 65,54.5 68,58 C74,64 84,64 91.5,61 C88,72.5 76,78.5 60,78.5 C44,78.5 32,72.5 28.5,61 Z" fill="${p.belly}"/>
          <!-- Subtle chin contour -->
          <path d="M35,71.5 Q60,79.5 85,71.5 Q76,78.5 60,78.5 Q44,78.5 35,71.5 Z" fill="${p.chinShade}" opacity="0.65"/>

          <!-- Expressive cat face -->
          ${renderFace(mood, p)}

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
