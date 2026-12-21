// DuoML — "Grad" the Geometric Fox Mascot (Duolingo flat-vector SVG style)
// Supports 5 expressions (idle, happy, thinking, oops, legendary) + shop skins & accessories
(function () {
  const SKINS = {
    classic: {
      fur: '#FF9600',
      furDark: '#E07A00',
      furLight: '#FFB833',
      belly: '#FFF4E0',
      earInner: '#FFE0A3',
      accent: '#58CC02'
    },
    duoGreen: {
      fur: '#58CC02',
      furDark: '#46A302',
      furLight: '#7AE525',
      belly: '#E8FFD4',
      earInner: '#C6F89D',
      accent: '#FFC800'
    },
    cyber: {
      fur: '#1CB0F6',
      furDark: '#1285C4',
      furLight: '#5CCBFF',
      belly: '#E5F7FF',
      earInner: '#B4E8FF',
      accent: '#CE82FF'
    },
    golden: {
      fur: '#FFC800',
      furDark: '#E5A200',
      furLight: '#FFE066',
      belly: '#FFFBE6',
      earInner: '#FFF0A8',
      accent: '#FF9600'
    },
    midnight: {
      fur: '#7B61FF',
      furDark: '#5A3FE0',
      furLight: '#A894FF',
      belly: '#F0ECFF',
      earInner: '#D6CBFF',
      accent: '#00CD9C'
    }
  };

  function renderAccessory(accId) {
    switch (accId) {
      case 'glasses':
        return `
          <g class="grad-acc-glasses" stroke="#2B3A4A" stroke-width="3.6" fill="rgba(255,255,255,0.22)">
            <rect x="29" y="54" width="24" height="19" rx="7"/>
            <rect x="67" y="54" width="24" height="19" rx="7"/>
            <path d="M53 62 H67" fill="none" stroke-linecap="round"/>
            <path d="M23 61 L29 61 M91 61 L97 61" fill="none" stroke-linecap="round"/>
          </g>`;
      case 'gradcap':
        return `
          <g class="grad-acc-cap">
            <polygon points="60,8 95,20 60,31 25,20" fill="#2B3A4A" stroke="#18222D" stroke-width="2" stroke-linejoin="round"/>
            <path d="M40,25 L40,35 C40,39 80,39 80,35 L80,25 Z" fill="#1F2C38"/>
            <path d="M88,22 L92,38" stroke="#FFC800" stroke-width="3" stroke-linecap="round"/>
            <circle cx="92" cy="40" r="3.6" fill="#FFC800"/>
          </g>`;
      case 'crown':
        return `
          <g class="grad-acc-crown">
            <path d="M38,32 L42,14 L52,24 L60,10 L68,24 L78,14 L82,32 Z" fill="#FFC800" stroke="#D99B00" stroke-width="2.4" stroke-linejoin="round"/>
            <circle cx="60" cy="23" r="3" fill="#FF4B4B"/>
            <circle cx="48" cy="26" r="2.2" fill="#1CB0F6"/>
            <circle cx="72" cy="26" r="2.2" fill="#58CC02"/>
          </g>`;
      case 'headphones':
        return `
          <g class="grad-acc-hp">
            <path d="M24,62 C24,25 96,25 96,62" fill="none" stroke="#1CB0F6" stroke-width="6" stroke-linecap="round"/>
            <rect x="16" y="52" width="12" height="24" rx="6" fill="#1899D6" stroke="#126E9B" stroke-width="2"/>
            <rect x="92" y="52" width="12" height="24" rx="6" fill="#1899D6" stroke="#126E9B" stroke-width="2"/>
          </g>`;
      case 'scarf':
        return `
          <g class="grad-acc-scarf">
            <path d="M34,93 Q60,103 86,93 L88,104 Q60,113 32,104 Z" fill="#FF4B4B" stroke="#D43535" stroke-width="2"/>
            <rect x="70" y="99" width="12" height="17" rx="4" fill="#FF4B4B" stroke="#D43535" stroke-width="2"/>
            <line x1="72" y1="107" x2="80" y2="107" stroke="#FFC800" stroke-width="2.5"/>
          </g>`;
      default:
        return '';
    }
  }

  function renderEyesAndMouth(mood) {
    if (mood === 'happy' || mood === 'legendary') {
      return `
        <!-- Happy curved eyes -->
        <path d="M36,64 Q43,54 50,64" fill="none" stroke="#1F2933" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M70,64 Q77,54 84,64" fill="none" stroke="#1F2933" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Rosy cheeks -->
        <ellipse cx="32" cy="73" rx="6" ry="3.5" fill="#FF7676" opacity="0.55"/>
        <ellipse cx="88" cy="73" rx="6" ry="3.5" fill="#FF7676" opacity="0.55"/>
        <!-- Joyful open smile -->
        <path d="M50,79 Q60,91 70,79 Z" fill="#2B2D42"/>
        <path d="M54,84 Q60,89 66,84 Q60,81 54,84 Z" fill="#FF6B81"/>
        ${mood === 'legendary' ? `
          <path d="M16,32 L19,25 L22,32 L29,35 L22,38 L19,45 L16,38 L9,35 Z" fill="#FFC800"/>
          <path d="M101,24 L103,19 L105,24 L110,26 L105,28 L103,33 L101,28 L96,26 Z" fill="#FFC800"/>
        ` : ''}`;
    }

    if (mood === 'oops') {
      return `
        <!-- Worried / surprised eyes -->
        <circle cx="43" cy="63" r="8.5" fill="#FFFFFF"/>
        <circle cx="77" cy="63" r="8.5" fill="#FFFFFF"/>
        <circle cx="44" cy="64" r="4.5" fill="#1F2933"/>
        <circle cx="76" cy="64" r="4.5" fill="#1F2933"/>
        <circle cx="46" cy="61.5" r="1.8" fill="#FFFFFF"/>
        <circle cx="78" cy="61.5" r="1.8" fill="#FFFFFF"/>
        <!-- Raised worried brows -->
        <path d="M34,52 Q42,49 49,53" fill="none" stroke="#7A3E00" stroke-width="3" stroke-linecap="round"/>
        <path d="M86,52 Q78,49 71,53" fill="none" stroke="#7A3E00" stroke-width="3" stroke-linecap="round"/>
        <!-- Wavy oops mouth -->
        <path d="M52,84 Q56,79 60,83 Q64,87 68,82" fill="none" stroke="#1F2933" stroke-width="3.4" stroke-linecap="round"/>
        <!-- Sweat drop -->
        <path d="M96,46 C96,46 102,54 102,58 C102,61.3 99.3,64 96,64 C92.7,64 90,61.3 90,58 C90,54 96,46 96,46 Z" fill="#1CB0F6"/>`;
    }

    if (mood === 'thinking') {
      return `
        <!-- Curious glancing eyes -->
        <circle cx="43" cy="63" r="8.8" fill="#FFFFFF"/>
        <circle cx="77" cy="63" r="8.8" fill="#FFFFFF"/>
        <circle cx="46" cy="61" r="5" fill="#1F2933"/>
        <circle cx="80" cy="61" r="5" fill="#1F2933"/>
        <circle cx="48" cy="59" r="2" fill="#FFFFFF"/>
        <circle cx="82" cy="59" r="2" fill="#FFFFFF"/>
        <path d="M35,51 L50,53" stroke="#7A3E00" stroke-width="3" stroke-linecap="round"/>
        <path d="M70,50 Q78,47 86,51" fill="none" stroke="#7A3E00" stroke-width="3" stroke-linecap="round"/>
        <!-- Thinking small smile -->
        <path d="M54,82 Q60,84 67,80" fill="none" stroke="#1F2933" stroke-width="3.5" stroke-linecap="round"/>`;
    }

    // Default: idle / cheerful Duo stare
    return `
      <circle cx="43" cy="63" r="9.2" fill="#FFFFFF"/>
      <circle cx="77" cy="63" r="9.2" fill="#FFFFFF"/>
      <circle cx="44" cy="63" r="5.3" fill="#1F2933"/>
      <circle cx="76" cy="63" r="5.3" fill="#1F2933"/>
      <circle cx="46" cy="60.5" r="2.1" fill="#FFFFFF"/>
      <circle cx="78" cy="60.5" r="2.1" fill="#FFFFFF"/>
      <ellipse cx="32" cy="73" rx="5.2" ry="3" fill="#FF7676" opacity="0.45"/>
      <ellipse cx="88" cy="73" rx="5.2" ry="3" fill="#FF7676" opacity="0.45"/>
      <path d="M51,80 Q60,88 69,80" fill="none" stroke="#1F2933" stroke-width="3.6" stroke-linecap="round"/>`;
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
        <!-- Fluffy tail peeking right -->
        <path d="M84,96 C104,96 114,82 108,68 C102,74 96,76 89,78 Z" fill="${p.fur}"/>
        <path d="M108,68 C111,73 108,80 102,83 C101,77 103,72 108,68 Z" fill="${p.belly}"/>

        <!-- Body -->
        <ellipse cx="60" cy="102" rx="28" ry="18" fill="${p.furDark}"/>
        <ellipse cx="60" cy="104" rx="18" ry="13" fill="${p.belly}"/>

        <!-- Left & Right big geometric fox ears -->
        <path d="M26,56 L22,18 L52,36 Z" fill="${p.furDark}" stroke="${p.furDark}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M30,48 L27,25 L46,37 Z" fill="${p.earInner}"/>
        <path d="M94,56 L98,18 L68,36 Z" fill="${p.furDark}" stroke="${p.furDark}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M90,48 L93,25 L74,37 Z" fill="${p.earInner}"/>

        <!-- Chunky Duo-style Fox Head -->
        <path d="M22,64 C22,38 38,28 60,28 C82,28 98,38 98,64 C98,84 80,96 60,96 C40,96 22,84 22,64 Z" fill="${p.fur}"/>
        <!-- Forehead highlight -->
        <path d="M48,30 L60,42 L72,30 Q60,27 48,30 Z" fill="${p.furLight}" opacity="0.85"/>

        <!-- White fox cheeks / muzzle -->
        <path d="M23,68 C29,65 40,68 48,74 C54,78 66,78 72,74 C80,68 91,65 97,68 C94,85 78,96 60,96 C42,96 26,85 23,68 Z" fill="${p.belly}"/>

        <!-- Cute dark button nose -->
        <ellipse cx="60" cy="73" rx="5.6" ry="4" fill="#1F2933"/>
        <ellipse cx="58.5" cy="71.8" rx="1.6" ry="1" fill="#FFFFFF" opacity="0.6"/>

        <!-- Eyes & Mouth -->
        ${renderEyesAndMouth(mood)}

        <!-- Sigma badge on chest -->
        <circle cx="60" cy="107" r="7.5" fill="${p.accent}"/>
        <text x="60" y="111" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="10.5" fill="#FFFFFF">∇</text>

        <!-- Equipped Accessory -->
        ${renderAccessory(accessory)}
      </svg>`;
  }

  window.DuoMascot = {
    render: renderGrad,
    SKINS
  };
})();
