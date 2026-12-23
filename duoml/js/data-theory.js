// DuoML — 26 Interactive Theory Cards (2 per unit, clickable on the Path borders!)
// Unified, authoritative Machine Learning reference (Cap. 1–13).
(function () {
  // Custom secondary flat-vector SVG art for the 2nd border theory icon of each unit
  function renderSecondaryArt(key, color = '#58CC02') {
    const arts = {
      u1_bias: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><circle cx="40" cy="40" r="24" fill="${color}" opacity="0.16" stroke="${color}" stroke-width="2.4" stroke-dasharray="4 3"/><circle cx="40" cy="40" r="13" fill="${color}" opacity="0.32" stroke="${color}" stroke-width="2.6"/><circle cx="40" cy="40" r="4.5" fill="#FFC800"/></svg>`,
      u2_svd: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><path d="M16,58 Q30,22 44,44 T64,20" fill="none" stroke="#FF4B4B" stroke-width="2.8" stroke-linecap="round"/><path d="M16,58 Q34,54 64,26" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/><circle cx="64" cy="26" r="4.5" fill="#FFC800"/></svg>`,
      u3_curse: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><rect x="18" y="24" width="32" height="32" rx="4" fill="${color}" opacity="0.22" stroke="${color}" stroke-width="2.5"/><rect x="28" y="16" width="32" height="32" rx="4" fill="none" stroke="${color}" stroke-width="2.2" stroke-dasharray="3 3"/><line x1="18" y1="24" x2="28" y2="16" stroke="${color}" stroke-width="2"/><line x1="50" y1="24" x2="60" y2="16" stroke="${color}" stroke-width="2"/><line x1="50" y1="56" x2="60" y2="48" stroke="${color}" stroke-width="2"/></svg>`,
      u4_srm: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><ellipse cx="40" cy="44" rx="25" ry="18" fill="${color}" opacity="0.14" stroke="${color}" stroke-width="2.2"/><ellipse cx="40" cy="44" rx="17" ry="12" fill="${color}" opacity="0.24" stroke="${color}" stroke-width="2.4"/><ellipse cx="40" cy="44" rx="9" ry="6.5" fill="${color}" opacity="0.55"/></svg>`,
      u5_ens: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><rect x="14" y="18" width="14" height="14" rx="4" fill="#1CB0F6"/><rect x="33" y="18" width="14" height="14" rx="4" fill="#FF9600"/><rect x="52" y="18" width="14" height="14" rx="4" fill="#58CC02"/><path d="M21,32 L40,48 M40,32 L40,48 M59,32 L40,48" stroke="var(--border-strong)" stroke-width="2.4"/><rect x="28" y="48" width="24" height="15" rx="5" fill="${color}"/></svg>`,
      u6_leak: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><path d="M40,16 L60,24 V41 C60,54 51,61 40,65 C29,61 20,54 20,41 V24 Z" fill="${color}" opacity="0.22" stroke="${color}" stroke-width="2.8" stroke-linejoin="round"/><path d="M33,40 L38,45 L48,34" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      u7_xor: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><line x1="16" y1="60" x2="64" y2="60" stroke="var(--border-strong)" stroke-width="2"/><line x1="16" y1="60" x2="16" y2="16" stroke="var(--border-strong)" stroke-width="2"/><circle cx="24" cy="52" r="5" fill="#1CB0F6"/><circle cx="54" cy="24" r="5" fill="#1CB0F6"/><circle cx="24" cy="24" r="5" fill="#FF4B4B"/><circle cx="54" cy="52" r="5" fill="#FF4B4B"/><line x1="18" y1="38" x2="46" y2="16" stroke="${color}" stroke-width="2.5" stroke-dasharray="4 3"/><line x1="34" y1="62" x2="62" y2="38" stroke="${color}" stroke-width="2.5" stroke-dasharray="4 3"/></svg>`,
      u8_lbe: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><path d="M16,50 C24,24 34,24 40,40 C46,56 56,56 64,26" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="30" r="4.5" fill="#FFC800"/><circle cx="52" cy="48" r="4.5" fill="#1CB0F6"/></svg>`,
      u9_saddle: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><path d="M16,28 Q40,56 64,28" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/><path d="M16,54 Q40,26 64,54" fill="none" stroke="#FF9600" stroke-width="3.2" stroke-dasharray="4 3" stroke-linecap="round"/><circle cx="40" cy="41" r="5" fill="#FF4B4B" stroke="#fff" stroke-width="1.6"/></svg>`,
      u10_kkt: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><circle cx="40" cy="40" r="21" fill="${color}" opacity="0.16" stroke="${color}" stroke-width="2.6"/><circle cx="40" cy="40" r="10" fill="${color}" opacity="0.35"/><circle cx="28" cy="28" r="4" fill="#FF9600"/><circle cx="52" cy="52" r="4" fill="#58CC02"/><circle cx="53" cy="27" r="4" fill="#FF4B4B"/></svg>`,
      u11_ae: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><polygon points="16,18 35,32 35,48 16,62" fill="${color}" opacity="0.32" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/><rect x="35" y="32" width="10" height="16" rx="3" fill="#FFC800"/><polygon points="64,18 45,32 45,48 64,62" fill="#1CB0F6" opacity="0.32" stroke="#1CB0F6" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
      u12_umatrix: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><rect x="16" y="16" width="15" height="15" rx="3" fill="${color}" opacity="0.25"/><rect x="33" y="16" width="15" height="15" rx="3" fill="${color}" opacity="0.85"/><rect x="50" y="16" width="14" height="15" rx="3" fill="${color}" opacity="0.25"/><rect x="16" y="33" width="15" height="15" rx="3" fill="${color}" opacity="0.25"/><rect x="33" y="33" width="15" height="15" rx="3" fill="${color}" opacity="0.92"/><rect x="50" y="33" width="14" height="15" rx="3" fill="${color}" opacity="0.3"/><rect x="16" y="50" width="15" height="14" rx="3" fill="${color}" opacity="0.25"/><rect x="33" y="50" width="15" height="14" rx="3" fill="${color}" opacity="0.88"/><rect x="50" y="50" width="14" height="14" rx="3" fill="${color}" opacity="0.25"/></svg>`,
      u13_lstm: `<svg class="unit-prop-svg" viewBox="0 0 80 80"><rect x="6" y="6" width="68" height="68" rx="18" fill="var(--surface)" stroke="var(--border)" stroke-width="2.5"/><rect x="15" y="32" width="16" height="16" rx="4" fill="${color}"/><rect x="38" y="32" width="16" height="16" rx="4" fill="#1CB0F6"/><path d="M31,40 H38 M54,40 H63" stroke="var(--text-muted)" stroke-width="2.6" stroke-linecap="round"/><path d="M23,32 C23,20 46,20 46,32" fill="none" stroke="#FFC800" stroke-width="3" stroke-linecap="round"/></svg>`
    };
    return arts[key] || arts.u1_bias;
  }

  const THEORY_CARDS = {
    1: [
      {
        id: 'th_u1_1',
        unitId: 1,
        badgeLabel: 'Bias & Self-Sup',
        artKey: 'u1_bias',
        title: 'Inductive Bias, NFL & Self-Supervised Learning',
        sourceRef: 'Cap. 1 · Fondamenti & Metriche',
        sections: [
          {
            heading: 'Perché un learner "unbiased" non generalizza',
            body: 'Senza vincoli sullo spazio delle ipotesi $H$, su $n$ attributi binari esistono $|H| = 2^{2^n}$ funzioni booleane. Per ogni nuovo punto $\\mathbf{x} \\notin TR$, esattamente metà delle ipotesi consistenti con $TR$ predice $0$ e metà predice $1$: i voti si pareggiano sempre!'
          },
          {
            heading: 'Language Bias vs Search Bias & No Free Lunch',
            body: 'Il <strong>Language (Restriction) Bias</strong> elimina ipotesi a priori (es. regole congiuntive $|H| = 3^n + 1$); il <strong>Search (Preference) Bias</strong> mantiene $H$ ampio e guida la ricerca. Nel ML moderno si preferisce il Search Bias per non escludere la vera $f$. Per il <strong>No Free Lunch</strong> nessun algoritmo domina su tutte le distribuzioni senza assunzioni a priori.'
          },
          {
            heading: 'Self-Supervised Learning & Codifica Categorica',
            body: 'Nel <strong>Self-Supervised Learning</strong> le etichette sono generate automaticamente dalla struttura dei dati (pre-training + fine-tuning): <em>next-word prediction</em> (GPT), <em>masking</em> (BERT), <em>masked autoencoders</em>. Per variabili categoriche non ordinali usare sempre codifica <strong>1-of-k (one-hot)</strong>, mai <code>1, 2, 3</code>.'
          }
        ],
        trapCallout: 'Definizione formale di Overfitting (Mitchell): esiste $h\' \\in H$ con $E\' > E$ sul training ma rischio vero $R\' < R$. Può accadere ANCHE senza rumore nei dati!',
        formulaIds: ['u1_overfit_def', 'u1_boolean_space', 'u1_nll_loss']
      },
      {
        id: 'th_u1_2',
        unitId: 1,
        badgeLabel: 'Curva ROC',
        artKey: 'prop',
        title: 'Metriche, Curva ROC & Esplosione dei Pesi',
        sourceRef: 'Cap. 1 · Fondamenti & Metriche',
        plotId: 'roc',
        sections: [
          {
            heading: 'Quando l’Accuracy inganna',
            body: 'Su dataset sbilanciati o con costi asimmetrici tra falsi positivi ($FP$) e falsi negativi ($FN$), l’Accuracy è fuorviante. Servono <strong>Precision</strong> $= TP/(TP+FP)$, <strong>Recall/TPR</strong> $= TP/(TP+FN)$ e <strong>Specificità/TNR</strong> $= TN/(FP+TN) = 1 - \\mathrm{FPR}$.'
          },
          {
            heading: 'Leggere la Curva ROC',
            body: 'Ogni punto della curva ROC (asse Y = $\\mathrm{TPR}$, asse X = $\\mathrm{FPR}$) corrisponde a una diversa soglia di classificazione. Punto ideale: $(0,1)$ ($\\mathrm{AUC}=1$); diagonale casuale: $\\mathrm{AUC}=0.5$.'
          },
          {
            heading: 'Overfitting polinomiale: $E_{\\mathrm{RMS}}$ e pesi $w^*$',
            body: 'Passando da $M=3$ a $M=9$ su $l=10$ punti, i coefficienti $w^*$ esplodono in modulo con segni opposti per interpolare i punti rumorosi: è la motivazione diretta per introdurre la penalità $\\lambda\\|\\mathbf{w}\\|^2$ in Unità 2.'
          }
        ],
        trapCallout: 'La Loss 0–1 è costante a tratti e non differenziabile: non si ottimizza col gradiente! In training si usa una surrogate loss liscia (es. MSE o Cross-Entropy).',
        formulaIds: ['u1_precision', 'u1_recall', 'u1_fpr', 'u1_rms']
      }
    ],

    2: [
      {
        id: 'th_u2_1',
        unitId: 2,
        badgeLabel: 'SVD & SGD',
        artKey: 'u2_svd',
        title: 'Equazioni Normali, SVD, LMS On-line e η',
        sourceRef: 'Cap. 2 · Modelli Lineari & Regolarizzazione',
        plotId: 'lr_curves',
        sections: [
          {
            heading: 'Forma chiusa vs SVD vs Discesa del Gradiente',
            body: 'Ponendo $\\frac{\\partial E}{\\partial w_j} = -2\\sum_p (y_p - \\mathbf{x}_p^T\\mathbf{w})x_{p,j} = 0$ si ottiene $(X^T X)\\mathbf{w} = X^T\\mathbf{y}$. Se $X^T X$ è singolare ($l < n+1$ o feature collineari) si usa la <strong>SVD</strong> $X^+ = V\\Sigma^+ U^T$ (soluzione di norma minima). Con $n$ molto grande l’inversione $O(n^3)$ è proibitiva $\\implies$ si passa al gradiente iterativo (LMS Batch o <strong>SGD On-line</strong>).'
          },
          {
            heading: 'Classificazione con LMS: mai sign() nella loss!',
            body: 'In fase di training LMS si minimizza $\\sum_p (y_p - \\mathbf{x}_p^T\\mathbf{w})^2$ usando l’uscita lineare continua per preservare differenziabilità e convessità; la soglia $\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x}+w_0)$ si applica solo in predizione (con soglia $-w_0$).'
          },
          {
            heading: 'Multi-classe OVA vs AVA & Scenario 1 vs 2',
            body: 'Con $K$ classi: <strong>OVA</strong> allena $K$ classificatori, <strong>AVA</strong> ne allena $K(K-1)/2$ (occhio al Masking in regressione <code>1-of-K</code>). Su 1 Gaussiana/classe (Scenario 1) il lineare è quasi Bayes-ottimo; su misture di 10 Gaussiane (Scenario 2) è troppo rigido.'
          }
        ],
        trapCallout: 'Distinzione chiave: con la regolarizzazione di Tikhonov, $\\mathrm{Loss}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|^2$ (obiettivo di training) NON coincide più con $E(\\mathbf{w})$ (errore puro sui dati)!',
        formulaIds: ['u2_svd_pinv', 'u2_sse_grad', 'u2_lms_online']
      },
      {
        id: 'th_u2_2',
        unitId: 2,
        badgeLabel: 'Iperpiano',
        artKey: 'prop',
        title: 'Geometria Iperpiano, Ridge/Lasso & Critica LBE',
        sourceRef: 'Cap. 2 · Modelli Lineari & Regolarizzazione',
        plotId: 'l1_l2',
        sections: [
          {
            heading: 'Ortogonalità di w e Distanza con Segno',
            body: 'Per due punti $\\mathbf{x}_a, \\mathbf{x}_b$ sull’iperpiano vale $\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0$: quindi $\\mathbf{w}$ è sempre ortogonale al confine e la distanza con segno è $r = (\\mathbf{w}^T\\mathbf{x}+w_0)/\\|\\mathbf{w}\\|$.'
          },
          {
            heading: 'Ridge (L2), Lasso (L1) ed Elastic Net',
            body: '<strong>Ridge</strong> ($\\lambda\\|\\mathbf{w}\\|_2^2$) rende $X^TX+\\lambda I$ sempre invertibile e riduce tutti i pesi in modo liscio. <strong>Lasso</strong> ($\\lambda\\|\\mathbf{w}\\|_1$) ha regione a rombo con spigoli sugli assi $\\implies$ induce sparsità ($w_j=0$, feature selection), ma è <strong>non differenziabile</strong> in $0$. <strong>Elastic Net</strong> combina $L_1 + L_2$.'
          },
          {
            heading: 'Perché superare la Linear Basis Expansion (LBE)',
            body: 'La LBE $h(\\mathbf{x}) = \\mathbf{w}^T\\boldsymbol{\\Phi}(\\mathbf{x})$ è un <em>dictionary approach</em>: le basi $\\phi_k$ sono fisse a priori (non apprese come nelle NN) e far crescere $K > n$ scatena la curse of dimensionality.'
          }
        ],
        trapCallout: 'In 2D, 3 punti NON allineati sono sempre linearmente separabili ($2^3=8$ dicotomie), ma 3 punti allineati con etichette $(1, 0, 1)$ NON lo sono!',
        formulaIds: ['u2_ridge_closed', 'u2_lasso', 'u2_elastic_net', 'u2_hyperplane_ortho']
      }
    ],

    3: [
      {
        id: 'th_u3_1',
        unitId: 3,
        badgeLabel: 'Voronoi 1-NN',
        artKey: 'prop',
        title: 'K-NN, Bayes Optimal, Parametri l/K & Curva a U',
        sourceRef: 'Cap. 3 · Apprendimento Basato su Istanze (K-NN)',
        plotId: 'knn_u_curve',
        sections: [
          {
            heading: 'Come K-NN approssima il Classificatore Ottimo di Bayes',
            body: 'Il Bayes Optimal Classifier $\\arg\\max_v P(v\\mid\\mathbf{x})$ richiede la distribuzione vera. K-NN lo approssima con due rilassamenti: (1) passa dal punto $\\mathbf{x}$ all’intorno $N_k(\\mathbf{x})$; (2) stima le probabilità con le frequenze empiriche sul $TR$.'
          },
          {
            heading: 'Comportamento del K-NN & Parametri Effettivi l/K',
            body: 'K-NN NON ha "1 solo parametro": i suoi parametri effettivi sono circa $l/K$. Con $K=l$ predice 1 media globale (come polinomio $M=0$, alto bias); con $K=1$ ha $l$ gradi di libertà, $E_{TR}=0$ e confini di Voronoi molto frastagliati (alta varianza).'
          },
          {
            heading: 'K-NN Pesato con la Distanza (Classificazione)',
            body: 'Pesando ogni vicino con $1/d(\\mathbf{x},\\mathbf{x}_i)^2$ si riduce la sensibilità alla scelta di $K$ (se $d=0$ si restituisce direttamente $y_i$).'
          }
        ],
        trapCallout: 'Anche un metodo "non parametrico" ha un forte Inductive Bias: la metrica scelta (Euclidea, Manhattan, Hamming per stringhe) + ipotesi di local smoothness!',
        formulaIds: ['u3_knn_weighted_class', 'u3_bayes_opt', 'u3_1nn_euclid']
      },
      {
        id: 'th_u3_2',
        unitId: 3,
        badgeLabel: 'Curse & Costi',
        artKey: 'u3_curse',
        title: 'Curse of Dimensionality & Costo Lazy in Inferenza',
        sourceRef: 'Cap. 3 · Apprendimento Basato su Istanze (K-NN)',
        plotId: 'voronoi',
        sections: [
          {
            heading: 'L’esplosione esponenziale in alta dimensione',
            body: 'In $[0,1]^n$ un sottocubo di lato $s$ ha volume $s^n$. Per catturare una frazione $r=0.1$ dei dati in 10D serve $s = 0.1^{1/10} \\approx 0.794$ lungo ogni asse! La densità campionaria scala come $l^{1/n}$: la precisione di $100$ punti in 1D richiede $100^{10} = 10^{20}$ punti in 10D.'
          },
          {
            heading: 'Lazy Learning: training gratis, inferenza O(l)',
            body: 'K-NN memorizza tutto $TR$ ($O(l)$ memoria, scarsa interpretabilità) e calcola tutte le distanze a ogni query ($O(l)$ tempo). Rimedi pratici: indicizzazione / <strong>Approximate NN search</strong>, selezione di prototipi (clustering), <strong>feature weighting</strong> e <strong>feature selection</strong>.'
          },
          {
            heading: 'Confronto Lineare vs K-NN (Fig. 2.4 HTF)',
            body: 'Lineare = eager, parametrico ($n+1$ pesi), rigido (alto bias, bassa varianza). K-NN = lazy, instance-based ($\\approx l/K$ param.), flessibile (basso bias, alta varianza a $K$ piccolo).'
          }
        ],
        trapCallout: 'Le feature irrilevanti o con scale più grandi dominano la distanza Euclidea: standardizzare sempre gli input (calcolando mean/std solo sul TR)!',
        formulaIds: ['u3_curse_side', 'u3_curse_density']
      }
    ],

    4: [
      {
        id: 'th_u4_1',
        unitId: 4,
        badgeLabel: 'Shattering VC',
        artKey: 'prop',
        title: 'Shattering, Quantificatore ∃ e Controesempi VC',
        sourceRef: 'Cap. 4 · Statistical Learning Theory & VC-Dimension',
        sections: [
          {
            heading: 'Metodi Analitici vs Resampling',
            body: 'Per stimare l’errore di generalizzazione esistono metodi <strong>analitici</strong> (AIC, BIC — limitati a modelli lineari nei parametri — MDL, SRM/VC-dim) e metodi di <strong>resampling</strong> (Cross-Validation, Bootstrap).'
          },
          {
            heading: 'Il Quantificatore Esistenziale dello Shattering',
            body: 'Per dimostrare $\\mathrm{VC}(H) \\ge p$ basta trovare <strong>UNA</strong> configurazione di $p$ punti frammentabile in tutte le $2^p$ dicotomie (es. in $\\mathbb{R}^2$ 3 punti non allineati, anche se 3 allineati falliscono!). Per $\\mathrm{VC}(H) < p+1$, invece, <strong>NESSUNA</strong> configurazione di $p+1$ punti deve essere frammentabile.'
          },
          {
            heading: 'Controesempi al mito "VC = # parametri"',
            body: 'In 2D i cerchi con <strong>raggio fisso</strong> (2 parametri) hanno la stessa $\\mathrm{VC}=3$ dei cerchi a raggio libero (3 parametri); $\\mathrm{sign}(\\sin(\\alpha x))$ (1 param.) e <strong>1-NN</strong> hanno $\\mathrm{VC}=\\infty$; parametri ridondanti non aumentano la VC.'
          }
        ],
        trapCallout: 'Attenzione: per classi lineari $\\mathrm{VC} = n+1$ (lineare nei parametri $\\implies$ servono esempi lineari in $\\mathrm{VC}$), ma in generale VC e # parametri possono divergere drasticamente!',
        formulaIds: ['u4_vc_hyperplanes', 'u4_vc_circles', 'u4_sin_counterexample']
      },
      {
        id: 'th_u4_2',
        unitId: 4,
        badgeLabel: 'Bound & SRM',
        artKey: 'u4_srm',
        title: 'Bound di Vapnik, Condizione VC < N & SRM',
        sourceRef: 'Cap. 4 · Statistical Learning Theory & VC-Dimension',
        plotId: 'srm',
        sections: [
          {
            heading: 'Guaranteed Risk e condizione VC < N',
            body: 'Con probabilità almeno $1-\\delta$ (per loss 0/1 e $\\mathrm{VC} < N$) vale $R[h] \\le R_{\\mathrm{emp}}[h] + \\varepsilon(\\mathrm{VC}, N, \\delta)$. La VC-confidence $\\varepsilon$ è calcolabile <strong>a priori</strong> prima del training.'
          },
          {
            heading: 'Selection sì, Assessment no!',
            body: 'Essendo un bound <em>worst-case</em> indipendente da $P$, è spesso troppo largo (<em>loose</em>) per stimare il rischio numerico reale (Model Assessment), ma è prezioso per il ranking relativo (Model Selection) e come guida teorica.'
          },
          {
            heading: 'Strutture annidate SRM concrete',
            body: 'Organizzando $\\mathcal{H}_1 \\subseteq \\dots \\subseteq \\mathcal{H}_n$ con $\\mathrm{VC}(\\mathcal{H}_1) \\le \\dots \\le \\mathrm{VC}(\\mathcal{H}_n)$, si realizza SRM variando grado $M$, # hidden units, <strong># epoche (Early Stopping)</strong>, norma $\\|\\mathbf{w}\\| < c$ (Tikhonov) o # nodi di un albero.'
          }
        ],
        trapCallout: 'Se $\\mathrm{VC} \\ge N$ (es. $\\mathrm{VC} = \\infty$ come 1-NN) il bound di Vapnik perde validità e diventa banale!',
        formulaIds: ['u4_vc_bound', 'u4_srm_nested', 'u4_guaranteed_risk']
      }
    ],

    5: [
      {
        id: 'th_u5_1',
        unitId: 5,
        badgeLabel: 'Bias–Varianza',
        artKey: 'prop',
        title: 'Ipotesi, Lemma Varianza & Esperimento Bishop ln λ',
        sourceRef: 'Cap. 5 · Decomposizione Bias–Varianza & Ensemble',
        plotId: 'bias_var',
        sections: [
          {
            heading: 'Ipotesi e mattoni della dimostrazione',
            body: 'La decomposizione vale in regressione con loss $L_2$, dati i.i.d. dal modello $y = f(\\mathbf{x}) + \\varepsilon$ ($\\varepsilon \\sim \\mathcal{N}(0,\\sigma)$) e aspettazione su tutti i possibili training set. Il passaggio algebrico chiave è il <strong>Lemma della Varianza</strong>: $\\mathrm{Var}[Z] = \\mathbb{E}[Z^2] - \\bar{Z}^2$ applicato due volte (a $y$ e a $h(\\mathbf{x})$).'
          },
          {
            heading: 'Leggere Bishop su ln λ (asse invertito!)',
            body: 'Nel grafico di Bishop (RBF + LMS) l’intercetta $w_0$ è esclusa dalla penalità $\\lambda\\|\\mathbf{w}\\|^2$ e l’asse $\\ln\\lambda$ ha <strong>alta complessità a sinistra</strong> ($\\lambda$ piccolo: alta varianza, basso bias) e bassa complessità a destra ($\\lambda$ grande: alto bias).'
          },
          {
            heading: 'Il ponte verso il Bagging',
            body: 'A $\\lambda$ molto piccolo i singoli modelli oscillano selvaggiamente, ma la loro media $\\bar{h}(\\mathbf{x})$ è quasi esatta! L’analogia dei bersagli (darts) è intuitiva ma approssimata, perché semplifica la geometria dello spazio delle funzioni.'
          }
        ],
        trapCallout: 'Nessun modello può scendere sotto il rumore irriducibile $\\sigma^2 = \\mathbb{E}_P[(y - f(\\mathbf{x}))^2]$!',
        formulaIds: ['u5_noise_model', 'u5_var_lemma', 'u5_bv_decomp']
      },
      {
        id: 'th_u5_2',
        unitId: 5,
        badgeLabel: 'Ensemble & FS',
        artKey: 'u5_ens',
        title: 'Comitati, Bagging, Boosting, Stacking & FS Bias',
        sourceRef: 'Cap. 5 · Decomposizione Bias–Varianza & Ensemble',
        sections: [
          {
            heading: 'Media, Voting, Stacking e Diversità',
            body: 'Un comitato $o(\\mathbf{x})=\\frac{1}{K}\\sum_i h_i(\\mathbf{x})$ batte l’errore medio dei membri (Jensen) solo se i modelli sono <strong>diversificati</strong>. Nello <strong>Stacking</strong> il combiner è a sua volta un modello di ML addestrato sulle predizioni dei membri base.'
          },
          {
            heading: 'Bagging vs Boosting (AdaBoost)',
            body: '<strong>Bagging</strong> (campioni bootstrap paralleli) abbatte la varianza di modelli a basso bias e tende ad aumentare il margine (<em>"In medio stat virtus"</em>). <strong>Boosting</strong> combina sequenzialmente <em>weak learner</em> (errore $< 1/2$) riducendo il bias senza far esplodere la varianza (tende al max-margin, ma se non fermato porta $E_{TR}\\to 0$ e può overfittare).'
          },
          {
            heading: 'Feature Selection & Selection Bias',
            body: 'Ridurre le feature aiuta contro VC-dim, curse of dimensionality e interpretabilità (problema combinatorio $\\implies$ greedy/GA), ma farla sull’intero dataset introduce un grave selection bias!'
          }
        ],
        trapCallout: 'Se tutti i membri di un ensemble commettono gli stessi errori, fare media o voting non produce alcun miglioramento!',
        formulaIds: ['u5_committee_avg', 'u5_jensen_ens']
      }
    ],

    6: [
      {
        id: 'th_u6_1',
        unitId: 6,
        badgeLabel: 'Double CV',
        artKey: 'prop',
        title: 'Protocolli di Validazione, Schemi Merge & Retraining',
        sourceRef: 'Cap. 6 · Validazione, Model Selection & Assessment',
        sections: [
          {
            heading: '4 Protocolli completi (Selection + Assessment)',
            body: '(1) <strong>Hold-out 3-way</strong> ($TR/VL/TS$); (2) <strong>Merge A</strong>: K-Fold CV interna su $D_{TR}$ + Hold-out $TS$ esterno; (3) <strong>Merge B</strong>: K-Fold CV esterna (Assessment) + Hold-out interno (Selection); (4) <strong>Double (Nested) CV</strong>: valuta la procedura restituendo <code>MEAN ± SD</code> PRIMA della selection finale.'
          },
          {
            heading: 'Regola "from scratch" e Retraining finale',
            body: 'Ogni fold della K-Fold deve ripartire <strong>da zero</strong> (mai riusare i pesi dello split precedente: sarebbe leakage!). Scelto $\\theta_{m^*}$, si esegue il retraining $h^*(D_l) = \\arg\\min_{h\\in H_{\\theta_{m^*}}} R_{\\mathrm{emp}}(h, D_l)$ (lecito su tutto $D_l$ dopo il test solo se $TS$ non influenza scelte).'
          },
          {
            heading: 'Stratification, Repeated CV e Bootstrap',
            body: 'Stratificare mantiene le proporzioni di classe (occhio a dataset ordinati!); Repeated CV (es. 10x) stabilizza i confronti. Accanto alla CV, il <strong>Bootstrap</strong> è il secondo pilastro del resampling.'
          }
        ],
        trapCallout: 'Nella Double CV l’assessment del metodo avviene PRIMA di costruire l’unico modello finale (perché i $K_{\\mathrm{out}}$ fold possono selezionare $m_k^*$ diversi)!',
        formulaIds: ['u6_remp_partition', 'u6_kfold_est', 'u6_double_cv', 'u6_retraining']
      },
      {
        id: 'th_u6_2',
        unitId: 6,
        badgeLabel: 'Leakage & FAQ',
        artKey: 'u6_leak',
        title: 'Data Leakage, Grid Search & Casi Critici di Validazione',
        sourceRef: 'Cap. 6 · Validazione, Model Selection & Assessment',
        sections: [
          {
            heading: 'Controesempio Feature Selection Leakage',
            body: 'Su 20–30 esempi con 1000 feature random e target 0/1 random, fare Feature Selection prima della CV dà ~99% di accuratezza fittizia invece del vero 50%! Ogni selezione guidata dalle etichette va eseguita <strong>dentro ogni singolo fold</strong>.'
          },
          {
            heading: 'Nested Grid Search vs Sequential Selection',
            body: 'La Grid Search costa $V^P$, ma fare <em>Sequential Selection</em> (1 iperparametro per volta) introduce bias ignorando i <strong>cross-effects</strong>. Usare griglie annidate <em>coarse-to-fine</em>, Random Search, Bayesian o Hyperband.'
          },
          {
            heading: 'Casi Critici di Validazione (ES, MLP, K-NN)',
            body: '<strong>1) Solo VL</strong>: mai mediare TR e VL nella selezione. <strong>2) Early Stopping in CV</strong>: nel retraining fermarsi alla <em>media del TR error</em> al miglior VL dei fold (no # fisso epoche). <strong>3) MLP Random Init</strong>: media ± varianza sui trial; scegliere il migliore richiede un VL. <strong>4) K-NN + LOOCV</strong>: costo quasi gratis, curva <em>bumpy</em> $\\implies$ griglia esponenziale $K=1,2,4,8,\\dots$; in generale Hastie raccomanda 5 o 10 fold.'
          }
        ],
        trapCallout: 'Su un Blind Test con pochi dati fai attenzione a outlier, classi mancanti, preprocessing coerente (parametri stimati SOLO su TR) ed extrapolation!',
        formulaIds: ['u6_grid_cost_r2', 'u6_selection']
      }
    ],

    7: [
      {
        id: 'th_u7_1',
        unitId: 7,
        badgeLabel: 'XOR 2 Strati',
        artKey: 'u7_xor',
        title: 'McCulloch–Pitts, XOR a 2 Strati & Perceptron vs LMS',
        sourceRef: 'Cap. 7 · Reti Neurali I: Perceptron & Attivazioni',
        sections: [
          {
            heading: 'Da McCulloch–Pitts (1943) a Minsky–Papert (1969)',
            body: 'Un singolo neurone a soglia (LTU) rappresenta AND, OR, NOT, ma non lo XOR (Minsky & Papert 1969). Con <strong>2 strati</strong> ($h_1=\\text{AND}, h_2=\\text{OR}$) lo strato nascosto ri-rappresenta lo spazio collassando $(1,0)$ e $(0,1)$ nello stesso punto $(0,1)$, rendendo il problema linearmente separabile!'
          },
          {
            heading: 'Perceptron vs LMS: entrambi i casi!',
            body: 'Su dati <strong>non separabili</strong> il Perceptron oscilla all’infinito mentre LMS converge al minimo quadratico. Su dati <strong>linearmente separabili</strong>, al contrario, il Perceptron garantisce 0 errori in passi finiti ($q \\le \\beta\\|\\mathbf{w}^*\\|^2/\\alpha^2$), mentre l’LMS può comunque sbagliare classificazione perché penalizza anche punti corretti lontani dal confine!'
          },
          {
            heading: 'Apprendimento Hebbiano (1949)',
            body: 'Principio biologico fondativo: neuroni che si attivano insieme rafforzano la connessione sinaptica (ispirazione locale per le regole neurali).'
          }
        ],
        trapCallout: 'Non ricordare solo il caso non separabile! All’esame chiedono spesso perché su dati linearmente separabili l’LMS può comunque fare errori mentre il Perceptron no.',
        formulaIds: ['u7_perceptron', 'u7_perc_bound', 'u7_neuron_net']
      },
      {
        id: 'th_u7_2',
        unitId: 7,
        badgeLabel: 'Sigmoide',
        artKey: 'prop',
        title: 'Sigmoidi, Parametro a, Rejection Zone, RBF & Softplus',
        sourceRef: 'Cap. 7 · Reti Neurali I: Perceptron & Attivazioni',
        plotId: 'activations',
        sections: [
          {
            heading: 'Sigmoide Parametrica & Ponte con la LTU',
            body: 'Nella sigmoide $f_\\sigma(x)=(1+e^{-ax})^{-1}$, il parametro $a$ controlla la pendenza: per $a\\to 0$ è quasi lineare, per $a\\to\\infty$ tende al gradino del Perceptron. Inoltre $2f_\\sigma(x)-1 = \\tanh(ax/2)$.'
          },
          {
            heading: 'Rejection Zone & Saturazione nella Delta Rule',
            body: 'L’uscita continua permette una <strong>rejection zone</strong> attorno a $0.5$ per pattern incerti. Nella Delta Rule non lineare ($\\delta_p = (d_p-o_p)f\'_\\sigma(\\mathrm{net}_p)$), però, una forte saturazione manda $f\'_\\sigma \\to 0$ bloccando l’apprendimento.'
          },
          {
            heading: 'RBF Gaussiana e Softplus',
            body: 'Oltre a sigmoide e $\\tanh$, sono fondamentali la <strong>Gaussiana RBF</strong> $e^{-ax^2}$ (risposta locale radiale) e la <strong>Softplus</strong> $\\ln(1+e^x)$ (approssimazione liscia della ReLU la cui derivata è proprio la sigmoide).'
          }
        ],
        trapCallout: 'Attenzione alle due derivate a memoria: logistica $f\' = o(1-o)$ (max $0.25$); tanh $f\' = 1 - o^2$ (max $1$, centrata in 0).',
        formulaIds: ['u7_logistic_param', 'u7_batch_sig_grad', 'u7_rbf_softplus']
      }
    ],

    8: [
      {
        id: 'th_u8_1',
        unitId: 8,
        badgeLabel: 'Adaptive LBE',
        artKey: 'u8_lbe',
        title: 'MLP come Adaptive LBE, UAT, Smoothness & Loading Problem',
        sourceRef: 'Cap. 8 · Multi-Layer Perceptron & Backpropagation',
        sections: [
          {
            heading: 'MLP (Basi Adattive) vs LBE / SVM (Basi Fisse)',
            body: 'Scrivendo l’MLP come $h(\\mathbf{x}) = f_k(\\sum_j w_{kj}\\,\\phi_j(\\mathbf{x}, \\mathbf{w}))$ si vede il salto concettuale: le funzioni di base nascoste $\\phi_j$ sono <strong>apprese dai dati</strong>, non fissate a priori come in LBE o SVM (perdendo però la convessità della loss).'
          },
          {
            heading: 'UAT: Teorema di sola esistenza',
            body: 'Cybenko/Hornik garantiscono $\\forall\\varepsilon>0,\\;\\exists h$ con $|f(\\mathbf{x})-h(\\mathbf{x})|<\\varepsilon$ su un compatto (1 strato nascosto sigmoidale + uscita lineare), ma NON dicono quante unità servano (potenzialmente esponenziali!) né garantiscono generalizzazione.'
          },
          {
            heading: 'Smoothness Bias, Capacità Variabile & Judd (1990)',
            body: 'L’inductive bias delle NN con BP è la <strong>smoothness</strong>; partendo da pesi piccoli la capacità effettiva cresce lungo le epoche (spazio $H$ a taglia variabile). Il <strong>Loading Problem</strong> (trovare pesi per fittare $TR$ su architettura fissata) è <strong>NP-completo</strong> (Judd 1990).'
          }
        ],
        trapCallout: 'UAT $\\neq$ generalizzazione automatica e $\\neq$ efficienza: un singolo strato nascosto può richiedere un numero esponenziale di neuroni!',
        formulaIds: ['u8_adaptive_lbe', 'u8_uat_eps', 'u8_mlp_eq']
      },
      {
        id: 'th_u8_2',
        unitId: 8,
        badgeLabel: 'MLP & Backprop',
        artKey: 'prop',
        title: 'Magic Factorization O(#W), Località & Softmax/CE',
        sourceRef: 'Cap. 8 · Multi-Layer Perceptron & Backpropagation',
        sections: [
          {
            heading: 'La "Magic Factorization": da O(#W²) a O(#W)',
            body: 'Calcolare separatamente ogni derivata costerebbe $O(\\#W^2)$. Riusando i segnali $\\delta$ dal fondo verso l’ingresso (chain rule ricorsiva), Backpropagation scende a costo lineare <strong>$O(\\#W)$</strong> (es. $10^{18} \\to 10^9$) tramite computazione <strong>puramente locale</strong> con diffusione globale.'
          },
          {
            heading: 'Separare Modello, Gradiente e Regola di Update',
            body: 'MLP è il <em>modello</em>; Backpropagation calcola il <em>gradiente</em> $\\Delta_p w_{tu} = \\delta_t o_u$ (in batch $\\Delta w = \\sum_p \\Delta_p w$, inclusi i bias $w_{t0}$ con $o_0=1$); GD/Momentum/Adam sono le <em>regole di aggiornamento</em>.'
          },
          {
            heading: 'Classificazione Probabilistica: Softmax & Cross-Entropy',
            body: 'Per uscite probabilistiche multi-classe che sommano a $1$ si usa la Softmax; la Cross-Entropy (Massima Verosimiglianza) evita il blocco del gradiente quando la sigmoide satura sul lato sbagliato.'
          }
        ],
        trapCallout: 'Ricorda l’ordine degli indici in $\\Delta_p w_{tu} = \\delta_t o_u$: $\\delta_t$ del nodo DESTINAZIONE ($t$), $o_u$ del nodo SORGENTE ($u$)!',
        formulaIds: ['u8_bp_gen', 'u8_bp_out', 'u8_bp_hid', 'u8_bp_batch_tot']
      }
    ],

    9: [
      {
        id: 'th_u9_1',
        unitId: 9,
        badgeLabel: 'Early Stopping',
        artKey: 'prop',
        title: 'Init Fan-in, SGD/MB, Momentum, Nesterov & Adaptive LR',
        sourceRef: 'Cap. 9 · Addestramento & Regolarizzazione di Reti Neurali',
        plotId: 'early_stopping',
        sections: [
          {
            heading: 'Inizializzazione, Preprocessing e Batch vs SGD/Mini-Batch',
            body: 'Pesi iniziali casuali piccoli scalati col fan-in (<strong>Glorot–Bengio</strong> $\\pm 1/\\sqrt{\\text{fan-in}}, b=0$) rompono la simmetria evitando saturazione; input standardizzati usando SOLO media/std di $TR$. <strong>SGD/Mini-Batch</strong> scalano a milioni di esempi indipendentemente da $l$ ma richiedono <strong>shuffling</strong> contro i drift e scaling $\\lambda_{\\mathrm{mb}} = \\lambda\\cdot mb/l$.'
          },
          {
            heading: 'Momentum, Nesterov, Linear LR Decay & Ottimizzatori',
            body: '<strong>Nesterov</strong> valuta il gradiente nel punto look-ahead $\\mathbf{w}+\\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$ (efficace in batch). Il <strong>Linear LR Decay</strong> sfuma $\\eta_s$ fino a $\\approx 0.01\\eta_0$. <strong>AdaGrad/RMSProp/Adam</strong> adattano un passo per ciascun peso; <strong>R-prop</strong> usa solo il <em>segno</em> del gradiente.'
          },
          {
            heading: 'Early Stopping (Patience/Backtracking) & Target 0.9/0.1',
            body: 'Con <strong>Patience</strong> si tollerano oscillazioni locali di VL ripristinando il miglior checkpoint (<strong>Backtracking</strong>). Con sigmoidi, usare target $0.9/0.1$ (o $\\pm 0.9$) evita di spingere $\\|\\mathbf{w}\\|\\to\\infty$.'
          }
        ],
        trapCallout: 'Malinteso classico: Weight Decay $\\lambda$ controlla capacità/VC-dim (generalizzazione), NON stabilizza la curva di training (gestita da $\\eta$/momentum). Il bias $w_0$ va escluso da $\\lambda$!',
        formulaIds: ['u9_glorot_init', 'u9_nesterov', 'u9_lr_decay', 'u9_decoupled_wd']
      },
      {
        id: 'th_u9_2',
        unitId: 9,
        badgeLabel: 'Selle & Cascade',
        artKey: 'u9_saddle',
        title: 'Punti di Sella, Cascade Correlation, Minimi & XAI',
        sourceRef: 'Cap. 9 · Addestramento & Regolarizzazione di Reti Neurali',
        sections: [
          {
            heading: 'Punti di Sella in Alta Dimensione vs Metodo di Newton',
            body: 'Al crescere del numero di pesi i <strong>punti di sella</strong> crescono esponenzialmente rispetto ai minimi locali. Il metodo di Newton (2° ordine) cerca qualunque punto con $\\nabla E = \\mathbf{0}$ e viene attratto dalle selle (oltre al costo $O(\\#W^3)$), mentre GD/SGD sfugge lungo le direzioni negative (alternative approssimate: LM, CG, BFGS).'
          },
          {
            heading: 'Cascade Correlation (Approccio Costruttivo)',
            body: 'Opposto al pruning: parte senza unità nascoste e aggiunge 1 unità alla volta da un pool di candidati addestrati in <strong>gradient ascent</strong> per massimizzare la covarianza $S$ con l’errore residuo, congelando poi i pesi nascosti. Veloce e senza backprop profonda, ma greedy (rischio overfitting).'
          },
          {
            heading: 'Minimi Multipli, Stabilità–Plasticità & Black-Box / XAI',
            body: 'In ML non serve il minimo globale di $R_{\\mathrm{emp}}$ (che spesso overfitta; ci si ferma a $\\nabla E \\neq 0$ e si fanno 5–10 multi-trial). Il limite di opacità <strong>Black-Box</strong> si affronta con tecniche <strong>XAI</strong> (sensitivity analysis, Layer-wise Relevance Propagation LRP).'
          }
        ],
        trapCallout: 'In Cascade Correlation l’aggiornamento dell’unità candidata è in GRADIENT ASCENT ($+\\eta\\,\\partial S/\\partial w_j$) perché si MASSIMIZZA la covarianza $S$!',
        formulaIds: ['u9_cc_cov', 'u9_preproc_ema']
      }
    ],

    10: [
      {
        id: 'th_u10_1',
        unitId: 10,
        badgeLabel: 'Margine SVM',
        artKey: 'prop',
        title: 'Primale, Duale Kernel, KKT, Bias b₀ & SVR',
        sourceRef: 'Cap. 10 · Support Vector Machines, Kernel & SVR',
        plotId: 'svr_eps',
        sections: [
          {
            heading: 'Duale Soft-Margin e Teorema di Cover',
            body: 'Il <strong>Teorema di Cover</strong> giustifica la proiezione non lineare in alta dimensione per facilitare la separabilità lineare. Nel duale Soft-Margin le slack $\\xi_i$ spariscono dalla funzione obiettivo e restano solo come box constraint <strong>$0 \\le \\alpha_i \\le C$</strong>, sostituendo $\\mathbf{x}_i^T\\mathbf{x}_j$ con $k(\\mathbf{x}_i,\\mathbf{x}_j)$.'
          },
          {
            heading: 'KKT e Tripartizione dei Punti di Training',
            body: 'Da $\\alpha_i(d_i(\\mathbf{w}^T\\mathbf{x}_i+b)+\\xi_i-1)=0$, $\\mu_i\\xi_i=0$ e $\\alpha_i+\\mu_i=C$: (1) $\\alpha_i=0$ fuori margine (non SV); (2) <strong>$0 < \\alpha_i < C$</strong> $\\implies \\xi_i=0$ (SV libero sul bordo, usato per calcolare $b_o$); (3) <strong>$\\alpha_i=C$</strong> $\\implies \\xi_i\\ge 0$ (dentro/oltre margine).'
          },
          {
            heading: 'Predizione SVM e SVR Kernelizzate',
            body: 'SVM: $h(\\mathbf{x})=\\mathrm{sign}(\\sum_i \\alpha_{o,i} d_i k(\\mathbf{x},\\mathbf{x}_i)+b_o)$. SVR ($\\varepsilon$-insensitive): due slack $\\xi_i,\\xi\'_i$ fuori dal tubo $\\pm\\varepsilon$, predizione $h(\\mathbf{x})=\\sum_i(\\alpha_i-\\alpha\'_i)k(\\mathbf{x}_i,\\mathbf{x})$ (sparsità grazie al tubo a loss zero).'
          }
        ],
        trapCallout: 'Chiusura kernel: $k_1+k_2$, $\\alpha k_1$ ($\\alpha>0$) e $k_1 k_2$ sono sempre validi; il kernel sigmoide $\\tanh(\\beta_0\\mathbf{x}^T\\mathbf{x}_i+\\beta_1)$ soddisfa Mercer SOLO per alcune scelte di $\\beta_0>0, \\beta_1<0$!',
        formulaIds: ['u10_kkt_svm', 'u10_svm_pred', 'u10_svm_dual_soft', 'u10_svr_constraints']
      },
      {
        id: 'th_u10_2',
        unitId: 10,
        badgeLabel: 'KKT & Folklore',
        artKey: 'u10_kkt',
        title: 'Folklore SVM, Interazione (C, γ), Kernelization & SVM vs NN',
        sourceRef: 'Cap. 10 · Support Vector Machines, Kernel & SVR',
        sections: [
          {
            heading: 'I 2 Miti del Folklore SVM da sfatare all’esame',
            body: '<strong>Mito 1 (Curse of Dimensionality)</strong>: la SVM gestisce bene l’alta dimensione del <em>feature space</em>, ma <strong>NON risolve</strong> la curse of dimensionality nello <em>spazio di input</em> (feature rumorose inquinano il kernel!). <strong>Mito 2 (Sparsità)</strong>: non è garantita — su classi sovrapposte il 42–45% del $TR$ può diventare Support Vector!'
          },
          {
            heading: 'Interazione congiunta (C, γ) nella SVM RBF',
            body: 'Con soft-margin + kernel il bound di Vapnik non basta più: per $\\sigma\\to 0$ ($\\gamma$ grande) la RBF degenera in <strong>1-NN ($\\mathrm{VC}=\\infty$)</strong>. Poiché il $C$ ottimo dipende da $\\gamma$, è obbligatoria la <strong>grid search congiunta</strong>.'
          },
          {
            heading: 'Kernelization su Strutture & Confronto SVM vs NN',
            body: 'Con $d_k(s,t)=\\sqrt{k(s,s)-2k(s,t)+k(t,t)}$ si kernelizzano distanze e algoritmi anche su stringhe/alberi/grafi (separando <em>background knowledge</em> e <em>solver</em>). Limite SVM: matrice Gram $N\\times N$ batch (SMO, difficile $>20\\text{K}$ dati) e unità = SV fissi, contro NN con basi adattive e SGD.'
          }
        ],
        trapCallout: 'All’orale distingue nettamente: alta dimensione del FEATURE space (gestita da SVM) vs alta dimensione dell’INPUT space (soffre comunque curse of dimensionality)!',
        formulaIds: ['u10_kernel_dist', 'u10_kernel_closure', 'u10_vapnik_margin']
      }
    ],

    11: [
      {
        id: 'th_u11_1',
        unitId: 11,
        badgeLabel: 'Convoluzione',
        artKey: 'prop',
        title: 'CNN (4 Pilastri), Vanishing/Exploding, ReLU, Dropout & Double Descent',
        sourceRef: 'Cap. 11 · CNN, Deep Learning & Reti Randomizzate',
        plotId: 'double_descent',
        sections: [
          {
            heading: '4 Pilastri CNN & LeCun Net-5',
            body: 'Connessioni locali, <strong>Weight Sharing</strong>, <strong>Pooling</strong> (max/avg: riduce mappe, amplia il campo recettivo a "cono" e dona invarianza locale a shift) e gerarchia profonda. Esempio storico LeCun Net-5: <strong>5194 connessioni ma solo 1060 pesi liberi</strong> $\\implies$ forte regolarizzazione (test error 1.6%).'
          },
          {
            heading: 'Legge ρ^(M-l+1), Gradient Clipping, ReLU & Dropout',
            body: 'Lungo $M$ strati $\\|\\partial F/\\partial w_l\\| \\approx \\rho^{M-l+1}$: $\\rho<1$ dà vanishing, $\\rho>1$ dà exploding/<em>cliffs</em> (rimedio: <strong>Gradient Clipping</strong> $v\\mathbf{g}/\\|\\mathbf{g}\\|$). <strong>ReLU</strong>: sparsità ~50%, bias iniziale $+0.1$ contro neuroni morti, varianti Leaky/ELU. <strong>Dropout</strong>: maschera per mini-batch ($0.8$ input, $0.5$ hidden) + <strong>weight scaling inference rule</strong> a test time.'
          },
          {
            heading: 'Parità N-bit, Word Embeddings & Deep Double Descent',
            body: 'Parità $N$-bit: $2^{N-1}+1$ porte in 2 strati vs $3(N-1)$ in $\\log N$ strati. Word Embeddings superano one-hot (distanza $\\sqrt{2}$). <strong>Deep Double Descent</strong> mostra una seconda discesa del test error oltre la soglia di interpolazione (insieme a Lottery Ticket/Pruning).'
          }
        ],
        trapCallout: 'Attenzione: il Gradient Clipping risolve l’EXPLODING gradient sui cliff, non il Vanishing Gradient (per il quale servono ReLU, BatchNorm, skip connections)!',
        formulaIds: ['u11_grad_exp', 'u11_grad_clip', 'u11_parity_gates', 'u11_conv_size']
      },
      {
        id: 'th_u11_2',
        unitId: 11,
        badgeLabel: 'AE & Transfer',
        artKey: 'u11_ae',
        title: 'Autoencoder, Greedy Pretraining, Transfer Learning & RVFL',
        sourceRef: 'Cap. 11 · CNN, Deep Learning & Reti Randomizzate',
        sections: [
          {
            heading: 'Autoencoder & Greedy Layer-Wise Pretraining (Bengio)',
            body: 'Un Autoencoder $\\mathbf{h}=f(\\mathbf{x}),\\;\\mathbf{r}=g(\\mathbf{h})$ apprende feature senza etichette: <strong>Undercomplete</strong> lineare+LMS recupera la <strong>PCA</strong>; <strong>Overcomplete</strong> richiede regolarizzazione (sparsità / <strong>Denoising AE</strong>) altrimenti copia banalmente l’identità. L’algoritmo di Bengio pre-addestra greedy 1 strato alla volta (AE o RBM/DBN) prima del fine-tuning supervisionato (tuttora centrale in NLP: BERT/GPT).'
          },
          {
            heading: 'Transfer Learning, Multi-Task & Domain Adaptation',
            body: '<strong>Transfer Learning</strong> riusa i primi strati generici (es. AlexNet su ImageNet) facendo fine-tuning degli ultimi layer FC su nuovi task con pochi dati. <strong>Multi-Task</strong> condivide feature su più target (regolarizzazione implicita); <strong>Domain Adaptation</strong> adatta feature tra domini input diversi.'
          },
          {
            heading: 'Reti Randomizzate (RVFL / ELM) & Teorema di Cover',
            body: 'Pesi nascosti $\\mathbf{W}$ casuali fissi + readout lineare chiuso ($\\mathbf{W}^{\\mathrm{out}}=\\mathbf{H}^+\\mathbf{d}$ o Ridge): giustificate dal Teorema di Cover, rapidissime e ideali per Edge/IoT, al costo di più unità nascoste rispetto alle learned features.'
          }
        ],
        trapCallout: 'In un Autoencoder overcomplete senza vincoli di regolarizzazione o rumore (Denoising), azzerare l’errore di ricostruzione è banale (identità) e non produce rappresentazioni utili!',
        formulaIds: ['u11_autoencoder', 'u11_rvfl_pinv', 'u11_rvfl']
      }
    ],

    12: [
      {
        id: 'th_u12_1',
        unitId: 12,
        badgeLabel: 'Griglia SOM',
        artKey: 'prop',
        title: 'VQ, Celle di Voronoi, Limiti K-Means & Derivazione Lloyd',
        sourceRef: 'Cap. 12 · Apprendimento Non Supervisionato: VQ, K-Means & SOM',
        plotId: 'voronoi',
        sections: [
          {
            heading: 'Quantizzazione Vettoriale & Celle di Voronoi',
            body: 'La VQ partiziona lo spazio in poliedri <strong>convessi</strong> di Voronoi $V_i=\\{\\mathbf{x}:\\|\\mathbf{x}-\\mathbf{w}_i\\|\\le\\|\\mathbf{x}-\\mathbf{w}_j\\|\\;\\forall j\\}$ minimizzando la distorsione (continua $E=\\int\\|\\mathbf{x}-\\mathbf{w}_{i^*}\\|^2 p(\\mathbf{x})d\\mathbf{x}$ o discreta). Poiché l’ottimo globale è <strong>NP-completo</strong>, K-Means trova solo minimi locali dipendenti da init e $K$.'
          },
          {
            heading: 'Ponte K-Means On-line → Batch di Lloyd',
            body: 'Mediando la regola on-line $\\Delta\\mathbf{w}_k = \\eta(\\mathbf{x}_i-\\mathbf{w}_k)$ sui punti del cluster $k$ e ponendo $\\eta=1$, il vecchio $\\mathbf{w}_k$ si cancella lasciando esattamente il baricentro batch di Lloyd!'
          },
          {
            heading: 'Limiti Strutturali & Trappola della Purity',
            body: 'K-Means fallisce su <strong>cluster non ipersferici</strong> (per via della convessità di Voronoi) e soffre di <strong>metric dominance</strong>. Valutare il clustering minimizzando $E$ rispetto a $K$ è triviale ($E=0$ per $K=l$) e usare etichette di classe (<em>Purity</em>) NON è un criterio generale valido.'
          }
        ],
        trapCallout: 'Trappola d’esame: se disponi già delle etichette di classe, usa un classificatore supervisionato — la Purity non valida in generale un clustering!',
        formulaIds: ['u12_vq_continuous', 'u12_voronoi_cell', 'u12_kmeans_batch']
      },
      {
        id: 'th_u12_2',
        unitId: 12,
        badgeLabel: 'U-Matrix & SOM',
        artKey: 'u12_umatrix',
        title: 'SOM: 2 Regimi, Lettura U-Matrix & Analogia Homunculus',
        sourceRef: 'Cap. 12 · Apprendimento Non Supervisionato: VQ, K-Means & SOM',
        sections: [
          {
            heading: 'Competizione nell’Input, Cooperazione sulla Griglia 2D',
            body: 'La BMU $i^*(\\mathbf{x})$ si trova nello spazio di <strong>input</strong> ($\\|\\mathbf{x}-\\mathbf{w}_i\\|$), ma il vicinato $h_{i,i^*}(t)$ usa la distanza sulla <strong>griglia 2D</strong> ($\\|\\mathbf{r}_i-\\mathbf{r}_{i^*}\\|$, rettangolare o esagonale): solo così nasce l’ordine topologico (a differenza del soft-max K-Means!).'
          },
          {
            heading: 'I 2 Regimi di Training & Homunculus',
            body: '1) <strong>Global ordering / unfolding</strong>: $\\sigma(t)$ e $\\eta(t)$ grandi distendono ordinatamente la mappa. 2) <strong>Fine-tuning</strong>: $\\sigma(t)$ piccolo affina localmente i prototipi. Analogia biologica: l’<strong>Homunculus</strong> della corteccia somatosensoriale.'
          },
          {
            heading: 'Leggere la U-Matrix & 4 Usi della SOM',
            body: 'Nella <strong>U-Matrix</strong> (distanze tra prototipi adiacenti) il <strong>SCURO</strong> indica grandi distanze (= confini tra cluster) e il <strong>CHIARO</strong> piccole distanze (= interno cluster), senza assumere forme ipersferiche! I 4 usi: clustering, VQ, compressione (via indice BMU) e proiezione 2D (insieme a hit density e Sammon maps).'
          }
        ],
        trapCallout: 'Ricorda i colori della U-Matrix: SCURO = muro/confine tra cluster diversi; CHIARO = interno omogeneo di un cluster!',
        formulaIds: ['u12_som_bmu', 'u12_som_coop', 'u12_som_neigh']
      }
    ],

    13: [
      {
        id: 'th_u13_1',
        unitId: 13,
        badgeLabel: 'LSTM & ESN',
        artKey: 'u13_lstm',
        title: 'Sequenze: Simple RNN, BPTT, LSTM/GRU, ESN & RecNN',
        sourceRef: 'Cap. 13 · Sequenze, Alberi & Grafi',
        sections: [
          {
            heading: 'Trasduzioni, Simple RNN & Unfolding (BPTT vs RTRL)',
            body: '4 task: classification, IO-isomorfa, next-step, generation. Il sistema $\\mathbf{x}(t)=\\tau(\\mathbf{x}(t-1),\\mathbf{l}(t))$ assume <strong>causalità, stazionarietà (= weight sharing nel tempo) e adattività</strong> (Turing-equivalente: 1 unità conta gli "1" su stream infiniti). Svolgendo la RNN si ottiene l’<em>encoding network</em> (BPTT e RTRL calcolano gli stessi gradienti, ma $T$ lungo causa vanishing).'
          },
          {
            heading: 'LSTM, GRU, BRNN & Transformer',
            body: '<strong>LSTM</strong> (e la semplificazione <strong>GRU</strong>) usano gate per dipendenze lunghe; <strong>BRNN</strong> legge contesto sinistro e destro. Nei <strong>Transformer</strong> l’attenzione multi-head collega direttamente posizioni lontane: BERT (Encoder-only), GPT (Decoder-only), ViT (patch immagini).'
          },
          {
            heading: 'ESN Markoviana, DeepESN & RecNN su Alberi',
            body: 'Sotto ESP ($\\rho(\\hat{W})<1$) il reservoir organizza gli stati in modo <strong>Markoviano / suffix-based</strong> senza training; <strong>DeepESN</strong> crea gerarchie <strong>multi-time-scale</strong> (FFT). Le <strong>RecNN</strong> estendono la ricorrenza agli alberi radicati (encoding bottom-up, unfolding per singolo albero).'
          }
        ],
        trapCallout: 'Attenzione pratica: le LSTM sono progettate per dipendenze a lungo termine — non sono adatte a serie molto brevi e non vanno usate acriticamente!',
        formulaIds: ['u13_rnn_system', 'u13_rnn_state', 'u13_esn_esp']
      },
      {
        id: 'th_u13_2',
        unitId: 13,
        badgeLabel: 'Grafo GNN',
        artKey: 'prop',
        title: 'Grafi: NN4G, GESN, Over-smoothing, Eterofilia & Graph Kernels',
        sourceRef: 'Cap. 13 · Sequenze, Alberi & Grafi',
        sections: [
          {
            heading: 'Task su Grafi, Global Pooling & Perché le CNN Falliscono',
            body: '3 task: <em>node-based</em>, <em>graph-based</em> (richiede <strong>Global Pooling</strong> permutazione-invariante $X(\\cdot)$) ed <em>edge-based</em>. Le CNN richiedono griglie 2D fisse e ordinate; i grafi hanno vicini di taglia variabile e non ordinati $\\implies$ servono aggregazioni invarianti alle permutazioni (GCN, GraphConv, GAT).'
          },
          {
            heading: 'Conflitto Under-reaching vs Over-smoothing & Eterofilia',
            body: 'Pochi layer causano <strong>under-reaching</strong>; troppi layer causano <strong>over-smoothing</strong> (Energia di Dirichlet $E(\\mathbf{h})\\to 0$: filtro passa-basso che appiattisce tutti i nodi) e <strong>over-squashing</strong>. Sui grafi <strong>eterofili</strong> (segnali ad alta frequenza) il MP standard crolla.'
          },
          {
            heading: 'Decoupling (NN4G / GESN) vs Graph Kernels',
            body: '<strong>NN4G</strong> (costruttivo con somme da $j=1\\dots l-1$) e <strong>GraphESN</strong> (reservoir con controllo diretto di $\\|\\hat{\\mathbf{W}}\\|$, 10x+ veloce su $>100\\text{K}$ nodi) disaccoppiano il MP dalla backprop E2E. I <strong>Graph Kernels</strong> invece sono non adattivi, $O(N^2)$ e limitati da <em>Graph Isomorphism</em>.'
          }
        ],
        trapCallout: 'Ricorda i segni dell’Energia di Dirichlet: $E(\\mathbf{h}) \\to 0$ significa OVER-SMOOTHING (tutti i nodi adiacenti collassano sullo stesso stato)!',
        formulaIds: ['u13_nn4g', 'u13_gesn', 'u13_graphconv', 'u13_dirichlet_homophily']
      }
    ]
  };

  function getUnitTheoryCards(unitId) {
    return THEORY_CARDS[unitId] || [];
  }

  function getTheoryCardById(cardId) {
    for (const list of Object.values(THEORY_CARDS)) {
      const found = list.find(c => c.id === cardId);
      if (found) return found;
    }
    return null;
  }

  function renderTheoryBadgeArt(card, color) {
    if (card.artKey === 'prop' && window.DuoMascot && window.DuoMascot.renderUnitProp) {
      // Reuse the unit's main prop SVG inside a clean wrapper
      const raw = window.DuoMascot.renderUnitProp(card.unitId, color);
      const match = raw.match(/<svg[\s\S]*?<\/svg>/);
      if (match) return match[0];
    }
    return renderSecondaryArt(card.artKey, color);
  }

  window.DuoTheory = {
    THEORY_CARDS,
    getUnitTheoryCards,
    getTheoryCardById,
    renderTheoryBadgeArt
  };
})();
