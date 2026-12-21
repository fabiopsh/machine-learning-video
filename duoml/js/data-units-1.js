// DuoML — Curriculum Units 1 to 7 (exact formulas, zero-leak blindLatex & surgical confusables)
window.DUO_UNITS_1 = [
  // =========================================================================
  // UNIT 1 — Fondamenti, bias induttivo, loss e metriche
  // =========================================================================
  {
    id: 1,
    title: 'Fondamenti, Loss e Metriche',
    subtitle: 'Bias induttivo, loss 0–1 vs MSE, overfitting e curva ROC',
    color: '#58CC02',
    colorDark: '#46A302',
    examTags: ['T02 Q4', 'T04 Q2', 'T08 Q1', 'T12 Q1'],
    summaryPoints: [
      'Un learner senza bias induttivo (unbiased) può solo memorizzare TR: su ogni $\\mathbf{x}\\notin TR$ il version space vota in perfetta parità.',
      'La loss 0–1 è discontinua, non convessa e ha derivata nulla quasi ovunque: si minimizza una smooth surrogate loss (MSE, cross-entropy, hinge).',
      'Overfitting: $E_{TR} \\approx 0$ (per $M \\ge l-1$ interpolazione esatta) ma $E_{TS}$ esplode. Aumentare $l$ riduce l’overfitting.',
      'Curva ROC: $\\mathrm{TPR}$ (Recall) vs $\\mathrm{FPR} = 1 - \\mathrm{Specificit\\grave{a}}$ al variare della soglia; punto ideale $(0,1)$, diagonale casuale $AUC=0.5$.'
    ],
    formulas: [
      {
        id: 'u1_loss01',
        name: 'Errore empirico con Loss 0–1',
        examTag: 'T12 Q1',
        latex: 'E_{0/1}(\\mathbf{w}) = \\frac{1}{l}\\sum_{p=1}^{l} L_{0/1}\\big(h_{\\mathbf{w}}(\\mathbf{x}_p), d_p\\big)',
        blindLatex: '\\frac{1}{l}\\sum_{p=1}^{l} \\mathbb{I}\\big(h_{\\mathbf{w}}(\\mathbf{x}_p) \\neq d_p\\big)',
        confusables: [
          '\\frac{1}{l}\\sum_{p=1}^{l} \\big(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)\\big)^2',
          '\\frac{1}{l}\\sum_{p=1}^{l} \\mathbb{I}\\big(h_{\\mathbf{w}}(\\mathbf{x}_p) = d_p\\big)',
          '\\sum_{p=1}^{l} \\big|d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)\\big|'
        ],
        meaning: 'Frazione di esempi classificati male sul training set (loss 0 se corretto, 1 se errato).',
        notationHint: '$l$ = numero di esempi di training; $d_p$ = target reale.',
        tokens: ['E_{0/1}(\\mathbf{w})', '=', '\\frac{1}{l}', '\\sum_{p=1}^{l}', 'L_{0/1}(h_{\\mathbf{w}}(\\mathbf{x}_p), d_p)'],
        distractors: ['\\frac{1}{2}', '(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2'],
        cloze: {
          before: 'E(\\mathbf{w}) = ',
          after: '\\sum_{p=1}^{l} L_{0/1}(h_{\\mathbf{w}}(\\mathbf{x}_p), d_p)',
          answer: '\\frac{1}{l}',
          options: ['\\frac{1}{l}', '\\frac{1}{2}', '\\lambda', '\\frac{1}{n}']
        },
        bug: {
          wrongLatex: 'E_{0/1}(\\mathbf{w}) = \\frac{1}{l}\\sum_{p=1}^{l} (d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2',
          prompt: 'Questa formula è indicata come Loss 0–1, ma un termine è errato. Quale?',
          options: ['(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2', '\\frac{1}{l}', '\\sum_{p=1}^{l}', 'E_{0/1}(\\mathbf{w})'],
          correctIndex: 0,
          explanation: 'Quello è lo scarto quadratico dell’MSE! La loss 0–1 usa l’indicatore discreto $L_{0/1} \\in \\{0,1\\}$.'
        }
      },
      {
        id: 'u1_mse',
        name: 'Mean Squared Error (MSE)',
        examTag: 'T12 Q1',
        latex: 'E(\\mathbf{w}) = \\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)\\big)^2',
        blindLatex: '\\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)\\big)^2',
        confusables: [
          '\\sqrt{\\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)\\big)^2}',
          '\\frac{1}{l}\\sum_{p=1}^{l}\\big|d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)\\big|',
          '\\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p + h_{\\mathbf{w}}(\\mathbf{x}_p)\\big)^2'
        ],
        meaning: 'Media degli scarti quadratici tra target desiderato $d_p$ e predizione $h_{\\mathbf{w}}(\\mathbf{x}_p)$.',
        notationHint: 'Loss liscia e differenziabile, usata come surrogato o per regressione.',
        tokens: ['E(\\mathbf{w})', '=', '\\frac{1}{l}', '\\sum_{p=1}^{l}', '(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2'],
        distractors: ['|d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)|', '+ \\lambda \\|\\mathbf{w}\\|^2'],
        cloze: {
          before: 'E(\\mathbf{w}) = \\frac{1}{l}\\sum_{p=1}^{l}',
          after: '',
          answer: '(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2',
          options: ['(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2', '(d_p + h_{\\mathbf{w}}(\\mathbf{x}_p))^2', 'L_{0/1}(h_{\\mathbf{w}}(\\mathbf{x}_p), d_p)', '|d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)|']
        },
        bug: {
          wrongLatex: 'E(\\mathbf{w}) = \\frac{1}{l}\\sum_{p=1}^{l} (d_p + h_{\\mathbf{w}}(\\mathbf{x}_p))^2',
          prompt: 'Individua l’errore nella formula dell’MSE:',
          options: ['(d_p + h_{\\mathbf{w}}(\\mathbf{x}_p))^2', '\\frac{1}{l}', '\\sum_{p=1}^{l}', 'E(\\mathbf{w})'],
          correctIndex: 0,
          explanation: 'Serve la differenza $(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2$, non la somma!'
        }
      },
      {
        id: 'u1_precision',
        name: 'Precision (Classificazione binaria)',
        examTag: 'T08 Q1',
        latex: '\\mathrm{Precision} = \\frac{TP}{TP + FP}',
        blindLatex: '\\frac{TP}{TP + FP}',
        confusables: [
          '\\frac{TP}{TP + FN}',
          '\\frac{FP}{FP + TN}',
          '\\frac{TN}{TN + FP}'
        ],
        meaning: 'Quota dei predetti positivi che sono realmente positivi.',
        notationHint: 'Denominatore: tutti i predetti positivi ($TP + FP$).',
        tokens: ['TP', '\\div', '(', 'TP', '+', 'FP', ')'],
        distractors: ['FN', 'TN'],
        cloze: {
          before: '\\frac{TP}{',
          after: '}',
          answer: 'TP + FP',
          options: ['TP + FP', 'TP + FN', 'FP + TN', 'TP + TN']
        },
        bug: {
          wrongLatex: '\\frac{TP}{TP + FN}',
          prompt: 'Questa formula viene presentata come Precision, ma è sbagliata. Qual è il pezzo errato?',
          options: ['TP + FN', 'TP', '\\text{Il numeratore deve essere } FP', '\\text{Manca } + TN'],
          correctIndex: 0,
          explanation: '$\\frac{TP}{TP+FN}$ è la Recall (TPR)! La Precision ha $TP + FP$ al denominatore.'
        }
      },
      {
        id: 'u1_recall',
        name: 'Recall / Sensitivity (TPR)',
        examTag: 'T08 Q1',
        latex: '\\mathrm{Recall\\;(TPR)} = \\frac{TP}{TP + FN}',
        blindLatex: '\\frac{TP}{TP + FN}',
        confusables: [
          '\\frac{TP}{TP + FP}',
          '\\frac{FN}{TP + FN}',
          '\\frac{FP}{FP + TN}'
        ],
        meaning: 'Frazione dei positivi reali correttamente individuati dal classificatore.',
        notationHint: 'Asse verticale della curva ROC.',
        tokens: ['TP', '\\div', '(', 'TP', '+', 'FN', ')'],
        distractors: ['FP', 'TN'],
        cloze: {
          before: '\\frac{TP}{',
          after: '}',
          answer: 'TP + FN',
          options: ['TP + FN', 'TP + FP', 'FP + TN', 'TP + TN + FP + FN']
        },
        bug: {
          wrongLatex: '\\frac{TP}{TP + FP}',
          prompt: 'Questa formula viene presentata come Recall (TPR): qual è la parte sbagliata?',
          options: ['TP + FP', 'TP', '\\text{Serve } FP \\text{ al numeratore}', '\\text{Serve } - FN'],
          correctIndex: 0,
          explanation: 'Al denominatore della Recall vanno tutti i reali positivi: $TP + FN$.'
        }
      },
      {
        id: 'u1_fpr',
        name: 'False Positive Rate (FPR)',
        examTag: 'T08 Q1',
        latex: '\\mathrm{FPR} = \\frac{FP}{FP + TN} = 1 - \\mathrm{Specificit\\grave{a}}',
        blindLatex: '\\frac{FP}{FP + TN}',
        confusables: [
          '\\frac{FP}{TP + FP}',
          '\\frac{FN}{TP + FN}',
          '\\frac{TN}{FP + TN}'
        ],
        meaning: 'Frazione di negativi reali classificati erroneamente come positivi (asse X della ROC).',
        notationHint: 'Equivale a $1 - \\mathrm{Specificit\\grave{a}}$ (dove Specificità $= \\frac{TN}{FP+TN}$).',
        tokens: ['FP', '\\div', '(', 'FP', '+', 'TN', ')'],
        distractors: ['TP', 'FN'],
        cloze: {
          before: '\\frac{FP}{',
          after: '} = 1 - \\mathrm{Specificit\\grave{a}}',
          answer: 'FP + TN',
          options: ['FP + TN', 'TP + FP', 'TP + FN', 'TP + TN']
        },
        bug: {
          wrongLatex: '\\frac{FP}{TP + FP}',
          prompt: 'Quale termine rende errata questa espressione del False Positive Rate (FPR)?',
          options: ['TP + FP', 'FP', '\\text{Serve } TN \\text{ al numeratore}', '\\text{Serve } - TN'],
          correctIndex: 0,
          explanation: 'Il denominatore dell’FPR è il totale dei negativi reali: $FP + TN$.'
        }
      }
    ],
    symbols: [
      { left: '$VS_{H,TR}$', right: 'Version space: ipotesi consistenti con TR' },
      { left: '$2^{2^n - l}$', right: 'Ipotesi booleane consistenti dopo $l$ esempi' },
      { left: '$\\sqrt{\\frac{1}{l}\\sum (d_p - h(\\mathbf{x}_p))^2}$', right: 'Root-Mean-Square error ($E_{RMS}$)' },
      { left: '$\\mathrm{TPR}$ vs $\\mathrm{FPR}$', right: 'Assi Y e X della curva ROC' },
      { left: 'Punto $(0, 1)$ ROC', right: 'Classificatore ideale ($AUC = 1$)' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T02 Q4',
        statement: 'Un unbiased learner (il cui spazio H contiene tutte le funzioni possibili) è il learner migliore perché non fa alcuna assunzione a priori.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Apprendere da dati finiti è mal posto: senza bias induttivo il version space vota in parità su ogni nuovo esempio e non può generalizzare.',
          'Perché un unbiased learner richiede sempre una funzione di attivazione ReLU.',
          'Perché lo spazio H di tutte le funzioni non riesce a interpolare il training set.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T02 Q4). Senza bias induttivo (language bias o search bias) il learner è una semplice lookup table su TR.'
      },
      {
        type: 'mcq',
        examTag: 'T12 Q1',
        prompt: 'Perché in pratica non si minimizza direttamente la loss 0–1 con la discesa del gradiente?',
        options: [
          'È costante a tratti e discontinua: derivata nulla quasi ovunque, non definita sul confine e non convessa (NP-hard).',
          'Perché la loss 0–1 vale solo per la regressione continua e non per la classificazione.',
          'Perché il suo gradiente esplode esponenzialmente verso infinito su ogni esempio corretto.',
          'Perché richiede di conoscere la distribuzione congiunta $P(\\mathbf{x}, d)$.'
        ],
        correctIndex: 0,
        explanation: 'La loss 0–1 non fornisce direzione di discesa: la si sostituisce con una smooth surrogate loss (MSE, cross-entropy, hinge).'
      },
      {
        type: 'mcq',
        examTag: 'T08 Q1',
        prompt: 'Su un dataset con 99% negativi e 1% positivi, un classificatore banale che predice sempre Negativo ha:',
        options: [
          'Accuracy = 99%, ma Recall = 0% (fallisce completamente sulla classe minoritaria).',
          'Accuracy = 50% e Precision = 99%.',
          'AUC = 1.0 perché indovina quasi tutti gli esempi.',
          'Recall = 99% e FPR = 99%.'
        ],
        correctIndex: 0,
        explanation: 'Su classi sbilanciate (o errori a costo asimmetrico) l’Accuracy da sola inganna: servono Precision, Recall e curva ROC.'
      },
      {
        type: 'mcq',
        examTag: 'T04 Q2',
        prompt: 'Nel fitting polinomiale di grado $M$ su $l=10$ dati rumorosi, cosa accade quando $M=9$ e aumentiamo $l$ da $10$ a $100$?',
        options: [
          'Il polinomio è molto più vincolato dai dati e l’overfitting si riduce drasticamente.',
          'L’overfitting peggiora perché ci sono più punti rumorosi da interpolare.',
          'L’errore di training resta identicamente zero perché $M=9$ interpola sempre tutto.',
          'Il modello passa automaticamente in underfitting.'
        ],
        correctIndex: 0,
        explanation: 'Con $M=9$ su $l=10$ si ha interpolazione esatta ($M \\ge l-1$) ed overfitting estremo; aumentando $l$ a $100$ l’overfitting crolla.'
      }
    ]
  },

  // =========================================================================
  // UNIT 2 — Modelli lineari, regolarizzazione L2/L1 e limiti lineari
  // =========================================================================
  {
    id: 2,
    title: 'Modelli Lineari e Regolarizzazione',
    subtitle: 'Equazioni normali, Ridge L2, Lasso L1, iperpiano e XOR',
    color: '#1CB0F6',
    colorDark: '#1899D6',
    examTags: ['T01 Q1', 'T03 Q1', 'T05 Q1', 'T11 Q1', 'T12 Q3'],
    summaryPoints: [
      'Equazioni normali: $\\mathbf{w} = (X^T X)^{-1} X^T \\mathbf{d} = X^+ \\mathbf{d}$. Fallisce con feature collineari, $l < n+1$ o $n$ enorme ($O(n^3)$). Rimedi: SVD, Ridge, GD.',
      'Ridge ($L_2$): aggiunge $+\\lambda\\|\\mathbf{w}\\|_2^2$, rende $X^T X + \\lambda I$ strettamente definita positiva (sempre invertibile). Regola iterativa = Weight Decay.',
      'Lasso ($L_1$) usa vincolo a rombo con spigoli sugli assi $\\implies$ sparsità esatta ($w_j=0$); Ridge ($L_2$) usa un cerchio liscio $\\implies$ restringe tutti i pesi senza azzerarli.',
      'Iperpiano $\\mathbf{w}^T\\mathbf{x}+w_0=0$: $\\mathbf{w}$ è ortogonale e punta a $+1$; distanza con segno $r = (\\mathbf{w}^T\\mathbf{x}+w_0)/\\|\\mathbf{w}\\|$.',
      'XOR non linearmente separabile: si risolve mappando con basis functions $\\Phi(x_1,x_2)=(x_1,x_2,x_1 x_2)$ o un MLP a 1 strato nascosto.'
    ],
    formulas: [
      {
        id: 'u2_normal_eq',
        name: 'Equazioni Normali (Forma chiusa LMS)',
        examTag: 'T01 Q1',
        latex: '\\mathbf{w} = (X^T X)^{-1} X^T \\mathbf{d} = X^+ \\mathbf{d}',
        blindLatex: '\\mathbf{w} = (X^T X)^{-1} X^T \\mathbf{d}',
        confusables: [
          '\\mathbf{w} = (X X^T)^{-1} X^T \\mathbf{d}',
          '\\mathbf{w} = (X^T X + \\lambda I)^{-1} X^T \\mathbf{d}',
          '\\mathbf{w} = (X^T X)^{-1} X \\mathbf{d}'
        ],
        meaning: 'Soluzione esatta ai minimi quadrati tramite pseudoinversa di Moore–Penrose.',
        notationHint: 'Nei testi d’esame il vettore target può essere $\\mathbf{d}$ oppure $\\mathbf{y}$.',
        tokens: ['\\mathbf{w}', '=', '(X^T X)^{-1}', 'X^T', '\\mathbf{d}'],
        distractors: ['(X X^T)^{-1}', '+ \\lambda I'],
        cloze: {
          before: '\\mathbf{w} = ',
          after: ' X^T \\mathbf{d}',
          answer: '(X^T X)^{-1}',
          options: ['(X^T X)^{-1}', '(X X^T)^{-1}', '(X^T X)', '(X^T + X)^{-1}']
        },
        bug: {
          wrongLatex: '\\mathbf{w} = (X X^T)^{-1} X^T \\mathbf{d}',
          prompt: 'Individua il fattore sbagliato nelle equazioni normali:',
          options: ['(X X^T)^{-1}', 'X^T', '\\mathbf{d}', '\\mathbf{w}'],
          correctIndex: 0,
          explanation: 'La matrice di disegno è $X \\in \\mathbb{R}^{l\\times(n+1)}$: si inverte $(X^T X)^{-1}$, non $(X X^T)^{-1}$!'
        }
      },
      {
        id: 'u2_ridge_loss',
        name: 'Funzione obiettivo Ridge Regression (L2)',
        examTag: 'T03 Q1',
        latex: 'E_{\\mathrm{reg}}(\\mathbf{w}) = \\|\\mathbf{d} - X\\mathbf{w}\\|^2 + \\lambda \\|\\mathbf{w}\\|_2^2',
        blindLatex: '\\|\\mathbf{d} - X\\mathbf{w}\\|^2 + \\lambda \\sum_{j=1}^{n} w_j^2',
        confusables: [
          '\\|\\mathbf{d} - X\\mathbf{w}\\|^2 + \\lambda \\sum_{j=1}^{n} |w_j|',
          '\\|\\mathbf{d} - X\\mathbf{w}\\|^2 - \\lambda \\sum_{j=1}^{n} w_j^2',
          '\\|\\mathbf{d} - X\\mathbf{w}\\|^2 + \\frac{1}{\\lambda} \\sum_{j=1}^{n} w_j'
        ],
        meaning: 'Somma dei residui quadratici più penalità di Tikhonov sulla norma $L_2$ al quadrato.',
        notationHint: 'Di norma il bias $w_0$ è escluso dalla penalità.',
        tokens: ['E(\\mathbf{w})', '=', '\\|\\mathbf{d} - X\\mathbf{w}\\|^2', '+', '\\lambda \\|\\mathbf{w}\\|_2^2'],
        distractors: ['-', '\\lambda \\|\\mathbf{w}\\|_1'],
        cloze: {
          before: 'E(\\mathbf{w}) = \\|\\mathbf{d} - X\\mathbf{w}\\|^2 + ',
          after: '',
          answer: '\\lambda \\|\\mathbf{w}\\|_2^2',
          options: ['\\lambda \\|\\mathbf{w}\\|_2^2', '\\lambda \\|\\mathbf{w}\\|_1', '-\\lambda \\|\\mathbf{w}\\|_2^2', '\\frac{1}{\\lambda}\\|\\mathbf{w}\\|_2^2']
        },
        bug: {
          wrongLatex: 'E(\\mathbf{w}) = \\|\\mathbf{d} - X\\mathbf{w}\\|^2 - \\lambda \\|\\mathbf{w}\\|_2^2',
          prompt: 'Quale errore distrugge questa loss di Ridge Regression?',
          options: ['- \\lambda \\|\\mathbf{w}\\|_2^2', '\\|\\mathbf{d} - X\\mathbf{w}\\|^2', 'E(\\mathbf{w})', '='],
          correctIndex: 0,
          explanation: 'La penalità va SOMMATA ($+\\lambda\\|\\mathbf{w}\\|_2^2$): con il segno meno si premiano pesi infiniti!'
        }
      },
      {
        id: 'u2_ridge_closed',
        name: 'Soluzione chiusa Ridge Regression',
        examTag: 'T03 Q1',
        latex: '\\mathbf{w} = (X^T X + \\lambda I)^{-1} X^T \\mathbf{d}',
        blindLatex: '\\mathbf{w} = (X^T X + \\lambda I)^{-1} X^T \\mathbf{d}',
        confusables: [
          '\\mathbf{w} = (X^T X - \\lambda I)^{-1} X^T \\mathbf{d}',
          '\\mathbf{w} = (X X^T + \\lambda I)^{-1} X^T \\mathbf{d}',
          '\\mathbf{w} = (X^T X)^{-1} (X^T \\mathbf{d} + \\lambda I)'
        ],
        meaning: 'Forma chiusa regolarizzata: $X^T X + \\lambda I$ è strettamente definita positiva per ogni $\\lambda>0$.',
        notationHint: 'Risolve collinearità e mal condizionamento ($l < n+1$).',
        tokens: ['\\mathbf{w}', '=', '(X^T X', '+ \\lambda I)^{-1}', 'X^T \\mathbf{d}'],
        distractors: ['- \\lambda I)^{-1}', '+ \\lambda \\mathbf{w}'],
        cloze: {
          before: '\\mathbf{w} = (X^T X + ',
          after: ')^{-1} X^T \\mathbf{d}',
          answer: '\\lambda I',
          options: ['\\lambda I', '\\lambda^2', '\\lambda \\mathbf{w}', 'I / \\lambda']
        },
        bug: {
          wrongLatex: '\\mathbf{w} = (X^T X - \\lambda I)^{-1} X^T \\mathbf{d}',
          prompt: 'Trova l’errore nella soluzione chiusa della Ridge Regression:',
          options: ['- \\lambda I', 'X^T X', 'X^T \\mathbf{d}', '^{-1}'],
          correctIndex: 0,
          explanation: 'Serve $+\\lambda I$ per spostare tutti gli autovalori verso il positivo e garantire l’invertibilità.'
        }
      },
      {
        id: 'u2_lasso',
        name: 'Loss Lasso (Regolarizzazione L1)',
        examTag: 'T12 Q3',
        latex: 'E_{L_1}(\\mathbf{w}) = E_{\\mathrm{data}}(\\mathbf{w}) + \\lambda \\sum_{j=1}^{n} |w_j|',
        blindLatex: 'E_{\\mathrm{data}}(\\mathbf{w}) + \\lambda \\sum_{j=1}^{n} |w_j|',
        confusables: [
          'E_{\\mathrm{data}}(\\mathbf{w}) + \\lambda \\sum_{j=1}^{n} w_j^2',
          'E_{\\mathrm{data}}(\\mathbf{w}) - \\lambda \\sum_{j=1}^{n} |w_j|',
          'E_{\\mathrm{data}}(\\mathbf{w}) + \\lambda \\sum_{j=1}^{n} w_j'
        ],
        meaning: 'Penalità sulla somma dei valori assoluti dei pesi: induce sparsità esatta ($w_j = 0$).',
        notationHint: 'Vincolo geometrico 2D: rombo $|w_1| + |w_2| \\le t$ con spigoli sugli assi.',
        tokens: ['E(\\mathbf{w})', '=', 'E_{\\mathrm{data}}(\\mathbf{w})', '+', '\\lambda \\sum_{j=1}^{n} |w_j|'],
        distractors: ['\\lambda \\sum_{j=1}^{n} w_j^2', '- \\lambda \\sum w_j'],
        cloze: {
          before: 'E(\\mathbf{w}) = E_{\\mathrm{data}}(\\mathbf{w}) + \\lambda \\sum_{j=1}^{n} ',
          after: '',
          answer: '|w_j|',
          options: ['|w_j|', 'w_j^2', 'w_j', '1/|w_j|']
        },
        bug: {
          wrongLatex: 'E(\\mathbf{w}) = E_{\\mathrm{data}}(\\mathbf{w}) + \\lambda \\sum_{j=1}^{n} w_j^2',
          prompt: 'Questa è etichettata come Lasso ($L_1$). Qual è l’errore?',
          options: ['w_j^2', '\\lambda', 'E_{\\mathrm{data}}(\\mathbf{w})', '\\sum_{j=1}^{n}'],
          correctIndex: 0,
          explanation: '$\\sum w_j^2$ è la penalità $L_2$ (Ridge)! Lasso usa la norma $L_1$: $\\sum |w_j|$.'
        }
      },
      {
        id: 'u2_dist_hyperplane',
        name: 'Distanza con segno dall’iperpiano',
        examTag: 'T05 Q1',
        latex: 'r = \\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{\\|\\mathbf{w}\\|} = \\frac{g(\\mathbf{x})}{\\|\\mathbf{w}\\|}',
        blindLatex: '\\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{\\|\\mathbf{w}\\|}',
        confusables: [
          '\\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{\\|\\mathbf{w}\\|^2}',
          '\\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{\\|\\mathbf{x}\\|}',
          '-\\frac{w_0}{\\|\\mathbf{w}\\|}'
        ],
        meaning: 'Distanza geometrica con segno del punto $\\mathbf{x}$ dall’iperpiano $\\mathbf{w}^T\\mathbf{x}+w_0=0$.',
        notationHint: 'Distanza dell’iperpiano dall’origine: $-w_0/\\|\\mathbf{w}\\|$.',
        tokens: ['r', '=', '\\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{\\|\\mathbf{w}\\|}'],
        distractors: ['\\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{\\|\\mathbf{w}\\|^2}', '\\frac{\\mathbf{w}^T \\mathbf{x}}{\\|\\mathbf{x}\\|}'],
        cloze: {
          before: 'r = \\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{',
          after: '}',
          answer: '\\|\\mathbf{w}\\|',
          options: ['\\|\\mathbf{w}\\|', '\\|\\mathbf{w}\\|^2', '\\|\\mathbf{x}\\|', '|w_0|']
        },
        bug: {
          wrongLatex: 'r = \\frac{\\mathbf{w}^T \\mathbf{x} + w_0}{\\|\\mathbf{w}\\|^2}',
          prompt: 'Quale pezzo è sbagliato nella distanza con segno dall’iperpiano?',
          options: ['\\|\\mathbf{w}\\|^2', '\\mathbf{w}^T \\mathbf{x}', '+ w_0', 'r ='],
          correctIndex: 0,
          explanation: 'Al denominatore c’è la norma $\\|\\mathbf{w}\\|$ (senza quadrato!), perché si proietta lungo il versore $\\mathbf{w}/\\|\\mathbf{w}\\|$.'
        }
      }
    ],
    symbols: [
      { left: '$X^+$', right: 'Pseudoinversa $(X^T X)^{-1}X^T$' },
      { left: '$\\mathbf{w}$ (iperpiano)', right: 'Vettore normale, punta verso classe $+1$' },
      { left: '$-w_0/\\|\\mathbf{w}\\|$', right: 'Posizione con segno dell’iperpiano dall’origine' },
      { left: '$|w_1| + |w_2| \\le t$', right: 'Rombo $L_1$: spigoli sugli assi $\\implies$ sparsità' },
      { left: '$w_1^2 + w_2^2 \\le t$', right: 'Cerchio $L_2$: shrinkage liscio senza zeri esatti' }
    ],
    traps: [
      {
        type: 'mcq',
        examTag: 'T01 Q1',
        prompt: 'Quando l’inversione diretta $(X^T X)^{-1}$ delle equazioni normali NON può essere applicata?',
        options: [
          'Feature collineari (dipendenti), pochi esempi ($l < n+1$), o $n$ molto grande (costo $O(n^3)$).',
          'Quando il numero di esempi $l$ è molto più grande del numero di feature $n$.',
          'Quando i target $d_p$ sono numeri reali continui.',
          'Ogni volta che si include il termine di bias $w_0$.'
        ],
        correctIndex: 0,
        explanation: 'Con collinearità o $l\\lt n+1$ la matrice $X^T X$ è singolare; rimedi: SVD, Ridge ($+\\lambda I$) o discesa del gradiente.'
      },
      {
        type: 'mcq',
        examTag: 'T12 Q3',
        prompt: 'Geometricamente in 2D, perché Lasso ($L_1$) produce pesi esattamente nulli mentre Ridge ($L_2$) no?',
        options: [
          'La regione $L_1$ è un rombo con spigoli vivi sugli assi coordinati, spesso colpiti per primi dalle ellissi di errore.',
          'La regione $L_1$ è una circonferenza di raggio nullo.',
          'Le curve di livello dell’MSE sono quadrate nel caso Lasso e circolari in Ridge.',
          'Perché $L_1$ non dipende dall’iperparametro $\\lambda$.'
        ],
        correctIndex: 0,
        explanation: 'Le ellissi dell’errore quadratico tendono a toccare i vertici del rombo $|w_1|+|w_2|\\le t$ che giacciono sugli assi ($w_j=0$).'
      },
      {
        type: 'mcq',
        examTag: 'T11 Q1',
        prompt: 'Quale mappa di funzioni di base $\\Phi(x_1, x_2)$ rende lo XOR linearmente separabile?',
        options: [
          '$\\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$ con il piano separatore $x_1 + x_2 - 2 x_1 x_2 = 0.5$.',
          '$\\Phi(x_1, x_2) = (2x_1, 2x_2)$ perché raddoppia le distanze.',
          '$\\Phi(x_1, x_2) = (x_1 + x_2, x_1 - x_2)$ perché ruota il piano di $45^\\circ$.',
          'Nessuna: lo XOR non è separabile in alcuno spazio.'
        ],
        correctIndex: 0,
        explanation: 'Serve una trasformazione NON lineare (come il prodotto $x_1 x_2$ o due neuroni nascosti AND e OR in un MLP).'
      }
    ]
  },

  // =========================================================================
  // UNIT 3 — K-Nearest Neighbors
  // =========================================================================
  {
    id: 3,
    title: 'K-Nearest Neighbors',
    subtitle: 'Lazy learning, Voronoi 1-NN, regole pesate e curse of dimensionality',
    color: '#CE82FF',
    colorDark: '#A560E8',
    examTags: ['T07 Q1', 'T07 Q4'],
    summaryPoints: [
      'K-NN è lazy (instance-based): memorizza $TR$ e costruisce una stima locale solo alla query $\\mathbf{x}_q$.',
      '1-NN partiziona lo spazio con la tassellazione di Voronoi (errore 0 su TR, confine frastagliato sensibile al rumore).',
      'Parametri effettivi $\\approx l/K$: $K$ piccolo $\\implies$ overfitting (basso bias, alta varianza); $K$ grande $\\implies$ underfitting (alto bias, bassa varianza).',
      'Curse of dimensionality: per catturare frazione $r$ dei dati nel cubo unitario di $\\mathbb{R}^n$ serve lato $s = r^{1/n}$ (es. $0.1^{1/10} \\approx 80\\%$ per asse!).'
    ],
    formulas: [
      {
        id: 'u3_knn_class',
        name: 'Regola K-NN Classificazione (Voto di maggioranza)',
        examTag: 'T07 Q1',
        latex: '\\hat{f}(\\mathbf{x}_q) = \\arg\\max_{v \\in V} \\sum_{i \\in N_K(\\mathbf{x}_q)} \\delta(v, d_i)',
        blindLatex: '\\arg\\max_{v \\in V} \\sum_{i \\in N_K(\\mathbf{x}_q)} \\delta(v, d_i)',
        confusables: [
          '\\arg\\min_{v \\in V} \\sum_{i \\in N_K(\\mathbf{x}_q)} \\delta(v, d_i)',
          '\\frac{1}{K} \\sum_{i \\in N_K(\\mathbf{x}_q)} d_i',
          '\\arg\\max_{v \\in V} \\sum_{i \\in N_K(\\mathbf{x}_q)} w_i\\,\\delta(v, d_i)'
        ],
        meaning: 'Assegna alla query $\\mathbf{x}_q$ la classe più frequente tra i $K$ vicini più prossimi.',
        notationHint: '$\\delta(v, d_i) = 1$ se $d_i = v$, $0$ altrimenti; $d_i$ può essere scritto $f(\\mathbf{x}_i)$.',
        tokens: ['\\hat{f}(\\mathbf{x}_q)', '=', '\\arg\\max_{v \\in V}', '\\sum_{i \\in N_K(\\mathbf{x}_q)}', '\\delta(v, d_i)'],
        distractors: ['\\frac{1}{K}', '\\arg\\min_{v \\in V}'],
        cloze: {
          before: '\\hat{f}(\\mathbf{x}_q) = ',
          after: '\\sum_{i \\in N_K(\\mathbf{x}_q)} \\delta(v, d_i)',
          answer: '\\arg\\max_{v \\in V}',
          options: ['\\arg\\max_{v \\in V}', '\\arg\\min_{v \\in V}', '\\frac{1}{K}', '\\max_{i}']
        },
        bug: {
          wrongLatex: '\\hat{f}(\\mathbf{x}_q) = \\arg\\min_{v \\in V} \\sum_{i \\in N_K(\\mathbf{x}_q)} \\delta(v, d_i)',
          prompt: 'Individua l’errore nella regola K-NN di classificazione:',
          options: ['\\arg\\min_{v \\in V}', '\\delta(v, d_i)', 'N_K(\\mathbf{x}_q)', '\\hat{f}(\\mathbf{x}_q)'],
          correctIndex: 0,
          explanation: 'Si sceglie la classe con PIÙ voti: serve $\\arg\\max_{v \\in V}$, non $\\arg\\min$!'
        }
      },
      {
        id: 'u3_knn_reg',
        name: 'Regola K-NN Regressione (Media locale)',
        examTag: 'T07 Q1',
        latex: '\\hat{f}(\\mathbf{x}_q) = \\frac{1}{K}\\sum_{i \\in N_K(\\mathbf{x}_q)} d_i',
        blindLatex: '\\frac{1}{K}\\sum_{i \\in N_K(\\mathbf{x}_q)} d_i',
        confusables: [
          '\\frac{1}{l}\\sum_{i \\in N_K(\\mathbf{x}_q)} d_i',
          '\\frac{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i d_i}{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i}',
          '\\arg\\max_{v \\in V}\\sum_{i \\in N_K(\\mathbf{x}_q)} \\delta(v, d_i)'
        ],
        meaning: 'Media aritmetica dei target numerici dei $K$ vicini più prossimi a $\\mathbf{x}_q$.',
        notationHint: 'Per $K=l$ predice sempre la media globale del training set.',
        tokens: ['\\hat{f}(\\mathbf{x}_q)', '=', '\\frac{1}{K}', '\\sum_{i \\in N_K(\\mathbf{x}_q)}', 'd_i'],
        distractors: ['\\frac{1}{l}', '\\delta(v, d_i)'],
        cloze: {
          before: '\\hat{f}(\\mathbf{x}_q) = ',
          after: '\\sum_{i \\in N_K(\\mathbf{x}_q)} d_i',
          answer: '\\frac{1}{K}',
          options: ['\\frac{1}{K}', '\\frac{1}{l}', 'K', '\\frac{1}{n}']
        },
        bug: {
          wrongLatex: '\\hat{f}(\\mathbf{x}_q) = \\frac{1}{l}\\sum_{i \\in N_K(\\mathbf{x}_q)} d_i',
          prompt: 'Quale fattore è sbagliato nella media K-NN di regressione?',
          options: ['\\frac{1}{l}', '\\sum_{i \\in N_K(\\mathbf{x}_q)}', 'd_i', '\\hat{f}(\\mathbf{x}_q)'],
          correctIndex: 0,
          explanation: 'Stai sommando solo sui $K$ vicini in $N_K(\\mathbf{x}_q)$: devi dividere per $K$, non per $l$!'
        }
      },
      {
        id: 'u3_knn_weighted',
        name: 'K-NN Pesato con la distanza (Regressione)',
        examTag: 'T07 Q1',
        latex: '\\hat{f}(\\mathbf{x}_q) = \\frac{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i d_i}{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i}, \\quad w_i = \\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}',
        blindLatex: '\\frac{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i d_i}{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i}, \\quad w_i = \\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}',
        confusables: [
          '\\frac{1}{K}\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i d_i, \\quad w_i = \\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}',
          '\\frac{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i d_i}{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i}, \\quad w_i = \\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2',
          '\\frac{\\sum_{i \\in N_K(\\mathbf{x}_q)} w_i d_i}{\\sum_{i \\in N_K(\\mathbf{x}_q)} d_i}, \\quad w_i = \\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}'
        ],
        meaning: 'Media pesata che dà peso maggiore ai vicini più prossimi tramite l’inverso del quadrato della distanza.',
        notationHint: 'Se $\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)=0$, si restituisce direttamente $d_i$.',
        tokens: ['w_i', '=', '\\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}'],
        distractors: ['\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2', '\\frac{1}{K}'],
        cloze: {
          before: '\\hat{f}(\\mathbf{x}_q) = \\frac{\\sum w_i d_i}{',
          after: '}, \\quad w_i = \\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}',
          answer: '\\sum w_i',
          options: ['\\sum w_i', 'K', 'l', '\\sum d_i']
        },
        bug: {
          wrongLatex: 'w_i = \\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2',
          prompt: 'Cosa non funziona in questo peso per il K-NN distance-weighted?',
          options: ['Manca l’inverso: deve essere $1 / \\mathrm{dist}^2$', 'Manca il segno meno davanti', 'Deve usare $\\sum d_i$', 'Nulla, è corretta'],
          correctIndex: 0,
          explanation: 'I punti più VICINI devono pesare di PIÙ: quindi $w_i = 1 / \\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2$.'
        }
      },
      {
        id: 'u3_curse_side',
        name: 'Lato del sottocubo (Curse of Dimensionality)',
        examTag: 'T07 Q1',
        latex: 's = r^{1/n}',
        blindLatex: 's = r^{1/n}',
        confusables: [
          's = r^n',
          's = n^{1/r}',
          's = \\frac{r}{n}'
        ],
        meaning: 'Lato necessario in $\\mathbb{R}^n$ per racchiudere una frazione $r$ di dati uniformi nel cubo unitario.',
        notationHint: 'Con $r=0.10$ e $n=10$: $s = 0.1^{1/10} \\approx 0.80$ (80% di ogni asse!).',
        tokens: ['s', '=', 'r^{1/n}'],
        distractors: ['r^n', 'n^{1/r}'],
        cloze: {
          before: 's = ',
          after: '\\quad (\\text{volume } s^n = r)',
          answer: 'r^{1/n}',
          options: ['r^{1/n}', 'r^n', 'r / n', 'n / r']
        },
        bug: {
          wrongLatex: 's = r^n',
          prompt: 'Per racchiudere una frazione $r$ di volume nel cubo unitario $n$-dimensionale, cosa è sbagliato qui?',
          options: ['r^n', 's', '=', 'Nulla'],
          correctIndex: 0,
          explanation: 'Il volume è $s^n = r$, quindi il lato è la radice $n$-esima $s = r^{1/n}$ (cresce verso 1 con $n$!).'
        }
      }
    ],
    symbols: [
      { left: 'Apprendimento Lazy', right: 'Memorizza $TR$, calcola solo alla query $\\mathbf{x}_q$' },
      { left: 'Tassellazione di Voronoi', right: 'Celle poligonali convesse del 1-NN' },
      { left: '$l / K$', right: 'Numero di parametri effettivi del K-NN' },
      { left: '$K = 1$', right: 'Errore 0 su TR, alta varianza, rischio overfitting' },
      { left: '$K = l$', right: 'Modello costante (media/classe maggioritaria)' }
    ],
    traps: [
      {
        type: 'mcq',
        examTag: 'T07 Q1',
        prompt: 'Quale affermazione sul 1-NN e la tassellazione di Voronoi è CORRETTA?',
        options: [
          'Ha errore 0 su TR e confine di decisione lineare a tratti formato dai lati tra celle di classi diverse.',
          'Ha sempre errore di test zero perché usa la distanza euclidea.',
          'Costruisce un unico iperpiano globale che separa tutto lo spazio.',
          'È immune al rumore sulle etichette perché memorizza tutti gli esempi.'
        ],
        correctIndex: 0,
        explanation: 'Ogni esempio di training è il vicino più prossimo di se stesso (errore 0 su TR), ma il 1-NN è sensibilissimo al rumore.'
      },
      {
        type: 'mcq',
        examTag: 'T07 Q1',
        prompt: 'Perché le feature irrilevanti danneggiano gravemente il K-NN in alta dimensione?',
        options: [
          'Dominano la somma nella distanza euclidea, facendo risultare "vicini" punti scollegati rispetto al target.',
          'Impediscono di calcolare la media dei $K$ vicini.',
          'Riducono la varianza del modello a zero.',
          'Rendono il training set non memorizzabile in forma lazy.'
        ],
        correctIndex: 0,
        explanation: 'Tutte le coordinate pesano allo stesso modo nella distanza euclidea standard: 18 feature inutili soffocano 2 feature informative.'
      }
    ]
  },

  // =========================================================================
  // UNIT 4 — Statistical Learning Theory e VC-Dimension
  // =========================================================================
  {
    id: 4,
    title: 'SLT e VC-Dimension',
    subtitle: 'Rischio vero vs empirico, shattering, bound di Vapnik e SRM',
    color: '#FF9600',
    colorDark: '#E07B00',
    examTags: ['T01 Q4', 'T02 Q2', 'T06 Q1', 'T09 Q3'],
    summaryPoints: [
      'Rischio atteso $R(h) = \\int L(d,h(\\mathbf{x}))\\,dP(\\mathbf{x},d)$ ignoto; rischio empirico $R_{\\mathrm{emp}}(h)=\\frac{1}{l}\\sum L(d_p,h(\\mathbf{x}_p))$. ERM da sola va in overfitting se $VC$ è alta.',
      'Shattering: $H$ realizza tutte le $2^m$ dicotomie su $m$ punti. Per iperpiani in $\\mathbb{R}^n$: $VC(H) = n + 1$ ($3$ in $\\mathbb{R}^2$).',
      'VC-dimension NON coincide sempre con il numero di parametri: $h_\\alpha(x) = \\mathrm{sign}(\\sin(\\alpha x))$ ha $1$ parametro e $VC = \\infty$!',
      'SRM: minimizza $R_{\\mathrm{emp}}[h] + \\varepsilon(VC, N, \\delta)$. Due modi pratici: (1) fissa capacità, minimizza $R_{\\mathrm{emp}}$ (NN); (2) fissa $R_{\\mathrm{emp}}$, minimizza $VC$ (SVM).'
    ],
    formulas: [
      {
        id: 'u4_expected_risk',
        name: 'Rischio Atteso (True Risk)',
        examTag: 'T02 Q2',
        latex: 'R(h) = \\mathbb{E}[L(d, h(\\mathbf{x}))] = \\int L\\big(d, h(\\mathbf{x})\\big)\\, dP(\\mathbf{x}, d)',
        blindLatex: '\\int L\\big(d, h(\\mathbf{x})\\big)\\, dP(\\mathbf{x}, d)',
        confusables: [
          '\\frac{1}{l}\\sum_{p=1}^{l} L\\big(d_p, h(\\mathbf{x}_p)\\big)',
          '\\int L\\big(d, h(\\mathbf{x})\\big)\\, d\\mathbf{x}',
          '\\frac{1}{l}\\int L\\big(d, h(\\mathbf{x})\\big)\\, dP(\\mathbf{x})'
        ],
        meaning: 'Errore medio dell’ipotesi $h$ sull’intera distribuzione sconosciuta $P(\\mathbf{x}, d)$.',
        notationHint: 'Non calcolabile direttamente perché $P(\\mathbf{x},d)$ è ignota.',
        tokens: ['R(h)', '=', '\\int', 'L(d, h(\\mathbf{x}))', 'dP(\\mathbf{x}, d)'],
        distractors: ['\\frac{1}{l}\\sum_{p=1}^{l}', '+ \\varepsilon(VC, N, \\delta)'],
        cloze: {
          before: 'R(h) = \\int L(d, h(\\mathbf{x}))\\,',
          after: '',
          answer: 'dP(\\mathbf{x}, d)',
          options: ['dP(\\mathbf{x}, d)', 'd\\mathbf{x}', '\\frac{1}{l}', 'd\\mathbf{w}']
        },
        bug: {
          wrongLatex: 'R(h) = \\frac{1}{l}\\sum_{p=1}^{l} L(d_p, h(\\mathbf{x}_p))',
          prompt: 'Questa è etichettata come Rischio Atteso $R(h)$, ma cosa è sbagliato?',
          options: ['È la formula del Rischio Empirico $R_{\\mathrm{emp}}(h)$, non di $R(h)$', 'Manca $\\lambda$', 'Il fattore deve essere $1/n$', 'Nulla'],
          correctIndex: 0,
          explanation: 'La media finita su $l$ esempi è $R_{\\mathrm{emp}}(h)$; il rischio atteso $R(h)$ è l’integrale su $dP(\\mathbf{x}, d)$.'
        }
      },
      {
        id: 'u4_emp_risk',
        name: 'Rischio Empirico (ERM)',
        examTag: 'T02 Q2',
        latex: 'R_{\\mathrm{emp}}(h) = \\frac{1}{l}\\sum_{p=1}^{l} L\\big(d_p, h(\\mathbf{x}_p)\\big)',
        blindLatex: '\\frac{1}{l}\\sum_{p=1}^{l} L\\big(d_p, h(\\mathbf{x}_p)\\big)',
        confusables: [
          '\\int L\\big(d, h(\\mathbf{x})\\big)\\, dP(\\mathbf{x}, d)',
          '\\sum_{p=1}^{l} L\\big(d_p, h(\\mathbf{x}_p)\\big) + \\varepsilon(\\mathrm{VC}, l, \\delta)',
          '\\frac{1}{n}\\sum_{p=1}^{l} L\\big(d_p, h(\\mathbf{x}_p)\\big)'
        ],
        meaning: 'Media campionaria della loss sul training set finito di taglia $l$ (o $N$).',
        notationHint: 'Minimizzarlo da solo porta a overfitting se $VC(H)$ è grande rispetto a $l$.',
        tokens: ['R_{\\mathrm{emp}}(h)', '=', '\\frac{1}{l}', '\\sum_{p=1}^{l}', 'L(d_p, h(\\mathbf{x}_p))'],
        distractors: ['\\int', 'dP(\\mathbf{x}, d)'],
        cloze: {
          before: 'R_{\\mathrm{emp}}(h) = ',
          after: '\\sum_{p=1}^{l} L(d_p, h(\\mathbf{x}_p))',
          answer: '\\frac{1}{l}',
          options: ['\\frac{1}{l}', '\\int', '\\frac{1}{VC}', '\\lambda']
        },
        bug: {
          wrongLatex: 'R_{\\mathrm{emp}}(h) = \\int L(d, h(\\mathbf{x}))\\, dP(\\mathbf{x}, d)',
          prompt: 'Qual è l’errore nell’etichetta di questa formula?',
          options: ['Descrive il rischio atteso $R(h)$, non il rischio empirico', 'Manca il quadrato sulla loss', 'Manca $1/2$', 'Nulla'],
          correctIndex: 0,
          explanation: 'Il rischio empirico è una somma finita $\\frac{1}{l}\\sum_{p=1}^l L(d_p, h(\\mathbf{x}_p))$ sui dati osservati.'
        }
      },
      {
        id: 'u4_vc_hyperplanes',
        name: 'VC-Dimension degli iperpiani in R^n',
        examTag: 'T06 Q1',
        latex: '\\mathrm{VC}(H) = n + 1',
        blindLatex: 'n + 1 \\quad (\\text{per iperpiani in } \\mathbb{R}^n)',
        confusables: [
          'n \\quad (\\text{per iperpiani in } \\mathbb{R}^n)',
          '2^n \\quad (\\text{per iperpiani in } \\mathbb{R}^n)',
          '2n + 1 \\quad (\\text{per iperpiani in } \\mathbb{R}^n)'
        ],
        meaning: 'Numero massimo di punti frammentabili da iperpiani lineari in $\\mathbb{R}^n$ (in $\\mathbb{R}^2$ vale $3$).',
        notationHint: '3 punti non allineati in $\\mathbb{R}^2$ sono frammentabili (8 dicotomie); 4 punti mai.',
        tokens: ['\\mathrm{VC}(H)', '=', 'n', '+', '1'],
        distractors: ['2^n', 'n - 1'],
        cloze: {
          before: '\\mathrm{VC}(\\text{iperpiani in } \\mathbb{R}^n) = ',
          after: '',
          answer: 'n + 1',
          options: ['n + 1', 'n', '2^n', 'n - 1']
        },
        bug: {
          wrongLatex: '\\mathrm{VC}(\\text{iperpiani in } \\mathbb{R}^n) = n',
          prompt: 'Cosa manca in questa formula per la VC-dimension degli iperpiani in $\\mathbb{R}^n$?',
          options: ['Manca $+ 1$ (dovuto al bias $w_0$)', 'Deve essere $2n$', 'Deve essere $n^2$', 'Nulla'],
          correctIndex: 0,
          explanation: 'In $\\mathbb{R}^2$ le rette frammentano $3$ punti non allineati: in generale $\\mathrm{VC}(H) = n + 1$.'
        }
      },
      {
        id: 'u4_vc_bound',
        name: 'Bound di generalizzazione di Vapnik–Chervonenkis',
        examTag: 'T09 Q3',
        latex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{\\mathrm{VC}\\left(\\ln\\frac{2N}{\\mathrm{VC}} + 1\\right) - \\ln\\frac{\\delta}{4}}{N}}',
        blindLatex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{\\mathrm{VC}\\left(\\ln\\frac{2N}{\\mathrm{VC}} + 1\\right) - \\ln\\frac{\\delta}{4}}{N}}',
        confusables: [
          'R[h] \\le R_{\\mathrm{emp}}[h] - \\sqrt{\\frac{\\mathrm{VC}\\left(\\ln\\frac{2N}{\\mathrm{VC}} + 1\\right) - \\ln\\frac{\\delta}{4}}{N}}',
          'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{N\\left(\\ln\\frac{2\\mathrm{VC}}{N} + 1\\right) - \\ln\\frac{\\delta}{4}}{\\mathrm{VC}}}',
          'R[h] \\le R_{\\mathrm{emp}}[h] + \\frac{\\mathrm{VC}\\left(\\ln\\frac{2N}{\\mathrm{VC}} + 1\\right) + \\ln\\frac{\\delta}{4}}{N}'
        ],
        meaning: 'Limite superiore probabilistico (con prob. $\\ge 1-\\delta$) al rischio vero: rischio empirico + VC-confidence.',
        notationHint: '$\\varepsilon(VC, N, \\delta)$ cresce con $VC$ e decresce con $N$ (dipende dal rapporto $VC/N$).',
        tokens: ['R[h]', '\\le', 'R_{\\mathrm{emp}}[h]', '+', '\\varepsilon(\\mathrm{VC}, N, \\delta)'],
        distractors: ['\\ge', '-'],
        cloze: {
          before: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{\\mathrm{VC}\\left(\\ln\\frac{2N}{\\mathrm{VC}} + 1\\right) - \\ln\\frac{\\delta}{4}}{',
          after: '}}',
          answer: 'N',
          options: ['N', '\\mathrm{VC}', '\\delta', '2N']
        },
        bug: {
          wrongLatex: 'R[h] \\le R_{\\mathrm{emp}}[h] - \\varepsilon(\\mathrm{VC}, N, \\delta)',
          prompt: 'Individua l’errore critico nel bound di Vapnik:',
          options: ['- \\varepsilon(\\mathrm{VC}, N, \\delta)', 'R[h]', '\\le', 'R_{\\mathrm{emp}}[h]'],
          correctIndex: 0,
          explanation: 'Il termine di confidenza $\\varepsilon \\ge 0$ va SOMMATO a $R_{\\mathrm{emp}}[h]$ per ottenere il limite superiore!'
        }
      },
      {
        id: 'u4_sin_counterexample',
        name: 'Controesempio: 1 parametro ma VC = infinito',
        examTag: 'T01 Q4',
        latex: 'h_\\alpha(x) = \\mathrm{sign}\\big(\\sin(\\alpha x)\\big)',
        blindLatex: 'h_\\alpha(x) = \\mathrm{sign}\\big(\\sin(\\alpha x)\\big)',
        confusables: [
          'h_\\alpha(x) = \\mathrm{sign}(\\alpha x + w_0)',
          'h_\\alpha(x) = \\sin(x + \\alpha)',
          'h_\\alpha(x) = \\mathrm{sign}(\\alpha x^2)'
        ],
        meaning: 'Famiglia con un solo parametro reale $\\alpha$ capace di frammentare insiemi arbitrariamente grandi ($VC = \\infty$).',
        notationHint: 'Controesempio canonico del corso per la V/F T01 Q4.',
        tokens: ['h_\\alpha(x)', '=', '\\mathrm{sign}', '(\\sin(\\alpha x))'],
        distractors: ['(\\alpha x + w_0)', '(\\cos(x))'],
        cloze: {
          before: 'h_\\alpha(x) = \\mathrm{sign}\\big(',
          after: '\\big) \\implies \\mathrm{VC} = \\infty',
          answer: '\\sin(\\alpha x)',
          options: ['\\sin(\\alpha x)', '\\alpha x', 'e^{-\\alpha x}', '\\alpha x^2']
        },
        bug: {
          wrongLatex: 'h_\\alpha(x) = \\mathrm{sign}(\\alpha x) \\implies \\mathrm{VC} = \\infty',
          prompt: 'Questo controesempio non ha $VC = \\infty$. Qual è il termine errato?',
          options: ['\\alpha x (serve \\sin(\\alpha x))', '\\mathrm{sign}', 'h_\\alpha(x)', 'Nulla'],
          correctIndex: 0,
          explanation: 'Una retta $\\mathrm{sign}(\\alpha x)$ ha $VC$ finita; serve la frequenza oscillante $\\sin(\\alpha x)$ per avere $VC = \\infty$!'
        }
      }
    ],
    symbols: [
      { left: 'Shattering', right: 'Realizzare tutte le $2^m$ dicotomie su $m$ punti' },
      { left: '$\\varepsilon(VC, N, \\delta)$', right: 'VC-confidence (cresce con $VC$, cala con $N$)' },
      { left: '$H_1 \\subseteq H_2 \\subseteq \\dots$', right: 'Struttura annidata della SRM' },
      { left: 'SRM tipo 1 (NN)', right: 'Fissa capacità, minimizza $R_{\\mathrm{emp}}$' },
      { left: 'SRM tipo 2 (SVM)', right: 'Fissa $R_{\\mathrm{emp}}$, minimizza $VC$ (max margine)' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T01 Q4',
        statement: 'La VC-dimension di uno spazio delle ipotesi coincide sempre con il numero di parametri liberi del modello.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'La VC-dim misura la capacità di shattering: $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$ ha 1 parametro ma $VC=\\infty$, mentre le SVM a margine ampio hanno $VC$ piccola anche con infiniti parametri.',
          'La VC-dim è sempre esattamente il doppio del numero di parametri.',
          'La VC-dim è definita solo per spazi con un numero finito di ipotesi.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T01 Q4). Citare sempre $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$ (1 parametro, $VC=\\infty$) e il caso opposto delle SVM a margine grande.'
      },
      {
        type: 'mcq',
        examTag: 'T06 Q1',
        prompt: 'Per dimostrare che $VC = 3$ per le rette in $\\mathbb{R}^2$, quali sono i 3 casi esaustivi per $m=4$ punti?',
        options: [
          'Quadrilatero convesso (XOR), triangolo + 1 punto interno, 3 o 4 punti allineati.',
          'Solo il caso dei 4 punti disposti a quadrato.',
          'Tre punti coincidenti, quattro punti sull’origine, punti con coordinate negative.',
          'Basta mostrare che 4 punti allineati non sono separabili.'
        ],
        correctIndex: 0,
        explanation: 'Per il limite superiore ($VC < 4$) occorre escludere TUTTE le configurazioni di 4 punti: quadrilatero convesso, punto interno, allineamento.'
      }
    ]
  },

  // =========================================================================
  // UNIT 5 — Bias–Varianza ed Ensemble
  // =========================================================================
  {
    id: 5,
    title: 'Bias–Varianza ed Ensemble',
    subtitle: 'Decomposizione MSE, effetto di λ e K, Bagging vs Boosting',
    color: '#FF4B4B',
    colorDark: '#EA2B2B',
    examTags: ['T03 Q2', 'T07 Q4', 'T10 Q3'],
    summaryPoints: [
      'Decomposizione MSE: $\\mathbb{E}[(y - h(\\mathbf{x}))^2] = \\mathrm{Var} + \\mathrm{Bias}^2 + \\sigma^2$.',
      'Complessità crescente: $\\mathrm{Bias}^2$ decresce, Varianza cresce, Errore totale fa una curva a U sopra la soglia $\\sigma^2$.',
      'Aumentare $\\lambda$ (Ridge) o $K$ (K-NN) irrigidisce il modello: AUMENTA il bias e RIDUCE la varianza!',
      'Bagging: parallelo su bootstrap, voto uniforme, riduce VARIANZA, robusto al rumore. Boosting: sequenziale su errori ripesati, voto pesato, riduce BIAS, sensibile al rumore.'
    ],
    formulas: [
      {
        id: 'u5_bv_decomp',
        name: 'Decomposizione Bias–Varianza dell’MSE atteso',
        examTag: 'T03 Q2',
        latex: '\\mathbb{E}_P[(y - h(\\mathbf{x}))^2] = \\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2] + (\\bar{h}(\\mathbf{x}) - f(\\mathbf{x}))^2 + \\sigma^2',
        blindLatex: '\\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2] + (\\bar{h}(\\mathbf{x}) - f(\\mathbf{x}))^2 + \\sigma^2',
        confusables: [
          '\\mathbb{E}_P[(h(\\mathbf{x}) - f(\\mathbf{x}))^2] + (\\bar{h}(\\mathbf{x}) - y)^2 + \\sigma^2',
          '\\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2] - (\\bar{h}(\\mathbf{x}) - f(\\mathbf{x}))^2 + \\sigma^2',
          '\\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))] + (\\bar{h}(\\mathbf{x}) - f(\\mathbf{x})) + \\sigma'
        ],
        meaning: 'L’errore quadratico atteso si scompone esattamente in Varianza + Bias² + Rumore irriducibile.',
        notationHint: '$\\bar{h}(\\mathbf{x}) = \\mathbb{E}_D[h(\\mathbf{x})]$ è la predizione media sui possibili training set.',
        tokens: ['\\mathbb{E}_P[(y - h(\\mathbf{x}))^2]', '=', '\\mathrm{Varianza}', '+', '\\mathrm{Bias}^2', '+', '\\sigma^2'],
        distractors: ['- \\mathrm{Bias}^2', '\\cdot \\sigma^2'],
        cloze: {
          before: '\\mathbb{E}_P[(y - h(\\mathbf{x}))^2] = \\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2] + ',
          after: ' + \\sigma^2',
          answer: '(\\bar{h}(\\mathbf{x}) - f(\\mathbf{x}))^2',
          options: ['(\\bar{h}(\\mathbf{x}) - f(\\mathbf{x}))^2', '(y - \\bar{h}(\\mathbf{x}))^2', '(h(\\mathbf{x}) - f(\\mathbf{x}))', '(\\bar{h}(\\mathbf{x}) + f(\\mathbf{x}))^2']
        },
        bug: {
          wrongLatex: '\\mathrm{Bias}^2 = \\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2]',
          prompt: 'Questa definizione etichettata come $\\mathrm{Bias}^2$ contiene un errore. Quale?',
          options: ['Quella è la Varianza! Il $\\mathrm{Bias}^2$ è $(\\bar{h}(\\mathbf{x}) - f(\\mathbf{x}))^2$', 'Manca $\\sigma^2$', 'Serve il segno meno', 'Nulla'],
          correctIndex: 0,
          explanation: 'Varianza = scarto tra $h(\\mathbf{x})$ e la sua media $\\bar{h}(\\mathbf{x})$; Bias² = scarto tra media $\\bar{h}(\\mathbf{x})$ e target vero $f(\\mathbf{x})$.'
        }
      },
      {
        id: 'u5_mean_pred',
        name: 'Predizione media sui training set',
        examTag: 'T03 Q2',
        latex: '\\bar{h}(\\mathbf{x}) = \\mathbb{E}_D\\big[h(\\mathbf{x})\\big]',
        blindLatex: '\\bar{h}(\\mathbf{x}) = \\mathbb{E}_D\\big[h(\\mathbf{x})\\big]',
        confusables: [
          '\\bar{h}(\\mathbf{x}) = f(\\mathbf{x}) + \\varepsilon',
          '\\bar{h}(\\mathbf{x}) = \\mathbb{E}_P[(h(\\mathbf{x}) - f(\\mathbf{x}))^2]',
          '\\bar{h}(\\mathbf{x}) = \\frac{1}{l}\\sum_{p=1}^l d_p'
        ],
        meaning: 'Media dell’ipotesi appresa al variare dell’estrazione del training set $D$.',
        notationHint: 'Serve a separare errore sistematico (Bias) da instabilità (Varianza).',
        tokens: ['\\bar{h}(\\mathbf{x})', '=', '\\mathbb{E}_D', '[h(\\mathbf{x})]'],
        distractors: ['f(\\mathbf{x}) + \\varepsilon', '\\mathrm{Var}[h(\\mathbf{x})]'],
        cloze: {
          before: '\\bar{h}(\\mathbf{x}) = ',
          after: '[h(\\mathbf{x})]',
          answer: '\\mathbb{E}_D',
          options: ['\\mathbb{E}_D', '\\mathrm{Var}_D', '\\arg\\min_D', '\\sum']
        },
        bug: {
          wrongLatex: '\\bar{h}(\\mathbf{x}) = f(\\mathbf{x}) + \\varepsilon',
          prompt: 'Perché questa formula per $\\bar{h}(\\mathbf{x})$ è sbagliata?',
          options: ['$f(\\mathbf{x}) + \\varepsilon$ è il target rumoroso $y$, non la predizione media $\\mathbb{E}_D[h(\\mathbf{x})]$', 'Manca il quadrato', 'Manca $\\lambda$', 'Nulla'],
          correctIndex: 0,
          explanation: '$y = f(\\mathbf{x}) + \\varepsilon$ è il modello generatore dei dati; $\\bar{h}(\\mathbf{x}) = \\mathbb{E}_D[h(\\mathbf{x})]$.'
        }
      },
      {
        id: 'u5_var_term',
        name: 'Termine di Varianza nella decomposizione',
        examTag: 'T03 Q2',
        latex: '\\mathrm{Var}[h(\\mathbf{x})] = \\mathbb{E}_P\\big[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2\\big]',
        blindLatex: '\\mathbb{E}_P\\big[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2\\big]',
        confusables: [
          '\\big(\\bar{h}(\\mathbf{x}) - f(\\mathbf{x})\\big)^2',
          '\\mathbb{E}_P\\big[(y - f(\\mathbf{x}))^2\\big]',
          '\\mathbb{E}_P\\big[(y - h(\\mathbf{x}))^2\\big]'
        ],
        meaning: 'Sensibilità dell’ipotesi appresa alle fluttuazioni dello specifico training set campionato.',
        notationHint: 'Alta varianza = modello troppo flessibile (overfitting).',
        tokens: ['\\mathbb{E}_P', '\\big[(h(\\mathbf{x})', '-', '\\bar{h}(\\mathbf{x}))^2\\big]'],
        distractors: ['f(\\mathbf{x})', 'y'],
        cloze: {
          before: '\\mathbb{E}_P\\big[(h(\\mathbf{x}) - ',
          after: ')^2\\big]',
          answer: '\\bar{h}(\\mathbf{x})',
          options: ['\\bar{h}(\\mathbf{x})', 'f(\\mathbf{x})', 'y', '\\sigma']
        },
        bug: {
          wrongLatex: '\\mathbb{E}_P[(y - f(\\mathbf{x}))^2]',
          prompt: 'Questa formula viene indicata come Varianza del modello: cosa calcola in realtà?',
          options: ['Il rumore irriducibile $\\sigma^2$, non la varianza del modello', 'Il $\\mathrm{Bias}^2$', 'L’errore totale', 'La varianza esatta'],
          correctIndex: 0,
          explanation: '$\\mathbb{E}_P[(y - f(\\mathbf{x}))^2] = \\mathbb{E}[\\varepsilon^2] = \\sigma^2$ è il rumore irriducibile!'
        }
      },
      {
        id: 'u5_bias_term',
        name: 'Termine Bias² nella decomposizione',
        examTag: 'T03 Q2',
        latex: '\\mathrm{Bias}^2[h(\\mathbf{x})] = \\big(\\bar{h}(\\mathbf{x}) - f(\\mathbf{x})\\big)^2',
        blindLatex: '\\big(\\bar{h}(\\mathbf{x}) - f(\\mathbf{x})\\big)^2',
        confusables: [
          '\\mathbb{E}_P\\big[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2\\big]',
          '\\mathbb{E}_P\\big[(y - f(\\mathbf{x}))^2\\big]',
          '\\big(h(\\mathbf{x}) - y\\big)^2'
        ],
        meaning: 'Errore sistematico al quadrato tra la predizione media $\\bar{h}(\\mathbf{x})$ e la funzione target vera $f(\\mathbf{x})$.',
        notationHint: 'Alto bias = modello troppo rigido (underfitting).',
        tokens: ['\\big(', '\\bar{h}(\\mathbf{x})', '-', 'f(\\mathbf{x})', '\\big)^2'],
        distractors: ['h(\\mathbf{x})', 'y'],
        cloze: {
          before: '\\big(\\bar{h}(\\mathbf{x}) - ',
          after: '\\big)^2',
          answer: 'f(\\mathbf{x})',
          options: ['f(\\mathbf{x})', 'h(\\mathbf{x})', 'y', '\\sigma']
        },
        bug: {
          wrongLatex: '\\big(\\bar{h}(\\mathbf{x}) - y\\big)^2',
          prompt: 'Quale simbolo è errato in questa espressione del $\\mathrm{Bias}^2$?',
          options: ['y (serve la funzione vera senza rumore f(\\mathbf{x})!)', '\\bar{h}(\\mathbf{x})', '(\\cdot)^2', '-'],
          correctIndex: 0,
          explanation: 'Il Bias confronta il modello medio $\\bar{h}(\\mathbf{x})$ con la funzione target vera $f(\\mathbf{x})$, non con il target rumoroso $y$.'
        }
      }
    ],
    symbols: [
      { left: '$\\mathrm{Bias}^2$ alto', right: 'Modello troppo rigido (underfitting)' },
      { left: 'Varianza alta', right: 'Sensibile al training set (overfitting)' },
      { left: '$\\mathbb{E}_P[(y - f(\\mathbf{x}))^2]$', right: 'Rumore irriducibile $\\sigma^2$ (soglia minima)' },
      { left: 'Bagging', right: 'Parallelo, bootstrap, riduce Varianza, robusto al rumore' },
      { left: 'Boosting', right: 'Sequenziale, ripesa errori, riduce Bias, sensibile al rumore' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T07 Q4',
        statement: 'Aumentare l’iperparametro $\\lambda$ nella Ridge Regression (oppure aumentare $K$ nel K-NN) riduce il bias e aumenta la varianza.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Accade l’opposto: sia $\\lambda$ alto sia $K$ grande vincolano/lisciano il modello, quindi AUMENTANO il bias e RIDUCONO la varianza.',
          'Vale solo per Ridge: nel K-NN aumentare $K$ aumenta sempre la varianza.',
          'Il bias non dipende mai dagli iperparametri.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T07 Q4). $\\lambda\\to\\infty$ schiaccia $\\mathbf{w}\\to 0$ (varianza 0, bias max); $K=l$ produce una costante (varianza minima, bias alto).'
      },
      {
        type: 'mcq',
        examTag: 'T10 Q3',
        prompt: 'Perché il Boosting (es. AdaBoost) è sensibile al rumore sulle etichette rispetto al Bagging?',
        options: [
          'I punti rumorosi vengono classificati male ripetutamente e ricevono pesi crescenti esponenzialmente, portando a inseguire il rumore.',
          'Perché il Boosting addestra tutti i modelli in parallelo sullo stesso dataset senza pesi.',
          'Perché il Boosting usa sempre alberi a profondità infinita con voto uniforme.',
          'Perché il Bagging rimuove automaticamente gli outlier prima del training.'
        ],
        correctIndex: 0,
        explanation: 'Il Bagging smorza il rumore mediando campioni bootstrap indipendenti; il Boosting concentra pesi altissimi sui punti sbagliati (inclusi outlier).'
      }
    ]
  },

  // =========================================================================
  // UNIT 6 — Validazione: Selection, Assessment e Double CV
  // =========================================================================
  {
    id: 6,
    title: 'Validazione e Double CV',
    subtitle: 'Model selection vs assessment, Hold-out TR/VL/TS e Nested K-Fold',
    color: '#00CD9C',
    colorDark: '#00A87E',
    examTags: ['T01 Q2', 'T04 Q4', 'T06 Q3'],
    summaryPoints: [
      'Model Selection sceglie il miglior modello/iperparametri $m^*$ (usa $VL$). Model Assessment stima imparzialmente il rischio $R$ del modello finale (usa $TS$, una sola volta!).',
      'Hold-out combinato: $D = TR \\cup VL \\cup TS$ a due a due disgiunti. Mai toccare $TS$ durante la scelta!',
      'K-Fold CV NON è immune all’overfitting: provare molti candidati sugli stessi fold crea selection bias e una stima ottimisticamente distorta.',
      'Double (Nested) K-Fold CV: ciclo interno = Model Selection dentro $D_k = D\\setminus F_k$; ciclo esterno = Model Assessment sui fold $TS_k = F_k$ mai toccati.'
    ],
    formulas: [
      {
        id: 'u6_selection',
        name: 'Regola di Model Selection su Validation Set',
        examTag: 'T01 Q2',
        latex: 'm^* = \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, VL)',
        blindLatex: 'm^* = \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, VL)',
        confusables: [
          'm^* = \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, TS)',
          'm^* = \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, TR)',
          'm^* = \\arg\\max_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, VL)'
        ],
        meaning: 'Sceglie la configurazione di iperparametri che minimizza l’errore sul Validation Set.',
        notationHint: 'L’errore su $VL$ NON va riportato come stima finale imparziale del rischio.',
        tokens: ['m^*', '=', '\\arg\\min_{m \\in \\mathcal{M}}', 'R_{\\mathrm{emp}}(h_m, VL)'],
        distractors: ['R_{\\mathrm{emp}}(h_m, TS)', 'R_{\\mathrm{emp}}(h_m, TR)'],
        cloze: {
          before: 'm^* = \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, ',
          after: ')',
          answer: 'VL',
          options: ['VL', 'TS', 'TR', 'D']
        },
        bug: {
          wrongLatex: 'm^* = \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, TS)',
          prompt: 'Quale grave errore metodologico contiene questa formula di model selection?',
          options: ['Usa $TS$ invece di $VL$ (data leakage sul Test Set!)', 'Usa $\\arg\\min$ invece di $\\arg\\max$', 'Manca $1/l$', 'Nulla'],
          correctIndex: 0,
          explanation: 'Regola d’oro: il Test Set ($TS$) non va MAI usato per scegliere iperparametri, altrimenti diventa un Validation Set!'
        }
      },
      {
        id: 'u6_double_cv',
        name: 'Stima finale del rischio nella Double (Nested) K-Fold CV',
        examTag: 'T06 Q3',
        latex: '\\hat{R}_{TS} = \\frac{1}{K_{\\mathrm{out}}} \\sum_{k=1}^{K_{\\mathrm{out}}} R_{\\mathrm{emp}}(h_{m_k^*}, TS_k)',
        blindLatex: '\\frac{1}{K_{\\mathrm{out}}} \\sum_{k=1}^{K_{\\mathrm{out}}} R_{\\mathrm{emp}}(h_{m_k^*}, TS_k)',
        confusables: [
          '\\frac{1}{K_{\\mathrm{in}}} \\sum_{k=1}^{K_{\\mathrm{in}}} R_{\\mathrm{emp}}(h_{m_k^*}, TS_k)',
          '\\min_{k=1,\\dots,K_{\\mathrm{out}}} R_{\\mathrm{emp}}(h_{m_k^*}, TS_k)',
          '\\frac{1}{K_{\\mathrm{out}}} \\sum_{k=1}^{K_{\\mathrm{out}}} R_{\\mathrm{emp}}(h_{m_k^*}, D_k)'
        ],
        meaning: 'Media imparziale sugli $K_{\\mathrm{out}}$ fold esterni mai toccati dalla model selection interna.',
        notationHint: 'Ogni $m_k^*$ è selezionato con $K_{\\mathrm{in}}$-fold CV su $D_k = D \\setminus F_k$ e riaddestrato su $D_k$.',
        tokens: ['\\hat{R}_{TS}', '=', '\\frac{1}{K_{\\mathrm{out}}}', '\\sum_{k=1}^{K_{\\mathrm{out}}}', 'e_k'],
        distractors: ['\\frac{1}{K_{\\mathrm{in}}}', '\\min_k'],
        cloze: {
          before: '\\hat{R}_{TS} = ',
          after: '\\sum_{k=1}^{K_{\\mathrm{out}}} e_k',
          answer: '\\frac{1}{K_{\\mathrm{out}}}',
          options: ['\\frac{1}{K_{\\mathrm{out}}}', '\\frac{1}{K_{\\mathrm{in}}}', '\\frac{1}{l}', '\\frac{1}{K_{\\mathrm{out}} K_{\\mathrm{in}}}']
        },
        bug: {
          wrongLatex: '\\hat{R}_{TS} = \\min_{k=1,\\dots,K_{\\mathrm{out}}} e_k',
          prompt: 'Cosa è sbagliato in questa aggregazione finale della Double CV?',
          options: ['Prende il minimo invece della media $\\frac{1}{K_{\\mathrm{out}}}\\sum e_k$', 'Usa $K_{\\mathrm{out}}$', 'Usa $e_k$', 'Nulla'],
          correctIndex: 0,
          explanation: 'Prendere il minimo introdurrebbe distorsione ottimistica: si calcola la MEDIA sugli $K_{\\mathrm{out}}$ fold esterni.'
        }
      },
      {
        id: 'u6_holdout_split',
        name: 'Partizione disgiunta Hold-out combinato',
        examTag: 'T01 Q2',
        latex: 'D = TR \\cup VL \\cup TS, \\quad TR \\cap VL = TR \\cap TS = VL \\cap TS = \\emptyset',
        blindLatex: 'D = TR \\cup VL \\cup TS, \\quad TR \\cap VL = TR \\cap TS = VL \\cap TS = \\emptyset',
        confusables: [
          'D = TR \\cup VL \\cup TS, \\quad VL \\subseteq TS',
          'D = TR \\cup TS, \\quad VL = TS',
          'D = TR \\cup VL, \\quad TS \\subset TR'
        ],
        meaning: 'Divisione del dataset in tre sottoinsiemi a due a due disgiunti con ruoli separati.',
        notationHint: '$TR$ addestra i pesi $\\mathbf{w}$; $VL$ sceglie $m^*$; $TS$ stima $R(h)$ una sola volta.',
        tokens: ['D', '=', 'TR \\cup VL \\cup TS', ',\\;\\text{disgiunti}'],
        distractors: ['TR \\cap TS \\neq \\emptyset', 'VL = TS'],
        cloze: {
          before: '\\text{Riaddestramento opzionale prima del test: su } ',
          after: ', \\text{ poi valutazione unica su } TS',
          answer: 'TR \\cup VL',
          options: ['TR \\cup VL', 'TR \\cup TS', 'VL \\cup TS', 'D']
        },
        bug: {
          wrongLatex: '\\text{Model Assessment: valutare } h_{m^*} \\text{ su } VL \\cup TS',
          prompt: 'Qual è l’errore in questo passo di Model Assessment?',
          options: ['Include $VL$ nella valutazione finale (stima distorta!)', 'Valuta $h_{m^*}$', 'Usa $TS$', 'Nulla'],
          correctIndex: 0,
          explanation: '$VL$ è stato usato per scegliere $m^*$: la stima finale imparziale si fa SOLO su $TS$!'
        }
      }
    ],
    symbols: [
      { left: 'Model Selection', right: 'Sceglie iperparametri/architettura (restituisce un modello)' },
      { left: 'Model Assessment', right: 'Stima il rischio vero $R$ (restituisce una stima imparziale)' },
      { left: 'Ciclo interno Double CV', right: 'Model Selection dentro $D_k = D\\setminus F_k$' },
      { left: 'Ciclo esterno Double CV', right: 'Model Assessment sui fold mai toccati $TS_k = F_k$' },
      { left: 'Selection Bias', right: 'Overfitting del punteggio di validazione scegliendo il minimo' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T04 Q4',
        statement: 'Usare la K-Fold Cross-Validation per la model selection garantisce che il modello scelto non vada in overfitting sul punteggio di validazione e che l’errore di CV sia una stima imparziale del rischio.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Confrontare molti candidati sugli stessi fold crea selection bias (overfitting della CV) e rende l’errore di CV ottimisticamente distorto; serve un TS separato o Double CV.',
          'La K-Fold CV non può mai essere usata per la model selection.',
          'La K-Fold CV sovrastima sempre il rischio vero del 50%.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T04 Q4). Ogni volta che un insieme viene usato per scegliere, la sua stima diventa ottimisticamente distorta.'
      },
      {
        type: 'mcq',
        examTag: 'T06 Q3',
        prompt: 'Nella Double K-Fold CV, dopo aver terminato i due cicli e ottenuto la stima $\\hat{R}_{TS}$, come si rilascia il modello finale in produzione?',
        options: [
          'Si esegue una model selection sull’intero dataset $D$ e si riaddestra il modello scelto su tutto $D$.',
          'Si sceglie il modello $h_{m_k^*}$ che ha avuto errore minimo sul fold esterno $TS_k$.',
          'Si fa la media dei pesi di tutti i $K_{\\mathrm{out}}$ modelli.',
          'Non si può rilasciare alcun modello dalla Double CV.'
        ],
        correctIndex: 0,
        explanation: 'La Double CV valuta l’intera procedura di selezione+training; per il deploy finale si ripete la selezione e si addestra su tutto $D$.'
      }
    ]
  },

  // =========================================================================
  // UNIT 7 — Dal neurone al Perceptron e alle attivazioni sigmoidali
  // =========================================================================
  {
    id: 7,
    title: 'Perceptron e Sigmoidi',
    subtitle: 'Teorema di convergenza, Perceptron vs LMS, logistica e tanh',
    color: '#2B70C9',
    colorDark: '#1F559C',
    examTags: ['Demo', 'T02 Q1', 'T07 Q2'],
    summaryPoints: [
      'Perceptron (LTU): $o=\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x})$, aggiorna solo su errore: $\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\frac{1}{2}\\eta(d-o)\\mathbf{x}$ (cioè $+\\eta d\\mathbf{x}$ se $o\\neq d$).',
      'Convergenza Perceptron: su dati linearmente separabili converge in passi finiti ($q \\le \\beta\\|\\mathbf{w}^*\\|^2/\\alpha^2$); su dati NON separabili oscilla all’infinito (mentre LMS converge sempre al minimo MSE).',
      'Sigmoide logistica: $o = \\frac{1}{1+e^{-\\mathrm{net}}} \\in (0,1)$, $f\'(\\mathrm{net}) = o(1-o)$, max pendenza $0.25$ in $0$.',
      'Tangente iperbolica: $o = \\tanh(\\mathrm{net}) = \\frac{e^{\\mathrm{net}}-e^{-\\mathrm{net}}}{e^{\\mathrm{net}}+e^{-\\mathrm{net}}} \\in (-1,1)$, $f\'(\\mathrm{net}) = 1-o^2$, max pendenza $1$ in $(0,0)$.'
    ],
    formulas: [
      {
        id: 'u7_perceptron',
        name: 'Regola di apprendimento del Perceptron',
        examTag: 'T07 Q2',
        latex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\frac{1}{2}\\eta (d - o)\\mathbf{x}',
        blindLatex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\frac{1}{2}\\eta (d - o)\\mathbf{x}, \\quad o = \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x})',
        confusables: [
          '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} - \\frac{1}{2}\\eta (d - o)\\mathbf{x}, \\quad o = \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x})',
          '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta (d - \\mathbf{w}^T\\mathbf{x})\\mathbf{x}',
          '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta (d - o) o(1 - o)\\mathbf{x}'
        ],
        meaning: 'Aggiornamento on-line guidato dagli errori per $o = \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x}) \\in \\{-1,+1\\}$.',
        notationHint: 'Equivalente a $\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta d\\mathbf{x}$ solo quando $o \\neq d$.',
        tokens: ['\\mathbf{w}_{\\mathrm{new}}', '=', '\\mathbf{w}', '+', '\\frac{1}{2}\\eta(d - o)\\mathbf{x}'],
        distractors: ['-', '\\eta(d - \\mathbf{w}^T\\mathbf{x})\\mathbf{x}'],
        cloze: {
          before: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + ',
          after: '(d - o)\\mathbf{x} \\quad (o = \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x}))',
          answer: '\\frac{1}{2}\\eta',
          options: ['\\frac{1}{2}\\eta', '-\\eta', '\\frac{1}{l}\\eta', '\\lambda']
        },
        bug: {
          wrongLatex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} - \\frac{1}{2}\\eta(d - o)\\mathbf{x}',
          prompt: 'Trova l’errore nella regola di aggiornamento del Perceptron:',
          options: ['- \\frac{1}{2}\\eta', '(d - o)', '\\mathbf{x}', '\\mathbf{w}_{\\mathrm{new}}'],
          correctIndex: 0,
          explanation: 'Serve il segno $+$: se $d=+1$ e $o=-1$, si aggiunge $+\\eta\\mathbf{x}$ per ruotare $\\mathbf{w}$ verso $\\mathbf{x}$!'
        }
      },
      {
        id: 'u7_logistic',
        name: 'Sigmoide logistica e sua derivata',
        examTag: 'Demo',
        latex: 'o = \\frac{1}{1 + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = o(1 - o)',
        blindLatex: 'o = \\frac{1}{1 + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = o(1 - o)',
        confusables: [
          'o = \\frac{1}{1 + e^{\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = o(1 - o)',
          'o = \\frac{1}{1 + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = 1 - o^2',
          'o = \\frac{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = 1 - o^2'
        ],
        meaning: 'Attivazione liscia a S con codominio $(0,1)$ e pendenza massima $0.25$ in $\\mathrm{net}=0$.',
        notationHint: 'Passa per $(0, 0.5)$; asintoti $0$ e $1$.',
        tokens: ['o', '=', '\\frac{1}{1 + e^{-\\mathrm{net}}}', ',\\quad', 'f\'(\\mathrm{net}) = o(1 - o)'],
        distractors: ['\\frac{1}{1 + e^{\\mathrm{net}}}', '1 - o^2'],
        cloze: {
          before: 'o = \\frac{1}{1 + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = ',
          after: '',
          answer: 'o(1 - o)',
          options: ['o(1 - o)', '1 - o^2', 'o(1 + o)', 'e^{-\\mathrm{net}}']
        },
        bug: {
          wrongLatex: 'o = \\frac{1}{1 + e^{-\\mathrm{net}}}, \\quad f\'(\\mathrm{net}) = 1 - o^2',
          prompt: 'Individua l’errore in questa coppia equazione/derivata della logistica:',
          options: ['f\'(\\mathrm{net}) = 1 - o^2', '\\frac{1}{1 + e^{-\\mathrm{net}}}', 'e^{-\\mathrm{net}}', 'o ='],
          correctIndex: 0,
          explanation: '$1 - o^2$ è la derivata di $\\tanh$! La derivata della sigmoide logistica è $o(1 - o)$.'
        }
      },
      {
        id: 'u7_tanh',
        name: 'Tangente iperbolica (tanh) e derivata',
        examTag: 'T02 Q1',
        latex: 'o = \\tanh(\\mathrm{net}) = \\frac{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = 1 - o^2',
        blindLatex: 'o = \\frac{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = 1 - o^2',
        confusables: [
          'o = \\frac{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = 1 - o^2',
          'o = \\frac{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = o(1 - o)',
          'o = \\frac{1}{1 + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = o(1 - o)'
        ],
        meaning: 'Sigmoide dispari centrata nell’origine $(0,0)$ con codominio $(-1,+1)$ e pendenza massima $1$.',
        notationHint: 'Spesso preferita alla logistica perché centrata in zero.',
        tokens: ['o', '=', '\\frac{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}', ',\\quad', 'f\' = 1 - o^2'],
        distractors: ['\\frac{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}', 'o(1 - o)'],
        cloze: {
          before: 'o = \\frac{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}, \\qquad f\'(\\mathrm{net}) = ',
          after: '',
          answer: '1 - o^2',
          options: ['1 - o^2', 'o(1 - o)', '1 + o^2', '\\frac{1}{1+o^2}']
        },
        bug: {
          wrongLatex: 'o = \\frac{e^{\\mathrm{net}} + e^{-\\mathrm{net}}}{e^{\\mathrm{net}} - e^{-\\mathrm{net}}}',
          prompt: 'Cosa è invertito in questa definizione di $\\tanh(\\mathrm{net})$?',
          options: ['Segni invertiti: $-$ al numeratore e $+$ al denominatore', 'Manca $1/2$', 'Serve $e^{2\\mathrm{net}}$ al denominatore', 'Nulla'],
          correctIndex: 0,
          explanation: '$\\tanh(x) = \\frac{\\sinh x}{\\cosh x} = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$: meno sopra, più sotto!'
        }
      },
      {
        id: 'u7_delta_tanh',
        name: 'Delta Rule per 1 unità tanh',
        examTag: 'T02 Q1',
        latex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,(d_p - o_p)(1 - o_p^2)\\mathbf{x}_p',
        blindLatex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,(d_p - o_p)(1 - o_p^2)\\mathbf{x}_p',
        confusables: [
          '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,(d_p - o_p)\\,o_p(1 - o_p)\\mathbf{x}_p',
          '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} - \\eta\\,(d_p - o_p)(1 - o_p^2)\\mathbf{x}_p',
          '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\frac{1}{2}\\eta\\,(d_p - o_p)\\mathbf{x}_p'
        ],
        meaning: 'Discesa del gradiente su $E_p = \\frac{1}{2}(d_p - o_p)^2$ tramite regola della catena per unità $\\tanh$.',
        notationHint: 'Per la logistica sostituisci $(1 - o_p^2)$ con $o_p(1 - o_p)$.',
        tokens: ['\\Delta \\mathbf{w}', '=', '\\eta', '(d_p - o_p)', '(1 - o_p^2)', '\\mathbf{x}_p'],
        distractors: ['o_p(1 - o_p)', '-\\eta'],
        cloze: {
          before: '\\Delta w_j = \\eta\\,(d_p - o_p)\\,',
          after: '\\,x_{p,j} \\quad (\\text{unità } \\tanh)',
          answer: '(1 - o_p^2)',
          options: ['(1 - o_p^2)', 'o_p(1 - o_p)', '(1 - o_p)', '\\tanh(x_{p,j})']
        },
        bug: {
          wrongLatex: '\\Delta w_j = \\eta\\,(d_p - o_p)\\,o_p(1 - o_p)\\,x_{p,j} \\quad (\\text{per } \\tanh)',
          prompt: 'Individua il fattore errato in questa Delta Rule per un’unità $\\tanh$:',
          options: ['o_p(1 - o_p)', '(d_p - o_p)', '\\eta', 'x_{p,j}'],
          correctIndex: 0,
          explanation: '$o_p(1-o_p)$ vale per la sigmoide logistica! Per $\\tanh$ la derivata è $(1 - o_p^2)$.'
        }
      }
    ],
    symbols: [
      { left: '$w_{tu}$', right: 'Peso dalla sorgente $u$ alla destinazione $t$' },
      { left: '$f\'(0) = 0.25$', right: 'Pendenza massima della sigmoide logistica' },
      { left: '$f\'(0) = 1$', right: 'Pendenza massima di $\\tanh$ in $(0,0)$' },
      { left: '$q \\le \\beta\\|\\mathbf{w}^*\\|^2/\\alpha^2$', right: 'Limite finito agli errori del Perceptron' },
      { left: 'Saturazione sigmoidi', right: 'Code piatte con $f\'\\approx 0$ (pesi iniziali piccoli!)' }
    ],
    traps: [
      {
        type: 'mcq',
        examTag: 'T07 Q2',
        prompt: 'Su dati NON linearmente separabili, come si comportano Perceptron e LMS (Delta Rule)?',
        options: [
          'Il Perceptron non converge mai (oscilla/cicla); l’LMS converge sempre al minimo unico dell’MSE.',
          'Entrambi convergono in un numero finito di passi.',
          'Il Perceptron converge al minimo MSE; l’LMS oscilla indefinitamente.',
          'Nessuno dei due converge su dati non linearmente separabili.'
        ],
        correctIndex: 0,
        explanation: 'Su dati separabili il Perceptron trova 0 errori (LMS può sbagliare per outlier); su dati NON separabili il Perceptron cicla mentre LMS converge sempre.'
      },
      {
        type: 'mcq',
        examTag: 'Demo',
        prompt: 'Quale affermazione confronta correttamente la sigmoide logistica e la $\\tanh$?',
        options: [
          'Logistica ha range $(0,1)$ e $f\'(0)=0.25$; $\\tanh$ ha range $(-1,1)$, è dispari e ha $f\'(0)=1$.',
          'Logistica ha range $(-1,1)$ e $\\tanh$ ha range $(0,1)$.',
          'Nessuna delle due satura per $|\\mathrm{net}| \\to \\infty$.',
          'Entrambe hanno derivata uguale a $1 - o^2$.'
        ],
        correctIndex: 0,
        explanation: 'Ricorda: logistica $\\to (0,1)$, passa per $(0, 0.5)$, $f\'=o(1-o)$; $\\tanh \\to (-1,1)$, passa per $(0,0)$, $f\'=1-o^2$.'
      }
    ]
  }
];
