// DuoML — Structural Anti-Repetition & Surgical Distractor Layer
// 100% grounded in note_migliorate/capitoli/*.tex & note_esame/capitoli/*.tex (zero invented content).
// - Assigns semantic .family to all 76 formulas so mcq_name & match only pull genuinely confusable siblings
// - Adds extraClozes[], extraBugs[], and situational .scenario prompts to prevent rote slot memorization
// - Upgrades all 12 V/F traps into balanced 50/50 Polar V/F pairs (trueVersion + falseVersion)
// - Upgrades all 24 conceptual traps into combinatorial Concept Cards (3 prompts x 3 paraphrases x 5 plausible distractors)
(function () {
  const FORMULA_VARIANTS = {
    // === UNIT 1 ===
    u1_loss01: {
      family: 'regression_errors',
      scenario: 'Vuoi misurare la frazione esatta di errori discreti di classificazione su $l$ esempi di training (non differenziabile): quale espressione usi?',
      extraClozes: [
        { before: 'E_{0/1}(\\mathbf{w}) = \\frac{1}{l}\\sum_{p=1}^{l} ', after: '', answer: 'L_{0/1}(h_{\\mathbf{w}}(\\mathbf{x}_p), d_p)', options: ['L_{0/1}(h_{\\mathbf{w}}(\\mathbf{x}_p), d_p)', '(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2', '|d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)|', '\\mathbb{I}(h_{\\mathbf{w}}(\\mathbf{x}_p) = d_p)'] }
      ]
    },
    u1_mse: {
      family: 'regression_errors',
      scenario: 'Cerchi una surrogate loss liscia e differenziabile che penalizzi quadraticamente gli scarti medi su $l$ esempi: quale scegli?',
      extraClozes: [
        { before: 'E(\\mathbf{w}) = ', after: '\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}}(\\mathbf{x}_p)\\big)^2', answer: '\\frac{1}{l}', options: ['\\frac{1}{l}', '\\frac{1}{n}', '\\sqrt{\\frac{1}{l}}', '\\lambda'] }
      ]
    },
    u1_precision: {
      family: 'confusion_metrics',
      scenario: 'Tra tutti gli esempi che il classificatore ha segnalato come positivi, vuoi sapere quale frazione è davvero positiva:',
      extraClozes: [
        { before: '\\mathrm{Precision} = \\frac{', after: '}{TP + FP}', answer: 'TP', options: ['TP', 'TN', 'FP', 'TP + TN'] }
      ],
      extraBugs: [
        {
          wrongLatex: '\\mathrm{Precision} = \\frac{FP}{TP + FP}',
          prompt: 'Quale termine trasforma questa frazione nel complemento della Precision?',
          options: ['FP', 'TP + FP', 'TP', '\\mathrm{Precision}'],
          correctIndex: 0,
          explanation: 'Al numeratore della Precision va il numero di veri positivi $TP$, non i falsi positivi $FP$.'
        }
      ]
    },
    u1_recall: {
      family: 'confusion_metrics',
      scenario: 'Devi calcolare l’ordinata (asse Y) della curva ROC, ovvero la quota di positivi reali catturati dal modello:',
      extraClozes: [
        { before: '\\mathrm{TPR} = \\frac{', after: '}{TP + FN}', answer: 'TP', options: ['TP', 'FN', 'FP', 'TN'] }
      ]
    },
    u1_fpr: {
      family: 'confusion_metrics',
      scenario: 'Devi calcolare l’ascissa (asse X) della curva ROC, complementare alla Specificità:',
      extraClozes: [
        { before: '\\mathrm{FPR} = \\frac{', after: '}{FP + TN}', answer: 'FP', options: ['FP', 'TN', 'FN', 'TP'] }
      ]
    },
    u1_accuracy: {
      family: 'confusion_metrics',
      scenario: 'Vuoi la frazione complessiva di esempi classificati correttamente (metrica che però inganna su dataset sbilanciati):'
    },
    u1_specificity: {
      family: 'confusion_metrics',
      scenario: 'Vuoi la quota di negativi reali riconosciuti correttamente, pari a $1 - \\mathrm{FPR}$:',
      extraClozes: [
        { before: '\\mathrm{Specificit\\grave{a}} = 1 - ', after: '', answer: '\\mathrm{FPR}', options: ['\\mathrm{FPR}', '\\mathrm{TPR}', '\\mathrm{Precision}', '\\mathrm{Accuracy}'] }
      ]
    },
    u1_rms: {
      family: 'regression_errors',
      scenario: 'Vuoi confrontare l’errore di un fitting polinomiale su dataset di taglia $l$ diversa mantenendo la stessa unità di misura del target:'
    },
    u1_mae: {
      family: 'regression_errors',
      scenario: 'Vuoi misurare la media degli errori assoluti in regressione senza elevarli al quadrato:'
    },
    u1_conjunctive: {
      family: 'risk_vc',
      scenario: 'Applichi un language bias su $n$ attributi binari limitando $H$ alle sole regole congiuntive semanticamente distinte: quanto vale $|H|$?'
    },

    // === UNIT 2 ===
    u2_normal_eq: {
      family: 'linear_closed_form',
      scenario: 'Vuoi trovare in forma chiusa i pesi ai minimi quadrati assumendo che $X^T X$ sia invertibile e $n$ piccolo:',
      extraClozes: [
        { before: '\\mathbf{w} = (X^T X)^{-1} ', after: '', answer: 'X^T \\mathbf{d}', options: ['X^T \\mathbf{d}', 'X \\mathbf{d}', '\\mathbf{d}^T X', 'X^T X'] }
      ],
      extraBugs: [
        {
          wrongLatex: '\\mathbf{w} = (X^T X)^{-1} X \\mathbf{d}',
          prompt: 'Quale fattore rende dimensionalmente incompatibile questa equazione normale?',
          options: ['X', '(X^T X)^{-1}', '\\mathbf{d}', '\\mathbf{w}'],
          correctIndex: 0,
          explanation: 'Con $X \\in \\mathbb{R}^{l\\times(n+1)}$ e $\\mathbf{d} \\in \\mathbb{R}^l$ serve la trasposta $X^T \\mathbf{d}$.'
        }
      ]
    },
    u2_ridge_loss: {
      family: 'regularization',
      scenario: 'Vuoi restringere tutti i pesi in modo liscio (senza necessariamente azzerarli) aggiungendo una penalità quadratica differenziabile:'
    },
    u2_ridge_closed: {
      family: 'linear_closed_form',
      scenario: 'Hai feature collineari o $l \\lt n+1$ e $X^T X$ è singolare: quale soluzione chiusa garantisce una matrice sempre invertibile?',
      extraClozes: [
        { before: '\\mathbf{w} = (', after: ' + \\lambda I)^{-1} X^T \\mathbf{d}', answer: 'X^T X', options: ['X^T X', 'X X^T', 'X^T', 'I'] }
      ]
    },
    u2_lasso: {
      family: 'regularization',
      scenario: 'Vuoi ottenere feature selection automatica inducendo pesi esattamente nulli ($w_j = 0$) grazie a una regione di vincolo a rombo:'
    },
    u2_dist_hyperplane: {
      family: 'linear_closed_form',
      scenario: 'Dato un iperpiano $\\mathbf{w}^T\\mathbf{x} + w_0 = 0$, quale espressione misura la distanza geometrica con segno del punto $\\mathbf{x}$?'
    },
    u2_lms_gd: {
      family: 'gd_updates',
      scenario: 'Il numero di feature $n$ è troppo grande per invertire $X^T X$ ($O(n^3)$): quale aggiornamento iterativo minimizza la loss quadratica?',
      extraClozes: [
        { before: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} ', after: '\\eta \\sum_{p=1}^l (d_p - \\mathbf{w}^T\\mathbf{x}_p)\\,\\mathbf{x}_p', answer: '+', options: ['+', '-', '\\cdot', '/'] }
      ]
    },
    u2_basis_exp: {
      family: 'linear_closed_form',
      scenario: 'Vuoi separare dati non linearmente separabili (come XOR) mantenendo però la linearità nei parametri $\\mathbf{w}$:'
    },

    // === UNIT 3 ===
    u3_knn_class: {
      family: 'knn_rules',
      scenario: 'Vuoi classificare una query $\\mathbf{x}_q$ con algoritmo lazy assegnando la classe più frequente tra i $K$ vicini:'
    },
    u3_knn_reg: {
      family: 'knn_rules',
      scenario: 'Vuoi stimare un target continuo per $\\mathbf{x}_q$ con la media aritmetica non pesata dei $K$ vicini più prossimi:'
    },
    u3_knn_weighted: {
      family: 'knn_rules',
      scenario: 'Vuoi attenuare l’influenza dei vicini lontani nella regressione K-NN dando più peso ai punti vicini a $\\mathbf{x}_q$:',
      extraClozes: [
        { before: 'w_i = ', after: '', answer: '\\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}', options: ['\\frac{1}{\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2}', '\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2', '\\frac{1}{K}', '\\frac{1}{l}'] }
      ]
    },
    u3_curse_side: {
      family: 'knn_rules',
      scenario: 'Nel cubo unitario di $\\mathbb{R}^n$, quale lato $s$ serve lungo ogni asse per catturare una frazione $r$ di dati uniformi?'
    },
    u3_bayes_opt: {
      family: 'knn_rules',
      scenario: 'Nota la distribuzione vera $P(\\mathbf{x}, d)$, quale regola teorica raggiunge il minimo errore di classificazione possibile?'
    },

    // === UNIT 4 ===
    u4_expected_risk: {
      family: 'risk_vc',
      scenario: 'Quale espressione definisce il rischio vero (non calcolabile direttamente perché $P(\\mathbf{x}, d)$ è ignota)?'
    },
    u4_emp_risk: {
      family: 'risk_vc',
      scenario: 'Quale quantità viene minimizzata direttamente dal principio ERM sul training set finito di taglia $l$?'
    },
    u4_vc_hyperplanes: {
      family: 'risk_vc',
      scenario: 'Qual è la VC-dimension esatta della famiglia degli iperpiani lineari (con bias) in $\\mathbb{R}^n$?'
    },
    u4_vc_bound: {
      family: 'risk_vc',
      scenario: 'Quale disuguaglianza di Vapnik–Chervonenkis lega rischio vero, rischio empirico e capacità $\\mathrm{VC}$ (fondamento della SRM)?',
      extraClozes: [
        { before: 'R[h] \\le ', after: ' + \\varepsilon(\\mathrm{VC}, N, \\delta)', answer: 'R_{\\mathrm{emp}}[h]', options: ['R_{\\mathrm{emp}}[h]', 'R[h]', '\\mathrm{VC}/N', '\\delta'] }
      ]
    },
    u4_sin_counterexample: {
      family: 'risk_vc',
      scenario: 'Quale controesempio canonico dimostra che uno spazio con un solo parametro reale può avere $\\mathrm{VC} = \\infty$?'
    },

    // === UNIT 5 ===
    u5_bv_decomp: {
      family: 'bias_variance',
      scenario: 'Come si decompone esattamente l’errore quadratico medio atteso $\\mathbb{E}_P[(y - h(\\mathbf{x}))^2]$?',
      extraClozes: [
        { before: '\\mathbb{E}_P[(y - h(\\mathbf{x}))^2] = ', after: ' + (\\bar{h}(\\mathbf{x}) - f(\\mathbf{x}))^2 + \\sigma^2', answer: '\\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2]', options: ['\\mathbb{E}_P[(h(\\mathbf{x}) - \\bar{h}(\\mathbf{x}))^2]', '\\mathbb{E}_P[(y - f(\\mathbf{x}))^2]', '(\\bar{h}(\\mathbf{x}) - y)^2', '\\mathbb{E}_D[h(\\mathbf{x})]'] }
      ]
    },
    u5_mean_pred: {
      family: 'bias_variance',
      scenario: 'Come si definisce la predizione media $\\bar{h}(\\mathbf{x})$ usata per separare Bias² e Varianza?'
    },
    u5_var_term: {
      family: 'bias_variance',
      scenario: 'Quale termine della decomposizione misura la sensibilità del modello alle fluttuazioni dello specifico training set $D$?'
    },
    u5_bias_term: {
      family: 'bias_variance',
      scenario: 'Quale termine della decomposizione misura lo scarto sistematico tra il modello medio e la funzione target vera $f(\\mathbf{x})$?'
    },
    u5_jensen_ens: {
      family: 'bias_variance',
      scenario: 'Quale disuguaglianza garantisce che, per loss convessa, la media del comitato non peggiora mai la media degli errori singoli?'
    },

    // === UNIT 6 ===
    u6_selection: {
      family: 'validation',
      scenario: 'Quale regola sceglie correttamente gli iperparametri $m^*$ senza introdurre data leakage sul Test Set?'
    },
    u6_double_cv: {
      family: 'validation',
      scenario: 'Hai pochi dati e vuoi fare sia model selection sia model assessment imparziale: come aggreghi l’errore finale esterno?',
      extraClozes: [
        { before: '\\hat{R}_{TS} = \\frac{1}{K_{\\mathrm{out}}} \\sum_{k=1}^{K_{\\mathrm{out}}} R_{\\mathrm{emp}}(h_{m_k^*}, ', after: ')', answer: 'TS_k', options: ['TS_k', 'D_k', 'TR_k', 'D'] }
      ]
    },
    u6_holdout_split: {
      family: 'validation',
      scenario: 'Quale condizione insiemistica garantisce ruoli separati e stima finale imparziale nell’Hold-out combinato?'
    },

    // === UNIT 7 ===
    u7_perceptron: {
      family: 'gd_updates',
      scenario: 'Un neurone a soglia $o = \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x})$ sbaglia la classe su dati separabili: quale regola aggiorna $\\mathbf{w}$ solo su errore?'
    },
    u7_logistic: {
      family: 'activations',
      scenario: 'Cerchi una sigmoide differenziabile con codominio $(0, 1)$ e pendenza massima $0.25$ nell’origine:',
      extraClozes: [
        { before: 'o = ', after: ', \\qquad f\'(\\mathrm{net}) = o(1 - o)', answer: '\\frac{1}{1 + e^{-\\mathrm{net}}}', options: ['\\frac{1}{1 + e^{-\\mathrm{net}}}', '\\frac{1}{1 + e^{\\mathrm{net}}}', '\\frac{e^{\\mathrm{net}}-e^{-\\mathrm{net}}}{e^{\\mathrm{net}}+e^{-\\mathrm{net}}}', '\\max(0, \\mathrm{net})'] }
      ]
    },
    u7_tanh: {
      family: 'activations',
      scenario: 'Cerchi una sigmoide dispari centrata in $(0,0)$ con codominio $(-1, +1)$ e pendenza massima $1$:'
    },
    u7_delta_tanh: {
      family: 'gd_updates',
      scenario: 'Addestri con discesa del gradiente una singola unità con attivazione $\\tanh$ su loss quadratica $E_p = \\frac{1}{2}(d_p - o_p)^2$:'
    },
    u7_neuron_net: {
      family: 'activations',
      scenario: 'Secondo la convenzione degli indici del corso (destinatario prima della sorgente), come si scrive l’input netto del neurone $i$?'
    },
    u7_perc_bound: {
      family: 'risk_vc',
      scenario: 'Su dati linearmente separabili con margine $\\alpha > 0$, qual è il limite superiore finito agli errori $q$ del Perceptron?'
    },

    // === UNIT 8 ===
    u8_mlp_eq: {
      family: 'backprop_deltas',
      scenario: 'Come si scrive l’uscita completa di un MLP a 1 strato nascosto con $H$ unità non lineari $f_h$?'
    },
    u8_bp_gen: {
      family: 'backprop_deltas',
      scenario: 'Qual è la forma generale della variazione $\\Delta_p w_{tu}$ nella Backpropagation in termini di $\\delta$ e uscita sorgente?',
      extraClozes: [
        { before: '\\Delta_p w_{tu} = ', after: '\\, o_u', answer: '\\delta_t', options: ['\\delta_t', '\\delta_u', 'o_t', 'w_{tu}'] }
      ]
    },
    u8_bp_out: {
      family: 'backprop_deltas',
      scenario: 'Come si calcola il segnale di errore locale $\\delta_k$ sul caso base dello strato di uscita con loss quadratica?'
    },
    u8_bp_hid: {
      family: 'backprop_deltas',
      scenario: 'Come retropropaga il segnale di errore $\\delta_j$ un’unità nascosta ricevendo i $\\delta_k$ dallo strato a valle?',
      extraClozes: [
        { before: '\\delta_j = ', after: '\\sum_k \\delta_k\\, w_{kj}', answer: 'f\'_j(\\mathrm{net}_j)', options: ['f\'_j(\\mathrm{net}_j)', 'f_j(\\mathrm{net}_j)', '(d_j - o_j)', 'o_j'] }
      ],
      extraBugs: [
        {
          wrongLatex: '\\delta_j = f\'_j(\\mathrm{net}_j) \\sum_k \\delta_k\\, w_{jk}',
          prompt: 'Secondo la convenzione del corso ($w_{\\text{dest},\\text{sorg}}$), quale indice è invertito in $\\delta_j$?',
          options: ['w_{jk}', '\\delta_k', 'f\'_j(\\mathrm{net}_j)', '\\sum_k'],
          correctIndex: 0,
          explanation: 'L’arco va dall’unità nascosta $j$ (sorgente) all’unità a valle $k$ (destinazione): il peso è $w_{kj}$!'
        }
      ]
    },
    u8_softmax: {
      family: 'activations',
      scenario: 'In classificazione multi-classe con target one-hot 0/1, quale attivazione di uscita produce probabilità che sommano a $1$?'
    },
    u8_cross_entropy: {
      family: 'regression_errors',
      scenario: 'Quale loss per classificazione binaria deriva dalla stima di massima verosimiglianza in alternativa all’MSE?'
    },

    // === UNIT 9 ===
    u9_momentum: {
      family: 'gd_updates',
      scenario: 'Vuoi smorzare le oscillazioni nelle valli strette della loss e accelerare sui plateau aggiungendo inerzia al gradiente:',
      extraClozes: [
        { before: '\\Delta\\mathbf{w}_{\\mathrm{new}} = ', after: ' + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}', answer: '-\\eta\\,\\nabla E(\\mathbf{w})', options: ['-\\eta\\,\\nabla E(\\mathbf{w})', '+\\eta\\,\\nabla E(\\mathbf{w})', '-2\\lambda\\,\\mathbf{w}', '\\alpha\\,\\mathbf{w}'] }
      ]
    },
    u9_weight_decay: {
      family: 'regularization',
      scenario: 'Quale regola di aggiornamento dei pesi corrisponde esattamente all’aggiunta di una penalità $L_2$ nella loss?'
    },
    u9_lr_scale: {
      family: 'gd_updates',
      scenario: 'In modalità batch su $l$ esempi la somma dei gradienti cresce con $l$: come riscali $\\eta$ per evitare overshooting?'
    },
    u9_momentum_gain: {
      family: 'gd_updates',
      scenario: 'Su un plateau piatto a gradiente costante, di quale fattore accelera asintoticamente il Momentum con parametro $\\alpha \\in [0,1)$?'
    },
    u9_mom_wd: {
      family: 'regularization',
      scenario: 'Vuoi applicare Momentum e Weight Decay insieme senza che cambiare $\\eta$ alteri l’intensità di $\\lambda$:'
    },

    // === UNIT 10 ===
    u10_svm_primal: {
      family: 'svm_objectives',
      scenario: 'Quale problema quadratico convesso risolve la SVM hard-margin per trovare l’iperpiano a margine massimo su dati separabili?',
      extraClozes: [
        { before: '\\min_{\\mathbf{w}, b}\\; ', after: ' \\quad \\text{s.t.} \\quad d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1', answer: '\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}', options: ['\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}', '\\frac{2}{\\|\\mathbf{w}\\|}', 'C\\sum \\xi_i', '\\|\\mathbf{w}\\|_1'] }
      ]
    },
    u10_svm_dual: {
      family: 'svm_objectives',
      scenario: 'Quale formulazione SVM fa comparire i dati solo come prodotti scalari $\\mathbf{x}_i^T\\mathbf{x}_j$ abilitando il Kernel Trick?',
      extraClozes: [
        { before: '\\max_{\\boldsymbol{\\alpha}}\\; \\sum_{i=1}^N \\alpha_i ', after: '\\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j', answer: '-', options: ['-', '+', '\\cdot', '\\div'] }
      ]
    },
    u10_svm_soft: {
      family: 'svm_objectives',
      scenario: 'I dati non sono linearmente separabili: quale problema primale SVM introduce variabili slack penalizzate da $C$?',
      extraClozes: [
        { before: '\\min_{\\mathbf{w}, b, \\boldsymbol{\\xi}}\\; \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + ', after: ' \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i+b) \\ge 1 - \\xi_i', answer: 'C\\sum_{i=1}^{N}\\xi_i', options: ['C\\sum_{i=1}^{N}\\xi_i', '\\lambda\\|\\mathbf{w}\\|_1', 'C\\sum_{i=1}^N(\\xi_i+\\xi\'_i)', '-C\\sum_{i=1}^N\\xi_i'] }
      ]
    },
    u10_vapnik_margin: {
      family: 'risk_vc',
      scenario: 'Quale bound di Vapnik spiega perché una SVM a margine ampio può avere capacità bassa anche con $m_0 = \\infty$?'
    },
    u10_kernel_rbf: {
      family: 'kernels',
      scenario: 'Quale funzione kernel soddisfa Mercer e mappa implicitamente in uno spazio di Hilbert infinito-dimensionale?'
    },
    u10_svr: {
      family: 'svm_objectives',
      scenario: 'Vuoi una SVM per regressione che mantenga la sparsità dei Support Vector tollerando errori entro un tubo $\\pm\\varepsilon$:'
    },
    u10_margin_rho: {
      family: 'svm_objectives',
      scenario: 'Con iperpiani canonici $\\mathbf{w}^T\\mathbf{x}+b = \\pm 1$, quanto vale il margine geometrico totale $\\rho$ tra i due lati?'
    },
    u10_kernel_poly: {
      family: 'kernels',
      scenario: 'Quale kernel calcola il prodotto scalare nello spazio dei monomi fino al grado $p$ direttamente in spazio input?'
    },

    // === UNIT 11 ===
    u11_conv1d: {
      family: 'cnn_deep',
      scenario: 'Come combina una convoluzione 1D con filtro condiviso di taglia 3 la finestra locale centrata al tempo $t$?'
    },
    u11_vanishing: {
      family: 'cnn_deep',
      scenario: 'Quale prodotto di matrici Jacobiane spiega il decadimento esponenziale del gradiente negli strati iniziali di reti profonde?'
    },
    u11_relu: {
      family: 'activations',
      scenario: 'Quale attivazione lineare a tratti evita la saturazione per $x > 0$ avendo derivata costante $1$ sul semiasse positivo?'
    },
    u11_rvfl: {
      family: 'linear_closed_form',
      scenario: 'Fissi casualmente i pesi nascosti $W$ e vuoi addestrare solo il readout lineare in forma chiusa regolarizzata (RVFL/ELM):'
    },
    u11_conv_size: {
      family: 'cnn_deep',
      scenario: 'Dato un ingresso di lunghezza $H$, filtro $k$, zero-padding $p$ e stride $s$, quanto misura la feature map in uscita?',
      extraClozes: [
        { before: 'H_{\\mathrm{out}} = \\left\\lfloor \\frac{H + 2p - k}{', after: '} \\right\\rfloor + 1', answer: 's', options: ['s', 'k', 'p', '2p'] }
      ]
    },

    // === UNIT 12 ===
    u12_vq_error: {
      family: 'unsupervised_vq_som',
      scenario: 'Quale funzione obiettivo (distorsione) minimizzano la Vector Quantization e il K-Means sui $K$ prototipi?'
    },
    u12_kmeans_online: {
      family: 'unsupervised_vq_som',
      scenario: 'Nel K-Means on-line (Winner-Takes-All), come si aggiorna il solo prototipo vincitore $i^*$ verso il pattern $\\mathbf{x}_i$?'
    },
    u12_som_coop: {
      family: 'unsupervised_vq_som',
      scenario: 'Nella fase cooperativa della SOM, come si aggiornano il vincitore $i^*$ e i suoi vicini topologici sulla mappa?'
    },
    u12_som_neigh: {
      family: 'kernels',
      scenario: 'Quale funzione gaussiana della SOM misura la vicinanza SULLA GRIGLIA 2D di uscita generando l’ordine topologico?'
    },
    u12_kmeans_batch: {
      family: 'unsupervised_vq_som',
      scenario: 'Nel passo di ricalcolo dell’algoritmo di Lloyd (K-Means batch), come viene aggiornato ogni centroide $\\mathbf{w}_k$?'
    },
    u12_som_bmu: {
      family: 'unsupervised_vq_som',
      scenario: 'Nella fase competitiva della SOM, come si individua la Best Matching Unit (BMU) nello spazio di input?'
    },

    // === UNIT 13 ===
    u13_rnn_state: {
      family: 'rnn_gnn',
      scenario: 'Come aggiorna il proprio stato ricorrente $\\mathbf{x}(t)$ una Simple RNN (Elman) combinando input corrente e stato passato?'
    },
    u13_esn_esp: {
      family: 'rnn_gnn',
      scenario: 'Quale condizione pratica sulla matrice ricorrente fissa $\\hat{W}$ assicura la contrattività (ESP) in una Echo State Network?'
    },
    u13_dgn_mp: {
      family: 'rnn_gnn',
      scenario: 'Come aggiorna lo stato $\\mathbf{h}_v^{(l)}$ di un nodo una Deep Graph Network tramite aggregazione invariante del vicinato?'
    },
    u13_oversquashing: {
      family: 'rnn_gnn',
      scenario: 'Quale bound sullo Jacobiano quantifica il collo di bottiglia dell’over-squashing lungo cammini di lunghezza $L$?'
    },
    u13_gcn_matrix: {
      family: 'rnn_gnn',
      scenario: 'Come si scrive in forma matriciale uno strato Graph Convolutional Network (GCN) usando l’adiacenza normalizzata $\\hat{A}$?'
    }
  };

  // ===========================================================================
  // UPGRADED TRAPS FOR ALL 13 UNITS (preserving EXACT array indices for data-exams.js!)
  // - All 12 V/F traps -> balanced Polar V/F pairs (trueVersion + falseVersion, 3 plausible balanced reasons)
  // - All 24 MCQ traps -> combinatorial Concept Cards (3 prompts x 3 paraphrases x 5 plausible distractors)
  // ===========================================================================
  const UPGRADED_TRAPS = {
    1: [
      // [0] T02 Q4 — Unbiased learner (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_unbiased',
        examTag: 'T02 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'Un learner completamente privo di bias induttivo (il cui spazio $H$ contiene tutte le funzioni possibili) può solo memorizzare $TR$ e non può generalizzare su $\\mathbf{x} \\notin TR$.',
          reasons: [
            'Per ogni ipotesi consistente $h \\in VS_{H,TR}$ esiste la speculare $h\' \\in VS_{H,TR}$ che predice l’opposto in $\\mathbf{x}$: i voti si annullano in perfetta parità.',
            'Perché lo spazio di tutte le funzioni possibili ha VC-dimension finita ma errore empirico sempre maggiore di zero sui dati di training.',
            'Perché senza regolarizzazione $L_2$ non esiste alcuna funzione in $H$ capace di interpolare esattamente gli esempi di $TR$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T02 Q4). La biiezione $h \\mapsto h\'$ mostra perfetta parità nel version space su ogni $\\mathbf{x} \\notin TR$: serve bias induttivo (language o search bias).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Un unbiased learner (il cui spazio $H$ contiene tutte le funzioni possibili) è il learner migliore perché evita errori di assunzione a priori e generalizza bene.',
          reasons: [
            'Senza bias induttivo il version space vota in perfetta parità su ogni $\\mathbf{x} \\notin TR$ (coppie $h, h\'$): l’apprendimento si riduce a una lookup table su $TR$.',
            'Perché lo spazio di tutte le funzioni non riesce mai a raggiungere errore empirico zero sul training set finito.',
            'Perché un unbiased learner soffre sempre di alto bias sistematico e basso rischio di overfitting sui dati.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T02 Q4). Senza bias induttivo (language o search bias) il learner non può generalizzare oltre gli esempi osservati in $TR$.'
        }
      },
      // [1] T12 Q1 — Loss 0-1 vs Surrogate (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_loss01',
        examTag: 'T12 Q1',
        prompts: [
          'Perché in pratica non si minimizza direttamente la loss 0–1 con la discesa del gradiente?',
          'Quale proprietà matematica della loss 0–1 impone di sostituirla con una smooth surrogate loss durante il training?',
          'Cosa impedisce agli algoritmi basati sul gradiente di ottimizzare direttamente l’errore di classificazione 0–1?'
        ],
        correctVariants: [
          'È costante a tratti, discontinua e non convessa: ha derivata nulla quasi ovunque e non fornisce direzione di discesa.',
          'Presenta gradienti nulli quasi ovunque e discontinuità sul confine di decisione, rendendo l’ottimizzazione diretta NP-hard.',
          'Essendo una funzione a gradino discontinua e non convessa, il suo gradiente non guida l’aggiornamento dei pesi.'
        ],
        plausibleDistractors: [
          'Perché cresce quadraticamente con la distanza dal confine e viene dominata dagli outlier lontani.',
          'Perché dipende dalla distribuzione congiunta sconosciuta $P(\\mathbf{x}, d)$ e non si può calcolare su $TR$.',
          'Perché impone automaticamente pesi nulli ($w_j = 0$) causando underfitting anche su dati separabili.',
          'Perché il suo gradiente esplode esponenzialmente sugli esempi classificati correttamente.',
          'Perché è strettamente convessa ma richiede l’inversione di una matrice $l \\times l$ a ogni epoca.'
        ],
        explanation: 'La loss 0–1 è a gradino (derivata $0$ quasi ovunque, discontinua, non convessa): si minimizza una smooth surrogate loss (MSE, cross-entropy).'
      },
      // [2] T08 Q1 — Dataset sbilanciati & Accuracy (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_imbalanced',
        examTag: 'T08 Q1',
        prompts: [
          'Su un dataset con 99% negativi e 1% positivi, cosa rivela un classificatore banale che predice sempre Negativo?',
          'Perché l’Accuracy da sola è una metrica fuorviante su un dataset 99% negativi / 1% positivi?',
          'Un modello predice costantemente la classe maggioritaria negativa (99% del dataset): quali valori ottengono Accuracy e Recall?'
        ],
        correctVariants: [
          'Ottiene Accuracy = 99% ma Recall = 0%, fallendo del tutto nel rilevare la classe positiva minoritaria.',
          'Mostra un’Accuracy altissima (99%) pur avendo $TP = 0$, cioè sensibilità (Recall) identicamente nulla.',
          'Raggiunge il 99% di predizioni corrette complessive, ma manca il 100% dei positivi reali (Recall = 0%).'
        ],
        plausibleDistractors: [
          'Ottiene Accuracy = 99% e Recall = 99%, ma un False Positive Rate pari a 1.',
          'Ottiene Accuracy = 50% e Precision = 99% perché la classe positiva pesa metà del totale.',
          'Ottiene Specificità = 0% e FPR = 100%, posizionandosi nell’angolo peggiore della curva ROC.',
          'Raggiunge AUC = 0.99 sulla curva ROC pur classificando male la classe positiva.',
          'Bilancia automaticamente FP e FN, risultando ottimale quando i falsi negativi sono più costosi.'
        ],
        explanation: 'Con classi sbilanciate (o costi asimmetrici tra FP e FN) l’Accuracy inganna: occorre analizzare Precision, Recall, Specificità e curva ROC.'
      },
      // [3] T04 Q2 — Fitting polinomiale M=9, l=10 -> l=100 (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_poly_overfit',
        examTag: 'T04 Q2',
        prompts: [
          'Nel fitting polinomiale con grado $M=9$ su dati rumorosi, cosa succede aumentando $l$ da $10$ a $100$?',
          'Mantenendo fisso il grado $M=9$ del polinomio, quale effetto ha decuplicare i dati di training (da $l=10$ a $l=100$)?',
          'Perché con $M=9$ su $l=10$ punti si ha overfitting estremo, mentre con $l=100$ la curva si stabilizza?'
        ],
        correctVariants: [
          'Con $l=10$ si ha interpolazione esatta ($M \\ge l-1$) e pesi enormi; con $l=100$ il polinomio è molto più vincolato e l’overfitting cala drasticamente.',
          'Aumentare $l$ riduce la flessibilità effettiva rispetto ai dati: il modello smette di interpolare il rumore e l’errore su $TS$ diminuisce nettamente.',
          'Più esempi vincolano i 10 parametri del polinomio, riducendo la varianza e abbattendo l’overfitting senza cambiare $M$.'
        ],
        plausibleDistractors: [
          'L’overfitting peggiora ulteriormente perché il polinomio di grado 9 deve inseguire dieci volte più rumore.',
          'L’errore empirico $E_{TR}$ resta identicamente zero perché un polinomio di grado 9 interpola qualunque insieme finito.',
          'Il modello passa in underfitting severo perché 100 punti richiedono necessariamente un grado $M \\ge 99$.',
          'L’errore su test resta invariato perché la complessità dipende solo da $M$ e mai dalla taglia $l$ di $TR$.',
          'I coefficienti del polinomio divergono in modulo all’aumentare di $l$, rendendo necessario ridurre $l$.'
        ],
        explanation: 'Con $M=9$ e $l=10$ vale $M \\ge l-1$ (interpolazione esatta del rumore); aumentare $l$ a $100$ vincola il modello e riduce drasticamente l’overfitting.'
      }
    ],

    2: [
      // [0] T01 Q1 — Fallimento (X^T X)^-1 (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_normal_fail',
        examTag: 'T01 Q1',
        prompts: [
          'In quali condizioni l’inversione diretta $(X^T X)^{-1}$ delle equazioni normali fallisce o diventa impraticabile?',
          'Quando NON è possibile o conveniente risolvere la regressione lineare con $(X^T X)^{-1} X^T \\mathbf{d}$?',
          'Quali cause rendono la matrice $X^T X$ singolare oppure troppo costosa da invertire direttamente?'
        ],
        correctVariants: [
          'Feature collineari (rango non pieno), meno esempi che parametri ($l \\lt n+1$), oppure $n$ molto grande (costo $O(n^3)$).',
          'Dipendenza lineare tra colonne di $X$, regime $l \\lt n+1$ (matrice singolare), o dimensionalità $n$ alta per il costo cubico $O(n^3)$.',
          'Quando $X^T X$ non ha rango pieno (collinearità o $l \\lt n+1$) oppure quando invertire una matrice $(n+1)\\times(n+1)$ supera il budget $O(n^3)$.'
        ],
        plausibleDistractors: [
          'Quando il numero di esempi $l$ supera largamente il numero di feature $n$, rendendo $X$ sovradeterminata.',
          'Quando i target $d_p$ sono continui e non normalizzati nell’intervallo $\\{-1, +1\\}$.',
          'Ogni volta che si include il termine di bias $w_0$ tramite la colonna di $1$ nella matrice $X$.',
          'Quando la funzione di loss quadratica ha troppi minimi locali e il gradiente si blocca.',
          'Quando il tasso di apprendimento $\\eta$ è troppo grande e fa divergere il calcolo della pseudoinversa.'
        ],
        explanation: 'Collinearità o $l \\lt n+1$ rendono $X^T X$ singolare; $n$ grande rende proibitivo $O(n^3)$. Rimedi: SVD, Ridge ($+\\lambda I$) o discesa del gradiente.'
      },
      // [1] T12 Q3 — Geometria Lasso vs Ridge (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_lasso_geom',
        examTag: 'T12 Q3',
        prompts: [
          'Geometricamente in 2D, perché Lasso ($L_1$) azzera esattamente alcuni pesi mentre Ridge ($L_2$) no?',
          'Qual è la differenza tra le regioni di vincolo di $L_1$ e $L_2$ che spiega la sparsità prodotta da Lasso?',
          'Osservando le curve di livello ellittiche dell’MSE, perché la tangenza con $L_1$ cade spesso sugli assi coordinati?'
        ],
        correctVariants: [
          'Il vincolo $L_1$ è un rombo con spigoli vivi sugli assi coordinati, spesso colpiti per primi dalle ellissi di errore.',
          'La palla $L_1$ ($|w_1|+|w_2| \\le t$) ha vertici sugli assi dove una coordinata è nulla, mentre il cerchio $L_2$ è liscio ovunque.',
          'Le ellissi di errore toccano spesso i vertici del rombo $L_1$ sugli assi ($w_j = 0$), a differenza del cerchio liscio $L_2$.'
        ],
        plausibleDistractors: [
          'La regione $L_2$ è un quadrato con vertici diagonali, mentre la regione $L_1$ è una circonferenza centrata nell’origine.',
          'Perché la loss $L_1$ trasforma le curve di livello dell’MSE in rette parallele agli assi coordinati.',
          'Perché Lasso impone $w_j \\ge 0$ su tutti i pesi mentre Ridge accetta anche pesi negativi.',
          'Perché Ridge non dipende dall’iperparametro $\\lambda$ e restringe i pesi di una costante fissa.',
          'Perché la penalità $L_1$ è strettamente differenziabile in zero e annulla il gradiente lungo gli assi.'
        ],
        explanation: 'In 2D $|w_1|+|w_2| \\le t$ è un rombo con vertici sugli assi ($w_j=0$); $w_1^2+w_2^2 \\le t$ è un cerchio liscio che restringe tutti i pesi senza azzerarli.'
      },
      // [2] T11 Q1 — XOR e Basis Functions (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_xor_basis',
        examTag: 'T11 Q1',
        prompts: [
          'Quale trasformazione di feature $\\Phi(x_1, x_2)$ rende lo XOR linearmente separabile nel nuovo spazio?',
          'Come può un modello lineare nei parametri risolvere il problema non linearmente separabile dello XOR?',
          'Aggiungendo una sola feature a $(x_1, x_2)$, quale mappa $\\Phi$ consente a un piano di separare i 4 punti dello XOR?'
        ],
        correctVariants: [
          '$\\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$, dove il piano $x_1 + x_2 - 2x_1 x_2 = 0.5$ separa esattamente le due classi.',
          'Introdurre il termine non lineare prodotto $x_1 x_2$ in $\\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$ per sollevare il punto $(1,1)$.',
          'Mappare in $\\mathbb{R}^3$ con la base non lineare $\\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$, restando lineare nei pesi $\\mathbf{w}$.'
        ],
        plausibleDistractors: [
          'Applicare una rotazione lineare $\\Phi(x_1, x_2) = (x_1 + x_2, x_1 - x_2)$ per allineare le diagonali agli assi.',
          'Aggiungere un termine di bias $w_0$ più grande e riscalare le coordinate con $\\Phi(x_1, x_2) = (2x_1, 2x_2)$.',
          'Usare una rete neurale profonda con due strati nascosti puramente lineari senza attivazione.',
          'Aumentare la penalità Ridge $+\\lambda\\|\\mathbf{w}\\|_2^2$ per curvare l’iperpiano separatore.',
          'Rimuovere il bias $w_0$ affinché la retta passi obbligatoriamente per l’origine $(0,0)$.'
        ],
        explanation: 'Qualsiasi trasformazione lineare preserva la non separabilità dello XOR; serve una mappa non lineare (es. $x_1 x_2$) oppure un MLP con unità nascoste non lineari.'
      }
    ],

    3: [
      // [0] T07 Q1 — 1-NN e Voronoi (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_voronoi',
        examTag: 'T07 Q1',
        prompts: [
          'Quale proprietà caratterizza il classificatore 1-NN e la sua tassellazione di Voronoi?',
          'Come si comporta il confine di decisione del 1-NN rispetto al training set e al rumore?',
          'Nel K-NN con $K=1$, cosa accade all’errore su $TR$ e alla geometria delle regioni di decisione?'
        ],
        correctVariants: [
          'Ha errore 0 su $TR$ (se non ci sono duplicati con etichette opposte) e confine lineare a tratti sensibile al rumore.',
          'Partiziona lo spazio in celle convesse di Voronoi centrati sui dati di $TR$: errore nullo in training ma alta varianza.',
          'Ogni punto di $TR$ è il vicino di se stesso ($E_{TR}=0$) e il confine frastagliato segue i lati tra celle di classi diverse.'
        ],
        plausibleDistractors: [
          'Produce un unico iperpiano globale che minimizza la distanza media da tutti i punti di training.',
          'Minimizza automaticamente l’errore di test grazie all’errore empirico nullo sui dati memorizzati.',
          'Ha basso rischio di overfitting perché il numero effettivo di parametri è pari a $1$.',
          'È robusto agli outlier perché ogni cella di Voronoi media almeno $K$ vicini adiacenti.',
          'Costruisce una rappresentazione distribuita globale durante la fase di training eager.'
        ],
        explanation: '1-NN ha $\\approx l$ parametri effettivi: $E_{TR}=0$, celle di Voronoi convesse e confine frastagliato molto sensibile a rumore/outlier.'
      },
      // [1] T07 Q1 — Feature irrilevanti nel K-NN (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_knn_irrel',
        examTag: 'T07 Q1',
        prompts: [
          'Perché la presenza di molte feature irrilevanti degrada fortemente le prestazioni del K-NN?',
          'Cosa accade alla distanza euclidea standard nel K-NN quando solo poche variabili su $n$ determinano il target?',
          'Quale effetto hanno gli attributi rumorosi non informativi sulla ricerca dei $K$ vicini nel K-NN?'
        ],
        correctVariants: [
          'Tutte le coordinate pesano allo stesso modo nella distanza euclidea: gli attributi inutili dominano la somma e falsano i vicinati.',
          'Le differenze lungo molte dimensioni irrilevanti mascherano la vicinanza sulle poche feature informative, selezionando vicini scollegati.',
          'Senza feature selection o pesatura degli assi, la distanza in alta dimensione è governata dal rumore delle variabili superflue.'
        ],
        plausibleDistractors: [
          'Rendono la matrice di distanza non simmetrica impedendo di ordinare i $K$ vicini più prossimi.',
          'Costringono il K-NN ad azzerare automaticamente i pesi delle feature rilevanti come nella norma $L_1$.',
          'Aumentano il tempo di addestramento eager in modo cubico $O(n^3)$ rispetto al numero di attributi.',
          'Portano il modello in underfitting puro perché riducono a zero la varianza delle predizioni locali.',
          'Non hanno effetto pratico purché si scelga un valore di $K$ dispari per evitare pareggi.'
        ],
        explanation: 'Nella distanza euclidea ogni dimensione contribuisce ugualmente: molte feature irrilevanti soffocano quelle davvero correlate al target.'
      },
      // [2] Cap. 6 — Scaling delle variabili nel K-NN (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_knn_scale',
        examTag: 'Note Cap. 6',
        prompts: [
          'Nel K-NN, quale effetto ha riscalare una variabile di input (es. a media zero e varianza unitaria)?',
          'Il classificatore K-NN con distanza euclidea è invariante rispetto a un cambio di unità di misura su una sola feature?',
          'Perché in Cap. 6 si avverte che standardizzare le feature cambia il comportamento del K-NN?'
        ],
        correctVariants: [
          'Riscalare diversamente gli assi equivale a cambiare la metrica di distanza e può cambiare quale esempio risulta il vicino più prossimo.',
          'No: una variabile con scala numerica molto più ampia domina la distanza euclidea, quindi la normalizzazione modifica i vicinati e le predizioni.',
          'Cambia la geometria degli intorni locali, alterando quali punti entrano in $N_K(\\mathbf{x}_q)$ e dunque la classe predetta.'
        ],
        plausibleDistractors: [
          'Non modifica mai le predizioni perché la distanza euclidea è invariante rispetto a qualsiasi riscalamento per asse.',
          'Elimina completamente la maledizione della dimensionalità riducendo il lato del sottocubo $s = r^{1/n}$.',
          'Converte automaticamente il K-NN da algoritmo lazy a modello parametrico globale.',
          'Influisce solo sul K-NN di regressione ma lascia identici i voti di maggioranza in classificazione.',
          'Riduce sempre l’errore di test a zero rendendo inutile la scelta di $K$ via validazione.'
        ],
        explanation: 'Nel K-NN (Cap. 6) la metrica di distanza dipende direttamente dalla scala delle coordinate: riscalare gli assi cambia la nozione di vicinanza.'
      }
    ],

    4: [
      // [0] T01 Q4 — VC-dim vs numero parametri (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_vc_params',
        examTag: 'T01 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'La VC-dimension di uno spazio delle ipotesi può essere sia molto maggiore sia molto minore del numero di parametri liberi del modello.',
          reasons: [
            '$h_\\alpha(x) = \\mathrm{sign}(\\sin(\\alpha x))$ ha 1 solo parametro ma $VC = \\infty$, mentre una SVM a margine ampio può avere $VC$ piccola anche con infiniti parametri.',
            'Perché la VC-dimension dipende esclusivamente dal numero di esempi $N$ nel training set e non dalla famiglia di funzioni $H$.',
            'Perché solo i modelli lineari hanno $VC$ finita, mentre tutti i modelli non lineari hanno sempre $VC = \\infty$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T01 Q4). La VC-dim misura la capacità di shattering, non il conteggio dei parametri: $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$ ha 1 parametro e $VC=\\infty$; le SVM a margine ampio hanno $VC$ controllata anche con $m_0=\\infty$.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'La VC-dimension di uno spazio delle ipotesi coincide sempre con il numero di parametri liberi del modello.',
          reasons: [
            'Misura la capacità di shattering: $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$ ha 1 parametro e $VC=\\infty$, mentre le SVM controllano $VC$ anche per $m_0=\\infty$.',
            'Perché la VC-dimension cresce sempre come il doppio del numero di pesi del modello moltiplicato per il bias.',
            'Perché la VC-dimension si applica soltanto a spazi con un numero finito di ipotesi $|H| \\lt \\infty$ senza parametri reali.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T01 Q4). Citare sempre sia il controesempio $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$ (1 parametro, $VC=\\infty$) sia le SVM a margine ampio.'
        }
      },
      // [1] T06 Q1 — 3 casi esaustivi VC=3 in R^2 (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_vc_r2_cases',
        examTag: 'T06 Q1',
        prompts: [
          'Per dimostrare il limite superiore $VC \\lt 4$ per le rette in $\\mathbb{R}^2$, quali configurazioni di 4 punti vanno escluse?',
          'Nella dimostrazione di $VC(\\text{rette in }\\mathbb{R}^2) = 3$, quali sono i 3 casi geometrici esaustivi per $m = 4$ punti?',
          'Perché non basta mostrare un singolo controesempio (es. 4 punti a quadrato) per provare che $VC \\lt 4$ in $\\mathbb{R}^2$?'
        ],
        correctVariants: [
          'Occorre escludere tutte le configurazioni di 4 punti: quadrilatero convesso (XOR), triangolo con punto interno, e 3 o 4 punti allineati.',
          'Vanno coperti i 3 casi esaustivi per $m=4$: inviluppo convesso a 4 vertici (XOR), triangolo con 1 punto dentro, oppure almeno 3 punti collineari.',
          'Bisogna dimostrare che nessuna disposizione di 4 punti è frammentabile: quadrilatero convesso, punto interno al triangolo e punti allineati.'
        ],
        plausibleDistractors: [
          'Basta mostrare che 4 punti allineati non sono separabili, perché tutte le altre configurazioni si riducono a quella.',
          'Basta esibire un solo insieme di 4 punti a quadrato non frammentabile, senza analizzare il triangolo con punto interno.',
          'Occorre verificare 4 punti nell’origine, 4 punti equidistanti su una retta e 4 punti con etichette tutte uguali.',
          'Serve mostrare che nessun insieme di 3 punti in $\\mathbb{R}^2$ è frammentabile da rette passanti per l’origine.',
          'Basta contare i parametri della retta $w_1 x_1 + w_2 x_2 + w_0 = 0$, che garantiscono automaticamente $VC = 3$.'
        ],
        explanation: 'Per provare $VC = 3$ servono: esiste 1 terna non allineata frammentabile ($\\ge 3$) + NESSUNA configurazione di 4 punti lo è (quadrilatero convesso, punto interno, allineamento $\\implies \\lt 4$).'
      }
    ],

    5: [
      // [0] T07 Q4 — Effetto di lambda e K su Bias e Varianza (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_lambda_k_bv',
        examTag: 'T07 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'Aumentare l’iperparametro $\\lambda$ nella Ridge Regression (oppure aumentare $K$ nel K-NN) aumenta il bias e riduce la varianza del modello.',
          reasons: [
            'Sia $\\lambda$ alto ($\\mathbf{w}\\to\\mathbf{0}$) sia $K$ grande ($K\\to l$) irrigidiscono il modello: cala la varianza ma sale il bias sistematico.',
            'Perché aumentare $\\lambda$ o $K$ riduce il rumore irriducibile $\\sigma^2$ dei dati portando l’errore atteso verso zero.',
            'Perché $\\lambda$ alto e $K$ grande aumentano il numero effettivo di parametri liberi adattandosi meglio al training set.'
          ],
          correctReason: 0,
          explanation: 'VERO (T07 Q4). $\\lambda \\to \\infty$ porta $\\mathbf{w} \\to \\mathbf{0}$ (varianza 0, bias alto); $K = l$ dà una costante (varianza minima, bias alto).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Aumentare l’iperparametro $\\lambda$ nella Ridge Regression (oppure aumentare $K$ nel K-NN) riduce il bias e aumenta la varianza.',
          reasons: [
            'Accade l’opposto: sia $\\lambda$ alto sia $K$ grande vincolano e lisciano il modello, quindi AUMENTANO il bias e RIDUCONO la varianza.',
            'Vale solo per Ridge: nel K-NN aumentare $K$ fa crescere il numero effettivo di parametri $l/K$ e quindi la varianza.',
            'Sia $\\lambda$ sia $K$ agiscono unicamente sul rumore irriducibile $\\sigma^2$ senza alterare il compromesso bias–varianza.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T07 Q4). Più $\\lambda$ o $K$ crescono, meno flessibile è il modello: varianza in calo e bias in aumento.'
        }
      },
      // [1] T10 Q3 — Boosting vs Bagging sul rumore (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_boost_noise',
        examTag: 'T10 Q3',
        prompts: [
          'Perché il Boosting (es. AdaBoost) è più sensibile al rumore sulle etichette rispetto al Bagging?',
          'In presenza di outlier o etichette rumorose in $TR$, qual è il diverso comportamento di Bagging e Boosting?',
          'Cosa rende sequenzialmente vulnerabile il Boosting quando alcuni esempi di training hanno etichette errate?'
        ],
        correctVariants: [
          'Il Boosting ripesa in modo crescente gli esempi classificati male: gli outlier rumorosi accumulano pesi altissimi e distorcono i modelli successivi.',
          'Concentrando l’attenzione sequenziale sugli errori residui, il Boosting finisce per inseguire i punti rumorosi, mentre il Bagging li smorza mediando campioni bootstrap.',
          'Gli esempi con etichetta sbagliata vengono ripesati ripetutamente dal Boosting, degradando la generalizzazione rispetto alla media uniforme parallela del Bagging.'
        ],
        plausibleDistractors: [
          'Perché il Boosting addestra tutti i classificatori in parallelo sullo stesso dataset senza mai modificare i pesi degli esempi.',
          'Perché il Bagging rimuove esplicitamente tutti gli outlier prima di estrarre i campioni bootstrap.',
          'Perché il Boosting riduce solo la varianza usando modelli complessi indipendenti, mentre il Bagging riduce solo il bias.',
          'Perché il Boosting usa voto uniforme su tutti i modelli deboli, amplificando gli errori dei primi classificatori.',
          'Perché il Bagging richiede loss non convessa mentre il Boosting funziona solo con regressione lineare Ridge.'
        ],
        explanation: 'Bagging = parallelo su bootstrap, voto uniforme, riduce varianza, robusto al rumore. Boosting = sequenziale su errori ripesati, voto pesato, riduce bias, sensibile al rumore.'
      }
    ],

    6: [
      // [0] T04 Q4 — K-Fold CV non immune a overfitting/selection bias (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_kfold_bias',
        examTag: 'T04 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'Usare la K-Fold Cross-Validation per confrontare molti modelli può comunque generare selection bias (overfitting della CV) e una stima ottimistica del rischio.',
          reasons: [
            'Scegliere il minimo su molti candidati adatta la scelta ai fold stessi: per una stima imparziale serve $TS$ o Double CV.',
            'Perché la K-Fold CV addestra ogni candidato sull’intero dataset $D$ includendo sempre anche il fold di validazione.',
            'Perché la K-Fold CV non è adatta alla scelta di iperparametri ma può stimare soltanto l’errore di test finale.'
          ],
          correctReason: 0,
          explanation: 'VERO (T04 Q4). Ogni insieme usato per selezionare tra molti candidati produce una stima ottimisticamente distorta: per il Model Assessment serve $TS$ disgiunto o Double CV.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Usare la K-Fold Cross-Validation per la model selection garantisce che non vi sia overfitting di validazione e che l’errore di CV sia una stima imparziale del rischio.',
          reasons: [
            'Provare molti candidati sugli stessi fold crea selection bias e una stima ottimistica: serve $TS$ separato o Double CV.',
            'Perché nella K-Fold CV ogni esempio viene valutato solo sul training set, producendo una stima sempre pessimistica.',
            'Perché la K-Fold CV elimina la varianza della stima soltanto scegliendo esattamente $K = 2$ fold disgiunti.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T04 Q4). La K-Fold CV riduce la varianza rispetto a un singolo split, ma non elimina il selection bias quando la usi per scegliere tra molti candidati.'
        }
      },
      // [1] T06 Q3 — Rilascio modello finale nella Double CV (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_double_cv_deploy',
        examTag: 'T06 Q3',
        prompts: [
          'Nella Double K-Fold CV, ottenuta la stima imparziale $\\hat{R}_{TS}$, come si produce il modello finale da rilasciare?',
          'Dopo aver completato ciclo interno ed esterno della Double CV, quale procedura costruisce il modello finale per la produzione?',
          'La Double CV genera $K_{\\mathrm{out}}$ modelli diversi: come si sceglie e si addestra il modello finale definitivo?'
        ],
        correctVariants: [
          'Si esegue una model selection (es. K-Fold CV) sull’intero dataset $D$ e si riaddestra la configurazione scelta su tutto $D$.',
          'Poiché la Double CV valuta la procedura completa, il modello finale si ottiene ripetendo la selezione su tutto $D$ e addestrando su tutti i dati.',
          'Si ripete la ricerca degli iperparametri sull’intero $D$ e si fa il training finale su tutto $D$ (senza scegliere il fold con errore esterno minimo).'
        ],
        plausibleDistractors: [
          'Si seleziona il modello $h_{m_k^*}$ che ha ottenuto l’errore più basso sul proprio fold esterno $TS_k$.',
          'Si calcola la media aritmetica dei pesi $\\mathbf{w}$ di tutti i $K_{\\mathrm{out}}$ modelli dei fold esterni.',
          'Si prende il modello addestrato sul primo fold interno e lo si testa una seconda volta su tutti i $TS_k$.',
          'Si tiene da parte il miglior fold esterno $TS_k$ per rifare un’ultima selezione degli iperparametri.',
          'Si riaddestra solo sull’unione dei fold di validazione interni escludendo i training fold.'
        ],
        explanation: 'La Double CV stima il rischio dell’intera procedura di selezione+training; per rilasciare il modello finale si ripete la model selection su tutto $D$ e si riaddestra su tutto $D$.'
      },
      // [2] Cap. 9 — Random Search vs Grid Search (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_random_grid',
        examTag: 'Note Cap. 9',
        prompts: [
          'Perché la Random Search supera spesso la Grid Search quando solo pochi iperparametri sono davvero influenti?',
          'A parità di 100 configurazioni provate su 2 iperparametri (di cui uno irrilevante), qual è il vantaggio della Random Search?',
          'Qual è il limite geometrico di una griglia regolare $10 \\times 10$ rispetto a 100 prove casuali nella model selection?'
        ],
        correctVariants: [
          'Una griglia $10\\times 10$ testa solo 10 valori distinti dell’iperparametro importante, mentre 100 prove casuali ne esplorano 100 valori distinti.',
          'La griglia ripete gli stessi pochi valori lungo gli assi poco influenti; la Random Search massimizza i valori distinti esplorati sulle dimensioni critiche.',
          'A parità di budget computazionale, il campionamento casuale proietta molti più punti distinti lungo gli iperparametri che contano davvero.'
        ],
        plausibleDistractors: [
          'Perché la Random Search valuta i candidati direttamente sul Test Set risparmiando i fold di validazione.',
          'Perché la Grid Search può ottimizzare solo iperparametri discreti e non supporta valori continui.',
          'Perché la Random Search garantisce matematicamente di trovare il minimo globale convesso in 100 passi.',
          'Perché la Grid Search esplora troppi valori distinti sull’iperparametro importante causando selection bias.',
          'Perché la Random Search elimina la necessità della K-Fold Cross-Validation.'
        ],
        explanation: 'Cap. 9: su una griglia $10\\times 10$ molti punti condividono la stessa coordinata sull’iperparametro importante; la Random Search esplora 100 valori distinti.'
      },
      // [3] Cap. 9 — Leave-One-Out CV (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_loocv',
        examTag: 'Note Cap. 9',
        prompts: [
          'Cos’è la Leave-One-Out Cross-Validation e qual è il suo principale limite pratico?',
          'In cosa consiste il caso estremo $K = l$ della K-Fold CV e quando è sconsigliata?',
          'Quale compromesso presenta la Leave-One-Out CV rispetto a una 5-Fold o 10-Fold CV?'
        ],
        correctVariants: [
          'È la K-Fold CV con $K = l$ (1 esempio per fold): usa quasi tutti i dati per addestrare ma richiede $l$ training completi e può avere comportamenti anomali.',
          'Corrisponde a $K = l$ fold da un solo esempio: massimizza i dati di training per fold ma è molto costosa computazionalmente ($l$ addestramenti).',
          'Valuta un esempio alla volta addestrando su $l-1$ dati: utile solo su dataset piccolissimi per via del costo ($l$ training) e possibili anomalie.'
        ],
        plausibleDistractors: [
          'È un Hold-out che lascia un solo esempio nel training set e usa gli altri $l-1$ per la validazione.',
          'Elimina definitivamente il selection bias rendendo superfluo qualsiasi Test Set separato.',
          'Addestra un solo modello su tutto $D$ e calcola l’errore medio escludendo l’outlier peggiore.',
          'È sempre più veloce della 5-Fold CV perché ogni fold di validazione contiene un solo punto.',
          'Equivale a valutare l’errore empirico $R_{\\mathrm{emp}}$ sullo stesso training set senza divisioni.'
        ],
        explanation: 'Cap. 9: Leave-One-Out = K-Fold con $K = l$. Non spreca dati di training ma costa $l$ addestramenti completi e può presentare comportamenti anomali.'
      }
    ],

    7: [
      // [0] T07 Q2 — Perceptron vs LMS su dati non separabili (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_perc_vs_lms',
        examTag: 'T07 Q2',
        prompts: [
          'Su dati NON linearmente separabili, come si comportano Perceptron e LMS (Delta Rule lineare)?',
          'Qual è la differenza fondamentale di convergenza tra Perceptron e LMS quando le classi si sovrappongono?',
          'Perché su un dataset non linearmente separabile l’algoritmo LMS è preferibile al Perceptron puro?'
        ],
        correctVariants: [
          'Il Perceptron non converge mai (oscilla/cicla all’infinito); l’LMS converge sempre al minimo unico dell’MSE (con $\\eta$ adatto).',
          'Il teorema di convergenza del Perceptron fallisce e i pesi continuano a oscillare, mentre l’LMS raggiunge comunque il minimo globale quadratico.',
          'Senza separabilità lineare il Perceptron cicla sugli errori senza fermarsi, laddove l’LMS minimizza in modo convesso l’errore quadratico medio.'
        ],
        plausibleDistractors: [
          'Il Perceptron converge al minimo MSE in un numero finito di passi, mentre l’LMS oscilla indefinitamente.',
          'Entrambi convergono in un numero finito di passi grazie al limite $q \\le \\beta\\|\\mathbf{w}^*\\|^2/\\alpha^2$.',
          'Nessuno dei due converge su dati non separabili perché la funzione obiettivo diventa non convessa in entrambi.',
          'Il Perceptron trova comunque 0 errori di classificazione, mentre l’LMS diverge per effetto degli outlier.',
          'L’LMS si ferma solo quando $E_{TR} = 0$, mentre il Perceptron si arresta sempre dopo $l$ iterazioni.'
        ],
        explanation: 'Dati separabili: Perceptron converge a 0 errori (LMS può sbagliare punti per via di outlier); dati NON separabili: Perceptron oscilla all’infinito, LMS converge sempre al minimo MSE.'
      },
      // [1] Demo — Logistica vs Tanh (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_log_vs_tanh',
        examTag: 'Demo',
        prompts: [
          'Quale confronto tra sigmoide logistica e tangente iperbolica ($\\tanh$) è completamente corretto?',
          'Come differiscono codominio, simmetria e pendenza massima in $0$ tra sigmoide logistica e $\\tanh$?',
          'Perché negli appunti la $\\tanh$ ha una dinamica del gradiente vicino all’origine diversa dalla sigmoide logistica?'
        ],
        correctVariants: [
          'Logistica ha codominio $(0, 1)$ e $f\'(0) = 0.25$; $\\tanh$ ha codominio $(-1, 1)$, è dispari centrata in $(0,0)$ e ha $f\'(0) = 1$.',
          'La logistica varia in $(0,1)$ con derivata max $0.25$ in $0$, mentre $\\tanh$ varia in $(-1,1)$ passando per l’origine con derivata max $1$.',
          '$\\tanh$ è centrata in zero con range $(-1,1)$ e pendenza massima $4\\times$ più ripida ($1$ vs $0.25$) della logistica su $(0,1)$.'
        ],
        plausibleDistractors: [
          'Logistica ha range $(-1, 1)$ con $f\'(0) = 1$; $\\tanh$ ha range $(0, 1)$ con $f\'(0) = 0.25$.',
          'La $\\tanh$ non satura mai per $|\\mathrm{net}| \\to \\infty$, mentre solo la sigmoide logistica soffre di saturazione.',
          'Entrambe hanno la stessa derivata $f\'(\\mathrm{net}) = o(1 - o)$ e lo stesso passaggio per $(0, 0.5)$.',
          'La logistica ha derivata massima $1$ in $0$ ed è preferita alla $\\tanh$ perché evita del tutto il vanishing gradient.',
          'La $\\tanh$ ha codominio $[0, +\\infty)$ ed è non differenziabile in $\\mathrm{net} = 0$.'
        ],
        explanation: 'Logistica: $(0,1)$, passa per $(0, 0.5)$, $f\'=o(1-o)$, max $0.25$. Tanh: $(-1,1)$, dispari per $(0,0)$, $f\'=1-o^2$, max $1$. Entrambe saturano sulle code.'
      }
    ],

    8: [
      // [0] T05 Q4 — Collasso strati lineari (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_linear_collapse',
        examTag: 'T05 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'Impilare più strati nascosti con sole attivazioni lineari (anche con i bias) ha esattamente lo stesso potere espressivo di un singolo strato lineare.',
          reasons: [
            'La composizione di mappe affini collassa in una sola trasformazione lineare $W_{\\mathrm{eq}}\\mathbf{x} + \\mathbf{b}_{\\mathrm{eq}}$ (non risolve XOR).',
            'Perché la backpropagation non riesce a calcolare le derivate parziali attraverso strati con attivazioni lineari.',
            'Perché gli strati lineari impilati saturano rapidamente sulle code azzerando il gradiente come la sigmoide.'
          ],
          correctReason: 0,
          explanation: 'VERO (T05 Q4). Senza attivazioni non lineari $f_h$, una rete profonda collassa algebricamente a un unico modello lineare.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Impilare più strati nascosti con funzioni di attivazione lineari aumenta il potere espressivo di una rete neurale rispetto a un singolo strato lineare.',
          reasons: [
            'La composizione di strati lineari/affini collassa in una sola matrice equivalente $W_{\\mathrm{eq}}\\mathbf{x} + \\mathbf{b}_{\\mathrm{eq}}$: servono non linearità.',
            'Perché i pesi di strati lineari consecutivi non possono essere inizializzati con valori casuali diversi tra loro.',
            'Perché il potere espressivo cresce solo aggiungendo almeno tre strati nascosti lineari dotati di bias.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T05 Q4). Anche con i bias la composizione di strati lineari rimane un singolo strato lineare equivalente.'
        }
      },
      // [1] T09 Q1 — Limiti pratici dell'UAT (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_uat_limits',
        examTag: 'T09 Q1',
        prompts: [
          'Quali sono i 3 limiti pratici del Teorema di Approssimazione Universale (UAT) per MLP a 1 strato nascosto?',
          'Perché l’UAT (Cybenko/Hornik) non rende inutile il Deep Learning o gli algoritmi di ottimizzazione?',
          'Cosa garantisce — e cosa NON garantisce — il Teorema di Approssimazione Universale?'
        ],
        correctVariants: [
          'È solo di esistenza (può richiedere $H$ esponenziale), non garantisce che GD trovi i pesi ottimi e non garantisce la generalizzazione.',
          'Non fornisce limiti pratici sul numero di unità $H$ (anche esponenziale), né garanzie di convergenza dell’apprendimento o di basso errore su test.',
          'Garantisce l’esistenza teorica di un approssimatore su compatti, ma tace su taglia $H$ necessaria, apprendibilità con backprop e generalizzazione.'
        ],
        plausibleDistractors: [
          'Vale solo per attivazioni ReLU, richiede almeno due strati nascosti e fallisce per funzioni continue su domini compatti.',
          'Garantisce la convergenza globale della backpropagation ma non garantisce l’esistenza dei pesi per funzioni non lineari.',
          'Richiede che la funzione di loss dell’MLP sia strettamente convessa e che il training set sia privo di rumore.',
          'Assicura sempre generalizzazione ottimale sul test set purché il numero di unità nascoste $H$ sia maggiore di $l$.',
          'Dimostra che gli MLP shallow hanno strettamente meno espressività teorica delle reti profonde.'
        ],
        explanation: 'L’UAT è un teorema di pura esistenza: $H$ può esplodere esponenzialmente, GD può fermarsi in minimi locali e approssimare $TR$ non implica generalizzare.'
      }
    ],

    9: [
      // [0] T03 Q4 — Inizializzazione pesi a zero (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_zero_init',
        examTag: 'T03 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'In un Multi-Layer Perceptron i pesi vanno inizializzati a valori casuali piccoli (non tutti uguali a zero) per rompere la simmetria ed evitare saturazione.',
          reasons: [
            'Con pesi a zero le unità nascoste restano identiche (nessun symmetry breaking); pesi piccoli tengono le sigmoidi non sature.',
            'Perché pesi iniziali grandi vicino a $\\pm 10$ mantengono le sigmoidi nella zona lineare pur rompendo la simmetria.',
            'Perché l’inizializzazione casuale rende convessa la funzione di errore dell’MLP eliminando tutti i minimi locali.'
          ],
          correctReason: 0,
          explanation: 'VERO (T03 Q4). Pesi casuali rompono la simmetria tra neuroni nascosti; pesi piccoli (o scala fan-in Glorot/Xavier) evitano la saturazione iniziale delle sigmoidi.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Inizializzare tutti i pesi di un Multi-Layer Perceptron a zero è un buon punto di partenza neutro per la backpropagation.',
          reasons: [
            'Tutte le unità nascoste producono lo stesso output e gradiente: la simmetria non si rompe mai; servono pesi casuali piccoli.',
            'Perché i pesi a zero fanno esplodere immediatamente la norma del gradiente già durante la prima epoca di training.',
            'Perché i pesi di un MLP vanno inizializzati tutti uguali a $+1$ anziché a $0$ per ottenere gradienti diversi.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T03 Q4). Servono pesi casuali (symmetry breaking) e piccoli (zona non satura delle attivazioni).'
        }
      },
      // [1] T08 Q2 — Early Stopping come regolarizzatore implicito (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_early_stop_reg',
        examTag: 'T08 Q2',
        prompts: [
          'Perché l’Early Stopping (arresto al minimo $t^*$ su $VL$) agisce come regolarizzatore implicito simile a $L_2$?',
          'In che modo fermare l’addestramento al minimo dell’errore di validazione limita la complessità effettiva di un MLP?',
          'Qual è il meccanismo che collega pesi iniziali piccoli ed Early Stopping alla riduzione della varianza?'
        ],
        correctVariants: [
          'Partendo da pesi piccoli (zona quasi lineare), fermarsi presto limita la crescita della norma $\\|\\mathbf{w}\\|$ e la capacità effettiva del modello.',
          'Durante le prime epoche i pesi restano piccoli e le sigmoidi operano in regime quasi lineare; arrestarsi a $t^*$ impedisce l’overfitting delle epoche tarde.',
          'Limita lo spazio esplorato dai pesi attorno all’origine, producendo un controllo della norma analogo al Weight Decay senza aggiungere $\\lambda$.'
        ],
        plausibleDistractors: [
          'Perché azzera esattamente la metà dei pesi della rete tramite una penalità implicita in norma $L_1$.',
          'Perché riduce progressivamente la taglia del training set scartando gli esempi rumorosi a ogni epoca.',
          'Perché trasforma la funzione di errore non convessa dell’MLP in un problema quadratico convesso.',
          'Perché monitora l’errore sul Test Set e si ferma appena $E_{TS}$ raggiunge lo zero esatto.',
          'Perché impedisce al learning rate $\\eta$ di far cambiare segno ai pesi durante tutto il training.'
        ],
        explanation: 'Partendo da pesi piccoli (bassa complessità), fermarsi al minimo $t^*$ su $VL$ limita la norma dei pesi e previene saturazione/overfitting.'
      },
      // [2] Cap. 12 — Early Stopping + K-Fold CV (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_early_stop_cv',
        examTag: 'Note Cap. 12',
        prompts: [
          'Nel training di un MLP, come si integrano correttamente Early Stopping e K-Fold Cross-Validation?',
          'Come va trattato il numero di epoche / punto di arresto $t^*$ durante la model selection di una rete neurale?',
          'Qual è la procedura corretta per scegliere quando fermare il training senza introdurre data leakage?'
        ],
        correctVariants: [
          'L’epoca di arresto $t^*$ è un iperparametro: si sceglie monitorando i fold di validazione (mai il Test Set), evitando un numero fisso arbitrario.',
          'Si usa il validation fold (o la media delle curve di validazione in CV) per individuare $t^*$, mantenendo il Test Set completamente isolato.',
          'Monitorando l’errore sui fold di validazione si determina $t^*$ come parte della model selection, senza mai guardare $TS$.'
        ],
        plausibleDistractors: [
          'Si monitora l’errore sul Test Set a ogni epoca e si salvano i pesi al minimo di $E_{TS}$.',
          'Si fissa sempre a priori un numero rigido di 50 epoche uguali per tutte le architetture confrontate.',
          'Early Stopping e K-Fold CV sono incompatibili: se si usa la CV occorre sempre addestrare fino a $E_{TR} = 0$.',
          'Si ferma il training non appena l’errore di training smette di scendere per due epoche consecutive.',
          'Si sceglie $t^*$ usando i pesi finali del fold che ha ottenuto la loss di training più bassa.'
        ],
        explanation: 'Cap. 12: anche il punto di arresto $t^*$ è un iperparametro e va determinato su $VL$ / fold di validazione, mai sul Test Set!'
      }
    ],

    10: [
      // [0] T06 Q4 — Convessità SVM != immunità all'overfitting (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_svm_convex',
        examTag: 'T06 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'Nonostante le SVM risolvano un problema quadratico convesso con minimo globale unico, possono comunque andare in grave overfitting se $(C, \\gamma)$ sono scelti male.',
          reasons: [
            'La convessità garantisce solo l’ottimo del training objective, non la generalizzazione: $C$ grande o $\\gamma$ RBF alto ($\\sigma$ piccolo) creano confini troppo complessi.',
            'Perché la convessità vale solo per il problema primale ma si perde nel passaggio alla formulazione duale.',
            'Perché il parametro $C$ controlla solo la velocità di convergenza numerica senza influire sul margine.'
          ],
          correctReason: 0,
          explanation: 'VERO (T06 Q4). Ottimo globale del training objective $\\neq$ buona generalizzazione: serve model selection rigorosa congiunta su $(C, \\gamma)$ via CV.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Poiché le SVM risolvono un problema quadratico convesso con minimo globale unico, sono immuni all’overfitting e la scelta degli iperparametri non è critica.',
          reasons: [
            'La convessità garantisce l’ottimo globale del solo obiettivo di training, non la generalizzazione: $C$ grande o $\\gamma$ RBF grande ($\\sigma$ piccolo) causano grave overfitting.',
            'Perché le SVM risolvono un problema non convesso con molti minimi locali sensibili all’inizializzazione casuale.',
            'Perché solo il parametro $C$ influenza la complessità, mentre i parametri del kernel non cambiano mai la capacità.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T06 Q4). Convessità elimina i minimi locali nell’ottimizzazione, ma iperparametri sbagliati ($C$ alto, $\\sigma$ piccolo) portano a forte overfitting.'
        }
      },
      // [1] T12 Q4 — Spazio infinito SVM e Bound di Vapnik (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_svm_infdim',
        examTag: 'T12 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'In una SVM con kernel RBF (spazio delle feature infinito-dimensionale $m_0 = \\infty$), massimizzare il margine $\\rho$ permette comunque di mantenere finita e controllata la VC-dimension.',
          reasons: [
            'Dal bound $VC \\le \\min(\\lceil D^2/\\rho^2\\rceil, m_0) + 1$, la capacità resta limitata da $D^2/\\rho^2$ anche se $m_0 = \\infty$.',
            'Perché il kernel trick proietta sempre i dati in uno spazio compatto di dimensione finita al più pari a $3$.',
            'Perché nel problema duale il numero di Support Vector attivi ($\\alpha_i > 0$) è sempre fisso e uguale a $2$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T12 Q4). Il margine ampio $\\rho$ svincola il limite superiore alla $VC$ dalla dimensione $m_0$ dello spazio delle feature (SRM tipo 2).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'In una SVM, mappare gli input in uno spazio delle feature di dimensione altissima o infinita porta necessariamente a overfitting per la curse of dimensionality.',
          reasons: [
            'Dal bound $VC \\le \\min(\\lceil D^2/\\rho^2\\rceil, m_0) + 1$, un margine ampio $\\rho$ controlla la capacità indipendentemente da $m_0$.',
            'Perché il kernel trick comprime sempre lo spazio delle feature a una dimensione strettamente minore di quella di input.',
            'Perché tutte le SVM con kernel RBF possiedono sempre VC-dimension fissa uguale al numero di input $n + 1$.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T12 Q4). Il controllo della capacità tramite il margine $\\rho$ rende gestibili anche spazi infinito-dimensionali (purché $C$ e $\\sigma$ siano scelti bene).'
        }
      }
    ],

    11: [
      // [0] Demo — Deep vs Shallow (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_deep_shallow',
        examTag: 'Demo',
        trueVersion: {
          isTrue: true,
          statement: 'Le reti neurali profonde (deep) non sono teoricamente più espressive degli MLP shallow a 1 strato nascosto, ma offrono un vantaggio esponenziale in efficienza rappresentativa.',
          reasons: [
            'Per l’UAT 1 strato basta in teoria, ma il deep evita l’esplosione di unità (es. parità $n$ bit: $3(n-1)$ vs $2^{n-1}+1$).',
            'Perché gli MLP shallow non possono utilizzare l’attivazione ReLU né strati convoluzionali con weight sharing.',
            'Perché le reti deep hanno sempre meno parametri ma non approssimano funzioni continue su insiemi compatti.'
          ],
          correctReason: 0,
          explanation: 'VERO (Demo). Espressività teorica equivalente (UAT), ma enorme efficienza rappresentativa del deep (teoremi no-flattening, es. parità di $n$ bit).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Le reti neurali profonde (deep) sono strettamente più espressive degli MLP shallow a 1 strato nascosto.',
          reasons: [
            'Per l’UAT già 1 strato è universale: il vantaggio del deep è l’efficienza rappresentativa (polinomiale vs esponenziale).',
            'Perché gli MLP shallow con attivazioni sigmoidali possono rappresentare soltanto funzioni lineari e falliscono su XOR.',
            'Perché le reti shallow richiedono meno porte delle reti deep nel calcolo della funzione parità di $n$ bit.'
          ],
          correctReason: 0,
          explanation: 'FALSO (Demo ufficiale). Non è maggiore espressività teorica ma efficienza rappresentativa: parità $n$ bit = $3(n-1)$ porte deep vs $2^{n-1}+1$ shallow.'
        }
      },
      // [1] T09 Q4 — Rappresentazioni locali vs distribuite (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_local_dist',
        examTag: 'T09 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'Le rappresentazioni distribuite (es. strati nascosti di reti neurali) scalano molto meglio in alta dimensione rispetto ai modelli locali (K-NN, kernel RBF).',
          reasons: [
            'Con $k$ unità condivise distinguono fino a $O(2^k)$ regioni (generalizzazione combinatoria), contro $O(k)$ dei modelli locali.',
            'Perché i modelli locali richiedono sempre backpropagation profonda e soffrono di vanishing gradient sugli strati iniziali.',
            'Perché le rappresentazioni distribuite memorizzano un prototipo dedicato separato per ogni regione dello spazio input.'
          ],
          correctReason: 0,
          explanation: 'VERO (T09 Q4). Combinando feature condivise (es. "auto/bici" × "rossa/blu"), $k$ unità distribuite coprono $O(2^k)$ regioni contro $O(k)$ dei metodi locali.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'I modelli locali (K-NN, kernel RBF) rappresentano funzioni complesse in alta dimensione con la stessa efficienza in campioni e unità delle rappresentazioni distribuite.',
          reasons: [
            'I modelli locali distinguono $O(k)$ regioni (curse of dimensionality), mentre quelle distribuite combinano feature su $O(2^k)$ regioni.',
            'Perché i modelli locali non possono mai essere applicati a problemi di classificazione con confini di decisione non lineari.',
            'Perché le rappresentazioni distribuite allocano un singolo prototipo dedicato per ogni esempio del training set.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T09 Q4). $O(k)$ regioni locali vs $O(2^k)$ regioni distribuite con generalizzazione combinatoria a combinazioni mai viste.'
        }
      },
      // [2] Cap. 15 — Dropout (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_dropout',
        examTag: 'Note Cap. 15',
        prompts: [
          'Come interpretano gli appunti il funzionamento del Dropout nelle reti profonde?',
          'Quali due meccanismi ben noti del ML vengono combinati in modo economico dal Dropout?',
          'Perché disattivare casualmente unità durante il training con Dropout migliora la generalizzazione?'
        ],
        correctVariants: [
          'Agisce come bagging implicito ed economico di un numero esponenziale di sotto-reti, evita co-adattamenti e lascia una sola rete a test time.',
          'Unisce ensemble (bagging implicito di sotto-reti) e regolarizzazione (evita co-adattamenti) lasciando una sola rete a test time.',
          'Selezionando sotto-reti casuali a ogni passo forza rappresentazioni ridondanti e robuste, emulando un ensemble con una sola architettura finale.'
        ],
        plausibleDistractors: [
          'Rimuove definitivamente dalla rete i neuroni con gradiente negativo dopo le prime epoche di training.',
          'Normalizza a media zero e varianza unitaria le attivazioni di ogni mini-batch negli strati intermedi.',
          'Sostituisce le connessioni convoluzionali con un readout lineare chiuso stile RVFL.',
          'Azzera i pesi più piccoli tramite penalità $L_1$ per ottenere una matrice sparsa in forma chiusa.',
          'Riduce la dimensione spaziale delle feature map prendendo il massimo su finestre locali.'
        ],
        explanation: 'Cap. 15: il Dropout unisce ensemble (bagging implicito di sotto-reti) e regolarizzazione (impedisce co-adattamenti), restando leggero a test time.'
      },
      // [3] Cap. 15 — Batch Normalization (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_batchnorm',
        examTag: 'Note Cap. 15',
        prompts: [
          'Cosa esegue la Batch Normalization negli strati di una rete profonda e quali sono i suoi due effetti principali?',
          'Perché negli appunti si applica la normalizzazione delle attivazioni sui mini-batch all’interno della backpropagation?',
          'Quale beneficio porta mantenere normalizzati i flussi di attivazione intermedi durante il training di reti profonde?'
        ],
        correctVariants: [
          'Normalizza le attivazioni del mini-batch a media zero e varianza unitaria (inclusa nella backprop), producendo apprendimento più rapido e regolarizzazione.',
          'Stabilizza la distribuzione delle attivazioni intermedie su ogni mini-batch, prevenendo saturazione, accelerando la convergenza e regolarizzando la rete.',
          'Mantiene centrati e scalati i segnali tra strati dentro la backpropagation, con doppio effetto: training più veloce e migliore generalizzazione.'
        ],
        plausibleDistractors: [
          'Normalizza una sola volta i dati grezzi in ingresso prima del training senza toccare gli strati nascosti.',
          'Spegne casualmente una frazione di neuroni a ogni iterazione per simulare un bagging implicito di sotto-reti.',
          'Riduce la risoluzione spaziale delle feature map introducendo invarianza locale alle traslazioni.',
          'Elimina il bisogno della backpropagation risolvendo ogni strato in forma chiusa con Ridge Regression.',
          'Impone che il raggio spettrale di ogni matrice dei pesi sia strettamente minore di $1$.'
        ],
        explanation: 'Cap. 15: la Batch Normalization normalizza le attivazioni per mini-batch dentro la backprop, accelerando l’apprendimento e regolarizzando.'
      }
    ],

    12: [
      // [0] T10 Q4 — SOM vs soft-max K-Means (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_som_kmeans',
        examTag: 'T10 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'La differenza decisiva tra una SOM e un K-Means on-line esteso (soft-max) è che il vicinato $h_{i,i^*}(t)$ della SOM usa la distanza sulla griglia 2D di uscita e non nello spazio di input.',
          reasons: [
            'Cooperare secondo $\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$ sul reticolo di uscita induce l’ordine topologico tra i neuroni e rende possibile la visualizzazione 2D (U-Matrix).',
            'Perché la SOM usa target supervisionati $d_i$ nella fase competitiva mentre il K-Means è non supervisionato.',
            'Perché nella SOM la fase competitiva della BMU calcola le distanze sulla griglia 2D anziché nello spazio di input.'
          ],
          correctReason: 0,
          explanation: 'VERO (T10 Q4). Fase competitiva = spazio input ($\\|\\mathbf{x}-\\mathbf{w}_i\\|$); fase cooperativa = griglia 2D ($\\|\\mathbf{r}_i-\\mathbf{r}_{i^*}\\|$), che genera l’ordine topologico!'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Una Self-Organizing Map (SOM) è equivalente al K-Means on-line esteso con un aggiornamento soft-max basato sulle distanze nello spazio dei dati di input.',
          reasons: [
            'Nella SOM $h_{i,i^*}(t)$ usa la distanza sulla griglia $\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$, non nello spazio input: solo così crea ordine topologico.',
            'Perché il K-Means on-line non utilizza mai la distanza euclidea nello spazio dei dati per selezionare il prototipo vincitore.',
            'Perché la SOM aggiorna soltanto il prototipo vincitore (WTA) mentre il K-Means aggiorna sempre tutti i centroidi insieme.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T10 Q4). Soft-max K-Means opera in $\\mathbb{R}^n$ e non ordina mai gli indici sulla griglia; la SOM coopera sul reticolo 2D.'
        }
      }
    ],

    13: [
      // [0] T08 Q4 — MLP sui grafi (Polar V/F)
      {
        type: 'polar_tf',
        id: 'ptf_mlp_graphs',
        examTag: 'T08 Q4',
        trueVersion: {
          isTrue: true,
          statement: 'Un MLP standard non è adatto a elaborare grafi generici tramite semplice concatenazione dei nodi, rendendo necessarie architetture DGN/GNN basate su message passing.',
          reasons: [
            'I grafi hanno taglia variabile ($|V|, |E|$), non possiedono un ordinamento canonico ($|V|!$ permutazioni) e la concatenazione perde la topologia degli archi $A$.',
            'Perché gli MLP non possono applicare funzioni di attivazione non lineari a vettori di feature dei nodi.',
            'Perché un MLP standard riesce a elaborare grafi solo quando la matrice di adiacenza ha raggio spettrale maggiore di $1$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T08 Q4). Dimensione variabile, assenza di ordine canonico ($|V|!$) e topologia $A$: bisogna "portare i modelli ai dati" con DGN/GNN invarianti alle permutazioni.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Un MLP standard può elaborare efficacemente grafi generici semplicemente concatenando le feature di tutti i nodi in un unico vettore di lunghezza fissa.',
          reasons: [
            'Fallisce per taglia variabile ($|V|, |E|$), assenza di ordine canonico ($|V|!$ permutazioni) e perdita della topologia $A$.',
            'Perché gli MLP standard non supportano l’addestramento tramite backpropagation su dati con più di una feature per nodo.',
            'Perché un MLP standard può elaborare grafi arbitrari solo se si sostituisce la sigmoide logistica con la ReLU.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T08 Q4). Servono modelli con pesi condivisi e aggregazioni invarianti alle permutazioni sul vicinato $\\mathcal{N}(v)$.'
        }
      },
      // [1] T11 Q4 — DGN Layered vs Recursive (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_dgn_layered_rec',
        examTag: 'T11 Q4',
        prompts: [
          'Qual è la differenza chiave tra l’approccio DGN a strati (NN4G/GCN) e quello ricorsivo (GNN/GraphESN)?',
          'In che modo i pesi e il meccanismo di propagazione distinguono le DGN layered dalle GNN ricorsive?',
          'Confrontando NN4G/GCN con GNN/GraphESN, quale vincolo dinamico serve solo nell’approccio ricorsivo?'
        ],
        correctVariants: [
          'A strati usa $L$ strati con pesi propri $W^{(l)}$ ($l$-hop); ricorsivo applica gli stessi pesi iterativamente fino a punto fisso (richiede contrattività).',
          'Le DGN layered impilano $L$ trasformazioni distinte $W^{(l)}$, mentre le GNN ricorsive condividono i pesi iterando fino a convergenza contrattiva.',
          'Nel modello layered ogni strato $l$ ha pesi $W^{(l)}$ dedicati; nel modello ricorsivo si itera la stessa mappa fino a un punto fisso stabile (contrattività).'
        ],
        plausibleDistractors: [
          'L’approccio a strati funziona solo su sequenze temporali 1D, mentre quello ricorsivo funziona solo su immagini 2D.',
          'L’approccio a strati non utilizza il message passing sui vicini $\\mathcal{N}(v)$, ma concatena l’intero grafo in un vettore.',
          'L’approccio ricorsivo usa pesi diversi a ogni iterazione senza condivisione, mentre GCN usa una sola matrice per tutti gli strati.',
          'Solo l’approccio a strati soffre di over-smoothing, mentre il punto fisso ricorsivo ne è completamente immune.',
          'Le DGN a strati richiedono $\\rho(\\hat{W}) \\lt 1$, mentre le GraphESN non hanno bisogno di alcuna condizione di contrattività.'
        ],
        explanation: 'Analogia chiave del corso: la contrattività al punto fisso nelle GNN/GraphESN corrisponde alla Echo State Property nelle ESN!'
      },
      // [2] Cap. 18 — IDNN (finestra fissa) vs Simple RNN (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_idnn_vs_rnn',
        examTag: 'Note Cap. 18',
        prompts: [
          'Perché una rete feedforward a finestra fissa (IDNN / Time-Delay NN) non può sostituire in generale una Simple RNN?',
          'Qual è il limite strutturale di una finestra temporale scorrevole (IDNN) rispetto allo stato ricorrente $\\mathbf{x}(t)$?',
          'Su sequenze con dipendenze temporali di lunghezza variabile o non nota a priori, perché si preferisce una Simple RNN a una IDNN?'
        ],
        correctVariants: [
          'La IDNN ha memoria fissa legata alla finestra scelta a priori; la Simple RNN usa $\\mathbf{x}(t)$ come memoria adattiva arbitraria.',
          'Una finestra scorrevole vincola a priori il massimo ritardo osservabile (e i pesi dipendono da essa), mentre la ricorrenza accumula storia senza orizzonte rigido.',
          'Con una IDNN nessuna informazione anteriore alla finestra raggiunge l’uscita; la Simple RNN trasporta il contesto nel tempo tramite $\\mathbf{x}(t-1)$.'
        ],
        plausibleDistractors: [
          'Perché una IDNN non può usare funzioni di attivazione non lineari né essere addestrata con backpropagation.',
          'Perché la IDNN viola la causalità leggendo sempre gli stati futuri $\\mathbf{x}(t+1)$ della sequenza.',
          'Perché la Simple RNN risolve completamente il vanishing gradient su qualunque lunghezza $T$ grazie alla BPTT.',
          'Perché la IDNN può essere applicata esclusivamente a grafi non orientati e non a sequenze temporali.',
          'Perché una IDNN non condivide i pesi spaziali e richiede l’inversione di una matrice $T \\times T$.'
        ],
        explanation: 'Cap. 18: la IDNN ha orizzonte temporale fisso scelto a priori; la Simple RNN realizza una memoria dinamica adattiva (Turing-equivalente).'
      },
      // [3] Cap. 18 — Attenzione nei Transformer vs Simple RNN (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_transformer_att',
        examTag: 'Note Cap. 18',
        prompts: [
          'Come supera il meccanismo di attenzione dei Transformer il limite delle Simple RNN sulle dipendenze a lungo termine?',
          'Perché nei Transformer l’informazione di elementi lontani nella sequenza non si degrada come nella ricorrenza passo-passo?',
          'Qual è l’idea chiave dello strato di attenzione descritta negli appunti (Cap. 18) rispetto alle RNN?'
        ],
        correctVariants: [
          'Accede direttamente a qualunque punto della sequenza pesando tutti gli stati secondo una rilevanza appresa, senza propagazione sequenziale che degrada il segnale.',
          'Collega direttamente posizioni anche molto distanti mediante pesi di rilevanza appresi su tutti gli stati, evitando il decadimento passo dopo passo.',
          'Invece di comprimere tutta la storia in un unico stato sequenziale $\\mathbf{x}(t-1)$, pesa direttamente tutti gli stati della sequenza per rilevanza.'
        ],
        plausibleDistractors: [
          'Utilizza una matrice ricorrente casuale fissa con raggio spettrale $\\rho(\\hat{W}) \\lt 1$ addestrando solo il readout Ridge.',
          'Restringe l’elaborazione a una finestra scorrevole fissa di 3 passi consecutivi con pesi convoluzionali condivisi.',
          'Sostituisce la backpropagation con l’algoritmo di Lloyd per raggruppare gli stati temporali simili.',
          'Impila strati puramente lineari senza non linearità per impedire al gradiente di svanire nel tempo.',
          'Elimina i pesi addestrabili usando una distanza euclidea fissa tra token adiacenti.'
        ],
        explanation: 'Cap. 18: lo strato di attenzione pesa tutti gli stati della sequenza secondo una rilevanza appresa, accedendo direttamente anche a dipendenze molto lontane.'
      }
    ]
  };

  // Merge formula variants and upgraded traps into window.DUO_UNITS
  (window.DUO_UNITS || []).forEach(u => {
    (u.formulas || []).forEach(f => {
      const v = FORMULA_VARIANTS[f.id];
      if (!v) return;
      f.family = v.family;
      if (v.scenario) f.scenario = v.scenario;
      if (v.extraClozes) f.extraClozes = v.extraClozes;
      if (v.extraBugs) f.extraBugs = v.extraBugs;
    });
    if (UPGRADED_TRAPS[u.id]) {
      u.traps = UPGRADED_TRAPS[u.id];
    }
  });

  window.DUO_VARIANTS = { FORMULA_VARIANTS, UPGRADED_TRAPS };
})();
