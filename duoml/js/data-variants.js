// DuoML — Structural Anti-Repetition & Surgical Distractor Layer
// Authoritative Machine Learning curriculum variants & exam-grade distractors.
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
      scenario: 'Quale termine della decomposizione misura lo scarto sistematico tra il modello medio e la funzione target vera?'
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
      scenario: 'Secondo la convenzione degli indici (destinatario prima della sorgente), come si scrive l’input netto del neurone $i$?'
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
          prompt: 'Con la convenzione $w_{\\text{dest},\\text{sorg}}$, quale indice è invertito in $\\delta_j$?',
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
      scenario: 'Come si scrive in forma matriciale uno strato Graph Convolutional Network (GCN) con matrice di adiacenza normalizzata?'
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
          statement: 'Un learner privo di bias induttivo (il cui spazio $H$ contiene tutte le funzioni possibili) può solo memorizzare $TR$ e non può generalizzare su $\\mathbf{x} \\notin TR$.',
          reasons: [
            'Per ogni $h \\in VS_{H,TR}$ esiste la speculare $h\' \\in VS_{H,TR}$ con voto opposto su $\\mathbf{x} \\notin TR$: i voti si annullano in parità.',
            'Lo spazio $H$ di tutte le funzioni ha $\\mathrm{VC}(H)$ finita, ma mantiene rischio empirico $R_{\\mathrm{emp}}(h) > 0$ su campioni finiti $TR$.',
            'Senza penalità di Tikhonov $\\lambda\\|\\mathbf{w}\\|_2^2$, nessun algoritmo trova in $H$ una funzione che interpoli esattamente gli esempi di $TR$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T02 Q4). La biiezione $h \\mapsto h\'$ mostra perfetta parità nel version space su ogni $\\mathbf{x} \\notin TR$: serve bias induttivo (language o search bias).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Un unbiased learner (il cui spazio $H$ contiene tutte le funzioni possibili) è il learner migliore perché evita assunzioni a priori e generalizza bene.',
          reasons: [
            'Nel version space $VS_{H,TR}$ le coppie simmetriche $(h, h\')$ votano in parità su ogni $\\mathbf{x} \\notin TR$, riducendo il modello a memoria su $TR$.',
            'Lo spazio $H$ di tutte le funzioni soffre di alto bias sistematico e non azzera il rischio empirico $R_{\\mathrm{emp}}$ su un campione finito $TR$.',
            'In assenza di un vincolo $L_1$, lo spazio $H$ completo esclude la funzione target $f(\\mathbf{x})$ e aumenta l’errore irriducibile $\\sigma^2$.'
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
          'È costante a tratti, discontinua e non convessa: ha derivata nulla quasi ovunque e non guida la discesa.',
          'Presenta gradienti nulli quasi ovunque e salti sul confine, rendendo la minimizzazione diretta NP-hard.',
          'Essendo una funzione a gradino non convessa e discontinua, il gradiente non indica come aggiornare i pesi.'
        ],
        plausibleDistractors: [
          'Cresce quadraticamente con la distanza dal confine e viene dominata dagli outlier ben classificati in training.',
          'Dipende dalla distribuzione congiunta ignota $P(\\mathbf{x}, d)$ e non può essere valutata sul campione finito $TR$.',
          'Impone una regione di vincolo a rombo sui parametri, spingendo molti pesi verso zero e causando underfitting.',
          'Produce un gradiente che cresce esponenzialmente sugli esempi classificati correttamente lontani dal margine.',
          'È strettamente convessa e liscia, ma richiede l’inversione di una matrice Hessiana $l \\times l$ a ogni epoca.'
        ],
        explanation: 'La loss 0–1 è a gradino (derivata $0$ quasi ovunque, discontinua, non convessa): si minimizza una smooth surrogate loss (MSE, cross-entropy).'
      },
      // [2] T08 Q1 — Dataset sbilanciati & Accuracy (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_imbalanced',
        examTag: 'T08 Q1',
        prompts: [
          'Su un dataset con 99% negativi e 1% positivi, cosa rivela un classificatore banale che predice costantemente Negativo?',
          'Perché l’Accuracy da sola è una metrica fuorviante su un dataset 99% negativi / 1% positivi?',
          'Un modello predice costantemente la classe maggioritaria negativa (99% del dataset): quali valori ottengono Accuracy e Recall?'
        ],
        correctVariants: [
          'Ottiene $\\mathrm{Accuracy} = 99\\%$ ma $\\mathrm{Recall} = 0\\%$, fallendo nel rilevare la classe positiva minoritaria.',
          'Mostra $\\mathrm{Accuracy} = 99\\%$ pur avendo $TP = 0$, ossia una sensibilità ($\\mathrm{TPR}$) identicamente nulla.',
          'Raggiunge il $99\\%$ di predizioni corrette globali, ma manca i positivi reali con $\\mathrm{Recall} = 0\\%$.'
        ],
        plausibleDistractors: [
          'Ottiene $\\mathrm{Accuracy} = 99\\%$ e $\\mathrm{Recall} = 99\\%$, ma presenta un False Positive Rate pari a $\\mathrm{FPR} = 1$.',
          'Ottiene $\\mathrm{Accuracy} = 50\\%$ e $\\mathrm{Precision} = 99\\%$ perché le due classi hanno peso uguale nella matrice.',
          'Ottiene $\\mathrm{Specificit\\grave{a}} = 0\\%$ e $\\mathrm{FPR} = 1$, collocandosi nell’angolo inferiore destro della ROC.',
          'Raggiunge un’area sotto la curva $\\mathrm{AUC} = 0.99$ sulla ROC pur mancando i veri positivi $TP$.',
          'Bilancia $FP$ e $FN$ sulla soglia ottima, risultando adeguato quando i falsi negativi hanno costo elevato.'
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
          'Con $l = 10$ si interpola il rumore ($M \\ge l - 1$) con pesi enormi; con $l = 100$ il modello è vincolato e l’overfitting cala.',
          'Decuplicare $l$ riduce la varianza effettiva: il polinomio smette di inseguire il rumore e l’errore su $TS$ scende nettamente.',
          'I $100$ esempi vincolano meglio i $10$ coefficienti del polinomio, abbattendo la varianza e l’errore di test senza ridurre $M$.'
        ],
        plausibleDistractors: [
          'L’overfitting peggiora ulteriormente perché il polinomio di grado $M = 9$ deve adattarsi a dieci volte più campioni rumorosi.',
          'L’errore empirico $E_{TR}$ resta identicamente nullo perché un polinomio di grado $M = 9$ interpola i $100$ punti di training.',
          'Il modello entra in underfitting severo perché $l = 100$ campioni richiedono un grado polinomiale almeno pari a $M \\ge 99$.',
          'L’errore su $TS$ rimane stabile perché la capacità effettiva dipende soltanto dal grado $M$ e non dalla dimensione $l$ di $TR$.',
          'La norma $\\|\\mathbf{w}\\|$ dei coefficienti polinomiali cresce con $l$, rendendo necessario diminuire i dati di addestramento.'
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
          'Feature collineari (rango ridotto), meno dati che parametri ($l < n + 1$), oppure $n$ grande (costo $O(n^3)$).',
          'Colonne di $X$ linearmente dipendenti, regime $l < n + 1$ ($X^T X$ singolare), o $n$ elevato per il costo $O(n^3)$.',
          'Quando $X^T X$ non è invertibile (collinearità o $l < n + 1$) oppure l’inversione $O(n^3)$ diventa troppo onerosa.'
        ],
        plausibleDistractors: [
          'Quando il numero di esempi $l$ supera largamente i parametri ($l \\gg n + 1$), rendendo il sistema sovradeterminato.',
          'Quando i target $d_p$ sono valori continui in $\\mathbb{R}$ non normalizzati nell’insieme binario $\\{-1, +1\\}$.',
          'Quando si include il bias $w_0$ aggiungendo una colonna di $1$ in $X$, rendendo $X^T X$ mal condizionata.',
          'Quando la loss quadratica $E(\\mathbf{w})$ presenta molti minimi locali e la forma chiusa seleziona un punto di sella.',
          'Quando il tasso di apprendimento $\\eta$ supera la soglia di stabilità e fa divergere la pseudoinversa $X^+$.'
        ],
        explanation: 'Collinearità o $l < n+1$ rendono $X^T X$ singolare; $n$ grande rende proibitivo $O(n^3)$. Rimedi: SVD, Ridge ($+\\lambda I$) o discesa del gradiente.'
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
          'Il vincolo $L_1$ è un rombo con spigoli sugli assi ($w_j = 0$), colpiti spesso per primi dalle ellissi di errore.',
          'La palla $L_1$ ($|w_1| + |w_2| \\le t$) ha vertici sugli assi coordinati, mentre il cerchio $L_2$ è liscio ovunque.',
          'Le ellissi dell’MSE toccano spesso i vertici del rombo $L_1$ sugli assi ($w_j = 0$), diversamente dal cerchio $L_2$.'
        ],
        plausibleDistractors: [
          'La regione $L_2$ è un quadrato con vertici lungo le diagonali, mentre la regione $L_1$ forma una sfera liscia in origine.',
          'La penalità $L_1$ trasforma le curve di livello ellittiche di $E_{\\mathrm{data}}(\\mathbf{w})$ in rette parallele agli assi.',
          'Lasso impone il vincolo di non negatività $w_j \\ge 0$ su ogni coordinata, mentre Ridge accetta pesi di segno opposto.',
          'Ridge non dipende dall’iperparametro $\\lambda$ e riscala ogni componente $w_j$ dello stesso fattore additivo fisso.',
          'La norma $L_1$ è strettamente differenziabile in $w_j = 0$, annullando in modo liscio la derivata parziale lungo gli assi.'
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
          'La mappa $\\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$, dove il piano $x_1 + x_2 - 2 x_1 x_2 = 0.5$ separa le due classi.',
          'Aggiungere il termine prodotto $x_1 x_2$ con $\\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$ per sollevare il punto $(1, 1)$.',
          'Proiettare in $\\mathbb{R}^3$ via $\\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$, mantenendo la linearità nei pesi $\\mathbf{w}$.'
        ],
        plausibleDistractors: [
          'Applicare la rotazione lineare $\\Phi(x_1, x_2) = (x_1 + x_2, x_1 - x_2)$ per allineare le diagonali agli assi coordinati.',
          'Aumentare il termine di bias $w_0$ e riscalare gli ingressi tramite $\\Phi(x_1, x_2) = (2 x_1, 2 x_2)$ nello spazio $\\mathbb{R}^2$.',
          'Impilare due strati nascosti puramente lineari $W^{(2)} W^{(1)} \\mathbf{x}$ senza introdurre funzioni di attivazione.',
          'Aggiungere la penalità Ridge $+\\lambda\\|\\mathbf{w}\\|_2^2$ alla loss MSE per incurvare l’iperpiano separatore in $\\mathbb{R}^2$.',
          'Fissare il bias $w_0 = 0$ così che l’iperpiano $\\mathbf{w}^T\\mathbf{x} = 0$ ruoti liberamente attorno all’origine $(0, 0)$.'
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
          'Azzera $E_{TR}$ (senza duplicati discordi) con confine lineare a tratti molto sensibile a rumore e outlier.',
          'Partiziona lo spazio in celle convesse di Voronoi sui dati di $TR$: ha $E_{TR} = 0$ ma alta varianza su $TS$.',
          'Ogni punto di $TR$ è il vicino di se stesso ($E_{TR} = 0$) e il confine frastagliato segue i lati tra celle opposte.'
        ],
        plausibleDistractors: [
          'Costruisce un unico iperpiano lineare globale che massimizza il margine geometrico $\\rho = 2/\\|\\mathbf{w}\\|$ su $TR$.',
          'Minimizza automaticamente l’errore atteso su $TS$ grazie al rischio empirico nullo sui prototipi memorizzati in $TR$.',
          'Presenta basso rischio di overfitting poiché il numero effettivo di gradi di libertà del modello è pari a $K = 1$.',
          'Rimane stabile in presenza di outlier poiché ciascuna cella convessa di Voronoi media i voti dei punti circostanti.',
          'Apprende una rappresentazione distribuita globale in fase eager, scartando i campioni di $TR$ prima dell’inferenza.'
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
          'Ogni coordinata pesa ugualmente nella distanza euclidea: gli attributi inutili dominano la somma e falsano i vicini.',
          'Gli scarti sulle dimensioni irrilevanti coprono la vicinanza sulle feature informative, selezionando vicini incoerenti.',
          'Senza feature selection o pesatura degli assi, la distanza in $\\mathbb{R}^n$ è dominata dal rumore delle variabili superflue.'
        ],
        plausibleDistractors: [
          'Rendono la matrice delle distanze asimmetrica, impedendo di definire un ordinamento univoco dei $K$ vicini più prossimi.',
          'Portano il K-NN ad azzerare implicitamente i contributi delle feature informative, analogamente a una penalità $L_1$.',
          'Fanno crescere la complessità di addestramento eager in modo cubico $O(n^3)$ al crescere del numero $n$ di attributi.',
          'Spingono il classificatore in underfitting riducendo a zero la varianza locale delle predizioni nell’intorno $N_K(\\mathbf{x})$.',
          'Non alterano la classificazione se si impiega un valore dispari di $K$ per evitare pareggi nella votazione di maggioranza.'
        ],
        explanation: 'Nella distanza euclidea ogni dimensione contribuisce ugualmente: molte feature irrilevanti soffocano quelle davvero correlate al target.'
      },
      // [2] Cap. 3 — Scaling delle variabili nel K-NN (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_knn_scale',
        examTag: 'Cap. 3',
        prompts: [
          'Nel K-NN, quale effetto ha riscalare una variabile di input (es. a media zero e varianza unitaria)?',
          'Il classificatore K-NN con distanza euclidea è invariante rispetto a un cambio di unità di misura su una sola feature?',
          'Perché standardizzare le feature con media e varianza di $TR$ modifica il comportamento del K-NN?'
        ],
        correctVariants: [
          'Riscalare diversamente gli assi equivale a cambiare la metrica e può cambiare quali punti risultano più vicini.',
          'No: una variabile su scala numerica molto ampia domina la distanza euclidea, quindi riscalare cambia i vicinati.',
          'Altera la geometria degli intorni $N_K(\\mathbf{x}_q)$, cambiando i vicini selezionati e dunque la predizione finale.'
        ],
        plausibleDistractors: [
          'Lascia invariate le predizioni perché la norma euclidea $\\|\\mathbf{x}_q - \\mathbf{x}_i\\|_2$ è invariante a riscalamenti per asse.',
          'Elimina la maledizione della dimensionalità riducendo il lato $s = r^{1/n}$ richiesto per catturare una frazione $r$ di dati.',
          'Trasforma il K-NN da metodo lazy basato su istanze in un classificatore lineare parametrico con $n + 1$ pesi globali.',
          'Modifica soltanto la stima continua in K-NN di regressione, lasciando invariati i voti di maggioranza in classificazione.',
          'Riduce l’errore di generalizzazione al minimo di Bayes, rendendo superflua la scelta dell’iperparametro $K$ su $VL$.'
        ],
        explanation: 'Nel K-NN la metrica di distanza dipende direttamente dalla scala delle coordinate: riscalare gli assi cambia la nozione di vicinanza.'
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
            '$h_\\alpha(x) = \\mathrm{sign}(\\sin(\\alpha x))$ ha $1$ parametro ma $\\mathrm{VC} = \\infty$; le SVM a margine ampio hanno $\\mathrm{VC}$ bassa anche con $m_0 = \\infty$.',
            'La capacità $\\mathrm{VC}(H)$ dipende soltanto dalla taglia $N$ del training set e dal livello di confidenza $\\delta$, non dalla famiglia di funzioni $H$.',
            'I modelli lineari in $\\mathbb{R}^n$ hanno $\\mathrm{VC} = n + 1$, mentre i modelli con almeno una non linearità raggiungono $\\mathrm{VC} = \\infty$ già con $2$ parametri.'
          ],
          correctReason: 0,
          explanation: 'VERO (T01 Q4). La VC-dim misura la capacità di shattering, non il conteggio dei parametri: $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$ ha 1 parametro e $VC=\\infty$; le SVM a margine ampio hanno $VC$ controllata anche con $m_0=\\infty$.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'La VC-dimension di uno spazio delle ipotesi coincide sempre con il numero di parametri liberi del modello.',
          reasons: [
            'Conta lo shattering: $h_\\alpha(x) = \\mathrm{sign}(\\sin(\\alpha x))$ ha $1$ parametro e $\\mathrm{VC} = \\infty$; le SVM controllano $\\mathrm{VC}$ anche con $m_0 = \\infty$.',
            'Per i modelli parametrici con bias, la capacità $\\mathrm{VC}(H)$ cresce come il doppio del numero di pesi $2(n + 1)$ indipendentemente dalla geometria.',
            'La VC-dimension si applica soltanto a spazi finiti con cardinalità $|H| < \\infty$, per cui non si definisce su famiglie con parametri reali continui.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T01 Q4). Citare sia il controesempio $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$ (1 parametro, $VC=\\infty$) sia le SVM a margine ampio.'
        }
      },
      // [1] T06 Q1 — 3 casi esaustivi VC=3 in R^2 (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_vc_r2_cases',
        examTag: 'T06 Q1',
        prompts: [
          'Per dimostrare il limite superiore $\\mathrm{VC} < 4$ per le rette in $\\mathbb{R}^2$, quali configurazioni di 4 punti vanno escluse?',
          'Nella dimostrazione di $\\mathrm{VC}(\\text{rette in }\\mathbb{R}^2) = 3$, quali sono i 3 casi geometrici esaustivi per $m = 4$ punti?',
          'Perché non basta mostrare un singolo controesempio (es. 4 punti a quadrato) per provare che $\\mathrm{VC} < 4$ in $\\mathbb{R}^2$?'
        ],
        correctVariants: [
          'Vanno escluse tutte le disposizioni di $4$ punti: quadrilatero convesso (XOR), triangolo con punto interno, e punti allineati.',
          'Occorre coprire i $3$ casi esaustivi per $m = 4$: inviluppo a $4$ vertici (XOR), punto dentro un triangolo, o $3+$ collineari.',
          'Serve mostrare che nessuna disposizione di $4$ punti è frammentabile: quadrilatero convesso, punto interno, oppure allineati.'
        ],
        plausibleDistractors: [
          'Basta provare che $4$ punti allineati non sono separabili, poiché per invarianza affine ogni altra configurazione vi si riduce.',
          'Basta esibire una configurazione di $4$ punti ai vertici di un quadrato (XOR), senza analizzare il triangolo con punto interno.',
          'Occorre verificare $4$ punti nell’origine, $4$ punti su una circonferenza e $4$ punti con tutte le $2^4$ etichette uguali tra loro.',
          'Serve escludere che esista una terna di $3$ punti non allineati in $\\mathbb{R}^2$ separabile da rette passanti per l’origine.',
          'Basta contare i $3$ parametri liberi $(w_1, w_2, w_0)$ dell’equazione della retta, che implicano automaticamente $\\mathrm{VC} = 3$.'
        ],
        explanation: 'Per provare $\\mathrm{VC} = 3$ servono: esiste 1 terna non allineata frammentabile ($\\ge 3$) + NESSUNA configurazione di 4 punti lo è (quadrilatero convesso, punto interno, allineamento $\\implies < 4$).'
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
            'Sia $\\lambda$ alto ($\\mathbf{w} \\to \\mathbf{0}$) sia $K$ grande ($K \\to l$) irrigidiscono il modello: cala la varianza e cresce il bias.',
            'Aumentare $\\lambda$ nella penalità $L_2$ o $K$ nell’intorno $N_K(\\mathbf{x})$ riduce il rumore irriducibile $\\sigma^2$ portando l’errore atteso a zero.',
            'Valori grandi di $\\lambda$ e di $K$ accrescono i gradi di libertà effettivi $l / K$, migliorando l’aderenza del modello al training set $TR$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T07 Q4). $\\lambda \\to \\infty$ porta $\\mathbf{w} \\to \\mathbf{0}$ (varianza 0, bias alto); $K = l$ dà una costante (varianza minima, bias alto).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Aumentare l’iperparametro $\\lambda$ nella Ridge Regression (oppure aumentare $K$ nel K-NN) riduce il bias e aumenta la varianza.',
          reasons: [
            'Avviene l’opposto: sia $\\lambda$ alto ($\\mathbf{w} \\to \\mathbf{0}$) sia $K$ grande ($K \\to l$) lisciano il modello, aumentando il bias e riducendo la varianza.',
            'L’effetto vale per Ridge ($\\lambda$ riduce i pesi $\\mathbf{w}$), mentre nel K-NN aumentare $K$ fa crescere i parametri effettivi $l / K$ e la varianza.',
            'Sia la penalità $\\lambda\\|\\mathbf{w}\\|_2^2$ sia la media su $K$ vicini modificano la soglia di rumore $\\sigma^2$ lasciando invariato il compromesso bias–varianza.'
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
          'Il Boosting ripesa in modo crescente gli errori: gli outlier rumorosi accumulano peso e distorcono i modelli successivi.',
          'Concentrandosi sequenzialmente sugli errori residui, il Boosting insegue il rumore; il Bagging lo smorza mediando i bootstrap.',
          'Gli esempi con etichetta errata vengono ripesati più volte dal Boosting, degradando la generalizzazione rispetto al Bagging.'
        ],
        plausibleDistractors: [
          'Il Boosting addestra i classificatori in parallelo sullo stesso $TR$ senza aggiornare i pesi degli esempi mal classificati.',
          'Il Bagging scarta preventivamente gli outlier dalla distribuzione empirica prima di campionare i sottoinsiemi bootstrap.',
          'Il Boosting riduce la varianza usando modelli profondi indipendenti, mentre il Bagging riduce il bias con weak learner.',
          'Il Boosting aggrega i modelli deboli con media aritmetica uniforme, amplificando il peso degli errori dei primi stadi.',
          'Il Bagging usa una surrogate loss non convessa, laddove AdaBoost opera su regressione lineare con penalità Ridge $L_2$.'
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
            'Nella K-Fold CV ogni candidato viene addestrato sull’intero dataset $D$, includendo implicitamente il fold di validazione $VL_k$.',
            'La K-Fold CV stima correttamente l’errore di assessment finale su $TS$, ma non può confrontare configurazioni di iperparametri.'
          ],
          correctReason: 0,
          explanation: 'VERO (T04 Q4). Ogni insieme usato per selezionare tra molti candidati produce una stima ottimisticamente distorta: per il Model Assessment serve $TS$ disgiunto o Double CV.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Usare la K-Fold Cross-Validation per la model selection garantisce che non vi sia overfitting di validazione e che l’errore di CV sia una stima imparziale del rischio.',
          reasons: [
            'Provare molti candidati sugli stessi fold induce selection bias e una stima ottimistica: serve $TS$ separato o Double CV.',
            'Nella K-Fold CV ciascun esempio entra solo nel training fold $TR_k$, producendo una stima sistematicamente pessimistica di $R(h)$.',
            'La K-Fold CV annulla la varianza della stima di generalizzazione soltanto quando si imposta esattamente $K = 2$ fold disgiunti.'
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
          'Si esegue la model selection (es. K-Fold CV) sull’intero dataset $D$ e si riaddestra la configurazione scelta su tutto $D$.',
          'Poiché la Double CV valuta la procedura, si ripete la selezione degli iperparametri su tutto $D$ e si addestra su tutto $D$.',
          'Si ripete la scelta degli iperparametri sull’intero $D$ e si fa il retraining su tutto $D$, senza scegliere il miglior $TS_k$.'
        ],
        plausibleDistractors: [
          'Si rilascia direttamente il modello $h_{m_k^*}$ che ha raggiunto l’errore empirico minimo sul proprio fold esterno $TS_k$.',
          'Si calcola la media aritmetica componente per componente dei pesi $\\mathbf{w}_k$ dei $K_{\\mathrm{out}}$ modelli esterni.',
          'Si conserva il modello addestrato sul primo fold interno $D_1$ e lo si ricalibra sull’unione dei fold di test $TS_k$.',
          'Si isola il miglior fold esterno $TS_k$ come validation set finale per un’ultima ricerca a griglia degli iperparametri.',
          'Si riaddestra la configurazione vincente sull’unione dei soli fold di validazione interni, escludendo i training fold $TR_k$.'
        ],
        explanation: 'La Double CV stima il rischio dell’intera procedura di selezione+training; per rilasciare il modello finale si ripete la model selection su tutto $D$ e si riaddestra su tutto $D$.'
      },
      // [2] Cap. 6 — Random Search vs Grid Search (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_random_grid',
        examTag: 'Cap. 6',
        prompts: [
          'Perché la Random Search supera spesso la Grid Search quando solo pochi iperparametri sono davvero influenti?',
          'A parità di 100 configurazioni provate su 2 iperparametri (di cui uno irrilevante), qual è il vantaggio della Random Search?',
          'Qual è il limite geometrico di una griglia regolare $10 \\times 10$ rispetto a 100 prove casuali nella model selection?'
        ],
        correctVariants: [
          'Una griglia $10 \\times 10$ esplora solo $10$ valori dell’iperparametro critico, mentre $100$ prove casuali ne testano $100$.',
          'La griglia ripete valori sugli assi poco rilevanti; la Random Search proietta più valori distinti sulle dimensioni critiche.',
          'A parità di $100$ prove, il campionamento casuale copre $100$ punti distinti lungo gli iperparametri davvero determinanti.'
        ],
        plausibleDistractors: [
          'La Random Search valuta i candidati direttamente sul Test Set $TS$, riducendo il costo computazionale dei fold interni.',
          'La Grid Search gestisce soltanto iperparametri discreti interi e non può campionare intervalli continui in scala logaritmica.',
          'La Random Search garantisce di individuare l’ottimo globale della superficie di validazione entro $100$ valutazioni casuali.',
          'La Grid Search campiona troppi valori distinti sull’iperparametro principale, amplificando il selection bias sui fold di $VL$.',
          'La Random Search elimina la varianza dovuta agli split casuali, sostituendo la K-Fold CV con un singolo hold-out fisso.'
        ],
        explanation: 'Su una griglia $10\\times 10$ molti punti condividono la stessa coordinata sull’iperparametro importante; la Random Search esplora 100 valori distinti.'
      },
      // [3] Cap. 6 — Leave-One-Out CV (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_loocv',
        examTag: 'Cap. 6',
        prompts: [
          'Cos’è la Leave-One-Out Cross-Validation e qual è il suo principale limite pratico?',
          'In cosa consiste il caso estremo $K = l$ della K-Fold CV e quando è sconsigliata?',
          'Quale compromesso presenta la Leave-One-Out CV rispetto a una 5-Fold o 10-Fold CV?'
        ],
        correctVariants: [
          'K-Fold CV con $K = l$ ($1$ dato per fold): massimizza $TR$ ma richiede $l$ training completi e può avere anomalie.',
          'Corrisponde a $K = l$ fold da $1$ esempio: usa quasi tutto $D$ in training ma è molto onerosa ($l$ addestramenti).',
          'Valuta un esempio alla volta addestrando su $l - 1$ dati: pratica su dataset piccoli per costo $O(l)$ e anomalie.'
        ],
        plausibleDistractors: [
          'È un Hold-out asimmetrico che lascia $1$ esempio in $TR$ e impiega gli altri $l - 1$ punti come validation set $VL$.',
          'Annulla il selection bias nella scelta degli iperparametri, rendendo superfluo un Test Set $TS$ indipendente.',
          'Addestra un solo modello su tutto $D$ e calcola l’errore medio scartando l’esempio con residuo massimo (outlier).',
          'Risulta computazionalmente più rapida della $5$-Fold CV perché ogni fold di validazione contiene un solo campione.',
          'Coincide con la valutazione del rischio empirico $R_{\\mathrm{emp}}$ sull’intero training set $TR$ senza partizioni.'
        ],
        explanation: 'Leave-One-Out = K-Fold con $K = l$. Non spreca dati di training ma costa $l$ addestramenti completi e può presentare comportamenti anomali.'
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
          'Il Perceptron non converge (oscilla ciclicamente); l’LMS converge al minimo globale unico dell’MSE con $\\eta$ adatto.',
          'Il teorema del Perceptron fallisce e i pesi oscillano; l’LMS raggiunge comunque il minimo convesso della loss quadratica.',
          'Senza separabilità lineare il Perceptron cicla sugli errori, mentre l’LMS minimizza in modo convesso l’errore quadratico.'
        ],
        plausibleDistractors: [
          'Il Perceptron converge al minimo dell’MSE in passi finiti, mentre l’LMS oscilla attorno al margine per via di $\\eta$.',
          'Entrambi convergono in passi finiti rispettando il limite superiore $q \\le \\beta\\|\\mathbf{w}^*\\|^2 / \\alpha^2$ sugli errori.',
          'Nessuno dei due converge su classi sovrapposte perché la loss di entrambi diventa non convessa con più minimi locali.',
          'Il Perceptron raggiunge comunque $0$ errori di classificazione, mentre l’LMS diverge in presenza di punti vicini al bordo.',
          'L’LMS termina soltanto quando $E_{TR} = 0$, mentre il Perceptron si arresta automaticamente dopo $l$ passaggi sui dati.'
        ],
        explanation: 'Dati separabili: Perceptron converge a 0 errori (LMS può sbagliare punti per via di outlier); dati NON separabili: Perceptron oscilla all’infinito, LMS converge al minimo MSE.'
      },
      // [1] Demo — Logistica vs Tanh (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_log_vs_tanh',
        examTag: 'Demo',
        prompts: [
          'Quale confronto tra sigmoide logistica e tangente iperbolica ($\\tanh$) è completamente corretto?',
          'Come differiscono codominio, simmetria e pendenza massima in $0$ tra sigmoide logistica e $\\tanh$?',
          'Perché la $\\tanh$ ha una dinamica del gradiente vicino all’origine diversa rispetto alla sigmoide logistica?'
        ],
        correctVariants: [
          'Logistica ha codominio $(0, 1)$ e $f\'(0) = 0.25$; $\\tanh$ ha codominio $(-1, 1)$, è dispari in $(0, 0)$ e ha $f\'(0) = 1$.',
          'La logistica varia in $(0, 1)$ con derivata max $0.25$ in $0$; $\\tanh$ varia in $(-1, 1)$ per l’origine con $f\'(0) = 1$.',
          '$\\tanh$ è centrata in $(0, 0)$ su $(-1, 1)$ con pendenza $4\\times$ maggiore ($1$ vs $0.25$) della logistica su $(0, 1)$.'
        ],
        plausibleDistractors: [
          'La logistica varia in $(-1, 1)$ con derivata massima $f\'(0) = 1$, mentre $\\tanh$ varia in $(0, 1)$ con $f\'(0) = 0.25$.',
          'La $\\tanh$ mantiene derivata $f\'(\\mathrm{net}) = 1$ anche per $|\\mathrm{net}| \\gg 1$, evitando la saturazione delle code.',
          'Entrambe condividono la derivata $f\'(\\mathrm{net}) = o(1 - o)$ e intersecano l’asse delle ordinate nel punto $(0, 0.5)$.',
          'La logistica ha pendenza unitaria $f\'(0) = 1$ ed è preferita alla $\\tanh$ perché impedisce il vanishing gradient profondo.',
          'La $\\tanh$ ha codominio $[0, +\\infty)$ ed è non differenziabile in $\\mathrm{net} = 0$, analogamente all’attivazione ReLU.'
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
            'La composizione di mappe affini collassa in un solo strato lineare $W_{\\mathrm{eq}}\\mathbf{x} + \\mathbf{b}_{\\mathrm{eq}}$ e non risolve XOR.',
            'La backpropagation non riesce a propagare il segnale $\\delta_j$ attraverso strati con attivazioni lineari aventi derivata $f\'_j = 1$.',
            'Gli strati lineari impilati saturano rapidamente per $|\\mathrm{net}|$ grande, annullando i gradienti $\\Delta w_{tu}$ come una sigmoide.'
          ],
          correctReason: 0,
          explanation: 'VERO (T05 Q4). Senza attivazioni non lineari $f_h$, una rete profonda collassa algebricamente a un unico modello lineare.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Impilare più strati nascosti con funzioni di attivazione lineari aumenta il potere espressivo di una rete neurale rispetto a un singolo strato lineare.',
          reasons: [
            'La composizione di trasformazioni affini collassa in $W_{\\mathrm{eq}}\\mathbf{x} + \\mathbf{b}_{\\mathrm{eq}}$: servono attivazioni non lineari $f_h$.',
            'I pesi $W^{(1)}$ e $W^{(2)}$ di strati lineari consecutivi non consentono symmetry breaking anche con inizializzazione casuale.',
            'Il potere espressivo cresce oltre il caso lineare soltanto aggiungendo almeno $3$ strati nascosti lineari dotati di bias $\\mathbf{b}^{(l)}$.'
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
          'È di sola esistenza ($H$ può essere esponenziale), non garantisce che GD trovi i pesi ottimi né garantisce generalizzazione.',
          'Non limita il numero di unità $H$ (anche esponenziale), non assicura convergenza di backprop né basso errore su $TS$.',
          'Prova l’esistenza su compatti, ma tace su taglia $H$ necessaria, apprendibilità con GD e capacità di generalizzazione.'
        ],
        plausibleDistractors: [
          'Vale per attivazioni ReLU ma richiede almeno $2$ strati nascosti e fallisce per funzioni continue su domini compatti.',
          'Garantisce la convergenza globale della backpropagation al minimo di $E_{TR}$, ma non l’esistenza dei pesi per funzioni lisce.',
          'Richiede che la loss dell’MLP sia strettamente convessa nei pesi $\\mathbf{w}$ e che il campione $TR$ sia privo di rumore $\\sigma^2$.',
          'Assicura generalizzazione ottimale sul Test Set $TS$ non appena il numero di unità nascoste supera la taglia $H > l$.',
          'Dimostra che gli MLP shallow a $1$ strato nascosto hanno strettamente minore espressività teorica delle architetture deep.'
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
            'Con pesi nulli le unità nascoste restano identiche (manca symmetry breaking); pesi piccoli evitano saturazione ($f\' \\approx 0$).',
            'Pesi iniziali grandi attorno a $\\pm 10$ mantengono le sigmoidi nella regione lineare con $f\'(0) = 0.25$ rompendo la simmetria.',
            'L’inizializzazione casuale rende strettamente convessa la loss $E(\\mathbf{w})$ dell’MLP, rimuovendo i punti di sella e i minimi locali.'
          ],
          correctReason: 0,
          explanation: 'VERO (T03 Q4). Pesi casuali rompono la simmetria tra neuroni nascosti; pesi piccoli (o scala fan-in Glorot/Xavier) evitano la saturazione iniziale delle sigmoidi.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Inizializzare tutti i pesi di un Multi-Layer Perceptron a zero è un buon punto di partenza neutro per la backpropagation.',
          reasons: [
            'Le unità nascoste producono uguale output e gradiente $\\delta_j$: la simmetria non si rompe; servono pesi casuali piccoli.',
            'I pesi nulli fanno divergere immediatamente la norma del gradiente $\\|\\nabla E(\\mathbf{w})\\|$ già durante la prima epoca di training.',
            'I pesi iniziali di un MLP vanno fissati tutti uguali a $+1$ anziché a $0$, così che i segnali $\\delta_j$ differenzino le unità.'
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
          'Partendo da pesi piccoli (zona quasi lineare), fermarsi in $t^*$ limita $\\|\\mathbf{w}\\|$ e la capacità effettiva del modello.',
          'Nelle prime epoche i pesi piccoli tengono le sigmoidi lineari; arrestarsi in $t^*$ frena la crescita di $\\|\\mathbf{w}\\|$ e l’overfitting.',
          'Limita la regione esplorata dai pesi attorno all’origine, controllando $\\|\\mathbf{w}\\|_2$ in modo analogo al Weight Decay.'
        ],
        plausibleDistractors: [
          'Azzera esattamente metà dei pesi della rete introducendo una penalità implicita in norma $L_1$ sugli strati nascosti.',
          'Riduce progressivamente la taglia $l$ del training set scartando gli esempi con residuo più alto a ciascuna epoca.',
          'Trasforma la funzione di errore non convessa $E(\\mathbf{w})$ dell’MLP in un problema quadratico convesso a minimo unico.',
          'Monitora l’errore sul Test Set $TS$ e interrompe la discesa del gradiente appena $E_{TS}$ tocca lo zero esatto.',
          'Impedisce al learning rate $\\eta$ di invertire il segno dei pesi $w_{tu}$ durante la fase finale della backpropagation.'
        ],
        explanation: 'Partendo da pesi piccoli (bassa complessità), fermarsi al minimo $t^*$ su $VL$ limita la norma dei pesi e previene saturazione/overfitting.'
      },
      // [2] Cap. 9 — Early Stopping + K-Fold CV (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_early_stop_cv',
        examTag: 'Cap. 9',
        prompts: [
          'Nel training di un MLP, come si integrano correttamente Early Stopping e K-Fold Cross-Validation?',
          'Come va trattato il numero di epoche / punto di arresto $t^*$ durante la model selection di una rete neurale?',
          'Qual è la procedura corretta per scegliere quando fermare il training senza introdurre data leakage?'
        ],
        correctVariants: [
          'Il punto di arresto $t^*$ è un iperparametro: si determina sui fold di validazione $VL_k$, lasciando isolato $TS$.',
          'Si monitorano i validation fold in CV (o il $TR$ error medio al miglior $VL_k$) per fissare l’arresto senza toccare $TS$.',
          'L’epoca di stop $t^*$ va selezionata tramite i fold di validazione $VL_k$ nella model selection, tenendo fuori $TS$.'
        ],
        plausibleDistractors: [
          'Si monitora l’errore sul Test Set $TS$ a ogni epoca di addestramento e si ripristina il checkpoint al minimo di $E_{TS}$.',
          'Si fissa a priori un numero costante di $50$ epoche identico per tutte le architetture e le scale di $\\eta$ confrontate.',
          'Early Stopping e K-Fold CV sono incompatibili: usando la CV occorre addestrare ciascun fold fino a convergenza $E_{TR} = 0$.',
          'Si interrompe il training appena la loss di training $E_{TR}$ smette di decrescere significativamente tra due epoche vicine.',
          'Si sceglie il punto di arresto $t^*$ prendendo i pesi finali del singolo fold che ha ottenuto il minimo errore empirico $E_{TR}$.'
        ],
        explanation: 'Anche il punto di arresto $t^*$ è un iperparametro e va determinato su $VL$ / fold di validazione, tenendo completamente isolato il Test Set!'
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
            'La convessità garantisce l’ottimo sul training objective, ma $C$ grande o $\\gamma$ RBF alto ($\\sigma$ piccolo) danno overfitting.',
            'La convessità quadratica sussiste nel problema primale su $(\\mathbf{w}, b)$, ma si perde passando alla formulazione duale in $\\boldsymbol{\\alpha}$.',
            'Il parametro $C$ controlla soltanto la velocità di convergenza numerica del solver SMO senza influenzare la larghezza del margine $\\rho$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T06 Q4). Ottimo globale del training objective $\\neq$ buona generalizzazione: serve model selection rigorosa congiunta su $(C, \\gamma)$ via CV.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Poiché le SVM risolvono un problema quadratico convesso con minimo globale unico, sono immuni all’overfitting e la scelta degli iperparametri non è critica.',
          reasons: [
            'La convessità garantisce l’ottimo su $TR$, non la generalizzazione: $C$ alto o $\\gamma$ RBF grande ($\\sigma$ piccolo) danno overfitting.',
            'Il problema duale delle SVM con kernel RBF è non convesso e presenta numerosi minimi locali sensibili all’inizializzazione di $\\boldsymbol{\\alpha}$.',
            'Il solo iperparametro $C$ incide sulla complessità del classificatore, mentre la scala $\\gamma$ del kernel RBF lascia invariata la $\\mathrm{VC}$.'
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
            'Dal bound $\\mathrm{VC} \\le \\min(\\lceil D^2 / \\rho^2 \\rceil, m_0) + 1$, la capacità resta controllata da $D^2 / \\rho^2$ anche con $m_0 = \\infty$.',
            'Il kernel trick di Mercer proietta i campioni in uno spazio euclideo compatto di dimensione finita limitata dal rango $m_0 \\le 3$.',
            'Nella formulazione duale soft-margin il numero di Support Vector con $\\alpha_i > 0$ rimane vincolato e fissato a due punti per classe.'
          ],
          correctReason: 0,
          explanation: 'VERO (T12 Q4). Il margine ampio $\\rho$ svincola il limite superiore alla $VC$ dalla dimensione $m_0$ dello spazio delle feature (SRM tipo 2).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'In una SVM, mappare gli input in uno spazio delle feature di dimensione altissima o infinita porta necessariamente a overfitting per la curse of dimensionality.',
          reasons: [
            'Per il bound $\\mathrm{VC} \\le \\min(\\lceil D^2 / \\rho^2 \\rceil, m_0) + 1$, un margine ampio $\\rho$ limita la capacità a prescindere da $m_0$.',
            'Il kernel trick riduce la dimensione dello spazio delle feature a un sottospazio proiettivo di dimensione inferiore a $n + 1$.',
            'Le SVM con kernel Gaussiano RBF mantengono $\\mathrm{VC} = n + 1$ pari alla dimensione dello spazio di input, ignorando $\\rho$ e $\\gamma$.'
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
            'Per l’UAT $1$ strato basta in teoria, ma il deep evita esplosioni di unità (parità $n$ bit: $3(n - 1)$ vs $2^{n-1} + 1$).',
            'Gli MLP shallow a $1$ strato nascosto non possono impiegare l’attivazione $\\mathrm{ReLU}$ né strati con weight sharing convoluzionale.',
            'Le architetture profonde usano meno pesi, ma non soddisfano l’UAT per approssimare funzioni continue entro $\\varepsilon > 0$.'
          ],
          correctReason: 0,
          explanation: 'VERO (Demo). Espressività teorica equivalente (UAT), ma enorme efficienza rappresentativa del deep (teoremi no-flattening, es. parità di $n$ bit).'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Le reti neurali profonde (deep) sono strettamente più espressive degli MLP shallow a 1 strato nascosto.',
          reasons: [
            'Per l’UAT già $1$ strato nascosto è universale: il vantaggio del deep è l’efficienza rappresentativa (polinomiale vs esponenziale).',
            'Gli MLP shallow con attivazioni sigmoidali approssimano soltanto funzioni affini $W\\mathbf{x} + \\mathbf{b}$ e falliscono sul problema XOR.',
            'Sulla funzione parità di $n$ bit le reti shallow richiedono meno porte ($3(n - 1)$) rispetto a una gerarchia profonda ($2^{n-1} + 1$).'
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
            'I modelli locali (K-NN e kernel RBF) usano backpropagation profonda con prodotto di $M$ Jacobiani e soffrono di vanishing gradient.',
            'Le rappresentazioni distribuite associano un prototipo locale indipendente a ciascuna regione, riducendo la varianza come $1 / k$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T09 Q4). Combinando feature condivise (es. "auto/bici" × "rossa/blu"), $k$ unità distribuite coprono $O(2^k)$ regioni contro $O(k)$ dei metodi locali.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'I modelli locali (K-NN, kernel RBF) rappresentano funzioni complesse in alta dimensione con la stessa efficienza in campioni e unità delle rappresentazioni distribuite.',
          reasons: [
            'I modelli locali distinguono $O(k)$ regioni (curse of dimensionality), mentre quelli distribuiti coprono fino a $O(2^k)$ regioni.',
            'I modelli locali (K-NN e SVM RBF) generano soltanto confini affini $\\mathbf{w}^T\\mathbf{x} + b = 0$ e non separano regioni non convesse.',
            'Le rappresentazioni distribuite allocano un singolo prototipo dedicato per ogni esempio di $TR$, scalando linearmente come $O(k)$.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T09 Q4). $O(k)$ regioni locali vs $O(2^k)$ regioni distribuite con generalizzazione combinatoria a combinazioni mai viste.'
        }
      },
      // [2] Cap. 11 — Dropout (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_dropout',
        examTag: 'Cap. 11',
        prompts: [
          'Come viene interpretato il meccanismo di regolarizzazione del Dropout nelle reti profonde?',
          'Quali due meccanismi ben noti del Machine Learning vengono combinati in modo economico dal Dropout?',
          'Perché disattivare casualmente unità durante il training con Dropout migliora la generalizzazione?'
        ],
        correctVariants: [
          'Agisce da bagging implicito di sotto-reti, frena i co-adattamenti e lascia una sola rete scalata a test time.',
          'Unisce ensemble (bagging implicito di sotto-reti) e regolarizzazione, mantenendo una sola rete a test time.',
          'Mascherando unità per mini-batch forza feature ridondanti, emulando un ensemble con una sola rete a inferenza.'
        ],
        plausibleDistractors: [
          'Elimina in modo permanente i neuroni con attivazione nulla dopo le prime epoche (pruning strutturale irreversibile).',
          'Normalizza a media zero e varianza unitaria le attivazioni intermedie di ciascun mini-batch dentro la backpropagation.',
          'Sostituisce gli strati convoluzionali con pesi casuali fissi e un readout lineare chiuso in stile RVFL/ELM.',
          'Applica una penalità esplicita in norma $L_1$ sui pesi dei filtri per ottenere matrici sparse in forma chiusa.',
          'Riduce la risoluzione spaziale delle feature map selezionando l’attivazione massima su finestre locali adiacenti.'
        ],
        explanation: 'Il Dropout unisce ensemble (bagging implicito di sotto-reti) e regolarizzazione (impedisce co-adattamenti), restando leggero a test time tramite weight scaling.'
      },
      // [3] Cap. 11 — Batch Normalization (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_batchnorm',
        examTag: 'Cap. 11',
        prompts: [
          'Cosa esegue la Batch Normalization negli strati di una rete profonda e quali sono i suoi due effetti principali?',
          'Perché si applica la normalizzazione delle attivazioni sui mini-batch all’interno della backpropagation?',
          'Quale beneficio porta mantenere normalizzati i flussi di attivazione intermedi durante il training di reti profonde?'
        ],
        correctVariants: [
          'Normalizza le attivazioni per mini-batch a media $0$ e varianza $1$ (in backprop), accelerando il training e regolarizzando.',
          'Stabilizza le distribuzioni intermedie su ogni mini-batch, prevenendo saturazione, velocizzando la convergenza e regolarizzando.',
          'Centra e scala i segnali tra strati dentro la backpropagation, unendo apprendimento più rapido e regolarizzazione implicita.'
        ],
        plausibleDistractors: [
          'Standardizza una sola volta i dati grezzi di ingresso prima dell’epoca $1$, lasciando libere le attivazioni degli strati nascosti.',
          'Disattiva casualmente una frazione $1-p$ di neuroni a ogni passo di SGD per emulare un bagging implicito di sotto-reti condivise.',
          'Riduce la dimensione spaziale delle feature map convoluzionali introducendo invarianza locale a piccole traslazioni.',
          'Sostituisce la backpropagation negli strati intermedi risolvendo ciascuno strato in forma chiusa con Ridge Regression.',
          'Impone che il raggio spettrale $\\rho(W^{(l)})$ di ciascuna matrice dei pesi resti strettamente minore di $1$ a ogni epoca.'
        ],
        explanation: 'La Batch Normalization normalizza le attivazioni per mini-batch dentro la backprop, accelerando l’apprendimento e introducendo effetto regolarizzante.'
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
            'Cooperare con $\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$ sul reticolo 2D crea ordine topologico tra i neuroni e consente la U-Matrix.',
            'Nella fase competitiva la SOM impiega etichette supervisionate $d_i$ per selezionare la BMU, diversamente dal K-Means.',
            'Nella fase competitiva la SOM individua la BMU $i^*$ minimizzando $\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$ sulla griglia invece di $\\|\\mathbf{x} - \\mathbf{w}_i\\|$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T10 Q4). Fase competitiva = spazio input ($\\|\\mathbf{x}-\\mathbf{w}_i\\|$); fase cooperativa = griglia 2D ($\\|\\mathbf{r}_i-\\mathbf{r}_{i^*}\\|$), che genera l’ordine topologico!'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Una Self-Organizing Map (SOM) è equivalente al K-Means on-line esteso con un aggiornamento soft-max basato sulle distanze nello spazio dei dati di input.',
          reasons: [
            'Nella SOM $h_{i,i^*}(t)$ usa la distanza sulla griglia $\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$, non in input: solo così crea ordine topologico.',
            'Il K-Means on-line (WTA) seleziona il prototipo vincitore $i^*$ tramite prodotto scalare $\\mathbf{x}^T\\mathbf{w}_i$ anziché distanza euclidea.',
            'La SOM aggiorna unicamente il prototipo vincitore $i^*$ (WTA), mentre il K-Means soft-max aggiorna i centroidi in batch con Lloyd.'
          ],
          correctReason: 0,
          explanation: 'FALSO (T10 Q4). Soft-max K-Means opera in $\\mathbb{R}^n$ e non ordina gli indici sulla griglia; la SOM coopera sul reticolo 2D.'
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
            'I grafi hanno taglia variabile ($|V|, |E|$), nessun ordine canonico ($|V|!$ permutazioni) e la concatenazione perde la topologia $A$.',
            'Gli MLP standard non consentono attivazioni non lineari $f_h$ su vettori di feature multidimensionali $\\mathbf{L}_v$ associati ai nodi.',
            'Un MLP standard elabora correttamente i grafi soltanto quando la matrice di adiacenza $A$ ha raggio spettrale $\\rho(A) > 1$.'
          ],
          correctReason: 0,
          explanation: 'VERO (T08 Q4). Dimensione variabile, assenza di ordine canonico ($|V|!$) e topologia $A$: bisogna "portare i modelli ai dati" con DGN/GNN invarianti alle permutazioni.'
        },
        falseVersion: {
          isTrue: false,
          statement: 'Un MLP standard può elaborare efficacemente grafi generici semplicemente concatenando le feature di tutti i nodi in un unico vettore di lunghezza fissa.',
          reasons: [
            'Fallisce per taglia variabile ($|V|, |E|$), assenza di ordine canonico ($|V|!$ permutazioni) e perdita della topologia $A$.',
            'Gli MLP standard non supportano la backpropagation su ingressi vettoriali quando ciascun nodo possiede più di una feature $\\mathbf{L}_v$.',
            'Un MLP standard elabora grafi arbitrari soltanto sostituendo le sigmoidi con $\\mathrm{ReLU}$ e aggiungendo una penalità $L_2$.'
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
          'A strati usa $L$ layer con pesi $W^{(l)}$ propri ($l$-hop); ricorsivo itera gli stessi pesi a punto fisso (contrattività).',
          'Le DGN layered impilano $L$ matrici distinte $W^{(l)}$; le GNN ricorsive condividono i pesi fino a convergenza contrattiva.',
          'Nel modello layered ogni strato ha pesi $W^{(l)}$ propri; nel ricorsivo si itera la stessa mappa fino a punto fisso stabile.'
        ],
        plausibleDistractors: [
          'L’approccio a strati elabora sequenze temporali 1D con BPTT, mentre quello ricorsivo opera su griglie 2D regolari.',
          'L’approccio a strati evita il message passing su $\\mathcal{N}(v)$, concatenando le feature dei nodi in un vettore fisso.',
          'L’approccio ricorsivo assegna pesi distinti $W^{(t)}$ a ogni iterazione, mentre GCN condivide un’unica matrice tra gli $L$ strati.',
          'Solo l’approccio a strati soffre di over-smoothing ($E(\\mathbf{h}) \\to 0$), mentre il punto fisso ricorsivo ne rimane esente.',
          'Le DGN a strati impongono $\\rho(\\hat{W}) < 1$ su ogni layer, mentre le GraphESN non richiedono alcuna condizione di contrattività.'
        ],
        explanation: 'Analogia chiave: la contrattività al punto fisso nelle GNN/GraphESN corrisponde alla Echo State Property nelle ESN!'
      },
      // [2] Cap. 13 — IDNN (finestra fissa) vs Simple RNN (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_idnn_vs_rnn',
        examTag: 'Cap. 13',
        prompts: [
          'Perché una rete feedforward a finestra fissa (IDNN / Time-Delay NN) non può sostituire in generale una Simple RNN?',
          'Qual è il limite strutturale di una finestra temporale scorrevole (IDNN) rispetto allo stato ricorrente $\\mathbf{x}(t)$?',
          'Su sequenze con dipendenze temporali di lunghezza variabile o non nota a priori, perché si preferisce una Simple RNN a una IDNN?'
        ],
        correctVariants: [
          'La IDNN ha memoria fissa legata alla finestra scelta a priori; la Simple RNN usa $\\mathbf{x}(t)$ come memoria adattiva.',
          'Una finestra scorrevole limita a priori il ritardo massimo osservabile; la ricorrenza accumula storia senza orizzonte fisso.',
          'Nella IDNN nessun dato anteriore alla finestra raggiunge l’uscita; la Simple RNN propaga il contesto tramite $\\mathbf{x}(t - 1)$.'
        ],
        plausibleDistractors: [
          'La IDNN non ammette funzioni di attivazione non lineari né può essere addestrata con discesa del gradiente e backpropagation.',
          'La IDNN viola l’assunzione di causalità leggendo gli stati futuri $\\mathbf{x}(t + 1)$ oltre il tempo corrente $t$ della sequenza.',
          'La Simple RNN elimina il vanishing gradient su sequenze di lunghezza arbitraria $T$ grazie allo srotolamento BPTT nel tempo.',
          'La IDNN opera su grafi non orientati a topologia variabile e non supporta il weight sharing lungo l’asse temporale 1D.',
          'La IDNN non condivide i pesi lungo la sequenza e richiede l’inversione della matrice di Gram $T \\times T$ a ogni passo temporale.'
        ],
        explanation: 'La IDNN ha orizzonte temporale fisso scelto a priori; la Simple RNN realizza una memoria dinamica adattiva (Turing-equivalente).'
      },
      // [3] Cap. 13 — Attenzione nei Transformer vs Simple RNN (Concept Card)
      {
        type: 'concept_card',
        id: 'cc_transformer_att',
        examTag: 'Cap. 13',
        prompts: [
          'Come supera il meccanismo di attenzione dei Transformer il limite delle Simple RNN sulle dipendenze a lungo termine?',
          'Perché nei Transformer l’informazione di elementi lontani nella sequenza non si degrada come nella ricorrenza passo-passo?',
          'Qual è l’idea chiave dello strato di attenzione nei Transformer rispetto allo stato sequenziale delle RNN?'
        ],
        correctVariants: [
          'Accede direttamente a ogni posizione pesando gli stati per rilevanza appresa, senza degradazione passo-passo.',
          'Collega posizioni anche lontane tramite pesi di rilevanza appresi su tutti gli stati, evitando il decadimento ricorsivo.',
          'Anziché comprimere la storia nel solo stato $\\mathbf{x}(t - 1)$, pesa direttamente gli stati della sequenza per rilevanza.'
        ],
        plausibleDistractors: [
          'Impiega una matrice ricorrente casuale fissa con raggio spettrale $\\rho(\\hat{W}) < 1$, addestrando il solo readout Ridge.',
          'Restringe il contesto a una finestra scorrevole fissa di $3$ passi consecutivi con filtri convoluzionali 1D condivisi.',
          'Sostituisce la backpropagation nel tempo (BPTT) con l’algoritmo batch di Lloyd per raggruppare gli stati temporali simili.',
          'Impila strati puramente lineari senza non linearità intermedie affinché il gradiente non si attenui lungo la sequenza $T$.',
          'Elimina i pesi addestrabili del livello nascosto usando una metrica euclidea fissa tra token vicini nella sequenza.'
        ],
        explanation: 'Lo strato di attenzione pesa gli stati della sequenza secondo una rilevanza appresa, accedendo direttamente anche a dipendenze molto lontane.'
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
