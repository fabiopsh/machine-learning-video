// DuoML — Curriculum Units 8 to 13 (exact formulas, zero-leak blindLatex & surgical confusables)
window.DUO_UNITS_2 = [
  // =========================================================================
  // UNIT 8 — Multi-Layer Perceptron e Backpropagation
  // =========================================================================
  {
    id: 8,
    title: 'MLP e Backpropagation',
    subtitle: 'Equazione MLP, strati lineari, UAT e derivazione Backprop',
    color: '#FF9600',
    colorDark: '#E07B00',
    examTags: ['T04 Q1', 'T05 Q4', 'T09 Q1'],
    summaryPoints: [
      'Equazione MLP a 1 strato nascosto: $o(\\mathbf{x}) = f_o\\big(w_{o,0} + \\sum_{j=1}^H w_{o,j}\\,f_h(w_{j,0}+\\sum_{i=1}^n w_{j,i}x_i)\\big)$.',
      'Collasso degli strati lineari: $W^{(2)}W^{(1)}\\mathbf{x} = W_{\\mathrm{eq}}\\mathbf{x}$. Senza attivazioni non lineari, una rete profonda è un singolo strato lineare!',
      'UAT (Cybenko/Hornik): 1 strato nascosto non lineare approssima ogni funzione continua su compatti, ma è solo un teorema di esistenza (può richiedere $H$ esponenziale, nessuna garanzia su apprendimento o generalizzazione).',
      'Backprop: $\\Delta_p w_{tu} = \\delta_t o_u$, con $\\delta_k = (d_k-o_k)f\'_k(\\mathrm{net}_k)$ in uscita e $\\delta_j = f\'_j(\\mathrm{net}_j)\\sum_k \\delta_k w_{kj}$ negli strati nascosti. Costo lineare $O(\\#W)$.'
    ],
    formulas: [
      {
        id: 'u8_mlp_eq',
        name: 'Equazione completa MLP (1 strato nascosto)',
        examTag: 'T09 Q1',
        latex: 'o(\\mathbf{x}) = f_o\\!\\left(w_{o,0} + \\sum_{j=1}^{H} w_{o,j}\\, f_h\\!\\left(w_{j,0} + \\sum_{i=1}^{n} w_{j,i} x_i\\right)\\right)',
        blindLatex: 'f_o\\!\\left(w_{o,0} + \\sum_{j=1}^{H} w_{o,j}\\, f_h\\!\\left(w_{j,0} + \\sum_{i=1}^{n} w_{j,i} x_i\\right)\\right)',
        confusables: [
          'f_o\\!\\left(w_{o,0} + \\sum_{j=1}^{H} w_{o,j}\\left(w_{j,0} + \\sum_{i=1}^{n} w_{j,i} x_i\\right)\\right)',
          'f_o\\!\\left(w_{o,0} + \\prod_{j=1}^{H} w_{o,j}\\, f_h\\!\\left(w_{j,0} + \\sum_{i=1}^{n} w_{j,i} x_i\\right)\\right)',
          'f_o\\!\\left(w_{o,0} + \\sum_{j=1}^{H} w_{o,j}\\, f\'_h\\!\\left(w_{j,0} + \\sum_{i=1}^{n} w_{j,i} x_i\\right)\\right)'
        ],
        meaning: 'Composizione annidata di $H$ unità nascoste non lineari ($f_h$) e unità di uscita ($f_o$).',
        notationHint: 'Ogni unità nascosta agisce da funzione di base adattiva $\\phi_j(\\mathbf{x},\\mathbf{w})$.',
        tokens: ['o(\\mathbf{x})', '=', 'f_o(', 'w_{o,0} + \\sum_{j=1}^H w_{o,j}', 'f_h(w_{j,0} + \\sum_{i=1}^n w_{j,i} x_i)', ')'],
        distractors: ['\\prod_{j=1}^H', 'f_o(W\\mathbf{x})'],
        cloze: {
          before: 'o(\\mathbf{x}) = f_o\\!\\left(w_{o,0} + \\sum_{j=1}^{H} w_{o,j}\\, ',
          after: '\\!\\left(w_{j,0} + \\sum_{i=1}^{n} w_{j,i} x_i\\right)\\right)',
          answer: 'f_h',
          options: ['f_h', 'f\'_h', 'w_{j,0}', 'x_i']
        },
        bug: {
          wrongLatex: 'o(\\mathbf{x}) = \\sum_{j=1}^{H} w_{o,j}\\left(w_{j,0} + \\sum_{i=1}^{n} w_{j,i} x_i\\right)',
          prompt: 'Cosa manca di essenziale in questa equazione di un MLP non lineare?',
          options: ['Mancano le attivazioni non lineari $f_h$ (collassa a un modello lineare!)', 'Manca $1/H$', 'Manca la norma $L_2$', 'Nulla'],
          correctIndex: 0,
          explanation: 'Senza $f_h$ non lineare, la composizione di combinazioni lineari collassa in un singolo strato lineare.'
        }
      },
      {
        id: 'u8_bp_gen',
        name: 'Regola generale Backpropagation (Delta)',
        examTag: 'T04 Q1',
        latex: '\\Delta_p w_{tu} = -\\frac{\\partial E_p}{\\partial w_{tu}} = \\delta_t \\, o_u',
        blindLatex: '-\\frac{\\partial E_p}{\\partial w_{tu}} = \\delta_t \\, o_u',
        confusables: [
          '-\\frac{\\partial E_p}{\\partial w_{tu}} = \\delta_u \\, o_t',
          '-\\frac{\\partial E_p}{\\partial w_{tu}} = \\delta_t \\, o_t',
          '-\\frac{\\partial E_p}{\\partial w_{tu}} = -\\delta_t \\, o_u'
        ],
        meaning: 'Variazione del peso $w_{tu}$ (da $u$ a $t$) come prodotto tra segnale d’errore locale $\\delta_t$ e uscita sorgente $o_u$.',
        notationHint: '$\\delta_t = -\\frac{\\partial E_p}{\\partial \\mathrm{net}_t}$ e $\\frac{\\partial \\mathrm{net}_t}{\\partial w_{tu}} = o_u$.',
        tokens: ['\\Delta_p w_{tu}', '=', '-\\frac{\\partial E_p}{\\partial w_{tu}}', '=', '\\delta_t', 'o_u'],
        distractors: ['\\delta_u', 'o_t'],
        cloze: {
          before: '\\Delta_p w_{tu} = \\delta_t \\cdot ',
          after: '',
          answer: 'o_u',
          options: ['o_u', 'o_t', '\\delta_u', 'w_{tu}']
        },
        bug: {
          wrongLatex: '\\Delta_p w_{tu} = \\delta_u \\, o_t',
          prompt: 'Gli indici di questa regola di Backpropagation sono invertiti! Qual è la forma corretta?',
          options: ['\\delta_t \\, o_u (errore del destinatario t × uscita della sorgente u)', '\\delta_t \\, o_t', '\\delta_u \\, o_u', '-\\delta_u \\, o_t'],
          correctIndex: 0,
          explanation: 'Il peso $w_{tu}$ va da sorgente $u$ a destinazione $t$: $\\frac{\\partial \\mathrm{net}_t}{\\partial w_{tu}} = o_u$, quindi $\\Delta_p w_{tu} = \\delta_t o_u$.'
        }
      },
      {
        id: 'u8_bp_out',
        name: 'Segnale di errore unità di uscita (Backprop)',
        examTag: 'T04 Q1',
        latex: '\\delta_k = (d_k - o_k)\\, f\'_k(\\mathrm{net}_k)',
        blindLatex: '(d_k - o_k)\\, f\'_k(\\mathrm{net}_k)',
        confusables: [
          '(d_k - o_k)\\, f_k(\\mathrm{net}_k)',
          '(o_k - d_k)\\, f\'_k(\\mathrm{net}_k)',
          'f\'_j(\\mathrm{net}_j) \\sum_k \\delta_k\\, w_{kj}'
        ],
        meaning: 'Errore locale sull’unità di uscita $k$ con loss $E_p = \\frac{1}{2}\\sum_k (d_k - o_k)^2$.',
        notationHint: 'Punto di partenza della retropropagazione dall’uscita verso l’ingresso.',
        tokens: ['\\delta_k', '=', '(d_k - o_k)', 'f\'_k(\\mathrm{net}_k)'],
        distractors: ['f_k(\\mathrm{net}_k)', '\\sum_j \\delta_j w_{kj}'],
        cloze: {
          before: '\\delta_k = (d_k - o_k)\\,',
          after: '',
          answer: 'f\'_k(\\mathrm{net}_k)',
          options: ['f\'_k(\\mathrm{net}_k)', 'f_k(\\mathrm{net}_k)', 'o_k', 'w_{kj}']
        },
        bug: {
          wrongLatex: '\\delta_k = (d_k - o_k)\\, f_k(\\mathrm{net}_k)',
          prompt: 'Individua il simbolo mancante/errato nel segnale d’errore di uscita $\\delta_k$:',
          options: ['f_k(\\mathrm{net}_k) (deve essere la derivata f\'_k)', '(d_k - o_k)', '\\delta_k', '='],
          correctIndex: 0,
          explanation: 'Dalla regola della catena $\\frac{\\partial o_k}{\\partial \\mathrm{net}_k} = f\'_k(\\mathrm{net}_k)$, la DERIVATA dell’attivazione!'
        }
      },
      {
        id: 'u8_bp_hid',
        name: 'Segnale di errore unità nascosta (Backprop)',
        examTag: 'T04 Q1',
        latex: '\\delta_j = f\'_j(\\mathrm{net}_j) \\sum_k \\delta_k \\, w_{kj}',
        blindLatex: 'f\'_j(\\mathrm{net}_j) \\sum_k \\delta_k \\, w_{kj}',
        confusables: [
          'f\'_j(\\mathrm{net}_j) \\sum_k o_k \\, w_{kj}',
          'f_j(\\mathrm{net}_j) \\sum_k \\delta_k \\, w_{kj}',
          'f\'_j(\\mathrm{net}_j) \\sum_k \\delta_k \\, w_{jk}'
        ],
        meaning: 'Somma pesata degli errori $\\delta_k$ delle unità a valle $k$, moltiplicata per $f\'_j(\\mathrm{net}_j)$.',
        notationHint: 'Risolve il credit assignment problem in tempo lineare $O(\\#W)$.',
        tokens: ['\\delta_j', '=', 'f\'_j(\\mathrm{net}_j)', '\\sum_k', '\\delta_k', 'w_{kj}'],
        distractors: ['(d_j - o_j)', 'w_{jk}'],
        cloze: {
          before: '\\delta_j = f\'_j(\\mathrm{net}_j) \\sum_k ',
          after: '',
          answer: '\\delta_k w_{kj}',
          options: ['\\delta_k w_{kj}', 'o_k w_{kj}', '\\delta_j w_{kj}', '(d_k - o_k)']
        },
        bug: {
          wrongLatex: '\\delta_j = f\'_j(\\mathrm{net}_j) \\sum_k o_k w_{kj}',
          prompt: 'Quale termine dentro la sommatoria di $\\delta_j$ è sbagliato?',
          options: ['o_k (deve essere \\delta_k, l’errore dello strato a valle)', 'w_{kj}', 'f\'_j(\\mathrm{net}_j)', '\\sum_k'],
          correctIndex: 0,
          explanation: 'Si retropropaga l’ERRORE $\\delta_k$ attraverso i pesi $w_{kj}$, non l’uscita $o_k$!'
        }
      }
    ],
    symbols: [
      { left: '$\\delta_t = -\\frac{\\partial E_p}{\\partial \\mathrm{net}_t}$', right: 'Segnale di errore locale dell’unità $t$' },
      { left: '$W^{(2)}W^{(1)}\\mathbf{x}$', right: 'Collasso algebrico degli strati lineari' },
      { left: 'Credit Assignment', right: 'Come attribuire l’errore alle unità nascoste' },
      { left: '$O(\\#W)$', right: 'Complessità lineare della Backpropagation' },
      { left: 'UAT (Cybenko/Hornik)', right: 'Esistenza per 1 strato nascosto su compatti' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T05 Q4',
        statement: 'Impilare più strati nascosti con funzioni di attivazione lineari aumenta il potere espressivo di una rete neurale rispetto a un singolo strato lineare.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'La composizione di trasformazioni lineari/affini è ancora un’unica trasformazione lineare ($W^{(2)}W^{(1)}\\mathbf{x} = W_{\\mathrm{eq}}\\mathbf{x}$): non risolve nemmeno lo XOR.',
          'Impilare strati lineari risolve lo XOR ma soffre di dying ReLU.',
          'Aumenta l’espressività solo se si aggiungono i termini di bias $\\mathbf{b}^{(1)}, \\mathbf{b}^{(2)}$.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T05 Q4). Anche con i bias vale $W^{(2)}(W^{(1)}\\mathbf{x}+\\mathbf{b}^{(1)})+\\mathbf{b}^{(2)} = W_{\\mathrm{eq}}\\mathbf{x}+\\mathbf{b}_{\\mathrm{eq}}$.'
      },
      {
        type: 'mcq',
        examTag: 'T09 Q1',
        prompt: 'Quali sono i 3 limiti pratici del Teorema di Approssimazione Universale (UAT)?',
        options: [
          'Solo esistenza (non dice quante unità $H$ servono, anche esponenziali), nessuna garanzia che GD trovi i pesi, nessuna garanzia di generalizzazione.',
          'Vale solo per la funzione ReLU, richiede almeno 10 strati nascosti e non funziona in $\\mathbb{R}^2$.',
          'Garantisce generalizzazione perfetta ma solo se il training set è infinito.',
          'Richiede una loss convessa e nessun rumore nei dati.'
        ],
        correctIndex: 0,
        explanation: 'L’UAT garantisce l’esistenza teorica dei pesi, ma $H$ può esplodere esponenzialmente (motivando il Deep Learning).'
      }
    ]
  },

  // =========================================================================
  // UNIT 9 — Addestramento pratico delle reti neurali
  // =========================================================================
  {
    id: 9,
    title: 'Addestramento Reti Neurali',
    subtitle: 'Init pesi, Batch/SGD/Mini-batch, Momentum, Early Stopping e Weight Decay',
    color: '#58CC02',
    colorDark: '#46A302',
    examTags: ['T03 Q4', 'T06 Q2', 'T08 Q2', 'T12 Q2'],
    summaryPoints: [
      'Inizializzazione: pesi CASUALI (symmetry breaking!) e PICCOLI (zona lineare non satura delle sigmoidi; o scala fan-in Xavier/Glorot). Mai tutti a zero!',
      'Batch (gradiente esatto, lento/minimi locali) vs On-line/SGD (rumoroso, fugge da minimi locali, poco GPU) vs Mini-batch ($B=32\\text{--}256$, compromesso ottimo + parallelismo GPU).',
      'Momentum: $\\Delta\\mathbf{w}_{\\mathrm{new}} = -\\eta\\nabla E(\\mathbf{w}) + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$ ($\\alpha\\in[0,1)$). Smorza oscillazioni in valli strette e accelera sui plateau (fino a $\\frac{1}{1-\\alpha}$).',
      'Scaling $1/l$ in batch LMS: compensa la crescita lineare del gradiente somma con $l$. Early Stopping (su $VL$!) e Weight Decay ($-2\\lambda\\mathbf{w}$, equivalente a $L_2$).'
    ],
    formulas: [
      {
        id: 'u9_momentum',
        name: 'Discesa del gradiente con Momentum',
        examTag: 'T06 Q2',
        latex: '\\Delta \\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E(\\mathbf{w}) + \\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}}',
        blindLatex: '\\Delta \\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E(\\mathbf{w}) + \\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}}',
        confusables: [
          '\\Delta \\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E(\\mathbf{w}) + \\alpha\\,\\mathbf{w}_{\\mathrm{old}}',
          '\\Delta \\mathbf{w}_{\\mathrm{new}} = +\\eta\\,\\nabla E(\\mathbf{w}) + \\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}}',
          '\\Delta \\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E(\\mathbf{w}) - 2\\lambda\\,\\mathbf{w}'
        ],
        meaning: 'Aggiunge una frazione $\\alpha \\in [0,1)$ del passo precedente per smorzare oscillazioni e accelerare sui plateau.',
        notationHint: 'Poi $\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\Delta\\mathbf{w}_{\\mathrm{new}}$. Su gradiente costante accelera di $\\frac{1}{1-\\alpha}$.',
        tokens: ['\\Delta \\mathbf{w}_{\\mathrm{new}}', '=', '-\\eta\\,\\nabla E(\\mathbf{w})', '+', '\\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}}'],
        distractors: ['- 2\\lambda \\mathbf{w}', '+\\eta\\,\\nabla E(\\mathbf{w})'],
        cloze: {
          before: '\\Delta \\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E(\\mathbf{w}) + ',
          after: '',
          answer: '\\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}}',
          options: ['\\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}}', '\\alpha\\,\\mathbf{w}', '-2\\lambda\\,\\mathbf{w}', '\\frac{1}{l}\\Delta \\mathbf{w}_{\\mathrm{old}}']
        },
        bug: {
          wrongLatex: '\\Delta \\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E(\\mathbf{w}) + \\alpha\\,\\mathbf{w}_{\\mathrm{old}}',
          prompt: 'Individua l’errore sottile in questa equazione del Momentum:',
          options: ['\\alpha\\,\\mathbf{w}_{\\mathrm{old}} (deve essere \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}!)', '-\\eta\\,\\nabla E(\\mathbf{w})', '\\Delta \\mathbf{w}_{\\mathrm{new}}', '='],
          correctIndex: 0,
          explanation: 'Il momentum accumula l’AGGIORNAMENTO precedente $\\Delta\\mathbf{w}_{\\mathrm{old}}$, non il vettore dei pesi $\\mathbf{w}_{\\mathrm{old}}$!'
        }
      },
      {
        id: 'u9_weight_decay',
        name: 'Regola di aggiornamento Weight Decay (L2)',
        examTag: 'T08 Q2',
        latex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}} - 2\\lambda\\,\\mathbf{w} = (1 - 2\\lambda)\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}',
        blindLatex: '(1 - 2\\lambda)\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}',
        confusables: [
          '(1 + 2\\lambda)\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}',
          '(1 - \\lambda^2)\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}',
          '\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}} + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}'
        ],
        meaning: 'Fa decadere ogni peso verso zero proporzionalmente al suo valore; deriva dal gradiente della penalità $L_2$.',
        notationHint: 'Nelle slide del corso $\\lambda$ nella regola assorbe $\\eta$ ($\\lambda_{\\mathrm{wd}} = \\eta\\lambda$).',
        tokens: ['\\mathbf{w}_{\\mathrm{new}}', '=', '(1 - 2\\lambda)\\mathbf{w}', '+', '\\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}'],
        distractors: ['(1 + 2\\lambda)\\mathbf{w}', '+ \\alpha \\Delta \\mathbf{w}_{\\mathrm{old}}'],
        cloze: {
          before: '\\mathbf{w}_{\\mathrm{new}} = ',
          after: '\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}',
          answer: '(1 - 2\\lambda)',
          options: ['(1 - 2\\lambda)', '(1 + 2\\lambda)', '(1 - \\lambda^2)', '2\\lambda']
        },
        bug: {
          wrongLatex: '\\mathbf{w}_{\\mathrm{new}} = (1 + 2\\lambda)\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}',
          prompt: 'Quale segno trasforma il Weight Decay in esplosione dei pesi?',
          options: ['(1 + 2\\lambda) (deve essere 1 - 2\\lambda)', '+ \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}}', '\\mathbf{w}_{\\mathrm{new}}', '='],
          correctIndex: 0,
          explanation: 'Derivando $+\\lambda\\|\\mathbf{w}\\|^2$ e andando lungo il gradiente NEGATIVO si ottiene $-2\\lambda\\mathbf{w}$, cioè $(1 - 2\\lambda)\\mathbf{w}$.'
        }
      },
      {
        id: 'u9_lr_scale',
        name: 'Scaling del learning rate in Batch LMS',
        examTag: 'T06 Q2',
        latex: '\\eta\' = \\frac{\\eta}{l}',
        blindLatex: '\\eta\' = \\frac{\\eta}{l}',
        confusables: [
          '\\eta\' = \\eta \\cdot l',
          '\\eta\' = \\frac{\\eta}{n}',
          '\\eta\' = \\frac{\\eta}{1 - \\alpha}'
        ],
        meaning: 'Compensa la crescita lineare della somma dei gradienti su tutti gli $l$ esempi in modalità batch.',
        notationHint: 'Equivale a minimizzare l’errore medio $\\frac{1}{l}\\sum_p E_p$ invece della somma, evitando overshooting.',
        tokens: ['\\eta\'', '=', '\\frac{\\eta}{l}'],
        distractors: ['\\eta \\cdot l', '\\frac{\\eta}{n}'],
        cloze: {
          before: '\\eta\' = ',
          after: '\\quad (\\text{modalità batch su } l \\text{ esempi})',
          answer: '\\frac{\\eta}{l}',
          options: ['\\frac{\\eta}{l}', '\\eta \\cdot l', '\\frac{\\eta}{\\alpha}', '\\frac{1}{1-\\alpha}']
        },
        bug: {
          wrongLatex: '\\eta\' = \\eta \\cdot l \\quad (\\text{in batch LMS})',
          prompt: 'Perché moltiplicare $\\eta$ per $l$ in batch LMS è sbagliato?',
          options: ['Va DIVISO per $l$ ($\\eta/l$), perché il gradiente batch cresce già linearmente con $l$', 'Va diviso per $n$', 'Va elevato al quadrato', 'Nulla'],
          correctIndex: 0,
          explanation: 'In batch $E_{\\mathrm{tot}} = \\sum_{p=1}^l E_p$ scala con $l$: dividere $\\eta$ per $l$ rende il passo indipendente dalla taglia del dataset.'
        }
      },
      {
        id: 'u9_momentum_gain',
        name: 'Fattore di accelerazione del Momentum su plateau',
        examTag: 'T06 Q2',
        latex: '1 + \\alpha + \\alpha^2 + \\dots = \\frac{1}{1 - \\alpha}',
        blindLatex: '\\frac{1}{1 - \\alpha}',
        confusables: [
          '\\frac{1}{1 + \\alpha}',
          '1 - \\alpha',
          '\\frac{\\alpha}{1 + \\alpha}'
        ],
        meaning: 'Somma geometrica dei passi coerenti accumulati su un plateau piatto con gradiente costante.',
        notationHint: 'Con $\\alpha = 0.9$, il passo effettivo aumenta fino a $10\\times$!',
        tokens: ['1', '\\div', '(', '1', '-', '\\alpha', ')'],
        distractors: ['+', '\\alpha^2'],
        cloze: {
          before: '1 + \\alpha + \\alpha^2 + \\dots = ',
          after: '\\quad (0 \\le \\alpha < 1)',
          answer: '\\frac{1}{1 - \\alpha}',
          options: ['\\frac{1}{1 - \\alpha}', '\\frac{1}{1 + \\alpha}', '1 - \\alpha', '\\frac{\\eta}{1 - \\alpha}']
        },
        bug: {
          wrongLatex: '1 + \\alpha + \\alpha^2 + \\dots = \\frac{1}{1 + \\alpha}',
          prompt: 'Qual è l’errore nella serie geometrica del Momentum?',
          options: ['1 + \\alpha al denominatore (deve essere 1 - \\alpha)', '1 al numeratore', '\\alpha^2', 'Nulla'],
          correctIndex: 0,
          explanation: 'Per $|\\alpha|\\lt 1$, $\\sum_{k=0}^\\infty \\alpha^k = \\frac{1}{1-\\alpha}$ (con $\\alpha=0.9$ vale $10$, non $0.52$!).'
        }
      }
    ],
    symbols: [
      { left: 'Symmetry Breaking', right: 'Inizializzazione casuale per differenziare le unità nascoste' },
      { left: '$\\frac{1}{1-\\alpha}$', right: 'Fattore di accelerazione del Momentum su plateau' },
      { left: 'Early Stopping', right: 'Arresto al minimo dell’errore su $VL$ (mai su $TS$!)' },
      { left: 'Mini-batch ($B=32\\text{--}256$)', right: 'Miglior compromesso varianza/stocasticità + GPU' },
      { left: 'Glorot / Xavier', right: 'Scala i pesi con $1/\\sqrt{\\text{fan-in}}$' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T03 Q4',
        statement: 'Inizializzare tutti i pesi di un Multi-Layer Perceptron a zero è un buon punto di partenza neutro.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Tutte le unità nascoste calcolano lo stesso output e ricevono lo stesso gradiente: la simmetria non si rompe mai (e i gradienti nascosti possono annullarsi). Servono pesi casuali piccoli.',
          'I pesi a zero causano sempre esplosione del gradiente alla prima epoca.',
          'I pesi vanno inizializzati tutti uguali a $+1$ invece che a $0$.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T03 Q4). Pesi casuali rompono la simmetria; pesi piccoli tengono le sigmoidi lontane dalla saturazione.'
      },
      {
        type: 'mcq',
        examTag: 'T08 Q2',
        prompt: 'Perché l’Early Stopping (fermarsi al minimo $t^*$ di errore su $VL$) agisce come regolarizzatore implicito?',
        options: [
          'Partendo da pesi piccoli (zona quasi lineare), fermarsi presto limita la crescita della norma dei pesi e della capacità effettiva.',
          'Perché azzera automaticamente metà dei pesi tramite norma $L_1$.',
          'Perché riduce il numero di esempi del training set.',
          'Perché rende convessa la funzione di loss dell’MLP.'
        ],
        correctIndex: 0,
        explanation: 'All’inizio i pesi sono piccoli (bassa complessità); col procedere delle epoche crescono e le sigmoidi saturano andando in overfitting.'
      }
    ]
  },

  // =========================================================================
  // UNIT 10 — Support Vector Machines, Kernel e SVR
  // =========================================================================
  {
    id: 10,
    title: 'SVM, Kernel e SVR',
    subtitle: 'Primale/duale hard-margin, soft-margin (ξ, C), Mercer, RBF e SVR',
    color: '#1CB0F6',
    colorDark: '#1899D6',
    examTags: ['Demo', 'T02 Q3', 'T05 Q3', 'T06 Q4', 'T08 Q3', 'T11 Q3', 'T12 Q4'],
    summaryPoints: [
      'Hard-margin Primale: $\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w}$ s.t. $d_i(\\mathbf{w}^T\\mathbf{x}_i+b)\\ge 1$. Margine $\\rho = 2/\\|\\mathbf{w}\\|$.',
      'Duale: $\\max Q(\\boldsymbol{\\alpha}) = \\sum \\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j$ s.t. $\\sum \\alpha_i d_i = 0$, $\\alpha_i \\ge 0$. Support Vector $\\iff \\alpha_i > 0$.',
      'Bound di Vapnik sul margine: $VC \\le \\min(\\lceil D^2/\\rho^2\\rceil, m_0) + 1$ — indipendente da $m_0$ (anche $m_0=\\infty$ con RBF!).',
      'Soft-margin: $+C\\sum \\xi_i$, vincoli $d_i(\\mathbf{w}^T\\mathbf{x}_i+b)\\ge 1-\\xi_i, \\xi_i\\ge 0$ (nel duale $0\\le\\alpha_i\\le C$). $\\xi_i=0$ fuori/sul margine, $0\\lt \\xi_i\\lt 1$ nel margine corretto, $\\xi_i>1$ errato.',
      'Kernel Trick: $k(\\mathbf{x}_i,\\mathbf{x}_j)=\\Phi(\\mathbf{x}_i)^T\\Phi(\\mathbf{x}_j)$; Mercer $\\iff$ simmetrico e Gram PSD. SVR usa loss $\\varepsilon$-insensitive con due slack $\\xi_i, \\xi\'_i$.'
    ],
    formulas: [
      {
        id: 'u10_svm_primal',
        name: 'Problema Primale SVM Hard-Margin',
        examTag: 'Demo',
        latex: '\\min_{\\mathbf{w}, b}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} \\quad \\text{s.t.} \\quad d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1',
        blindLatex: '\\min_{\\mathbf{w}, b}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} \\quad \\text{s.t.} \\quad d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1',
        confusables: [
          '\\max_{\\mathbf{w}, b}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} \\quad \\text{s.t.} \\quad d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1',
          '\\min_{\\mathbf{w}, b}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} \\quad \\text{s.t.} \\quad d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\le 1',
          '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^N \\xi_i \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i+b)\\ge 1-\\xi_i'
        ],
        meaning: 'Massimizza il margine $\\rho = 2/\\|\\mathbf{w}\\|$ separando correttamente tutti gli $N$ esempi.',
        notationHint: 'Notazione d’esame SVM: bias $b$, $N$ pattern ($i=1,\\dots,N$).',
        tokens: ['\\min_{\\mathbf{w}, b}', '\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}', '\\text{s.t.}', 'd_i(\\mathbf{w}^T\\mathbf{x}_i + b)', '\\ge 1'],
        distractors: ['\\max_{\\mathbf{w}, b}', '\\le 1'],
        cloze: {
          before: '\\min_{\\mathbf{w}, b}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} \\quad \\text{s.t.} \\quad ',
          after: ' \\ge 1',
          answer: 'd_i(\\mathbf{w}^T\\mathbf{x}_i + b)',
          options: ['d_i(\\mathbf{w}^T\\mathbf{x}_i + b)', '(\\mathbf{w}^T\\mathbf{x}_i + b)', 'd_i - (\\mathbf{w}^T\\mathbf{x}_i + b)', '\\alpha_i d_i']
        },
        bug: {
          wrongLatex: '\\max_{\\mathbf{w}, b}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} \\quad \\text{s.t.} \\quad d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1',
          prompt: 'Quale operatore rende errato il problema primale SVM hard-margin?',
          options: ['\\max_{\\mathbf{w}, b} (si MINIMIZZA \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} per massimizzare \\rho=2/\\|\\mathbf{w}\\|)', 'd_i(\\mathbf{w}^T\\mathbf{x}_i + b)', '\\ge 1', '\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}'],
          correctIndex: 0,
          explanation: 'Poiché il margine è $\\rho = 2/\\|\\mathbf{w}\\|$, massimizzare $\\rho$ equivale a MINIMIZZARE $\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}$!'
        }
      },
      {
        id: 'u10_svm_dual',
        name: 'Problema Duale SVM Hard-Margin',
        examTag: 'T02 Q3',
        latex: '\\max_{\\boldsymbol{\\alpha}}\\; \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i=1}^{N}\\sum_{j=1}^{N}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j \\quad \\text{s.t. } \\sum_{i=1}^{N}\\alpha_i d_i = 0,\\; \\alpha_i \\ge 0',
        blindLatex: '\\max_{\\boldsymbol{\\alpha}}\\; \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j \\quad \\text{s.t. } \\sum_{i=1}^{N}\\alpha_i d_i = 0,\\; \\alpha_i \\ge 0',
        confusables: [
          '\\max_{\\boldsymbol{\\alpha}}\\; \\sum_{i=1}^{N}\\alpha_i + \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j \\quad \\text{s.t. } \\sum_{i=1}^{N}\\alpha_i d_i = 0,\\; \\alpha_i \\ge 0',
          '\\min_{\\boldsymbol{\\alpha}}\\; \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j \\quad \\text{s.t. } \\sum_{i=1}^{N}\\alpha_i = 0,\\; \\alpha_i \\ge 0',
          '\\max_{\\boldsymbol{\\alpha}}\\; \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j \\mathbf{x}_i^T\\mathbf{x}_j \\quad \\text{s.t. } \\sum_{i=1}^{N}\\alpha_i d_i = 1,\\; \\alpha_i \\ge 0'
        ],
        meaning: 'Massimizza $Q(\\boldsymbol{\\alpha})$ usando i dati solo tramite prodotti scalari $\\mathbf{x}_i^T\\mathbf{x}_j$.',
        notationHint: 'Support Vector $\\iff \\alpha_i > 0$ (complementarità KKT).',
        tokens: ['\\max_{\\boldsymbol{\\alpha}}', '\\sum_i \\alpha_i', '-', '\\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j', '\\text{s.t. } \\sum \\alpha_i d_i = 0, \\alpha_i \\ge 0'],
        distractors: ['+', '\\alpha_i \\le 0'],
        cloze: {
          before: '\\max_{\\boldsymbol{\\alpha}}\\; \\sum \\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j \\quad \\text{s.t. } ',
          after: ',\\; \\alpha_i \\ge 0',
          answer: '\\sum_{i=1}^N \\alpha_i d_i = 0',
          options: ['\\sum_{i=1}^N \\alpha_i d_i = 0', '\\sum_{i=1}^N \\alpha_i = 1', '\\sum_{i=1}^N \\alpha_i d_i \\ge 1', '\\alpha_i d_i = 0']
        },
        bug: {
          wrongLatex: '\\max_{\\boldsymbol{\\alpha}}\\; \\sum_i \\alpha_i + \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j',
          prompt: 'Trova il segno errato nell’obiettivo duale della SVM:',
          options: ['+ \\frac{1}{2} (deve essere MENO \\frac{1}{2}!)', '\\max_{\\boldsymbol{\\alpha}}', '\\sum_i \\alpha_i', 'd_i d_j \\mathbf{x}_i^T\\mathbf{x}_j'],
          correctIndex: 0,
          explanation: 'Nel duale da massimizzare il termine quadratico ha segno MENO: $\\sum \\alpha_i - \\frac{1}{2}\\sum\\sum \\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j$.'
        }
      },
      {
        id: 'u10_svm_soft',
        name: 'Problema Primale SVM Soft-Margin',
        examTag: 'T05 Q3',
        latex: '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}\\xi_i \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 - \\xi_i,\\; \\xi_i \\ge 0',
        blindLatex: '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}\\xi_i \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 - \\xi_i,\\; \\xi_i \\ge 0',
        confusables: [
          '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}\\xi_i \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 + \\xi_i,\\; \\xi_i \\ge 0',
          '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} - C\\sum_{i=1}^{N}\\xi_i \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 - \\xi_i,\\; \\xi_i \\ge 0',
          '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}, \\boldsymbol{\\xi}\'}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}(\\xi_i + \\xi\'_i)'
        ],
        meaning: 'Rilassa i vincoli con le variabili slack $\\xi_i \\ge 0$ penalizzate dal parametro $C > 0$.',
        notationHint: 'Nel duale soft-margin il vincolo diventa $0 \\le \\alpha_i \\le C$.',
        tokens: ['\\min', '\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}', '+ C\\sum_{i=1}^N \\xi_i', '\\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 - \\xi_i', ',\\; \\xi_i \\ge 0'],
        distractors: ['\\ge 1 + \\xi_i', '- C\\sum \\xi_i'],
        cloze: {
          before: 'd_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge ',
          after: ',\\quad \\xi_i \\ge 0',
          answer: '1 - \\xi_i',
          options: ['1 - \\xi_i', '1 + \\xi_i', '\\xi_i - 1', 'C - \\xi_i']
        },
        bug: {
          wrongLatex: 'd_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 + \\xi_i, \\quad \\xi_i \\ge 0',
          prompt: 'Perché questo vincolo soft-margin è sbagliato?',
          options: ['1 + \\xi_i (deve essere 1 - \\xi_i per rilassare il margine!)', '\\xi_i \\ge 0', 'd_i(\\mathbf{w}^T\\mathbf{x}_i + b)', '\\ge'],
          correctIndex: 0,
          explanation: 'Le slack $\\xi_i \\ge 0$ RILASSANO il vincolo: serve $1 - \\xi_i$ (con $+\\xi_i$ diventerebbe più restrittivo!).'
        }
      },
      {
        id: 'u10_vapnik_margin',
        name: 'Bound di Vapnik su VC-dim con margine',
        examTag: 'T12 Q4',
        latex: '\\mathrm{VC}(H) \\le \\min\\!\\left(\\left\\lceil\\frac{D^2}{\\rho^2}\\right\\rceil, m_0\\right) + 1',
        blindLatex: '\\min\\!\\left(\\left\\lceil\\frac{D^2}{\\rho^2}\\right\\rceil, m_0\\right) + 1',
        confusables: [
          '\\min\\!\\left(\\left\\lceil\\frac{\\rho^2}{D^2}\\right\\rceil, m_0\\right) + 1',
          '\\max\\!\\left(\\left\\lceil\\frac{D^2}{\\rho^2}\\right\\rceil, m_0\\right) + 1',
          '\\min\\!\\left(\\left\\lceil\\frac{D}{\\rho}\\right\\rceil, m_0\\right) - 1'
        ],
        meaning: 'La capacità effettiva dipende dal margine $\\rho$ e dal diametro $D$, indipendentemente dalla dimensione $m_0$.',
        notationHint: 'Equivalente a $\\min(R_s^2\\|\\mathbf{w}\\|^2, m_0) + 1$ con $R_s = D/2$ e $\\rho = 2/\\|\\mathbf{w}\\|$.',
        tokens: ['\\mathrm{VC}(H)', '\\le', '\\min\\big(', '\\lceil D^2 / \\rho^2 \\rceil', ',\\; m_0\\big)', '+ 1'],
        distractors: ['\\max(', '\\rho^2 / D^2'],
        cloze: {
          before: '\\mathrm{VC}(H) \\le \\min\\!\\left(',
          after: ',\\; m_0\\right) + 1',
          answer: '\\lceil D^2 / \\rho^2 \\rceil',
          options: ['\\lceil D^2 / \\rho^2 \\rceil', '\\lceil \\rho^2 / D^2 \\rceil', 'D \\cdot \\rho', 'C \\cdot m_0']
        },
        bug: {
          wrongLatex: '\\mathrm{VC}(H) \\le \\min\\!\\left(\\frac{\\rho^2}{D^2}, m_0\\right) + 1',
          prompt: 'Quale frazione è capovolta nel bound di Vapnik sul margine?',
          options: ['\\rho^2 / D^2 (deve essere D^2 / \\rho^2: margine grande \\Rightarrow VC piccola!)', 'm_0', '+ 1', '\\min'],
          correctIndex: 0,
          explanation: 'Più grande è il margine $\\rho$, più PICCOLA è la VC-dimension: quindi $\\rho^2$ sta al denominatore ($D^2/\\rho^2$)!'
        }
      },
      {
        id: 'u10_kernel_rbf',
        name: 'Kernel Gaussiano RBF',
        examTag: 'T08 Q3',
        latex: 'k(\\mathbf{x}, \\mathbf{x}\') = \\exp\\!\\left(-\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}\\right)',
        blindLatex: '\\exp\\!\\left(-\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}\\right)',
        confusables: [
          '\\exp\\!\\left(+\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}\\right)',
          '\\exp\\!\\left(-\\frac{\\mathbf{x}^T \\mathbf{x}\'}{2\\sigma^2}\\right)',
          '(\\mathbf{x}^T \\mathbf{x}\' + c)^p'
        ],
        meaning: 'Mappa implicitamente in uno spazio di Hilbert infinito-dimensionale tramite $k(\\mathbf{x}_i,\\mathbf{x}_j)=\\Phi(\\mathbf{x}_i)^T\\Phi(\\mathbf{x}_j)$.',
        notationHint: 'Anche scritto $\\exp(-\\gamma\\|\\mathbf{x}-\\mathbf{x}\'\\|^2)$ con $\\gamma = 1/(2\\sigma^2)$. Decisione: $\\mathrm{sign}(\\sum_i \\alpha_{o,i} d_i k(\\mathbf{x}_i,\\mathbf{x})+b_o)$.',
        tokens: ['k(\\mathbf{x}, \\mathbf{x}\')', '=', '\\exp\\Big(', '-\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}', '\\Big)'],
        distractors: ['+\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}', '\\mathbf{x}^T \\mathbf{x}\''],
        cloze: {
          before: 'k(\\mathbf{x}, \\mathbf{x}\') = \\exp\\!\\left(',
          after: '\\right)',
          answer: '-\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}',
          options: ['-\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}', '+\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}', '-\\frac{\\mathbf{x}^T\\mathbf{x}\'}{2\\sigma^2}', '(\\mathbf{x}^T\\mathbf{x}\'+c)^p']
        },
        bug: {
          wrongLatex: 'k(\\mathbf{x}, \\mathbf{x}\') = \\exp\\!\\left(+\\frac{\\|\\mathbf{x}-\\mathbf{x}\'\\|^2}{2\\sigma^2}\\right)',
          prompt: 'Quale segno distrugge questo kernel Gaussiano RBF?',
          options: ['Segno $+$ nell’esponente (serve $-$ così punti vicini hanno similarità alta)', '2\\sigma^2', '\\|\\mathbf{x}-\\mathbf{x}\'\\|^2', '\\exp'],
          correctIndex: 0,
          explanation: 'Serve il segno MENO: per $\\mathbf{x}=\\mathbf{x}\'$ vale $1$, e decresce verso $0$ al crescere della distanza.'
        }
      },
      {
        id: 'u10_svr',
        name: 'Loss ε-insensitive e Primale SVR',
        examTag: 'T11 Q3',
        latex: '\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}(\\xi_i + \\xi\'_i), \\quad L_\\varepsilon(d,y)=\\max(0, |d-y|-\\varepsilon)',
        blindLatex: '\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}(\\xi_i + \\xi\'_i)',
        confusables: [
          '\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}(\\xi_i - \\xi\'_i)',
          '\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}\\xi_i',
          '\\max \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^{N}(\\xi_i + \\xi\'_i)'
        ],
        meaning: 'Tollera errori entro il tubo $\\pm\\varepsilon$ con loss nulla, preservando la sparsità dei Support Vector.',
        notationHint: 'Due slack: $\\xi_i$ sopra $+\\varepsilon$, $\\xi\'_i$ sotto $-\\varepsilon$. SV = punti sul bordo o fuori dal tubo.',
        tokens: ['\\min', '\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}', '+ C\\sum_{i=1}^N', '(\\xi_i + \\xi\'_i)'],
        distractors: ['(\\xi_i - \\xi\'_i)', '+ \\varepsilon'],
        cloze: {
          before: 'L_\\varepsilon(d, y) = \\begin{cases} 0 & |d-y|\\le\\varepsilon \\\\ ',
          after: ' & |d-y|>\\varepsilon \\end{cases}',
          answer: '|d-y| - \\varepsilon',
          options: ['|d-y| - \\varepsilon', '(d-y)^2', '|d-y| + \\varepsilon', '\\varepsilon - |d-y|']
        },
        bug: {
          wrongLatex: '\\Psi(\\mathbf{w}, \\boldsymbol{\\xi}, \\boldsymbol{\\xi}\') = \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^N (\\xi_i - \\xi\'_i)',
          prompt: 'Individua l’errore nella funzione obiettivo primale della SVR:',
          options: ['(\\xi_i - \\xi\'_i) (entrambe le slack non negative vanno SOMMATE: \\xi_i + \\xi\'_i)', 'C\\sum_{i=1}^N', '\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}', 'Nulla'],
          correctIndex: 0,
          explanation: 'Sia gli sforamenti sopra ($\\xi_i\\ge 0$) sia quelli sotto ($\\xi\'_i\\ge 0$) vanno penalizzati positivamente: $+C\\sum(\\xi_i+\\xi\'_i)$.'
        }
      }
    ],
    symbols: [
      { left: '$\\xi_i = 0$', right: 'Corretto, fuori o sul bordo del margine' },
      { left: '$0 < \\xi_i < 1$', right: 'Dentro il margine ma lato corretto' },
      { left: '$\\xi_i > 1$', right: 'Classificato male (lato sbagliato)' },
      { left: 'Teorema di Mercer', right: 'Matrice di Gram $K_{ij}=k(\\mathbf{x}_i,\\mathbf{x}_j)$ simmetrica e PSD' },
      { left: 'SV nella SVR', right: 'Solo i punti sul bordo o fuori dal tubo $\\varepsilon$' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T06 Q4',
        statement: 'Poiché le SVM risolvono un problema quadratico convesso con minimo globale unico, sono immuni all’overfitting e la scelta degli iperparametri non è critica.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'La convessità garantisce solo l’ottimo del training objective, non la generalizzazione: $C$ grande o $\\gamma$ RBF grande ($\\sigma$ piccolo) causano grave overfitting.',
          'Le SVM risolvono un problema non convesso con molti minimi locali.',
          'Solo il parametro $C$ influisce sull’overfitting; i parametri del kernel non cambiano la capacità.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T06 Q4). Serve model selection rigorosa congiunta su $(C, \\gamma)$ tramite CV!'
      },
      {
        type: 'tf',
        examTag: 'T12 Q4',
        statement: 'In una SVM, mappare gli input in uno spazio delle feature di dimensione altissima o infinita porta necessariamente a grave overfitting per la curse of dimensionality.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Per il bound di Vapnik $VC \\le \\min(D^2/\\rho^2, m_0)+1$, massimizzare il margine $\\rho$ controlla la capacità indipendentemente dalla dimensione $m_0$ (anche $m_0=\\infty$).',
          'Perché il kernel trick riduce sempre lo spazio delle feature a 2 dimensioni.',
          'Perché le SVM hanno sempre $VC = 3$.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T12 Q4). Il margine ampio $\\rho$ svincola la VC-dimension da $m_0$ (purché $C$ e kernel siano ben scelti).'
      }
    ]
  },

  // =========================================================================
  // UNIT 11 — CNN, Deep Learning e Reti Randomizzate
  // =========================================================================
  {
    id: 11,
    title: 'CNN, Deep e Randomizzate',
    subtitle: 'Convoluzione/Pooling, Deep vs Shallow, Vanishing, ReLU e RVFL/ELM',
    color: '#CE82FF',
    colorDark: '#A560E8',
    examTags: ['T01 Q3', 'T11 Q2', 'Demo', 'T09 Q4', 'T04 Q3', 'T10 Q1', 'T09 Q2'],
    summaryPoints: [
      'CNN: campi recettivi locali + weight sharing $\\implies$ drastica riduzione dei parametri (dipendono dal filtro, non dai pixel!), equivarianza (conv), invarianza locale (pooling).',
      'Deep vs Shallow (Demo): falso che Deep sia strettamente più espressivo (UAT); il vantaggio è l’EFFICIENZA rappresentativa (es. parità $n$ bit: $3(n-1)$ vs $2^{n-1}+1$ porte).',
      'Rappresentazioni distribuite ($O(2^k)$ regioni, generalizzazione combinatoria) vs locali ($O(k)$ regioni, curse of dimensionality).',
      'Vanishing gradient: prodotto di $M-l$ Jacobiani ($f\'\\le 0.25$ per sigmoide $\\implies$ decadimento esponenziale). Mitigazioni: ReLU, ResNet skip connections, BatchNorm, Xavier/He.',
      'RVFL/ELM: strato nascosto casuale fisso $\\mathbf{h}=f(W\\mathbf{x})$, readout lineare chiuso Ridge $\\mathbf{w}^{\\mathrm{out}}=(H^T H+\\lambda I)^{-1}H^T\\mathbf{d}$.'
    ],
    formulas: [
      {
        id: 'u11_conv1d',
        name: 'Convoluzione discreta 1D (filtro taglia 3)',
        examTag: 'T11 Q2',
        latex: '\\mathrm{out}_t = \\sum_{i=1}^{3} w_i\\, x_{t + i - 2} = w_1 x_{t-1} + w_2 x_t + w_3 x_{t+1}',
        blindLatex: '\\sum_{i=1}^{3} w_i\\, x_{t + i - 2} = w_1 x_{t-1} + w_2 x_t + w_3 x_{t+1}',
        confusables: [
          '\\sum_{i=1}^{3} w_{t,i}\\, x_{t + i - 2} = w_{t,1} x_{t-1} + w_{t,2} x_t + w_{t,3} x_{t+1}',
          '\\max(x_{t-1},\\; x_t,\\; x_{t+1})',
          '\\sum_{i=1}^{3} w_i\\, x_{t \\cdot i}'
        ],
        meaning: 'Somma pesata locale con pesi condivisi $(w_1,w_2,w_3)$ scorrevole lungo la sequenza.',
        notationHint: 'Dimensione uscita con padding $p$ e stride $s$: $\\lfloor(H+2p-k)/s\\rfloor + 1$.',
        tokens: ['\\mathrm{out}_t', '=', 'w_1 x_{t-1}', '+', 'w_2 x_t', '+', 'w_3 x_{t+1}'],
        distractors: ['w_{t,1} x_{t-1}', '\\max(x_{t-1}, x_t)'],
        cloze: {
          before: '\\mathrm{out}_t = \\sum_{i=1}^{3} w_i\\,',
          after: ' = w_1 x_{t-1} + w_2 x_t + w_3 x_{t+1}',
          answer: 'x_{t + i - 2}',
          options: ['x_{t + i - 2}', 'x_{t \\cdot i}', 'x_i', 'x_{t - 3}']
        },
        bug: {
          wrongLatex: '\\mathrm{out}_t = w_{t,1} x_{t-1} + w_{t,2} x_t + w_{t,3} x_{t+1}',
          prompt: 'Quale proprietà chiave delle CNN viene violata dagli indici $w_{t,i}$?',
          options: ['Weight sharing: i pesi del filtro devono essere uguali ($w_1,w_2,w_3$) per ogni posizione $t$', 'Località spaziale', 'Non linearità', 'Nulla'],
          correctIndex: 0,
          explanation: 'Nel weight sharing lo stesso filtro $(w_1,w_2,w_3)$ scorre su tutte le posizioni $t$ senza dipendere da $t$!'
        }
      },
      {
        id: 'u11_vanishing',
        name: 'Chain rule profonda (Causa del Vanishing Gradient)',
        examTag: 'T04 Q3',
        latex: '\\frac{\\partial F}{\\partial w_l} = \\frac{\\partial F_M}{\\partial \\mathbf{h}_{M-1}} \\cdot \\frac{\\partial F_{M-1}}{\\partial \\mathbf{h}_{M-2}} \\cdots \\frac{\\partial F_{l+1}}{\\partial \\mathbf{h}_l} \\cdot \\frac{\\partial F_l}{\\partial w_l}',
        blindLatex: '\\frac{\\partial F_M}{\\partial \\mathbf{h}_{M-1}} \\cdot \\frac{\\partial F_{M-1}}{\\partial \\mathbf{h}_{M-2}} \\cdots \\frac{\\partial F_{l+1}}{\\partial \\mathbf{h}_l} \\cdot \\frac{\\partial F_l}{\\partial w_l}',
        confusables: [
          '\\frac{\\partial F_M}{\\partial \\mathbf{h}_{M-1}} + \\frac{\\partial F_{M-1}}{\\partial \\mathbf{h}_{M-2}} + \\dots + \\frac{\\partial F_l}{\\partial w_l}',
          '\\frac{\\partial F_l}{\\partial w_l} \\cdot \\frac{1}{M - l}',
          '\\mathbf{h}_{l-1} + \\mathcal{F}(\\mathbf{h}_{l-1})'
        ],
        meaning: 'Prodotto di $M-l$ matrici Jacobiane: se le norme sono $\\lt 1$ (es. sigmoide $f\'\\le 0.25$), il gradiente decade esponenzialmente.',
        notationHint: 'ResNet usa $\\mathbf{h}_l = \\mathbf{h}_{l-1} + \\mathcal{F}(\\mathbf{h}_{l-1})$ come autostrada additiva per il gradiente.',
        tokens: ['\\frac{\\partial F}{\\partial w_l}', '=', '\\frac{\\partial F_M}{\\partial \\mathbf{h}_{M-1}}', '\\cdots', '\\frac{\\partial F_{l+1}}{\\partial \\mathbf{h}_l}', '\\frac{\\partial F_l}{\\partial w_l}'],
        distractors: ['+', '\\sum_{i=l}^M'],
        cloze: {
          before: '\\text{Connessione residuale (ResNet): } \\mathbf{h}_l = ',
          after: ' + \\mathcal{F}(\\mathbf{h}_{l-1})',
          answer: '\\mathbf{h}_{l-1}',
          options: ['\\mathbf{h}_{l-1}', '0', 'f\'(\\mathbf{h}_{l-1})', '\\lambda \\mathbf{w}']
        },
        bug: {
          wrongLatex: '\\frac{\\partial F}{\\partial w_l} = \\sum_{i=l+1}^{M} \\frac{\\partial F_i}{\\partial \\mathbf{h}_{i-1}}',
          prompt: 'Perché questa formula non spiega il decadimento esponenziale del vanishing gradient?',
          options: ['Usa una SOMMA invece del PRODOTTO di Jacobiani della chain rule', 'Manca $1/M$', 'Manca $w_0$', 'Nulla'],
          correctIndex: 0,
          explanation: 'È il PRODOTTO di $M-l$ fattori $\\lt 1$ (chain rule) a causare il decadimento esponenziale negli strati iniziali!'
        }
      },
      {
        id: 'u11_relu',
        name: 'Funzione di attivazione ReLU e derivata',
        examTag: 'T10 Q1',
        latex: 'f(x) = \\max(0, x), \\qquad f\'(x) = \\begin{cases} 0 & x < 0 \\\\ 1 & x > 0 \\end{cases}',
        blindLatex: 'f(x) = \\max(0, x), \\qquad f\'(x) = \\begin{cases} 0 & x < 0 \\\\ 1 & x > 0 \\end{cases}',
        confusables: [
          'f(x) = \\max(0, x), \\qquad f\'(x) = \\begin{cases} 0 & x < 0 \\\\ x & x > 0 \\end{cases}',
          'f(x) = \\min(0, x), \\qquad f\'(x) = \\begin{cases} 1 & x < 0 \\\\ 0 & x > 0 \\end{cases}',
          'f(x) = |x|, \\qquad f\'(x) = \\begin{cases} -1 & x < 0 \\\\ 1 & x > 0 \\end{cases}'
        ],
        meaning: 'Attivazione lineare a tratti non saturante sul semiasse positivo: derivata costante $1$ per $x>0$.',
        notationHint: 'Pro: no vanishing ($x>0$), veloce, sparsità. Contro: Dying ReLU ($\\mathrm{net}\\lt 0$ sempre).',
        tokens: ['f(x)', '=', '\\max(0, x)', ',\\quad', 'f\'(x)=1 \\text{ per } x>0'],
        distractors: ['\\min(0, x)', 'f\'(x) = x'],
        cloze: {
          before: 'f(x) = ',
          after: ', \\quad f\'(x) = 1 \\text{ per } x > 0',
          answer: '\\max(0, x)',
          options: ['\\max(0, x)', '\\min(0, x)', '\\frac{1}{1+e^{-x}}', '|x|']
        },
        bug: {
          wrongLatex: 'f(x) = \\max(0, x) \\implies f\'(x) = x \\text{ per } x > 0',
          prompt: 'Individua l’errore nella derivata della ReLU per $x > 0$:',
          options: ['f\'(x) = x (la derivata di x è la costante 1!)', '\\max(0, x)', 'x > 0', 'Nulla'],
          correctIndex: 0,
          explanation: 'Per $x > 0$ vale $f(x) = x$, quindi la derivata è costante $f\'(x) = 1$ (proprio questo mitiga il vanishing gradient!).'
        }
      },
      {
        id: 'u11_rvfl',
        name: 'Readout Ridge di una rete randomizzata (RVFL / ELM)',
        examTag: 'T09 Q2',
        latex: '\\mathbf{o}(\\mathbf{x}) = W^{\\mathrm{out}}\\, f(W\\mathbf{x}), \\qquad \\mathbf{w}^{\\mathrm{out}} = (H^T H + \\lambda I)^{-1} H^T \\mathbf{d}',
        blindLatex: '\\mathbf{w}^{\\mathrm{out}} = (H^T H + \\lambda I)^{-1} H^T \\mathbf{d}, \\quad H_p = f(W\\mathbf{x}_p)^T',
        confusables: [
          '\\mathbf{w}^{\\mathrm{out}} = (W^T W + \\lambda I)^{-1} W^T \\mathbf{d}',
          '\\mathbf{w}^{\\mathrm{out}} = (H H^T + \\lambda I)^{-1} H^T \\mathbf{d}',
          '\\mathbf{w}^{\\mathrm{out}} = (H^T H - \\lambda I)^{-1} H^T \\mathbf{d}'
        ],
        meaning: 'Pesi nascosti $W$ casuali e fissi (non addestrati); solo il readout lineare è risolto in forma chiusa in un passo.',
        notationHint: 'Addestramento velocissimo e convesso, ma richiede molte unità nascoste e non fa representation learning adattivo.',
        tokens: ['\\mathbf{w}^{\\mathrm{out}}', '=', '(H^T H + \\lambda I)^{-1}', 'H^T \\mathbf{d}'],
        distractors: ['(W^T W)^{-1}', 'W\\mathbf{x}'],
        cloze: {
          before: '\\mathbf{w}^{\\mathrm{out}} = (',
          after: ')^{-1} H^T \\mathbf{d}',
          answer: 'H^T H + \\lambda I',
          options: ['H^T H + \\lambda I', 'X^T X', 'W^T W + \\lambda I', 'H + \\lambda I']
        },
        bug: {
          wrongLatex: '\\mathbf{w}^{\\mathrm{out}} = (W^T W + \\lambda I)^{-1} W^T \\mathbf{d}',
          prompt: 'Quale matrice è sbagliata nella formula chiusa del readout RVFL/ELM?',
          options: ['Usa $W$ invece della matrice delle attivazioni nascoste $H$', 'Usa $+\\lambda I$', 'Usa $\\mathbf{d}$', 'Nulla'],
          correctIndex: 0,
          explanation: 'Il readout opera sulle rappresentazioni nascoste $\\mathbf{h}(\\mathbf{x}_p) = f(W\\mathbf{x}_p)$ raccolte nella matrice $H$!'
        }
      }
    ],
    symbols: [
      { left: 'Equivarianza (Conv)', right: 'Traslare input $\\implies$ feature map traslata uguale' },
      { left: 'Invarianza locale (Pooling)', right: 'Piccoli shift nella finestra non cambiano l’uscita' },
      { left: 'Dying ReLU', right: 'Neurone bloccato con $\\mathrm{net}\\lt 0$ e gradiente sempre $0$' },
      { left: 'Rapp. Distribuite', right: '$k$ unità distinguono fino a $O(2^k)$ regioni' },
      { left: 'Rapp. Locali', right: '$k$ unità/prototipi distinguono solo $O(k)$ regioni' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'Demo',
        statement: 'Le reti neurali profonde (deep) sono strettamente più espressive degli MLP shallow a 1 strato nascosto.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Per l’UAT un solo strato nascosto è già approssimatore universale: il vantaggio del deep è l’EFFICIENZA rappresentativa (polinomiale vs esponenziale, teoremi no-flattening).',
          'Le reti deep possono approssimare solo funzioni lineari.',
          'Le reti shallow sono più efficienti delle reti deep sulla parità di $n$ bit.'
        ],
        correctReason: 0,
        explanation: 'FALSO (Demo ufficiale). Esempio chiave: parità di $n$ bit richiede $2^{n-1}+1$ porte shallow vs $3(n-1)$ porte in un albero profondo.'
      },
      {
        type: 'tf',
        examTag: 'T09 Q4',
        statement: 'I modelli locali (K-NN, kernel RBF) rappresentano funzioni complesse in alta dimensione con la stessa efficienza in campioni e unità delle rappresentazioni distribuite.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'I modelli locali distinguono $O(k)$ regioni e soffrono la curse of dimensionality; le rappresentazioni distribuite combinano feature condivise ($O(2^k)$ regioni, generalizzazione combinatoria).',
          'I modelli locali non possono mai essere usati in classificazione.',
          'Le rappresentazioni distribuite usano un solo prototipo per regione.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T09 Q4). Esempio: combinando attributi condivisi ("auto/bici" × "rossa/blu") le reti generalizzano a combinazioni mai viste.'
      }
    ]
  },

  // =========================================================================
  // UNIT 12 — Apprendimento non supervisionato: VQ, K-Means e SOM
  // =========================================================================
  {
    id: 12,
    title: 'Non Supervisionato: K-Means e SOM',
    subtitle: 'Vector Quantization, WTA/Lloyd, SOM cooperativa e ordine topologico',
    color: '#FF4B4B',
    colorDark: '#EA2B2B',
    examTags: ['T03 Q3', 'T05 Q2', 'T10 Q4'],
    summaryPoints: [
      'Errore di quantizzazione (VQ/K-Means): $E = \\sum_{i=1}^l\\sum_{j=1}^K \\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2 \\delta_{\\mathrm{winner}}(i,j)$.',
      'K-Means on-line (WTA): aggiorna solo il vincitore $\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta(\\mathbf{x}_i - \\mathbf{w}_{i^*})$. Batch (Lloyd): assegna al centroide più vicino, poi ricalcola media del cluster.',
      'SOM: fase competitiva $i^*(\\mathbf{x})=\\arg\\min_i\\|\\mathbf{x}-\\mathbf{w}_i\\|$; fase cooperativa $\\mathbf{w}_i(t+1)=\\mathbf{w}_i(t)+\\eta(t)h_{i,i^*}(t)[\\mathbf{x}-\\mathbf{w}_i(t)]$.',
      'CRUCIALE (T10 Q4): $h_{i,i^*}(t)$ misura la distanza SULLA GRIGLIA 2D ($\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$), NON nello spazio di input! Genera ordine topologico e U-Matrix.'
    ],
    formulas: [
      {
        id: 'u12_vq_error',
        name: 'Errore di Quantizzazione (Distorsione VQ / K-Means)',
        examTag: 'T05 Q2',
        latex: 'E = \\sum_{i=1}^{l} \\sum_{j=1}^{K} \\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2 \\, \\delta_{\\mathrm{winner}}(i, j)',
        blindLatex: '\\sum_{i=1}^{l} \\sum_{j=1}^{K} \\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2 \\, \\delta_{\\mathrm{winner}}(i, j)',
        confusables: [
          '\\sum_{i=1}^{l} \\sum_{j=1}^{K} \\|\\mathbf{r}_i - \\mathbf{r}_j\\|^2 \\, \\delta_{\\mathrm{winner}}(i, j)',
          '\\sum_{i=1}^{l} \\sum_{j=1}^{K} \\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2',
          '\\frac{1}{l}\\sum_{i=1}^{l} (d_i - \\mathbf{w}^T\\mathbf{x}_i)^2'
        ],
        meaning: 'Somma delle distanze quadratiche di ogni pattern dal proprio prototipo vincitore (BMU).',
        notationHint: '$\\delta_{\\mathrm{winner}}(i,j)=1$ se $j = i^*(\\mathbf{x}_i)$, $0$ altrimenti.',
        tokens: ['E', '=', '\\sum_{i=1}^{l}\\sum_{j=1}^{K}', '\\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2', '\\delta_{\\mathrm{winner}}(i,j)'],
        distractors: ['(d_i - o_i)^2', 'h_{i,i^*}(t)'],
        cloze: {
          before: 'E = \\sum_{i=1}^{l}\\sum_{j=1}^{K} ',
          after: '\\, \\delta_{\\mathrm{winner}}(i, j)',
          answer: '\\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2',
          options: ['\\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2', '\\|\\mathbf{r}_i - \\mathbf{r}_j\\|^2', '(d_i - \\mathbf{w}_j^T\\mathbf{x}_i)^2', '\\mathbf{x}_i^T \\mathbf{w}_j']
        },
        bug: {
          wrongLatex: 'E = \\sum_{i=1}^{l}\\sum_{j=1}^{K} \\|\\mathbf{r}_i - \\mathbf{r}_j\\|^2 \\delta_{\\mathrm{winner}}(i,j)',
          prompt: 'Quale distanza è errata nell’errore di quantizzazione?',
          options: ['\\|\\mathbf{r}_i - \\mathbf{r}_j\\|^2 (serve \\|\\mathbf{x}_i - \\mathbf{w}_j\\|^2 nello spazio dei dati!)', '\\delta_{\\mathrm{winner}}(i,j)', '\\sum_{i=1}^l', 'E ='],
          correctIndex: 0,
          explanation: 'La distorsione misura la distanza tra pattern $\\mathbf{x}_i$ e prototipo $\\mathbf{w}_j$ nello spazio di input!'
        }
      },
      {
        id: 'u12_kmeans_online',
        name: 'Aggiornamento K-Means On-line (WTA)',
        examTag: 'T05 Q2',
        latex: '\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta\\,(\\mathbf{x}_i - \\mathbf{w}_{i^*})',
        blindLatex: '\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta\\,(\\mathbf{x}_i - \\mathbf{w}_{i^*})',
        confusables: [
          '\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta\\,(\\mathbf{w}_{i^*} - \\mathbf{x}_i)',
          '\\mathbf{w}_i(t+1) = \\mathbf{w}_i(t) + \\eta(t)\\,h_{i,i^*}(t)[\\mathbf{x} - \\mathbf{w}_i(t)]',
          '\\mathbf{w}_k = \\frac{1}{|\\mathrm{cluster}_k|}\\sum_{\\mathbf{x}_i\\in\\mathrm{cluster}_k}\\mathbf{x}_i'
        ],
        meaning: 'Sposta solo il prototipo vincitore $i^*$ di una frazione $\\eta$ verso il pattern $\\mathbf{x}_i$.',
        notationHint: 'K-Means batch (Lloyd): $\\mathbf{w}_k = \\frac{1}{|\\mathrm{cluster}_k|}\\sum_{\\mathbf{x}_i \\in \\mathrm{cluster}_k}\\mathbf{x}_i$.',
        tokens: ['\\mathbf{w}_{i^*}^{\\mathrm{new}}', '=', '\\mathbf{w}_{i^*}', '+', '\\eta(\\mathbf{x}_i - \\mathbf{w}_{i^*})'],
        distractors: ['(\\mathbf{w}_{i^*} - \\mathbf{x}_i)', 'h_{i,i^*}(t)'],
        cloze: {
          before: '\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta\\,(',
          after: ')',
          answer: '\\mathbf{x}_i - \\mathbf{w}_{i^*}',
          options: ['\\mathbf{x}_i - \\mathbf{w}_{i^*}', '\\mathbf{w}_{i^*} - \\mathbf{x}_i', 'd_i - \\mathbf{w}_{i^*}', '\\mathbf{x}_i + \\mathbf{w}_{i^*}']
        },
        bug: {
          wrongLatex: '\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta(\\mathbf{w}_{i^*} - \\mathbf{x}_i)',
          prompt: 'Perché questa regola WTA spinge il centroide nella direzione sbagliata?',
          options: ['(\\mathbf{w}_{i^*} - \\mathbf{x}_i) allontana il centroide da \\mathbf{x}_i: serve (\\mathbf{x}_i - \\mathbf{w}_{i^*})', '\\eta', '\\mathbf{w}_{i^*}', 'Nulla'],
          correctIndex: 0,
          explanation: 'Il vettore che punta da $\\mathbf{w}_{i^*}$ verso $\\mathbf{x}_i$ è $(\\mathbf{x}_i - \\mathbf{w}_{i^*})$!'
        }
      },
      {
        id: 'u12_som_coop',
        name: 'Fase Cooperativa della SOM',
        examTag: 'T03 Q3',
        latex: '\\mathbf{w}_i(t+1) = \\mathbf{w}_i(t) + \\eta(t)\\, h_{i, i^*(\\mathbf{x})}(t)\\,\\big[\\mathbf{x} - \\mathbf{w}_i(t)\\big]',
        blindLatex: '\\mathbf{w}_i(t+1) = \\mathbf{w}_i(t) + \\eta(t)\\, h_{i, i^*(\\mathbf{x})}(t)\\,\\big[\\mathbf{x} - \\mathbf{w}_i(t)\\big]',
        confusables: [
          '\\mathbf{w}_i(t+1) = \\mathbf{w}_i(t) + \\eta(t)\\, h_{i, i^*(\\mathbf{x})}(t)\\,\\big[\\mathbf{w}_i(t) - \\mathbf{x}\\big]',
          '\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta\\,(\\mathbf{x}_i - \\mathbf{w}_{i^*})',
          '\\mathbf{w}_i(t+1) = \\mathbf{w}_i(t) - \\eta(t)\\, h_{i, i^*(\\mathbf{x})}(t)\\,\\mathbf{x}'
        ],
        meaning: 'Aggiorna il vincitore $i^*$ e i suoi vicini sulla griglia 2D della mappa secondo $h_{i,i^*}(t)$.',
        notationHint: 'Sia $\\eta(t)$ sia $\\sigma(t)$ decrescono monotonicamente (ordering globale $\\to$ fine-tuning).',
        tokens: ['\\mathbf{w}_i(t+1)', '=', '\\mathbf{w}_i(t)', '+', '\\eta(t)', 'h_{i,i^*}(t)', '[\\mathbf{x} - \\mathbf{w}_i(t)]'],
        distractors: ['\\delta_{\\mathrm{winner}}', '[\\mathbf{w}_i(t) - \\mathbf{x}]'],
        cloze: {
          before: '\\mathbf{w}_i(t+1) = \\mathbf{w}_i(t) + \\eta(t)\\,',
          after: '\\,[\\mathbf{x} - \\mathbf{w}_i(t)]',
          answer: 'h_{i,i^*(\\mathbf{x})}(t)',
          options: ['h_{i,i^*(\\mathbf{x})}(t)', '\\delta(i, i^*)', '\\sigma^2(t)', '1/K']
        },
        bug: {
          wrongLatex: '\\mathbf{w}_i(t+1) = \\mathbf{w}_i(t) + \\eta(t)\\, \\delta_{i, i^*}[\\mathbf{x} - \\mathbf{w}_i(t)]',
          prompt: 'Cosa manca qui affinché sia una SOM cooperativa e non semplice K-Means WTA?',
          options: ['\\delta_{i, i^*} aggiorna solo il vincitore: serve il vicinato topologico h_{i, i^*}(t)', '\\eta(t)', '[\\mathbf{x} - \\mathbf{w}_i(t)]', 'Nulla'],
          correctIndex: 0,
          explanation: 'Senza la funzione di vicinato $h_{i,i^*}(t)$ sulla griglia, la SOM collassa nel K-Means on-line WTA!'
        }
      },
      {
        id: 'u12_som_neigh',
        name: 'Funzione di vicinato gaussiana della SOM',
        examTag: 'T03 Q3',
        latex: 'h_{i, i^*}(t) = \\exp\\!\\left(-\\frac{\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|^2}{2\\sigma^2(t)}\\right)',
        blindLatex: '\\exp\\!\\left(-\\frac{\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|^2}{2\\sigma^2(t)}\\right)',
        confusables: [
          '\\exp\\!\\left(-\\frac{\\|\\mathbf{x} - \\mathbf{w}_i\\|^2}{2\\sigma^2(t)}\\right)',
          '\\exp\\!\\left(+\\frac{\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|^2}{2\\sigma^2(t)}\\right)',
          '\\exp\\!\\left(-\\frac{\\|\\mathbf{w}_i - \\mathbf{w}_{i^*}\\|^2}{2\\sigma^2(t)}\\right)'
        ],
        meaning: 'Pesa la cooperazione in base alla distanza topologica sulla griglia di uscita ($\\mathbf{r}_i$), NON nello spazio di input.',
        notationHint: 'Per $\\sigma(t) \\to 0$, $h_{i,i^*} \\to \\delta_{i,i^*}$ (torna al WTA).',
        tokens: ['h_{i,i^*}(t)', '=', '\\exp\\Big(', '-\\frac{\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|^2}{2\\sigma^2(t)}', '\\Big)'],
        distractors: ['\\|\\mathbf{x} - \\mathbf{w}_i\\|^2', '+\\frac{\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|^2}{2\\sigma^2(t)}'],
        cloze: {
          before: 'h_{i, i^*}(t) = \\exp\\!\\left(-\\frac{',
          after: '}{2\\sigma^2(t)}\\right)',
          answer: '\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|^2',
          options: ['\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|^2', '\\|\\mathbf{x} - \\mathbf{w}_i\\|^2', '\\|\\mathbf{w}_i - \\mathbf{w}_{i^*}\\|^2', '\\|\\mathbf{x}_i - \\mathbf{x}_j\\|^2']
        },
        bug: {
          wrongLatex: 'h_{i, i^*}(t) = \\exp\\!\\left(-\\frac{\\|\\mathbf{x} - \\mathbf{w}_i\\|^2}{2\\sigma^2(t)}\\right)',
          prompt: 'Individua l’errore concettuale gravissimo (trappola d’esame T10 Q4) in questa $h_{i,i^*}$:',
          options: ['Usa \\|\\mathbf{x}-\\mathbf{w}_i\\|^2 (spazio input) invece di \\|\\mathbf{r}_i-\\mathbf{r}_{i^*}\\|^2 (griglia mappa!)', 'Usa \\exp', 'Usa 2\\sigma^2(t)', 'Nulla'],
          correctIndex: 0,
          explanation: 'È esattamente la trappola di T10 Q4: la SOM usa le coordinate della GRIGLIA $\\mathbf{r}_i$, generando ordine topologico!'
        }
      }
    ],
    symbols: [
      { left: '$i^*(\\mathbf{x})$ (BMU)', right: 'Best Matching Unit: prototipo più vicino a $\\mathbf{x}$' },
      { left: '$\\mathbf{r}_i$', right: 'Coordinate del neurone $i$ sulla griglia 2D SOM' },
      { left: 'U-Matrix', right: 'Visualizzazione 2D delle distanze tra pesi adiacenti SOM' },
      { left: '$\\eta(t), \\sigma(t) \\downarrow$', right: 'Ordering globale iniziale $\\to$ fine-tuning locale finale' },
      { left: 'Algoritmo di Lloyd', right: 'K-Means batch (assegnazione + ricalcolo media)' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T10 Q4',
        statement: 'Una Self-Organizing Map (SOM) è equivalente al K-Means on-line esteso con un aggiornamento soft-max basato sulle distanze nello spazio dei dati di input.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Nella SOM $h_{i,i^*}(t)$ dipende dalla distanza topologica sulla griglia di uscita $\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$, non nello spazio di input: solo questo produce ordine topologico e visualizzazione 2D (U-Matrix).',
          'Il K-Means on-line non utilizza mai la distanza euclidea.',
          'La SOM è un algoritmo supervisionato che usa target $d_i$.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T10 Q4). Soft-max K-Means opera in $\\mathbb{R}^n$ e non ordina mai gli indici; la SOM coopera sul reticolo di uscita.'
      }
    ]
  },

  // =========================================================================
  // UNIT 13 — Reti Ricorrenti (RNN, ESN) e Grafi (DGN / GNN)
  // =========================================================================
  {
    id: 13,
    title: 'RNN, ESN e Grafi (GNN)',
    subtitle: 'Simple RNN/BPTT, Echo State Property, Message Passing e Over-*',
    color: '#00CD9C',
    colorDark: '#00A87E',
    examTags: ['Demo', 'T07 Q3', 'T08 Q4', 'T10 Q2', 'T11 Q4'],
    summaryPoints: [
      'Simple RNN (Elman): $\\mathbf{x}(t) = f(W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t-1) + \\boldsymbol{\\theta})$, $\\mathbf{y}(t) = f_{\\mathrm{out}}(W_{\\mathrm{out}}\\mathbf{x}(t))$. Assunzioni: causalità, stazionarietà, adattività. Turing-equivalente.',
      'BPTT unfolding nel tempo: rete profonda di $T$ strati con pesi condivisi $\\implies$ vanishing/exploding gradient sulle dipendenze a lungo termine.',
      'ESN (Reservoir Computing): $W_{\\mathrm{in}}, \\hat{W}$ casuali fissi; solo $W_{\\mathrm{out}}$ addestrato (Ridge chiuso). Echo State Property: $\\rho(\\hat{W}) < 1$ (raggio spettrale).',
      'MLP fallisce sui grafi (T08 Q4): dimensione variabile, assenza ordinamento canonico ($|V|!$ permutazioni), perdita topologia $A$.',
      'DGN Message Passing: $\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}(\\mathbf{L}_v, \\mathbf{h}_v^{(l-1)}, \\{\\mathbf{h}_u^{(l-1)}: u\\in\\mathcal{N}(v)\\})$. Over-smoothing (stati indistinguibili) & Over-squashing (collo di bottiglia esponenziale).'
    ],
    formulas: [
      {
        id: 'u13_rnn_state',
        name: 'Equazione di stato Simple RNN (Elman)',
        examTag: 'T10 Q2',
        latex: '\\mathbf{x}(t) = f\\big(W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t-1) + \\boldsymbol{\\theta}\\big)',
        blindLatex: '\\mathbf{x}(t) = f\\big(W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t-1) + \\boldsymbol{\\theta}\\big)',
        confusables: [
          '\\mathbf{x}(t) = f\\big(W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t+1) + \\boldsymbol{\\theta}\\big)',
          '\\mathbf{x}(t) = f\\big(W\\mathbf{l}(t) + \\hat{W}\\mathbf{y}(t-1) + \\boldsymbol{\\theta}\\big)',
          '\\mathbf{x}(t) = W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t-1) + \\boldsymbol{\\theta}'
        ],
        meaning: 'Transizione di stato ricorrente che combina input corrente $\\mathbf{l}(t)$ e stato precedente $\\mathbf{x}(t-1)$.',
        notationHint: 'Notazione d’esame: input $\\mathbf{l}(t)$, stato $\\mathbf{x}(t)$ (o $\\mathbf{h}(t)$), stato iniziale $\\mathbf{x}(0)=\\mathbf{0}$.',
        tokens: ['\\mathbf{x}(t)', '=', 'f\\big(', 'W\\mathbf{l}(t)', '+', '\\hat{W}\\mathbf{x}(t-1)', '+ \\boldsymbol{\\theta}\\big)'],
        distractors: ['\\hat{W}\\mathbf{x}(t+1)', 'W_{\\mathrm{out}}\\mathbf{y}(t)'],
        cloze: {
          before: '\\mathbf{x}(t) = f\\big(W\\mathbf{l}(t) + ',
          after: ' + \\boldsymbol{\\theta}\\big)',
          answer: '\\hat{W}\\mathbf{x}(t-1)',
          options: ['\\hat{W}\\mathbf{x}(t-1)', '\\hat{W}\\mathbf{x}(t+1)', '\\hat{W}\\mathbf{y}(t)', '\\hat{W}\\mathbf{l}(t-1)']
        },
        bug: {
          wrongLatex: '\\mathbf{x}(t) = f\\big(W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t+1) + \\boldsymbol{\\theta}\\big)',
          prompt: 'Quale termine viola l’assunzione di causalità della Simple RNN?',
          options: ['\\mathbf{x}(t+1) (usa il futuro! Deve essere \\mathbf{x}(t-1))', 'W\\mathbf{l}(t)', '\\boldsymbol{\\theta}', 'f'],
          correctIndex: 0,
          explanation: 'Per causalità lo stato al tempo $t$ dipende dallo stato passato $\\mathbf{x}(t-1)$ (ritardo $q^{-1}$), mai dal futuro!'
        }
      },
      {
        id: 'u13_esn_esp',
        name: 'Condizione Echo State Property (ESN)',
        examTag: 'T07 Q3',
        latex: '\\mathbf{x}(t) = f\\big(W_{\\mathrm{in}}\\mathbf{u}(t) + \\hat{W}\\mathbf{x}(t-1)\\big), \\qquad \\rho(\\hat{W}) < 1',
        blindLatex: '\\rho(\\hat{W}) < 1, \\qquad \\mathbf{y}(t) = W_{\\mathrm{out}}\\mathbf{x}(t)',
        confusables: [
          '\\rho(\\hat{W}) > 1, \\qquad \\mathbf{y}(t) = W_{\\mathrm{out}}\\mathbf{x}(t)',
          '\\rho(W_{\\mathrm{out}}) < 1, \\qquad \\mathbf{y}(t) = W_{\\mathrm{out}}\\mathbf{x}(t)',
          '\\rho(W_{\\mathrm{in}}) = 1, \\qquad \\mathbf{y}(t) = \\hat{W}\\mathbf{x}(t)'
        ],
        meaning: 'Reservoir ricorrente casuale fisso con raggio spettrale $\\lt 1$ affinché l’effetto di $\\mathbf{x}(0)$ decada (ESP).',
        notationHint: 'Readout lineare chiuso: $W_{\\mathrm{out}} = Y_{\\mathrm{target}} X^T(X X^T + \\lambda I)^{-1}$.',
        tokens: ['\\rho(\\hat{W})', '<', '1', ',\\quad', '\\mathbf{y}(t) = W_{\\mathrm{out}}\\mathbf{x}(t)'],
        distractors: ['\\rho(\\hat{W}) > 1', '\\rho(W_{\\mathrm{out}}) < 1'],
        cloze: {
          before: '\\text{Condizione pratica contrattività del reservoir: } ',
          after: ' < 1',
          answer: '\\rho(\\hat{W})',
          options: ['\\rho(\\hat{W})', '\\rho(W_{\\mathrm{out}})', '\\rho(W_{\\mathrm{in}})', '\\|\\mathbf{x}(0)\\|']
        },
        bug: {
          wrongLatex: '\\rho(\\hat{W}) > 1',
          prompt: 'Cosa rende instabile (non contrattivo) questo reservoir ESN?',
          options: ['> 1 (serve \\rho(\\hat{W}) < 1 affinché l’eco di \\mathbf{x}(0) decada a zero!)', '\\rho', '\\hat{W}', 'Nulla'],
          correctIndex: 0,
          explanation: 'Con $\\rho(\\hat{W}) > 1$ le potenze $\\hat{W}^t$ esplodono; per l’ESP serve dinamica contrattiva $\\rho(\\hat{W}) < 1$.'
        }
      },
      {
        id: 'u13_dgn_mp',
        name: 'Equazione generale Message Passing (DGN / GNN)',
        examTag: 'T11 Q4',
        latex: '\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}\\!\\Big(\\mathbf{L}_v,\\; \\mathbf{h}_v^{(l-1)},\\; \\big\\{\\mathbf{h}_u^{(l-1)} : u \\in \\mathcal{N}(v)\\big\\}\\Big)',
        blindLatex: '\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}\\!\\Big(\\mathbf{L}_v,\\; \\mathbf{h}_v^{(l-1)},\\; \\big\\{\\mathbf{h}_u^{(l-1)} : u \\in \\mathcal{N}(v)\\big\\}\\Big)',
        confusables: [
          '\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}\\!\\Big(\\mathbf{L}_v,\\; \\mathbf{h}_v^{(l-1)},\\; \\big\\{\\mathbf{h}_u^{(l+1)} : u \\in \\mathcal{N}(v)\\big\\}\\Big)',
          '\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}\\!\\Big(\\mathbf{L}_v,\\; \\mathbf{h}_v^{(l)},\\; \\big\\{\\mathbf{h}_u^{(0)} : u \\notin \\mathcal{N}(v)\\big\\}\\Big)',
          '\\mathbf{h}_v^{(l)} = W^{(l)}\\,\\mathbf{L}_v + \\mathbf{h}_v^{(l-1)}'
        ],
        meaning: 'Aggiorna lo stato del nodo $v$ aggregando in modo invariante alle permutazioni i messaggi del vicinato $\\mathcal{N}(v)$.',
        notationHint: 'In forma matriciale GCN: $H^{(l)} = \\mathrm{ReLU}(\\hat{A} H^{(l-1)} W^{(l)})$. $l$ strati $\\to$ contesto $l$-hop.',
        tokens: ['\\mathbf{h}_v^{(l)}', '=', '\\mathrm{AGG}_{W^{(l)}}\\big(', '\\mathbf{L}_v, \\mathbf{h}_v^{(l-1)},', '\\{\\mathbf{h}_u^{(l-1)} : u \\in \\mathcal{N}(v)\\}', '\\big)'],
        distractors: ['\\mathbf{h}_u^{(l+1)}', 'u \\in V'],
        cloze: {
          before: '\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}\\!\\Big(\\mathbf{L}_v,\\; \\mathbf{h}_v^{(l-1)},\\; \\big\\{\\mathbf{h}_u^{(l-1)} : ',
          after: '\\big\\}\\Big)',
          answer: 'u \\in \\mathcal{N}(v)',
          options: ['u \\in \\mathcal{N}(v)', 'u = v', 'u \\notin V', 'u = 1\\dots l']
        },
        bug: {
          wrongLatex: '\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}(\\mathbf{L}_v, \\mathbf{h}_v^{(l-1)}, \\{\\mathbf{h}_u^{(l+1)} : u \\in \\mathcal{N}(v)\\})',
          prompt: 'Individua l’indice di livello sbagliato nell’equazione DGN:',
          options: ['\\mathbf{h}_u^{(l+1)} (deve usare lo strato precedente l-1!)', '\\mathbf{L}_v', 'u \\in \\mathcal{N}(v)', 'W^{(l)}'],
          correctIndex: 0,
          explanation: 'Al livello $l$ si aggregano gli stati dei vicini calcolati al livello precedente $(l-1)$.'
        }
      },
      {
        id: 'u13_oversquashing',
        name: 'Bound dello Jacobiano (Over-squashing nei grafi)',
        examTag: 'T11 Q4',
        latex: '\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\| \\le \\prod_{l=1}^{L} \\|W^{(l)}\\| \\cdot (A^L)_{u,v}',
        blindLatex: '\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\| \\le \\prod_{l=1}^{L} \\|W^{(l)}\\| \\cdot (A^L)_{u,v}',
        confusables: [
          '\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\| \\le \\sum_{l=1}^{L} \\|W^{(l)}\\| \\cdot (A^L)_{u,v}',
          '\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\| \\le \\prod_{l=1}^{L} \\|W^{(l)}\\| \\cdot (A)_{u,v}',
          '\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\| \\ge \\prod_{l=1}^{L} \\|W^{(l)}\\| \\cdot (A^L)_{u,v}'
        ],
        meaning: 'Misura quanto il nodo $v$ al livello $L$ riesce a "sentire" un nodo lontano $u$ attraverso i cammini $(A^L)_{u,v}$.',
        notationHint: '$(A^L)_{u,v}$ conta i cammini di lunghezza $L$ tra $u$ e $v$; crolla attraverso colli di bottiglia topologici.',
        tokens: ['\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\|', '\\le', '\\prod_{l=1}^{L} \\|W^{(l)}\\|', '\\cdot (A^L)_{u,v}'],
        distractors: ['\\sum_{l=1}^L', '(A)_{u,v}'],
        cloze: {
          before: '\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\| \\le \\prod_{l=1}^{L}\\|W^{(l)}\\| \\cdot ',
          after: '',
          answer: '(A^L)_{u,v}',
          options: ['(A^L)_{u,v}', '(A)_{u,v}', 'L \\cdot A', '\\rho(A)']
        },
        bug: {
          wrongLatex: '\\left\\|\\frac{\\partial \\mathbf{h}_v^{(L)}}{\\partial \\mathbf{x}_u}\\right\\| \\le \\sum_{l=1}^{L}\\|W^{(l)}\\| \\cdot (A^L)_{u,v}',
          prompt: 'Individua l’operatore sbagliato nel bound di over-squashing:',
          options: ['\\sum_{l=1}^L (è un PRODOTTO \\prod_{l=1}^L degli strati!)', '(A^L)_{u,v}', '\\|W^{(l)}\\|', '\\le'],
          correctIndex: 0,
          explanation: 'Per la chain rule lungo $L$ strati c’è il PRODOTTO $\\prod_{l=1}^L \\|W^{(l)}\\|$ (se $\\lt 1$, decade esponenzialmente!).'
        }
      }
    ],
    symbols: [
      { left: 'Causalità, Stazionarietà, Adattività', right: 'Le 3 assunzioni fondanti della Simple RNN' },
      { left: 'ESP ($\\rho(\\hat{W})\\lt 1$)', right: 'Stato ESN dipende solo dalla storia input, non da $\\mathbf{x}(0)$' },
      { left: 'Layered (NN4G/GCN) vs Recursive (GNN)', right: 'Pesi distinti $W^{(l)}$ vs stessi pesi a punto fisso contrattivo' },
      { left: 'Over-smoothing', right: 'Stati dei nodi collassano in vettori indistinguibili' },
      { left: 'Over-squashing', right: 'Vicinato $L$-hop esponenziale compresso in vettore fisso' }
    ],
    traps: [
      {
        type: 'tf',
        examTag: 'T08 Q4',
        statement: 'Un MLP standard può elaborare efficacemente grafi generici semplicemente concatenando le feature di tutti i nodi in un unico vettore di lunghezza fissa.',
        isTrue: false,
        reasonPrompt: 'Scegli la motivazione d’esame corretta:',
        reasons: [
          'Fallisce per 3 motivi: dimensione variabile ($|V|, |E|$), assenza di ordinamento canonico ($|V|!$ permutazioni) e perdita della topologia (archi $A$). Servono DGN/GNN.',
          'Funziona benissimo purché si usi l’attivazione ReLU.',
          'Fallisce solo perché gli MLP non possono avere più di 100 input.'
        ],
        correctReason: 0,
        explanation: 'FALSO (T08 Q4). Bisogna "portare i modelli ai dati": message passing con pesi condivisi e aggregazioni invarianti alle permutazioni.'
      },
      {
        type: 'mcq',
        examTag: 'T11 Q4',
        prompt: 'Qual è la differenza chiave tra l’approccio DGN a strati (NN4G/GCN) e quello ricorsivo (GNN/GraphESN)?',
        options: [
          'A strati usa $L$ strati con pesi propri $W^{(l)}$ ($l$-hop); ricorsivo applica gli stessi pesi iterativamente fino a un punto fisso (richiede contrattività).',
          'A strati funziona solo su sequenze; ricorsivo solo su immagini.',
          'L’approccio a strati non usa il message passing.',
          'L’approccio ricorsivo non condivide mai i pesi.'
        ],
        correctIndex: 0,
        explanation: 'Ricorda l’analogia del corso: la contrattività del punto fisso nelle GNN/GraphESN corrisponde alla Echo State Property nelle ESN!'
      }
    ]
  }
];

window.DUO_UNITS = [].concat(window.DUO_UNITS_1 || [], window.DUO_UNITS_2 || []);
