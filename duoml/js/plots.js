// DuoML — 12 Crisp Vector SVG Exam Plots + Interactive Plot Questions
(function () {
  const PLOTS = {
    roc: {
      id: 'roc',
      unitId: 1,
      examTag: 'T08 Q1',
      title: 'Curva ROC (TPR vs FPR)',
      svg: `
        <svg viewBox="0 0 280 190" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="16" width="210" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <!-- Axes -->
          <line x1="44" y1="158" x2="254" y2="158" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="158" x2="44" y2="16" stroke="var(--text)" stroke-width="2"/>
          <!-- Random diagonal -->
          <line x1="44" y1="158" x2="254" y2="16" stroke="#AFAFAF" stroke-width="2" stroke-dasharray="5 5"/>
          <text x="155" y="116" fill="var(--text-muted)" font-size="10.5" font-weight="800" transform="rotate(-34 155 116)">Casuale (AUC = 0.5)</text>
          <!-- Good ROC Curve -->
          <path d="M44,158 C52,72 95,28 254,16" fill="none" stroke="#1CB0F6" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M44,158 C52,72 95,28 254,16 L254,158 Z" fill="#1CB0F6" opacity="0.12"/>
          <!-- Ideal point (0,1) -->
          <circle cx="44" cy="16" r="5.5" fill="#58CC02" stroke="#FFFFFF" stroke-width="2"/>
          <text x="54" y="25" fill="#46A302" font-size="11" font-weight="900">Ideale (0, 1)</text>
          <!-- Labels -->
          <text x="149" y="180" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">FPR (1 - Specificità)</text>
          <text x="16" y="90" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 16 90)">TPR (Recall)</text>
          <text x="36" y="162" text-anchor="end" fill="var(--text-muted)" font-size="10" font-weight="700">0</text>
          <text x="36" y="21" text-anchor="end" fill="var(--text-muted)" font-size="10" font-weight="700">1</text>
          <text x="254" y="172" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-weight="700">1</text>
        </svg>`,
      questions: [
        {
          prompt: 'Osserva la curva ROC: cosa rappresentano il punto verde in alto a sinistra e la diagonale tratteggiata?',
          options: [
            'Punto $(0, 1)$ = classificatore ideale ($\\mathrm{TPR} = 1, \\mathrm{FPR} = 0$); diagonale = scelta casuale ($\\mathrm{AUC} = 0.5$).',
            'Punto $(0, 1)$ = soglia a Precision unitaria ($\\mathrm{FPR} = 1, \\mathrm{TPR} = 0$); diagonale = classificatore Bayes-ottimo ($\\mathrm{AUC} = 0.5$).',
            'Punto $(0, 1)$ = massimo compromesso tra Specificità e Accuracy; diagonale = classificatore con $\\mathrm{Recall} = 0.5$.',
            'Punto $(0, 1)$ = regime di overfitting sul training set ($E_{TR} = 0$); diagonale = soglia fissa con $TP = FP$.'
          ],
          correctIndex: 0,
          explanation: 'Nella curva ROC (TPR su Y, FPR su X) ogni punto corrisponde a una soglia di decisione: più la curva si avvicina a $(0,1)$, maggiore è l’AUC.'
        }
      ]
    },

    overfitting: {
      id: 'overfitting',
      unitId: 1,
      examTag: 'T04 Q2',
      title: 'Overfitting Polinomiale (Errore TR e TS vs grado M)',
      svg: `
        <svg viewBox="0 0 280 190" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="16" width="214" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <!-- Sweet spot vertical guide -->
          <line x1="138" y1="16" x2="138" y2="158" stroke="#FFC800" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="138" y="30" text-anchor="middle" fill="#D99B00" font-size="10" font-weight="900">M ottimo</text>
          <!-- Axes -->
          <line x1="44" y1="158" x2="258" y2="158" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="158" x2="44" y2="16" stroke="var(--text)" stroke-width="2"/>
          <!-- Training Error curve (blue, monotonic to 0) -->
          <path d="M52,58 Q110,136 165,148 T248,156" fill="none" stroke="#1CB0F6" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Test Error curve (red, U-shaped exploding right) -->
          <path d="M52,48 Q115,134 152,126 T246,28" fill="none" stroke="#FF4B4B" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Legend & Zone labels -->
          <text x="78" y="148" fill="var(--text-muted)" font-size="10" font-weight="800">Underfitting</text>
          <text x="195" y="148" fill="#EA2B2B" font-size="10" font-weight="900">Overfitting</text>
          <text x="210" y="45" fill="#FF4B4B" font-size="10.5" font-weight="900">Test (TS)</text>
          <text x="200" y="138" fill="#1899D6" font-size="10.5" font-weight="900">Train (TR)</text>
          <text x="150" y="180" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">Grado polinomiale M</text>
          <text x="18" y="88" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 18 88)">Errore RMS</text>
        </svg>`,
      questions: [
        {
          prompt: 'Nel grafico di fitting polinomiale qui sopra, cosa succede a destra ($M \\ge l - 1$) e come cambia la curva rossa aumentando $l$?',
          options: [
            'La curva blu ($TR$) scende a $0$ interpolando il rumore e la rossa ($TS$) risale; aumentando $l$ la risalita su $TS$ si attenua.',
            'La curva blu ($TR$) si stabilizza su $\\sigma^2$ e la rossa ($TS$) scende; aumentando $l$ il grado ottimo $M^*$ si sposta a sinistra.',
            'Entrambe le curve convergono a $0$ per $M \\ge l - 1$, mentre aumentare $l$ spinge il polinomio in underfitting su $TR$ e $TS$.',
            'La curva blu ($TS$) azzera il bias mentre la rossa ($TR$) accumula varianza; aumentare $l$ anticipa il picco di errore.'
          ],
          correctIndex: 0,
          explanation: 'Con $M \\ge l - 1$ il polinomio interpola il rumore ($E_{TR}=0$, pesi enormi oscillanti); più esempi $l$ vincolano il polinomio e abbattono l’overfitting.'
        }
      ]
    },

    l1_l2: {
      id: 'l1_l2',
      unitId: 2,
      examTag: 'T12 Q3',
      title: 'Geometria 2D: Cerchio L2 (Ridge) vs Rombo L1 (Lasso)',
      svg: `
        <svg viewBox="0 0 300 170" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <!-- Left panel: L2 Circle -->
          <rect x="8" y="8" width="136" height="154" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <text x="76" y="25" text-anchor="middle" fill="#1899D6" font-size="11.5" font-weight="900">L2 (Ridge): Cerchio</text>
          <line x1="20" y1="98" x2="132" y2="98" stroke="var(--border-strong)" stroke-width="1.5"/>
          <line x1="76" y1="36" x2="76" y2="150" stroke="var(--border-strong)" stroke-width="1.5"/>
          <circle cx="76" cy="98" r="28" fill="#1CB0F6" fill-opacity="0.22" stroke="#1CB0F6" stroke-width="2.5"/>
          <!-- Error ellipses -->
          <ellipse cx="106" cy="58" rx="12" ry="7" transform="rotate(-28 106 58)" fill="none" stroke="#FF9600" stroke-width="1.6"/>
          <ellipse cx="106" cy="58" rx="24" ry="14" transform="rotate(-28 106 58)" fill="none" stroke="#FF9600" stroke-width="1.8"/>
          <ellipse cx="106" cy="58" rx="34" ry="20" transform="rotate(-28 106 58)" fill="none" stroke="#FF9600" stroke-width="2"/>
          <circle cx="91" cy="74" r="4" fill="#FF4B4B"/>
          <text x="76" y="152" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="800">w1 ≠ 0, w2 ≠ 0</text>

          <!-- Right panel: L1 Diamond -->
          <rect x="156" y="8" width="136" height="154" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <text x="224" y="25" text-anchor="middle" fill="#46A302" font-size="11.5" font-weight="900">L1 (Lasso): Rombo</text>
          <line x1="168" y1="98" x2="280" y2="98" stroke="var(--border-strong)" stroke-width="1.5"/>
          <line x1="224" y1="36" x2="224" y2="150" stroke="var(--border-strong)" stroke-width="1.5"/>
          <polygon points="224,66 256,98 224,130 192,98" fill="#58CC02" fill-opacity="0.24" stroke="#58CC02" stroke-width="2.5"/>
          <ellipse cx="254" cy="58" rx="12" ry="7" transform="rotate(-28 254 58)" fill="none" stroke="#FF9600" stroke-width="1.6"/>
          <ellipse cx="254" cy="58" rx="24" ry="14" transform="rotate(-28 254 58)" fill="none" stroke="#FF9600" stroke-width="1.8"/>
          <ellipse cx="254" cy="58" rx="36" ry="21" transform="rotate(-28 254 58)" fill="none" stroke="#FF9600" stroke-width="2"/>
          <circle cx="224" cy="66" r="4.5" fill="#FF4B4B"/>
          <text x="224" y="152" text-anchor="middle" fill="#46A302" font-size="9.5" font-weight="900">Spigolo: w1 = 0 (Sparsità!)</text>
        </svg>`,
      questions: [
        {
          prompt: 'Dal confronto geometrico 2D in figura, cosa rappresentano le ellissi arancioni e perché il punto rosso cade sull’asse a destra?',
          options: [
            'Le ellissi sono iso-livello di $E_{\\mathrm{data}}(\\mathbf{w})$; gli spigoli del rombo $L_1$ sugli assi annullano spesso $w_1 = 0$.',
            'Le ellissi sono iso-livello della penalità $\\lambda\\|\\mathbf{w}\\|_2^2$; il rombo $L_1$ allinea i gradienti azzerando $w_1 = 0$.',
            'Le ellissi rappresentano la varianza dei pesi $\\mathbf{w}$; la frontiera differenziabile $L_1$ forza la tangenza su $w_1 = 0$.',
            'Le ellissi sono iso-livello di $E_{\\mathrm{data}}(\\mathbf{w})$; il cerchio $L_2$ non ammette tangenze con coordinate $w_j$ ridotte.'
          ],
          correctIndex: 0,
          explanation: 'La soluzione vincolata è il primo punto di tangenza tra le ellissi di $E_{\\mathrm{data}}$ e la palla di norma: il rombo $L_1$ sporge sugli assi!'
        }
      ]
    },

    voronoi: {
      id: 'voronoi',
      unitId: 3,
      examTag: 'T07 Q1',
      title: 'Tassellazione di Voronoi (1-Nearest Neighbor)',
      svg: `
        <svg viewBox="0 0 280 180" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="12" width="252" height="156" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <!-- Cells shading -->
          <polygon points="14,12 132,12 118,92 14,104" fill="#1CB0F6" opacity="0.14"/>
          <polygon points="14,104 118,92 142,168 14,168" fill="#1CB0F6" opacity="0.14"/>
          <polygon points="132,12 266,12 266,86 168,98 118,92" fill="#FF9600" opacity="0.16"/>
          <polygon points="118,92 168,98 266,86 266,168 142,168" fill="#FF9600" opacity="0.16"/>
          <!-- Cell edges -->
          <line x1="14" y1="104" x2="118" y2="92" stroke="var(--border-strong)" stroke-width="1.6"/>
          <line x1="168" y1="98" x2="266" y2="86" stroke="var(--border-strong)" stroke-width="1.6"/>
          <line x1="118" y1="92" x2="168" y2="98" stroke="var(--border-strong)" stroke-width="1.6"/>
          <!-- Piecewise-linear decision boundary between blue and orange -->
          <polyline points="132,12 118,92 142,168" fill="none" stroke="#FF4B4B" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- Training points -->
          <circle cx="68" cy="54" r="6" fill="#1CB0F6" stroke="#fff" stroke-width="2"/>
          <circle cx="72" cy="134" r="6" fill="#1CB0F6" stroke="#fff" stroke-width="2"/>
          <circle cx="188" cy="48" r="6" fill="#FF9600" stroke="#fff" stroke-width="2"/>
          <circle cx="204" cy="130" r="6" fill="#FF9600" stroke="#fff" stroke-width="2"/>
          <text x="150" y="156" fill="#EA2B2B" font-size="10.5" font-weight="900">Confine 1-NN</text>
        </svg>`,
      questions: [
        {
          prompt: 'Nel diagramma di Voronoi del 1-NN mostrato sopra, come viene costruito il confine rosso di decisione?',
          options: [
            'È l’unione lineare a tratti degli assi dei segmenti che separano celle di prototipi di classi diverse ($K = 1$).',
            'È il singolo iperpiano a margine massimo che massimizza la distanza euclidea dai prototipi di confine ($\\rho = 2/\\|\\mathbf{w}\\|$).',
            'È la spezzata continua che interpola direttamente i punti blu e arancioni minimizzando l’errore quadratico su $TR$.',
            'È l’inviluppo convesso dei centroidi di classe stimati mediando i vicini entro il raggio locale $K = l/2$.'
          ],
          correctIndex: 0,
          explanation: 'Ogni cella di Voronoi è convessa (punti più vicini a quel prototipo); i lati tra celle di classi opposte formano il confine 1-NN (errore 0 su TR).'
        }
      ]
    },

    srm: {
      id: 'srm',
      unitId: 4,
      examTag: 'T09 Q3',
      title: 'Structural Risk Minimization (SRM vs VC-Dimension)',
      svg: `
        <svg viewBox="0 0 280 190" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="16" width="214" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <line x1="144" y1="16" x2="144" y2="158" stroke="#58CC02" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="144" y="30" text-anchor="middle" fill="#46A302" font-size="10.5" font-weight="900">H* ottimo (SRM)</text>
          <line x1="44" y1="158" x2="258" y2="158" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="158" x2="44" y2="16" stroke="var(--text)" stroke-width="2"/>
          <!-- R_emp decreasing -->
          <path d="M52,58 Q110,130 248,148" fill="none" stroke="#1CB0F6" stroke-width="3" stroke-linecap="round"/>
          <!-- VC confidence increasing -->
          <path d="M52,148 Q165,134 248,54" fill="none" stroke="#CE82FF" stroke-width="3" stroke-linecap="round"/>
          <!-- Guaranteed risk bound U-shape -->
          <path d="M52,44 Q142,102 248,36" fill="none" stroke="#FF4B4B" stroke-width="3.4" stroke-linecap="round"/>
          <text x="208" y="34" fill="#FF4B4B" font-size="10" font-weight="900">R_emp + ε</text>
          <text x="224" y="72" fill="#A560E8" font-size="10" font-weight="900">ε (VC)</text>
          <text x="218" y="142" fill="#1899D6" font-size="10" font-weight="900">R_emp</text>
          <text x="150" y="180" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">Capacità (VC-dimension)</text>
          <text x="18" y="88" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 18 88)">Rischio</text>
        </svg>`,
      questions: [
        {
          prompt: 'Nel grafico della SRM, cosa seleziona esattamente il principio di Structural Risk Minimization?',
          options: [
            'La classe $H^*$ nella gerarchia annidata che minimizza la curva rossa del rischio garantito $R_{\\mathrm{emp}} + \\varepsilon$.',
            'La classe $H_k$ di capacità $\\mathrm{VC}$ massima in cui la curva blu $R_{\\mathrm{emp}}$ annulla l’errore empirico sul campione.',
            'Il punto di intersezione tra la curva blu $R_{\\mathrm{emp}}$ e la curva viola $\\varepsilon(\\mathrm{VC}, N, \\delta)$ di confidenza.',
            'La classe più semplice a sinistra in cui la penalità $\\varepsilon(\\mathrm{VC}, N, \\delta)$ risulta minima su $TR$.'
          ],
          correctIndex: 0,
          explanation: 'A destra $R_{\\mathrm{emp}}$ scende ma la VC-confidence $\\varepsilon$ esplode (overfitting); la SRM minimizza la loro somma!'
        }
      ]
    },

    bias_var: {
      id: 'bias_var',
      unitId: 5,
      examTag: 'T03 Q2',
      title: 'Compromesso Bias² – Varianza vs Complessità',
      svg: `
        <svg viewBox="0 0 280 190" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="16" width="214" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <!-- Noise floor sigma^2 -->
          <line x1="44" y1="138" x2="258" y2="138" stroke="#AFAFAF" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="228" y="133" fill="var(--text-muted)" font-size="10" font-weight="800">σ² (rumore)</text>
          <line x1="44" y1="158" x2="258" y2="158" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="158" x2="44" y2="16" stroke="var(--text)" stroke-width="2"/>
          <!-- Bias^2 decreasing -->
          <path d="M52,50 Q115,124 248,134" fill="none" stroke="#1CB0F6" stroke-width="3" stroke-linecap="round"/>
          <!-- Variance increasing -->
          <path d="M52,135 Q165,124 248,48" fill="none" stroke="#FF9600" stroke-width="3" stroke-linecap="round"/>
          <!-- Total error U-curve above sigma^2 -->
          <path d="M52,32 Q148,116 248,28" fill="none" stroke="#FF4B4B" stroke-width="3.4" stroke-linecap="round"/>
          <text x="150" y="66" text-anchor="middle" fill="#FF4B4B" font-size="10.5" font-weight="900">Errore Totale</text>
          <text x="72" y="96" fill="#1899D6" font-size="10.5" font-weight="900">Bias²</text>
          <text x="218" y="96" fill="#E07B00" font-size="10.5" font-weight="900">Varianza</text>
          <text x="150" y="180" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">Complessità del modello</text>
          <text x="18" y="88" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 18 88)">Errore</text>
        </svg>`,
      questions: [
        {
          prompt: 'Nel grafico Bias–Varianza, in che direzione ci spostiamo sull’asse orizzontale se AUMENTIAMO $\\lambda$ (Ridge) o AUMENTIAMO $K$ (K-NN)?',
          options: [
            'Verso sinistra (meno complessità): la curva arancione (Varianza) cala e la curva blu ($\\mathrm{Bias}^2$) cresce.',
            'Verso destra (maggiore complessità effettiva): la curva blu ($\\mathrm{Bias}^2$) cala e l’arancione (Varianza) cresce.',
            'Verso il basso lungo l’asse verticale: diminuisce la soglia tratteggiata del rumore irriducibile $\\sigma^2$ nei dati.',
            'In direzioni opposte sull’asse: aumentare $\\lambda$ sposta il modello a sinistra, mentre aumentare $K$ lo sposta a destra.'
          ],
          correctIndex: 0,
          explanation: 'Sia $\\lambda$ alto sia $K$ grande irrigidiscono il modello (meno flessibilità $\\implies$ sinistra): Varianza $\\downarrow$, Bias $\\uparrow$!'
        }
      ]
    },

    activations: {
      id: 'activations',
      unitId: 7,
      examTag: 'Demo / T02 Q1 / T10 Q1',
      title: 'Confronto Attivazioni: Logistica, tanh e ReLU',
      svg: `
        <svg viewBox="0 0 280 185" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="14" width="240" height="146" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <!-- Axes centered at (140, 96) -->
          <line x1="20" y1="96" x2="260" y2="96" stroke="var(--border-strong)" stroke-width="1.6"/>
          <line x1="140" y1="14" x2="140" y2="160" stroke="var(--border-strong)" stroke-width="1.6"/>
          <!-- Asymptotes +1 (y=52) and -1 (y=140) -->
          <line x1="20" y1="52" x2="260" y2="52" stroke="var(--border)" stroke-dasharray="4 4"/>
          <line x1="20" y1="140" x2="260" y2="140" stroke="var(--border)" stroke-dasharray="4 4"/>
          <text x="133" y="55" text-anchor="end" fill="var(--text-muted)" font-size="9.5" font-weight="800">+1</text>
          <text x="133" y="143" text-anchor="end" fill="var(--text-muted)" font-size="9.5" font-weight="800">-1</text>
          <!-- Logistic sigmoid (blue): 0 to +1 passing through (140, 74) -->
          <path d="M28,95 C85,95 112,92 140,74 C168,56 195,53 252,53" fill="none" stroke="#1CB0F6" stroke-width="3"/>
          <!-- Tanh (orange): -1 to +1 passing through (140, 96) -->
          <path d="M28,139 C92,139 116,130 140,96 C164,62 188,53 252,53" fill="none" stroke="#FF9600" stroke-width="3"/>
          <!-- ReLU (green): 0 for x<0, y=x for x>=0 -->
          <polyline points="28,96 140,96 205,22" fill="none" stroke="#58CC02" stroke-width="3.2" stroke-linejoin="round"/>
          <!-- Legend -->
          <text x="48" y="34" fill="#1899D6" font-size="10.5" font-weight="900">Logistica (0,1)</text>
          <text x="48" y="152" fill="#E07B00" font-size="10.5" font-weight="900">tanh (-1,1)</text>
          <text x="206" y="34" fill="#46A302" font-size="10.5" font-weight="900">ReLU</text>
        </svg>`,
      questions: [
        {
          prompt: 'Confrontando le tre curve nel grafico, quale proprietà spiega perché la curva verde (ReLU) mitiga il vanishing gradient meglio di blu e arancione?',
          options: [
            'Per $x > 0$ la ReLU non satura e mantiene $f\'(x) = 1$, mentre logistica ($f\' \\le 0.25$) e $\\tanh$ si appiattiscono sulle code.',
            'La ReLU è dispari e centrata in $(0, 0)$ con derivata $f\'(x) = 1$ ovunque, mentre logistica e $\\tanh$ restano positive su $\\mathbb{R}$.',
            'La ReLU limita le attivazioni nell’intervallo $[0, 1]$ evitando l’esplosione, mentre $\\tanh$ ha derivata massima $f\'(0) = 0.25$.',
            'Sul semiasse $x < 0$ la ReLU conserva un gradiente piccolo costante, mentre logistica e $\\tanh$ azzerano subito $f\'(x)$.'
          ],
          correctIndex: 0,
          explanation: 'Logistica e $\\tanh$ saturano con derivata $\\approx 0$ nelle code; la ReLU resta lineare con $f\'=1$ per $x>0$ (unico rischio: Dying ReLU per $x\\lt 0$).'
        }
      ]
    },

    early_stopping: {
      id: 'early_stopping',
      unitId: 9,
      examTag: 'T08 Q2',
      title: 'Early Stopping: curve TR e VL vs Epoche',
      svg: `
        <svg viewBox="0 0 280 190" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="16" width="214" height="142" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <line x1="146" y1="16" x2="146" y2="158" stroke="#58CC02" stroke-width="2.4" stroke-dasharray="5 4"/>
          <text x="146" y="30" text-anchor="middle" fill="#46A302" font-size="10.5" font-weight="900">Stop ottimo t*</text>
          <line x1="44" y1="158" x2="258" y2="158" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="158" x2="44" y2="16" stroke="var(--text)" stroke-width="2"/>
          <!-- TR error monotonic down -->
          <path d="M52,38 Q110,126 248,148" fill="none" stroke="#1CB0F6" stroke-width="3.2" stroke-linecap="round"/>
          <!-- VL error down then up -->
          <path d="M52,30 Q125,118 152,110 T248,54" fill="none" stroke="#FF4B4B" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="146" cy="111" r="5" fill="#58CC02" stroke="#fff" stroke-width="2"/>
          <text x="218" y="48" fill="#FF4B4B" font-size="10.5" font-weight="900">VL error</text>
          <text x="218" y="141" fill="#1899D6" font-size="10.5" font-weight="900">TR error</text>
          <text x="150" y="180" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">Epoche di addestramento</text>
          <text x="18" y="88" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 18 88)">Errore</text>
        </svg>`,
      questions: [
        {
          prompt: 'Nel grafico di Early Stopping, quale insieme va usato per trovare l’epoca verde $t^*$ e perché fermarsi lì funge da regolarizzazione?',
          options: [
            'Si monitora il Validation Set ($VL$): fermarsi in $t^*$ limita $\\|\\mathbf{w}\\|$ partita piccola, frenando l’overfitting.',
            'Si monitora il Test Set ($TS$) fino all’epoca $t^*$ in cui l’errore $E_{TR}$ smette di scendere, salvando i pesi ottimi.',
            'Si monitora la media tra $TR$ e $VL$: fermarsi in $t^*$ impone una penalità implicita $L_1$ che azzera i pesi ridondanti.',
            'Si monitora il Validation Set ($VL$) partendo da pesi iniziali grandi, così che in $t^*$ le sigmoidi escano dalla saturazione.'
          ],
          correctIndex: 0,
          explanation: 'Dopo $t^*$ l’errore su $TR$ scende ancora ma quello su $VL$ risale (overfitting): si ripristinano i pesi dell’epoca $t^*$.'
        }
      ]
    },

    svr_eps: {
      id: 'svr_eps',
      unitId: 10,
      examTag: 'T11 Q3',
      title: 'Loss ε-Insensitive (SVR) — V a fondo piatto',
      svg: `
        <svg viewBox="0 0 280 180" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="14" width="232" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <!-- Zero loss band [-eps, +eps] -->
          <rect x="104" y="14" width="72" height="122" fill="#58CC02" opacity="0.12"/>
          <!-- Axes -->
          <line x1="24" y1="136" x2="256" y2="136" stroke="var(--text)" stroke-width="2"/>
          <line x1="140" y1="136" x2="140" y2="18" stroke="var(--border-strong)" stroke-width="1.6"/>
          <!-- Flat-bottomed V curve -->
          <polyline points="42,36 104,136 176,136 238,36" fill="none" stroke="#1CB0F6" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
          <!-- -eps and +eps ticks -->
          <circle cx="104" cy="136" r="4" fill="#46A302"/>
          <circle cx="176" cy="136" r="4" fill="#46A302"/>
          <text x="104" y="150" text-anchor="middle" fill="#46A302" font-size="11" font-weight="900">-ε</text>
          <text x="176" y="150" text-anchor="middle" fill="#46A302" font-size="11" font-weight="900">+ε</text>
          <text x="140" y="124" text-anchor="middle" fill="#46A302" font-size="10.5" font-weight="900">Loss = 0</text>
          <text x="140" y="170" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">Errore e = d - y</text>
        </svg>`,
      questions: [
        {
          prompt: 'Osserva il grafico della loss $\\varepsilon$-insensitive nella SVR: quali punti diventano Support Vector?',
          options: [
            'I punti sul bordo ($|d - y| = \\varepsilon$) o fuori dalla fascia ($|d - y| > \\varepsilon$): dentro i moltiplicatori sono nulli.',
            'Solo i punti strettamente interni alla fascia verde ($|d - y| < \\varepsilon$), perché soddisfano il vincolo attivo del tubo.',
            'Tutti i punti del training set con residuo non nullo ($|d - y| > 0$), come accade nella regressione Ridge con loss $L_2$.',
            'Unicamente i punti con errore $|d - y| > 1$ oltre il margine unitario, analogamente alla classificazione soft-margin SVM.'
          ],
          correctIndex: 0,
          explanation: 'La fascia a loss nulla in $[-\\varepsilon, +\\varepsilon]$ (tubo $\\varepsilon$) garantisce una soluzione SVR sparsa, cosa che l’MSE non farebbe.'
        }
      ]
    },

    lr_curves: {
      id: 'lr_curves',
      unitId: 2,
      examTag: 'Cap. 2',
      title: 'Learning Curves (Errore vs Epoche al variare di η)',
      svg: `
        <svg viewBox="0 0 280 185" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="14" width="214" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <line x1="44" y1="152" x2="258" y2="152" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="152" x2="44" y2="14" stroke="var(--text)" stroke-width="2"/>
          <!-- Too high eta (red, oscillating / exploding) -->
          <path d="M52,40 L74,92 L96,34 L120,104 L144,24 L168,112 L192,20" fill="none" stroke="#FF4B4B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Too small eta (orange, slow linear decay) -->
          <path d="M52,38 Q140,76 246,104" fill="none" stroke="#FF9600" stroke-width="3" stroke-linecap="round"/>
          <!-- Good eta (green, smooth fast convergence) -->
          <path d="M52,38 Q86,128 148,140 T246,144" fill="none" stroke="#58CC02" stroke-width="3.4" stroke-linecap="round"/>
          <text x="198" y="32" fill="#FF4B4B" font-size="10" font-weight="900">η troppo alto</text>
          <text x="184" y="92" fill="#E07B00" font-size="10" font-weight="900">η troppo basso</text>
          <text x="188" y="136" fill="#46A302" font-size="10" font-weight="900">η buono</text>
          <text x="150" y="174" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800">Epoche</text>
          <text x="18" y="84" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 18 84)">Errore E(w)</text>
        </svg>`,
      questions: [
        {
          prompt: 'Osserva le 3 curve di apprendimento al variare di $\\eta$: cosa indicano la curva rossa oscillante, quella arancione lenta e quella verde?',
          options: [
            'Rossa = $\\eta$ troppo alto (overshooting e divergenza); Arancione = $\\eta$ troppo basso (discesa lenta); Verde = $\\eta$ ben tarato.',
            'Rossa = $\\eta$ troppo basso (intrappolata in minimi locali); Arancione = $\\eta$ troppo alto (plateau piatto); Verde = $\\eta$ adattivo.',
            'Rossa = errore su $TS$ in overfitting; Arancione = errore su $VL$ regolarizzato con $\\lambda$; Verde = errore empirico su $TR$.',
            'Rossa = aggiornamento SGD rumoroso ma ottimo; Arancione = Batch GD con momentum $\\alpha \\to 1$; Verde = passo fisso $\\eta = 1$.'
          ],
          correctIndex: 0,
          explanation: 'Un passo $\\eta$ troppo alto causa oscillazioni e divergenza, mentre un $\\eta$ troppo basso rallenta la discesa; in pratica conviene spesso far decadere $\\eta \\to 0$.'
        }
      ]
    },

    knn_u_curve: {
      id: 'knn_u_curve',
      unitId: 3,
      examTag: 'Cap. 3',
      title: 'K-NN Behavior: da K = l (M = 0) a K = 1 (Overfitting)',
      svg: `
        <svg viewBox="0 0 280 188" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="14" width="214" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <line x1="146" y1="14" x2="146" y2="152" stroke="#FFC800" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="146" y="27" text-anchor="middle" fill="#D99B00" font-size="10" font-weight="900">K ottimo</text>
          <line x1="44" y1="152" x2="258" y2="152" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="152" x2="44" y2="14" stroke="var(--text)" stroke-width="2"/>
          <!-- TR error drops to 0 at K=1 -->
          <path d="M54,54 Q130,114 246,150" fill="none" stroke="#1CB0F6" stroke-width="3.2" stroke-linecap="round"/>
          <!-- TS error U-shaped -->
          <path d="M54,44 Q136,126 164,116 T246,40" fill="none" stroke="#FF4B4B" stroke-width="3.2" stroke-linecap="round"/>
          <text x="64" y="145" fill="var(--text-muted)" font-size="9.5" font-weight="800">K = l (1 media)</text>
          <text x="218" y="145" fill="#EA2B2B" font-size="9.5" font-weight="900">K = 1</text>
          <text x="220" y="54" fill="#FF4B4B" font-size="10" font-weight="900">Test</text>
          <text x="212" y="132" fill="#1899D6" font-size="10" font-weight="900">Train</text>
          <text x="150" y="176" text-anchor="middle" fill="var(--text-strong)" font-size="11" font-weight="800">Complessità effettiva (l / K) →</text>
          <text x="18" y="84" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 18 84)">Errore</text>
        </svg>`,
      questions: [
        {
          prompt: 'Nel grafico sul comportamento del K-NN, a quale polinomio corrisponde il limite sinistro $K = l$ e cosa succede al limite destro $K = 1$?',
          options: [
            '$K = l$ dà una media globale costante (analogo a $M = 0$, alto bias); $K = 1$ ha $E_{TR} = 0$ e $l$ parametri effettivi (overfitting).',
            '$K = l$ interpola tutti i punti con $E_{TR} = 0$ (analogo a $M = l - 1$, overfitting); $K = 1$ stima la media globale a minimo bias.',
            'La complessità effettiva $l / K$ cresce verso sinistra con $K = l$, mentre a destra ($K = 1$) il classificatore riduce la varianza.',
            '$K = l$ equivale a un modello lineare di grado $M = 1$ su $TR$, mentre $K = 1$ garantisce il minimo errore atteso su $TS$.'
          ],
          correctIndex: 0,
          explanation: 'Per $K = l$ il K-NN predice una costante globale (come grado $M = 0$); riducendo $K$ i parametri effettivi $l/K$ crescono fino all’interpolazione ($K = 1$, $E_{TR} = 0$).'
        }
      ]
    },

    double_descent: {
      id: 'double_descent',
      unitId: 11,
      examTag: 'Cap. 11',
      title: 'Deep Double Descent (Regime Classico vs Overparametrizzato)',
      svg: `
        <svg viewBox="0 0 284 188" class="exam-plot-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="44" y="14" width="218" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <!-- Interpolation threshold -->
          <line x1="162" y1="14" x2="162" y2="152" stroke="#CE82FF" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="162" y="26" text-anchor="middle" fill="#A560E8" font-size="9.5" font-weight="900">Soglia interpolazione</text>
          <line x1="44" y1="152" x2="262" y2="152" stroke="var(--text)" stroke-width="2"/>
          <line x1="44" y1="152" x2="44" y2="14" stroke="var(--text)" stroke-width="2"/>
          <!-- Train error goes to 0 at threshold and stays 0 -->
          <path d="M52,62 Q115,134 162,150 L254,150" fill="none" stroke="#1CB0F6" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Test error: classical U -> sharp peak at threshold -> second descent! -->
          <path d="M52,52 Q100,124 128,108 Q152,86 162,36 Q178,106 254,126" fill="none" stroke="#FF4B4B" stroke-width="3.3" stroke-linecap="round"/>
          <text x="98" y="144" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="800">Regime classico</text>
          <text x="216" y="144" text-anchor="middle" fill="#46A302" font-size="9.5" font-weight="900">2ª discesa</text>
          <text x="228" y="116" fill="#FF4B4B" font-size="10" font-weight="900">Test</text>
          <text x="152" y="176" text-anchor="middle" fill="var(--text-strong)" font-size="11" font-weight="800">Capacità / Parametri del modello →</text>
          <text x="18" y="84" text-anchor="middle" fill="var(--text-strong)" font-size="11.5" font-weight="800" transform="rotate(-90 18 84)">Errore</text>
        </svg>`,
      questions: [
        {
          prompt: 'Nel fenomeno del Deep Double Descent mostrato in figura, cosa succede all’errore di test (curva rossa) oltre la soglia di interpolazione?',
          options: [
            'Dopo il picco alla soglia di interpolazione ($E_{TR} = 0$), nel regime overparametrizzato l’errore su $TS$ scende una seconda volta.',
            'Oltre la soglia di interpolazione ($E_{TR} = 0$) l’errore su $TS$ cresce monotonicamente per l’aumento continuo della varianza.',
            'Alla soglia di interpolazione ($E_{TR} = 0$) l’errore su $TS$ raggiunge il minimo globale, per poi risalire nel regime profondo.',
            'La seconda discesa su $TS$ avviene soltanto quando l’errore empirico $E_{TR}$ torna a salire grazie al weight decay $\\lambda$.'
          ],
          correctIndex: 0,
          explanation: 'Il Deep Double Descent concilia la curva a U classica col comportamento delle reti profonde overparametrizzate, dove SGD favorisce soluzioni lisce a norma minima.'
        }
      ]
    }
  };

  window.DuoPlots = {
    PLOTS,
    get(id) { return PLOTS[id] || null; },
    getByUnit(unitId) {
      return Object.values(PLOTS).filter(p => p.unitId === unitId);
    }
  };
})();
