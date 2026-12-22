// DuoML — Formula Anatomy Metadata for all 76 formulas
// 100% grounded in note_migliorate/capitoli/*.tex, note_esame/capitoli/*.tex & simulazioni_esame/
// Merges .anatomy = { symbols: [{sym, desc}], validity, sourceRef, examIds } onto each formula in DUO_UNITS.
(function () {
  const ANATOMY = {
    // =========================================================================
    // UNIT 1 — Fondamenti, Loss e Metriche
    // =========================================================================
    u1_loss01: {
      symbols: [
        { sym: '$l$', desc: 'Numero di esempi nel training set $TR$' },
        { sym: '$\\mathbf{x}_p, d_p$', desc: 'Input e target reale del $p$-esimo esempio' },
        { sym: '$h_{\\mathbf{w}}(\\mathbf{x}_p)$', desc: 'Classe predetta dal modello con parametri $\\mathbf{w}$' },
        { sym: '$L_{0/1}$', desc: '$0$ se $h_{\\mathbf{w}}(\\mathbf{x}_p) = d_p$, $1$ se errato' }
      ],
      validity: 'Costante a tratti, discontinua e non convessa: derivata nulla quasi ovunque e non definita sul confine. Non si minimizza con discesa del gradiente; si usa una smooth surrogate loss (es. MSE, cross-entropy).',
      sourceRef: 'Note Cap. 2 · Note Esame 01',
      examIds: ['T12']
    },
    u1_mse: {
      symbols: [
        { sym: '$l$', desc: 'Numero di esempi del dataset valutato' },
        { sym: '$d_p$', desc: 'Target desiderato per il pattern $p$' },
        { sym: '$h_{\\mathbf{w}}(\\mathbf{x}_p)$', desc: 'Uscita continua del modello per $\\mathbf{x}_p$' }
      ],
      validity: 'Differenziabile e convessa nei modelli lineari (ottimo globale unico). Amplifica gli errori grandi per effetto del quadrato; in classificazione funge da surrogato liscio della loss 0–1.',
      sourceRef: 'Note Cap. 2, 9 · Note Esame 01',
      examIds: ['T12']
    },
    u1_precision: {
      symbols: [
        { sym: '$TP$', desc: 'Veri Positivi (positivi reali predetti positivi)' },
        { sym: '$FP$', desc: 'Falsi Positivi (negativi reali predetti positivi)' },
        { sym: '$TP + FP$', desc: 'Totale degli esempi predetti come positivi' }
      ],
      validity: 'Indispensabile quando i falsi positivi hanno costo alto o le classi sono sbilanciate. Non guarda i falsi negativi ($FN$): va sempre letta insieme alla Recall.',
      sourceRef: 'Note Cap. 9 · Note Esame 01',
      examIds: ['T08']
    },
    u1_recall: {
      symbols: [
        { sym: '$TP$', desc: 'Veri Positivi individuati correttamente' },
        { sym: '$FN$', desc: 'Falsi Negativi (positivi reali mancati)' },
        { sym: '$TP + FN$', desc: 'Totale dei positivi reali nel dataset' }
      ],
      validity: 'Coincide con il True Positive Rate ($\\mathrm{TPR}$), asse Y della curva ROC. Prioritaria quando mancare un positivo ($FN$) è costoso (es. diagnosi medica).',
      sourceRef: 'Note Cap. 9 · Note Esame 01',
      examIds: ['T08']
    },
    u1_fpr: {
      symbols: [
        { sym: '$FP$', desc: 'Falsi Positivi (allarmi errati)' },
        { sym: '$TN$', desc: 'Veri Negativi riconosciuti correttamente' },
        { sym: '$FP + TN$', desc: 'Totale dei negativi reali nel dataset' }
      ],
      validity: 'Asse X della curva ROC; vale $\\mathrm{FPR} = 1 - \\mathrm{Specificit\\grave{a}}$. Al variare della soglia di classificazione traccia la curva ROC dal punto $(0,0)$ a $(1,1)$.',
      sourceRef: 'Note Cap. 9 · Note Esame 01',
      examIds: ['T08']
    },
    u1_accuracy: {
      symbols: [
        { sym: '$TP + TN$', desc: 'Totale delle predizioni corrette' },
        { sym: '$TP+TN+FP+FN$', desc: 'Totale di tutti gli esempi valutati' }
      ],
      validity: 'Ingannevole su dataset sbilanciati (es. 99% negativi $\\implies$ classificatore costante ha 99% Accuracy ma 0% Recall) o quando FP e FN hanno costi asimmetrici.',
      sourceRef: 'Note Cap. 9 · Note Esame 01',
      examIds: ['T08']
    },
    u1_specificity: {
      symbols: [
        { sym: '$TN$', desc: 'Veri Negativi correttamente classificati' },
        { sym: '$FP + TN$', desc: 'Totale dei negativi reali' }
      ],
      validity: 'Complementare al False Positive Rate: $\\mathrm{Specificit\\grave{a}} = 1 - \\mathrm{FPR}$. Misura quanto bene il modello evita falsi allarmi sui negativi.',
      sourceRef: 'Note Cap. 9 · Note Esame 01',
      examIds: ['T08']
    },
    u1_rms: {
      symbols: [
        { sym: '$l$', desc: 'Taglia dell’insieme di valutazione ($TR$ o $TS$)' },
        { sym: '$h_{\\mathbf{w}^*}(\\mathbf{x}_p)$', desc: 'Predizione del modello con pesi stimati $\\mathbf{w}^*$' }
      ],
      validity: 'Radice quadrata dell’MSE: ripristina l’unità di misura originale del target $d_p$ e, grazie a $1/l$, permette il confronto diretto tra dataset di taglia diversa (usata nel caso di studio del fitting polinomiale).',
      sourceRef: 'Note Cap. 2, 9 · Note Esame 01',
      examIds: ['T04']
    },
    u1_mae: {
      symbols: [
        { sym: '$e_p = d_p - o_p$', desc: 'Errore residuo sul $p$-esimo pattern' },
        { sym: '$l$', desc: 'Numero di pattern valutati' }
      ],
      validity: 'Media dei valori assoluti degli errori in regressione. Meno sensibile agli outlier rispetto all’MSE (non eleva al quadrato); da non confondere con l’errore assoluto massimo $\\max_p |e_p|$.',
      sourceRef: 'Note Cap. 9 · Note Esame 01',
      examIds: []
    },
    u1_conjunctive: {
      symbols: [
        { sym: '$n$', desc: 'Numero di attributi booleani in ingresso' },
        { sym: '$3^n + 1$', desc: 'Regole congiuntive distinte (3 stati per attributo + ipotesi vuota)' },
        { sym: '$2^{2^n}$', desc: 'Tutte le funzioni booleane possibili su $n$ bit' }
      ],
      validity: 'Esempio canonico di language bias: restringere lo spazio $H$ rende possibile la generalizzazione; un unbiased learner con tutte le $2^{2^n}$ funzioni non può generalizzare su $\\mathbf{x} \\notin TR$.',
      sourceRef: 'Note Cap. 3 · Note Esame 01',
      examIds: ['T02']
    },

    // =========================================================================
    // UNIT 2 — Modelli Lineari e Regolarizzazione
    // =========================================================================
    u2_normal_eq: {
      symbols: [
        { sym: '$X \\in \\mathbb{R}^{l\\times(n+1)}$', desc: 'Matrice di disegno (una riga per esempio, inclusa colonna di $1$ per il bias)' },
        { sym: '$\\mathbf{d} \\in \\mathbb{R}^l$', desc: 'Vettore colonna dei target desiderati' },
        { sym: '$\\mathbf{w} \\in \\mathbb{R}^{n+1}$', desc: 'Vettore dei pesi ottimi (incluso $w_0$)' },
        { sym: '$X^+ = (X^T X)^{-1}X^T$', desc: 'Pseudoinversa di Moore–Penrose' }
      ],
      validity: 'Fallisce se $X^T X$ è singolare/mal condizionata (feature collineari o $l \\lt n+1$) oppure se $n$ è grande (inversione $O(n^3)$). Rimedi: SVD, Ridge ($+\\lambda I$) o discesa del gradiente LMS.',
      sourceRef: 'Note Cap. 4 · Note Esame 02',
      examIds: ['T01']
    },
    u2_ridge_loss: {
      symbols: [
        { sym: '$\\|\\mathbf{d} - X\\mathbf{w}\\|^2$', desc: 'Somma dei residui quadratici sui dati' },
        { sym: '$\\lambda > 0$', desc: 'Iperparametro di regolarizzazione (da scegliere in $VL$/CV)' },
        { sym: '$\\|\\mathbf{w}\\|_2^2 = \\sum w_j^2$', desc: 'Norma euclidea al quadrato dei pesi (bias $w_0$ di norma escluso)' }
      ],
      validity: 'Penalizza pesi grandi riducendo la varianza a costo di un aumento di bias. Con $\\lambda \\to 0$ torna ai minimi quadrati; con $\\lambda \\to \\infty$ schiaccia $\\mathbf{w} \\to \\mathbf{0}$ (underfitting).',
      sourceRef: 'Note Cap. 4 · Note Esame 02',
      examIds: ['T03', 'T07']
    },
    u2_ridge_closed: {
      symbols: [
        { sym: '$X^T X \\in \\mathbb{R}^{(n+1)\\times(n+1)}$', desc: 'Matrice simmetrica semidefinita positiva' },
        { sym: '$\\lambda I$', desc: 'Shift diagonale positivo ($\\lambda > 0$, identità $I$)' }
      ],
      validity: 'Per ogni $\\lambda > 0$ e ogni $\\mathbf{v} \\neq \\mathbf{0}$, $\\mathbf{v}^T(X^T X + \\lambda I)\\mathbf{v} = \\|X\\mathbf{v}\\|^2 + \\lambda\\|\\mathbf{v}\\|^2 > 0$: strettamente definita positiva, dunque SEMPRE invertibile anche con collinearità o $l \\lt n+1$.',
      sourceRef: 'Note Cap. 4 · Note Esame 02',
      examIds: ['T03']
    },
    u2_lasso: {
      symbols: [
        { sym: '$E_{\\mathrm{data}}(\\mathbf{w})$', desc: 'Errore sui dati di training (es. residui quadratici)' },
        { sym: '$\\lambda \\sum_{j=1}^n |w_j|$', desc: 'Penalità in norma $L_1$ sui pesi' }
      ],
      validity: 'La regione ammissibile $|w_1|+|w_2| \\le t$ è un rombo con spigoli sugli assi: induce sparsità esatta ($w_j = 0$, feature selection automatica). Non differenziabile in $0$, quindi niente formula chiusa lineare.',
      sourceRef: 'Note Cap. 4 · Note Esame 02',
      examIds: ['T12']
    },
    u2_dist_hyperplane: {
      symbols: [
        { sym: '$\\mathbf{w}$', desc: 'Vettore normale ortogonale all’iperpiano (punta verso la classe $+1$)' },
        { sym: '$w_0$', desc: 'Termine di bias (posizione dall’origine: $-w_0/\\|\\mathbf{w}\\|$)' },
        { sym: '$g(\\mathbf{x}) = \\mathbf{w}^T\\mathbf{x} + w_0$', desc: 'Funzione discriminante lineare' }
      ],
      validity: 'Il segno di $r$ indica da quale lato dell’iperpiano cade $\\mathbf{x}$; al denominatore compare $\\|\\mathbf{w}\\|$ (NON $\\|\\mathbf{w}\\|^2$) perché si proietta lungo il versore $\\mathbf{w}/\\|\\mathbf{w}\\|$.',
      sourceRef: 'Note Cap. 5 · Note Esame 02',
      examIds: ['T05']
    },
    u2_lms_gd: {
      symbols: [
        { sym: '$\\eta > 0$', desc: 'Learning rate (passo di apprendimento)' },
        { sym: '$(d_p - \\mathbf{w}^T\\mathbf{x}_p)$', desc: 'Errore residuo sul pattern $p$' },
        { sym: '$\\mathbf{x}_p$', desc: 'Vettore input (con $x_{p,0} = 1$ per il bias)' }
      ],
      validity: 'Evita l’inversione $O(n^3)$ delle equazioni normali. Poiché $\\nabla E$ ha segno negativo davanti a $(d_p - \\mathbf{w}^T\\mathbf{x}_p)$, l’aggiornamento ha segno $+$ davanti a $\\eta$. Converge sempre al minimo unico MSE se $\\eta$ è sufficientemente piccolo.',
      sourceRef: 'Note Cap. 4 · Note Esame 02',
      examIds: ['T07']
    },
    u2_basis_exp: {
      symbols: [
        { sym: '$\\phi_k(\\mathbf{x})$', desc: 'Funzioni di base fisse non lineari ($\\phi_0(\\mathbf{x}) = 1$ per il bias)' },
        { sym: '$w_k$', desc: 'Pesi lineari applicati all’esterno delle basi' },
        { sym: '$\\boldsymbol{\\Phi}(\\mathbf{x})$', desc: 'Vettore delle feature trasformate' }
      ],
      validity: 'Non lineare in $\\mathbf{x}$ (es. risolve XOR con $\\Phi(x_1,x_2)=(x_1,x_2,x_1 x_2)$), ma resta LINEARE in $\\mathbf{w}$: mantiene loss convessa e soluzione chiusa. Limite: basi scelte a mano e combinazione esponenziale in alta dimensione.',
      sourceRef: 'Note Cap. 4, 5 · Note Esame 02',
      examIds: ['T11']
    },

    // =========================================================================
    // UNIT 3 — K-Nearest Neighbors
    // =========================================================================
    u3_knn_class: {
      symbols: [
        { sym: '$\\mathbf{x}_q$', desc: 'Punto di query da classificare' },
        { sym: '$N_K(\\mathbf{x}_q)$', desc: 'Insieme degli indici dei $K$ vicini più prossimi in $TR$' },
        { sym: '$\\delta(v, d_i)$', desc: '$1$ se $d_i = v$, $0$ altrimenti (conteggio voti della classe $v$)' }
      ],
      validity: 'Algoritmo lazy (nessun training esplicito, costo alla query). Parametri effettivi $\\approx l/K$: $K=1$ dà errore 0 su $TR$ (Voronoi) ma alta varianza; $K$ grande aumenta il bias. Sensibile a scala e feature irrilevanti.',
      sourceRef: 'Note Cap. 6 · Note Esame 03',
      examIds: ['T07']
    },
    u3_knn_reg: {
      symbols: [
        { sym: '$K$', desc: 'Numero di vicini mediati (iperparametro da scegliere in $VL$/CV)' },
        { sym: '$d_i$', desc: 'Valore target continuo dell’$i$-esimo vicino' }
      ],
      validity: 'Si divide per $K$ (non per $l$). Con $K = l$ degenera nella media globale costante di tutto $TR$ (massimo bias, varianza minima).',
      sourceRef: 'Note Cap. 6 · Note Esame 03',
      examIds: ['T07']
    },
    u3_knn_weighted: {
      symbols: [
        { sym: '$w_i = 1/\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i)^2$', desc: 'Peso inversamente proporzionale al quadrato della distanza' },
        { sym: '$\\sum w_i$', desc: 'Normalizzazione (garantisce una media convessa dei target)' }
      ],
      validity: 'Riduce l’impatto dei vicini lontani anche con $K$ grande (fino a tutto $TR$ — Shepard). Caso limite: se $\\mathrm{dist}(\\mathbf{x}_q, \\mathbf{x}_i) = 0$, si restituisce direttamente $d_i$ per evitare divisione per zero.',
      sourceRef: 'Note Cap. 6 · Note Esame 03',
      examIds: ['T07']
    },
    u3_curse_side: {
      symbols: [
        { sym: '$r \\in (0,1)$', desc: 'Frazione di dati (volume) da racchiudere nel sottocubo' },
        { sym: '$n$', desc: 'Dimensione dello spazio delle feature $\\mathbb{R}^n$' },
        { sym: '$s$', desc: 'Lato del sottocubo necessario lungo ciascun asse ($s^n = r$)' }
      ],
      validity: 'Al crescere di $n$, $s = r^{1/n} \\to 1$ (es. $r=0.10, n=10 \\implies s \\approx 0.80$, l’80% di ogni asse!): l’intorno smette di essere locale e la nozione di vicinanza collassa.',
      sourceRef: 'Note Cap. 6 · Note Esame 03',
      examIds: ['T07']
    },
    u3_bayes_opt: {
      symbols: [
        { sym: '$P(v \\mid \\mathbf{x})$', desc: 'Probabilità a posteriori della classe $v$ dato l’input $\\mathbf{x}$' },
        { sym: '$\\arg\\max_v$', desc: 'Classe con massima probabilità condizionata' }
      ],
      validity: 'Raggiunge il minimo errore teorico possibile (Bayes error rate), ma richiede la distribuzione vera $P(\\mathbf{x}, d)$ che è ignota. Il K-NN stima localmente $P(v \\mid \\mathbf{x})$ con le frequenze nei $K$ vicini.',
      sourceRef: 'Note Cap. 6 · Note Esame 03',
      examIds: []
    },

    // =========================================================================
    // UNIT 4 — SLT e VC-Dimension
    // =========================================================================
    u4_expected_risk: {
      symbols: [
        { sym: '$R(h)$', desc: 'Rischio vero (errore di generalizzazione atteso)' },
        { sym: '$L(d, h(\\mathbf{x}))$', desc: 'Funzione di loss sul singolo punto' },
        { sym: '$P(\\mathbf{x}, d)$', desc: 'Distribuzione congiunta generatrice dei dati (ignota)' }
      ],
      validity: 'Non è calcolabile direttamente perché $P(\\mathbf{x}, d)$ è sconosciuta; l’apprendimento lo stima tramite $R_{\\mathrm{emp}}(h)$ controllato dalla capacità di $H$ (SRM) o tramite $TS$.',
      sourceRef: 'Note Cap. 7 · Note Esame 04',
      examIds: ['T02']
    },
    u4_emp_risk: {
      symbols: [
        { sym: '$R_{\\mathrm{emp}}(h)$', desc: 'Errore empirico medio sul training set' },
        { sym: '$l$', desc: 'Numero di esempi di training (spesso indicato $N$ in SLT)' }
      ],
      validity: 'Minimizzare solo $R_{\\mathrm{emp}}$ (ERM) è consistente solo se $VC(H)$ è finita e piccola rispetto a $l$; altrimenti porta a overfitting ($R_{\\mathrm{emp}} \\approx 0$ ma $R(h)$ alto).',
      sourceRef: 'Note Cap. 7 · Note Esame 04',
      examIds: ['T02']
    },
    u4_vc_hyperplanes: {
      symbols: [
        { sym: '$\\mathrm{VC}(H)$', desc: 'Massimo numero di punti frammentabili (shattering di tutte le $2^m$ dicotomie)' },
        { sym: '$n$', desc: 'Dimensione dello spazio di input $\\mathbb{R}^n$ ($+1$ per il bias $w_0$)' }
      ],
      validity: 'Per provare $VC = 3$ in $\\mathbb{R}^2$ servono ENTRAMBI i lati: esiste una terna non allineata frammentabile ($\\ge 3$) e NESSUNA configurazione di 4 punti è frammentabile (quadrilatero convesso/XOR, punto interno, 3-4 allineati $\\implies \\lt 4$).',
      sourceRef: 'Note Cap. 7 · Note Esame 04',
      examIds: ['T06']
    },
    u4_vc_bound: {
      symbols: [
        { sym: '$\\mathrm{VC}$', desc: 'VC-dimension dello spazio delle ipotesi $H$' },
        { sym: '$N$', desc: 'Taglia del training set (campioni i.i.d.)' },
        { sym: '$1 - \\delta$', desc: 'Livello di confidenza probabilistica del bound' }
      ],
      validity: 'Valido con probabilità almeno $1 - \\delta$ su campioni i.i.d. Il secondo termine (VC-confidence $\\varepsilon$) cresce con $\\mathrm{VC}$ e cala con $N$ (rapporto $\\mathrm{VC}/N$): fonda la Structural Risk Minimization (SRM).',
      sourceRef: 'Note Cap. 7 · Note Esame 04',
      examIds: ['T09']
    },
    u4_sin_counterexample: {
      symbols: [
        { sym: '$\\alpha \\in \\mathbb{R}$', desc: 'Unico parametro libero (frequenza della sinusoide)' },
        { sym: '$\\mathrm{sign}(\\cdot)$', desc: 'Classificatore binario $\\{-1, +1\\}$' }
      ],
      validity: 'Controesempio fondamentale contro il mito "$VC =$ numero di parametri": ha 1 solo parametro ma $VC = \\infty$. Dualmente, una SVM a margine ampio può avere infiniti parametri ma $VC$ piccola.',
      sourceRef: 'Note Cap. 7 · Note Esame 04',
      examIds: ['T01']
    },

    // =========================================================================
    // UNIT 5 — Bias–Varianza ed Ensemble
    // =========================================================================
    u5_bv_decomp: {
      symbols: [
        { sym: '$y = f(\\mathbf{x}) + \\varepsilon$', desc: 'Target osservato con rumore a media $0$ e varianza $\\sigma^2$' },
        { sym: '$\\bar{h}(\\mathbf{x}) = \\mathbb{E}_D[h(\\mathbf{x})]$', desc: 'Predizione media al variare del training set $D$' },
        { sym: '$\\sigma^2$', desc: 'Rumore irriducibile (soglia inferiore di ogni modello)' }
      ],
      validity: 'Richiede loss quadratica e indipendenza del rumore di test $\\varepsilon$ dal training set $D$ (annulla il doppio prodotto misto). Complessità alta $\\implies$ bias giù, varianza su (curva a U).',
      sourceRef: 'Note Cap. 8 · Note Esame 05',
      examIds: ['T03', 'T07']
    },
    u5_mean_pred: {
      symbols: [
        { sym: '$\\bar{h}(\\mathbf{x})$', desc: 'Modello medio sul punto $\\mathbf{x}$' },
        { sym: '$\\mathbb{E}_D[\\cdot]$', desc: 'Valore atteso rispetto ai possibili training set $D$ di taglia $l$' }
      ],
      validity: 'È una quantità teorica (in pratica si ha un solo $D$, ma il Bagging la approssima mediando modelli su campioni bootstrap).',
      sourceRef: 'Note Cap. 8 · Note Esame 05',
      examIds: ['T03']
    },
    u5_var_term: {
      symbols: [
        { sym: '$h(\\mathbf{x}) - \\bar{h}(\\mathbf{x})$', desc: 'Scarto tra il singolo modello addestrato su $D$ e la media' },
        { sym: '$\\mathbb{E}_P[\\cdot]$', desc: 'Media sui training set possibili' }
      ],
      validity: 'Misura l’instabilità del learner rispetto al campionamento dei dati (overfitting). Ridotta aumentando $l$, aumentando $\\lambda$ (Ridge), aumentando $K$ (K-NN) o con Bagging.',
      sourceRef: 'Note Cap. 8 · Note Esame 05',
      examIds: ['T03', 'T07']
    },
    u5_bias_term: {
      symbols: [
        { sym: '$\\bar{h}(\\mathbf{x})$', desc: 'Predizione media del learner' },
        { sym: '$f(\\mathbf{x})$', desc: 'Funzione target vera (senza rumore $\\varepsilon$)' }
      ],
      validity: 'Misura l’errore sistematico dovuto a ipotesi troppo rigide (underfitting). Aumentare $\\lambda$ (Ridge) o $K$ (K-NN) aumenta il bias; il Boosting riduce principalmente il bias.',
      sourceRef: 'Note Cap. 8 · Note Esame 05',
      examIds: ['T03', 'T07']
    },
    u5_jensen_ens: {
      symbols: [
        { sym: '$h_i$', desc: 'Singoli modelli del comitato (ensemble)' },
        { sym: '$\\mathbb{E}_i[h_i]$', desc: 'Predizione media del comitato' }
      ],
      validity: 'Vale per ogni funzione di loss CONVESSA (come la loss quadratica). Garantisce che la media di modelli diversi non peggiora mai la media dei loro errori; il guadagno cresce se gli errori dei modelli sono poco correlati.',
      sourceRef: 'Note Cap. 8 · Note Esame 05',
      examIds: ['T10']
    },

    // =========================================================================
    // UNIT 6 — Validazione e Double CV
    // =========================================================================
    u6_selection: {
      symbols: [
        { sym: '$\\mathcal{M}$', desc: 'Insieme dei modelli/iperparametri candidati' },
        { sym: '$h_m$', desc: 'Ipotesi addestrata su $TR$ con configurazione $m$' },
        { sym: '$VL$', desc: 'Validation Set disgiunto da $TR$ e $TS$' }
      ],
      validity: 'Usare $TS$ al posto di $VL$ provoca data leakage e distrugge l’imparzialità della stima finale. Anche la K-Fold CV usata per selezione soffre di selection bias se si confrontano molti candidati.',
      sourceRef: 'Note Cap. 9 · Note Esame 06',
      examIds: ['T01', 'T04']
    },
    u6_double_cv: {
      symbols: [
        { sym: '$K_{\\mathrm{out}}$', desc: 'Numero di fold del ciclo esterno (Model Assessment)' },
        { sym: '$TS_k = F_k$', desc: 'Fold esterno mai toccato nella selezione di $m_k^*$' },
        { sym: '$m_k^*$', desc: 'Miglior configurazione scelta via $K_{\\mathrm{in}}$-fold CV su $D_k = D\\setminus F_k$' }
      ],
      validity: 'Produce una stima imparziale dell’intera procedura di selezione+training quando i dati sono scarsi. Per il modello finale da rilasciare, si ripete la model selection su tutto $D$ e si riaddestra su $D$.',
      sourceRef: 'Note Cap. 9 · Note Esame 06',
      examIds: ['T06']
    },
    u6_holdout_split: {
      symbols: [
        { sym: '$TR$', desc: 'Training Set: stima i parametri interni $\\mathbf{w}$' },
        { sym: '$VL$', desc: 'Validation Set: sceglie iperparametri e architettura $m^*$' },
        { sym: '$TS$', desc: 'Test Set: stima imparziale del rischio $R$, toccato UNA sola volta' }
      ],
      validity: 'I tre insiemi devono essere a due a due disgiunti. Dopo aver scelto $m^*$, è lecito riaddestrare su $TR \\cup VL$ prima della valutazione finale unica su $TS$.',
      sourceRef: 'Note Cap. 9 · Note Esame 06',
      examIds: ['T01']
    },

    // =========================================================================
    // UNIT 7 — Perceptron e Sigmoidi
    // =========================================================================
    u7_perceptron: {
      symbols: [
        { sym: '$o = \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x}) \\in \\{-1,+1\\}$', desc: 'Uscita a soglia (LTU)' },
        { sym: '$d \\in \\{-1,+1\\}$', desc: 'Target binario del pattern corrente' },
        { sym: '$\\frac{1}{2}(d - o)$', desc: 'Vale $0$ se corretto, $+1$ se $d=+1, o=-1$, $-1$ se $d=-1, o=+1$' }
      ],
      validity: 'Aggiorna solo sugli errori. Su dati linearmente separabili converge in passi finiti a 0 errori; su dati NON separabili oscilla all’infinito (a differenza di LMS che converge sempre al minimo MSE).',
      sourceRef: 'Note Cap. 10 · Note Esame 07',
      examIds: ['T07']
    },
    u7_logistic: {
      symbols: [
        { sym: '$\\mathrm{net} = \\mathbf{w}^T\\mathbf{x}$', desc: 'Input netto del neurone (incluso bias)' },
        { sym: '$o \\in (0, 1)$', desc: 'Uscita sigmoide positiva (passa per $(0, 0.5)$)' },
        { sym: '$f\'(\\mathrm{net}) = o(1 - o)$', desc: 'Derivata esprimibile direttamente in funzione dell’uscita $o$' }
      ],
      validity: 'Pendenza massima $f\'(0) = 0.25$: in reti profonde il prodotto di fattori $\\le 0.25$ accelera il vanishing gradient. Satura per $|\\mathrm{net}|$ grande ($f\' \\approx 0$), quindi richiede pesi iniziali piccoli.',
      sourceRef: 'Note Cap. 10 · Note Esame 07',
      examIds: ['DEMO']
    },
    u7_tanh: {
      symbols: [
        { sym: '$o = \\tanh(\\mathrm{net}) \\in (-1, 1)$', desc: 'Attivazione dispari centrata nell’origine $(0,0)$' },
        { sym: '$f\'(\\mathrm{net}) = 1 - o^2$', desc: 'Derivata con massimo $f\'(0) = 1$' }
      ],
      validity: 'Centrata in zero e con pendenza massima $4\\times$ superiore alla logistica ($1$ vs $0.25$), ma satura comunque per $|\\mathrm{net}| \\to \\infty$.',
      sourceRef: 'Note Cap. 10 · Note Esame 07',
      examIds: ['T02', 'DEMO']
    },
    u7_delta_tanh: {
      symbols: [
        { sym: '$\\eta$', desc: 'Learning rate' },
        { sym: '$(d_p - o_p)$', desc: 'Errore di uscita da $E_p = \\frac{1}{2}(d_p - o_p)^2$' },
        { sym: '$(1 - o_p^2)$', desc: 'Derivata di $\\tanh(\\mathrm{net}_p)$ (chain rule)' }
      ],
      validity: 'Se il neurone è saturo ($o_p \\approx \\pm 1$), il fattore $(1 - o_p^2) \\approx 0$ blocca l’apprendimento anche con errore grande. Per la logistica sostituisci $(1 - o_p^2)$ con $o_p(1 - o_p)$.',
      sourceRef: 'Note Cap. 10 · Note Esame 07',
      examIds: ['T02']
    },
    u7_neuron_net: {
      symbols: [
        { sym: '$w_{ij}$', desc: 'Peso dalla sorgente $j$ alla destinazione $i$ (convenzione del corso)' },
        { sym: '$x_j$', desc: 'Ingressi del neurone ($x_0 = 1$ per il bias $w_{i0}$)' },
        { sym: '$f(\\cdot)$', desc: 'Funzione di attivazione (soglia, lineare, sigmoide, ReLU)' }
      ],
      validity: 'Ricorda sempre la convenzione indici del corso: primo indice = destinatario ($t$), secondo indice = sorgente ($u$), quindi $w_{tu}$.',
      sourceRef: 'Note Cap. 10 · Note Esame 07',
      examIds: []
    },
    u7_perc_bound: {
      symbols: [
        { sym: '$q$', desc: 'Numero totale di errori (aggiornamenti) prima della convergenza' },
        { sym: '$\\alpha = \\min_i {\\mathbf{w}^*}^T\\mathbf{x}\'_i > 0$', desc: 'Margine di separazione della soluzione $\\mathbf{w}^*$' },
        { sym: '$\\beta = \\max_i \\|\\mathbf{x}\'_i\\|^2$', desc: 'Norma quadra massima dei pattern ribaltati $\\mathbf{x}\'_i = d_i\\mathbf{x}_i$' }
      ],
      validity: 'Vale SOLO sotto l’ipotesi di dati linearmente separabili ($\\alpha > 0$). Dimostrato incrociando Cauchy–Schwarz ($\\|\\mathbf{w}(q)\\|^2 \\ge q^2\\alpha^2/\\|\\mathbf{w}^*\\|^2$) e limite superiore ($\\|\\mathbf{w}(q)\\|^2 \\le q\\beta$).',
      sourceRef: 'Note Cap. 10 · Note Esame 07',
      examIds: ['T07']
    },

    // =========================================================================
    // UNIT 8 — MLP e Backpropagation
    // =========================================================================
    u8_mlp_eq: {
      symbols: [
        { sym: '$H$', desc: 'Numero di unità nello strato nascosto' },
        { sym: '$f_h, f_o$', desc: 'Attivazioni non lineare (nascosto) e di uscita (lineare in regressione)' },
        { sym: '$w_{j,i}, w_{o,j}$', desc: 'Pesi ingresso $\\to$ nascosto e nascosto $\\to$ uscita (con bias $w_{j,0}, w_{o,0}$)' }
      ],
      validity: 'Senza $f_h$ non lineare la rete collassa a un modello lineare ($W^{(2)}W^{(1)}\\mathbf{x} = W_{\\mathrm{eq}}\\mathbf{x}$). Per l’UAT 1 strato nascosto approssima funzioni continue su compatti, ma $H$ può crescere esponenzialmente.',
      sourceRef: 'Note Cap. 11 · Note Esame 08',
      examIds: ['T09', 'T05']
    },
    u8_bp_gen: {
      symbols: [
        { sym: '$w_{tu}$', desc: 'Peso dalla sorgente $u$ alla destinazione $t$' },
        { sym: '$\\delta_t = -\\partial E_p / \\partial \\mathrm{net}_t$', desc: 'Segnale di errore locale del nodo destinatario $t$' },
        { sym: '$o_u$', desc: 'Uscita del nodo sorgente $u$ (input dell’arco)' }
      ],
      validity: 'Richiede attivazioni differenziabili (quasi ovunque per ReLU). Calcolando ogni $\\delta_t$ una sola volta dall’uscita all’ingresso, la complessità è lineare nel numero di pesi $O(\\#W)$.',
      sourceRef: 'Note Cap. 11 · Note Esame 08',
      examIds: ['T04']
    },
    u8_bp_out: {
      symbols: [
        { sym: '$k$', desc: 'Indice di un’unità dello strato di uscita' },
        { sym: '$d_k - o_k$', desc: 'Scarto target minus uscita (da loss $E_p = \\frac{1}{2}\\sum(d_k-o_k)^2$)' },
        { sym: '$f\'_k(\\mathrm{net}_k)$', desc: 'Derivata dell’attivazione di uscita ($1$ se lineare in regressione)' }
      ],
      validity: 'È il caso base della retropropagazione: viene calcolato per primo nello strato finale e poi propagato indietro agli strati nascosti.',
      sourceRef: 'Note Cap. 11 · Note Esame 08',
      examIds: ['T04']
    },
    u8_bp_hid: {
      symbols: [
        { sym: '$j$', desc: 'Indice di un’unità nascosta' },
        { sym: '$\\delta_k$', desc: 'Segnali di errore già calcolati nello strato a valle $k$' },
        { sym: '$w_{kj}$', desc: 'Peso uscente da $j$ verso $k$' },
        { sym: '$f\'_j(\\mathrm{net}_j)$', desc: 'Derivata dell’attivazione dell’unità nascosta $j$' }
      ],
      validity: 'Risolve il credit assignment problem. Se $f\'_j \\approx 0$ (saturazione sigmoide o dying ReLU), il segnale $\\delta_j$ si azzera e i pesi a monte non imparano.',
      sourceRef: 'Note Cap. 11 · Note Esame 08',
      examIds: ['T04']
    },
    u8_softmax: {
      symbols: [
        { sym: '$K$', desc: 'Numero totale di classi mutualmente esclusive' },
        { sym: '$\\mathrm{net}_k$', desc: 'Punteggio lineare (logit) della classe $k$' },
        { sym: '$o_k(\\mathbf{x}) \\in (0,1)$', desc: 'Probabilità stimata $p(\\text{classe}=k \\mid \\mathbf{x})$, con $\\sum_k o_k = 1$' }
      ],
      validity: 'Usata in uscita per classificazione multi-classe con target 0/1 (one-hot), abbinata tipicamente alla cross-entropy loss.',
      sourceRef: 'Note Cap. 12 · Note Esame 08',
      examIds: []
    },
    u8_cross_entropy: {
      symbols: [
        { sym: '$d_p \\in \\{0, 1\\}$', desc: 'Target binario del $p$-esimo esempio' },
        { sym: '$\\mathrm{out}(\\mathbf{x}_p) \\in (0, 1)$', desc: 'Probabilità predetta (es. da sigmoide)' }
      ],
      validity: 'Derivata dalla stima di massima verosimiglianza per classificazione binaria. Il segno $-$ davanti rende la loss $\\ge 0$ (poiché $\\log(p) \\le 0$ per $p \\in (0,1)$).',
      sourceRef: 'Note Cap. 12 · Note Esame 08',
      examIds: []
    },

    // =========================================================================
    // UNIT 9 — Addestramento Reti Neurali
    // =========================================================================
    u9_momentum: {
      symbols: [
        { sym: '$\\alpha \\in [0, 1)$', desc: 'Coefficiente di inerzia (momentum, es. $0.5\\text{--}0.9$)' },
        { sym: '$\\Delta\\mathbf{w}_{\\mathrm{old}}$', desc: 'Aggiornamento applicato al passo precedente (NON il peso $\\mathbf{w}$!)' }
      ],
      validity: 'Smorza le oscillazioni trasversali nelle valli strette e accelera sui plateau piatti. Richiede $0 \\le \\alpha \\lt 1$ affinché la serie converga.',
      sourceRef: 'Note Cap. 12 · Note Esame 09',
      examIds: ['T06']
    },
    u9_weight_decay: {
      symbols: [
        { sym: '$\\lambda > 0$', desc: 'Coefficiente di decadimento pesi (equivalente a penalità $L_2$)' },
        { sym: '$(1 - 2\\lambda)\\mathbf{w}$', desc: 'Contrazione moltiplicativa verso zero a ogni iterazione' }
      ],
      validity: 'Deriva dal gradiente negativo di $E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|_2^2$. Controlla la norma dei pesi evitando saturazione delle sigmoidi e overfitting; con segno $+$ i pesi esploderebbero.',
      sourceRef: 'Note Cap. 12 · Note Esame 09',
      examIds: ['T08']
    },
    u9_lr_scale: {
      symbols: [
        { sym: '$\\eta$', desc: 'Learning rate nominale' },
        { sym: '$l$', desc: 'Numero di pattern nel batch (intero $TR$)' }
      ],
      validity: 'In modalità batch il gradiente somma su tutti gli $l$ esempi cresce linearmente con $l$: dividere per $l$ equivale a minimizzare l’errore medio evitando overshooting e divergenza.',
      sourceRef: 'Note Cap. 12 · Note Esame 09',
      examIds: ['T06']
    },
    u9_momentum_gain: {
      symbols: [
        { sym: '$\\alpha \\in [0, 1)$', desc: 'Parametro di momentum' },
        { sym: '$\\frac{1}{1-\\alpha}$', desc: 'Fattore asintotico di accelerazione su gradiente costante' }
      ],
      validity: 'Vale su regioni piatte dove il gradiente mantiene segno costante (es. con $\\alpha = 0.9$ il passo cresce fino a $10\\times$). Se $\\alpha \\ge 1$ la serie diverge.',
      sourceRef: 'Note Cap. 12 · Note Esame 09',
      examIds: ['T06']
    },
    u9_mom_wd: {
      symbols: [
        { sym: '$\\eta\\,\\delta_t o_u$', desc: 'Termine di errore sui dati (scalato da $\\eta$)' },
        { sym: '$-\\lambda\\, w_{tu}$', desc: 'Termine di weight decay (indipendente da $\\eta$)' },
        { sym: '$+\\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}$', desc: 'Termine di inerzia del passo precedente' }
      ],
      validity: 'Forma pratica di Cap. 12: tenere $\\eta$ solo sul termine di errore permette di cambiare il learning rate senza alterare l’intensità della regolarizzazione $\\lambda$.',
      sourceRef: 'Note Cap. 12 · Note Esame 09',
      examIds: ['T06', 'T08']
    },

    // =========================================================================
    // UNIT 10 — SVM, Kernel e SVR
    // =========================================================================
    u10_svm_primal: {
      symbols: [
        { sym: '$\\mathbf{w}, b$', desc: 'Normale e bias dell’iperpiano separatore canonico' },
        { sym: '$d_i \\in \\{-1, +1\\}$', desc: 'Etichetta del pattern $i = 1, \\dots, N$' },
        { sym: '$d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1$', desc: 'Vincoli di separazione con margine canonico $\\ge 1$' }
      ],
      validity: 'Problema di programmazione quadratica convessa (minimo globale unico), ma ha soluzione ammissibile SOLO se i dati sono linearmente separabili; altrimenti serve Soft-Margin.',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['DEMO']
    },
    u10_svm_dual: {
      symbols: [
        { sym: '$\\alpha_i \\ge 0$', desc: 'Moltiplicatori di Lagrange (Support Vector $\\iff \\alpha_i > 0$)' },
        { sym: '$\\mathbf{x}_i^T\\mathbf{x}_j$', desc: 'Prodotti scalari tra coppie di dati (sostituibili con kernel $k(\\mathbf{x}_i, \\mathbf{x}_j)$)' },
        { sym: '$\\sum_i \\alpha_i d_i = 0$', desc: 'Vincolo ottenuto annullando $\\partial J / \\partial b$' }
      ],
      validity: 'La soluzione è sparsa (dipende solo dai Support Vector con $\\alpha_i > 0$) e dipende dai dati SOLO tramite prodotti scalari $\\mathbf{x}_i^T\\mathbf{x}_j$, abilitando il Kernel Trick.',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['T02']
    },
    u10_svm_soft: {
      symbols: [
        { sym: '$\\xi_i \\ge 0$', desc: 'Variabili slack: $0$ corretto fuori/sul margine, $(0,1)$ dentro margine corretto, $>1$ errato' },
        { sym: '$C > 0$', desc: 'Iperparametro di trade-off tra margine ampio ($C$ piccolo) e pochi errori su $TR$ ($C$ grande)' }
      ],
      validity: 'Gestisce dati non linearmente separabili e rumorosi. Nel duale l’unica modifica è il vincolo a scatola $0 \\le \\alpha_i \\le C$. $C$ troppo grande porta a overfitting!',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['T05', 'T06']
    },
    u10_vapnik_margin: {
      symbols: [
        { sym: '$D$', desc: 'Diametro della sfera minima che contiene tutti i dati ($D = 2R_s$)' },
        { sym: '$\\rho = 2/\\|\\mathbf{w}\\|$', desc: 'Margine geometrico dell’iperpiano' },
        { sym: '$m_0$', desc: 'Dimensione dello spazio delle feature (anche $\\infty$ con RBF)' }
      ],
      validity: 'Mostra che massimizzare il margine $\\rho$ controlla la capacità $VC$ indipendentemente da $m_0$ (SRM tipo 2). Non rende però la SVM immune all’overfitting se $C$ o $\\gamma$ sono scelti male.',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['T12']
    },
    u10_kernel_rbf: {
      symbols: [
        { sym: '$\\|\\mathbf{x} - \\mathbf{x}\'\\|^2$', desc: 'Distanza euclidea al quadrato tra due pattern' },
        { sym: '$\\sigma$ (o $\\gamma = 1/(2\\sigma^2)$)', desc: 'Ampiezza della campana gaussiana (iperparametro critico)' }
      ],
      validity: 'Soddisfa il teorema di Mercer (Gram simmetrica PSD) e mappa implicitamente in uno spazio infinito-dimensionale. $\\sigma$ troppo piccolo ($\\gamma$ grande) crea isole attorno a ogni punto $\\implies$ overfitting.',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['T08', 'T06']
    },
    u10_svr: {
      symbols: [
        { sym: '$\\varepsilon > 0$', desc: 'Semi-ampiezza del tubo di insensibilità (errori $\\le \\varepsilon$ hanno loss $0$)' },
        { sym: '$\\xi_i, \\xi\'_i \\ge 0$', desc: 'Due variabili slack per sforamenti sopra ($+\\varepsilon$) e sotto ($-\\varepsilon$)' }
      ],
      validity: 'La loss $\\varepsilon$-insensitive preserva la sparsità della soluzione in regressione: i Support Vector sono solo i punti sul bordo o fuori dal tubo $\\pm\\varepsilon$.',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['T11']
    },
    u10_margin_rho: {
      symbols: [
        { sym: '$\\rho$', desc: 'Distanza geometrica totale tra i due iperpiani canonici $\\pm 1$' },
        { sym: '$\\|\\mathbf{w}\\|$', desc: 'Norma euclidea del vettore normale $\\mathbf{w}$' }
      ],
      validity: 'Ogni lato dista $1/\\|\\mathbf{w}\\|$ dall’iperpiano separatore, quindi il margine totale è $2/\\|\\mathbf{w}\\|$. Massimizzare $\\rho$ equivale a minimizzare $\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}$.',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['DEMO']
    },
    u10_kernel_poly: {
      symbols: [
        { sym: '$\\mathbf{x}^T\\mathbf{x}\'$', desc: 'Prodotto scalare nello spazio di input' },
        { sym: '$p$', desc: 'Grado del polinomio (es. $p = 2$ per monomi quadratici)' },
        { sym: '$c \\ge 0$', desc: 'Termine costante che include i monomi di grado inferiore a $p$' }
      ],
      validity: 'Kernel valido secondo Mercer per $c \\ge 0, p \\in \\mathbb{N}^+$. Calcola il prodotto scalare nello spazio dei monomi senza costruire esplicitamente il vettore $\\Phi(\\mathbf{x})$.',
      sourceRef: 'Note Cap. 13 · Note Esame 10',
      examIds: ['T08']
    },

    // =========================================================================
    // UNIT 11 — CNN, Deep Learning e Reti Randomizzate
    // =========================================================================
    u11_conv1d: {
      symbols: [
        { sym: '$w_1, w_2, w_3$', desc: 'Pesi condivisi (weight sharing) del filtro di ampiezza $3$' },
        { sym: '$x_{t-1}, x_t, x_{t+1}$', desc: 'Campo recettivo locale centrato nella posizione $t$' }
      ],
      validity: 'Riduce drasticamente i parametri rispetto a uno strato denso (dipendono dalla taglia del filtro, non dell’immagine/sequenza) e conferisce equivarianza alle traslazioni.',
      sourceRef: 'Note Cap. 14 · Note Esame 11',
      examIds: ['T11', 'T01']
    },
    u11_vanishing: {
      symbols: [
        { sym: '$M - l$', desc: 'Numero di strati tra lo strato $l$ e l’uscita $M$' },
        { sym: '$\\partial F_i / \\partial \\mathbf{h}_{i-1}$', desc: 'Matrice Jacobiana dello strato $i$-esimo' }
      ],
      validity: 'Il prodotto di molti fattori con norma $\\lt 1$ (es. sigmoide con $f\' \\le 0.25$) fa decadere esponenzialmente il gradiente negli strati iniziali. Mitigazioni: ReLU, skip connections ResNet, BatchNorm, init Xavier/He.',
      sourceRef: 'Note Cap. 15 · Note Esame 11',
      examIds: ['T04']
    },
    u11_relu: {
      symbols: [
        { sym: '$\\max(0, x)$', desc: 'Attivazione lineare a tratti non saturante per $x > 0$' },
        { sym: '$f\'(x) \\in \\{0, 1\\}$', desc: 'Derivata costante $1$ per $x > 0$, nulla per $x \\lt 0$' }
      ],
      validity: 'Mitiga il vanishing gradient sul semiasse positivo, è veloce da calcolare e induce attivazioni sparse. Rischio: Dying ReLU se un neurone rimane bloccato con $\\mathrm{net} \\lt 0$ (gradiente sempre $0$).',
      sourceRef: 'Note Cap. 15 · Note Esame 11',
      examIds: ['T10']
    },
    u11_rvfl: {
      symbols: [
        { sym: '$W$', desc: 'Pesi dello strato nascosto estratti casualmente e FISSI (non addestrati)' },
        { sym: '$H$', desc: 'Matrice delle attivazioni nascoste (riga $p$: $f(W\\mathbf{x}_p)^T$)' },
        { sym: '$\\mathbf{w}^{\\mathrm{out}}$', desc: 'Pesi del readout lineare risolti in forma chiusa Ridge' }
      ],
      validity: 'Training velocissimo e convesso (niente backprop), ma non fa representation learning adattivo e spesso richiede molte unità nascoste in spazi complessi.',
      sourceRef: 'Note Cap. 16 · Note Esame 11',
      examIds: ['T09']
    },
    u11_conv_size: {
      symbols: [
        { sym: '$H$', desc: 'Dimensione spaziale in ingresso' },
        { sym: '$k$', desc: 'Ampiezza del filtro convoluzionale' },
        { sym: '$p$', desc: 'Zero-padding applicato su ENTRAMBI i bordi ($+2p$)' },
        { sym: '$s$', desc: 'Stride (passo di scorrimento del filtro)' }
      ],
      validity: 'Richiede $H + 2p \\ge k$ e $s \\ge 1$. Con $p=0, s=1$ si riduce a $H_{\\mathrm{out}} = H - k + 1$.',
      sourceRef: 'Note Cap. 14 · Note Esame 11',
      examIds: ['T11']
    },

    // =========================================================================
    // UNIT 12 — Non Supervisionato: K-Means e SOM
    // =========================================================================
    u12_vq_error: {
      symbols: [
        { sym: '$\\mathbf{x}_i$', desc: 'Pattern non etichettati ($i = 1, \\dots, l$)' },
        { sym: '$\\mathbf{w}_j$', desc: 'Prototipi / centroidi ($j = 1, \\dots, K$)' },
        { sym: '$\\delta_{\\mathrm{winner}}(i, j)$', desc: '$1$ se $j$ è il prototipo più vicino a $\\mathbf{x}_i$, $0$ altrimenti' }
      ],
      validity: 'Obiettivo non convesso con possibili minimi locali: il risultato dipende dall’inizializzazione dei $K$ centroidi e dalla scelta di $K$.',
      sourceRef: 'Note Cap. 17 · Note Esame 12',
      examIds: ['T05']
    },
    u12_kmeans_online: {
      symbols: [
        { sym: '$i^*$', desc: 'Indice del centroide vincitore (Winner-Takes-All)' },
        { sym: '$\\eta$', desc: 'Tasso di apprendimento (decrescente nel tempo)' },
        { sym: '$\\mathbf{x}_i - \\mathbf{w}_{i^*}$', desc: 'Vettore che sposta il vincitore VERSO il pattern $\\mathbf{x}_i$' }
      ],
      validity: 'Aggiorna SOLO il prototipo vincitore senza vicinato topologico: non crea alcun ordinamento tra gli indici dei centroidi (a differenza della SOM).',
      sourceRef: 'Note Cap. 17 · Note Esame 12',
      examIds: ['T05']
    },
    u12_som_coop: {
      symbols: [
        { sym: '$i^*(\\mathbf{x})$', desc: 'Best Matching Unit (vincitore nello spazio di input)' },
        { sym: '$h_{i, i^*(\\mathbf{x})}(t)$', desc: 'Funzione di vicinato topologico sulla griglia 2D' },
        { sym: '$\\eta(t)$', desc: 'Learning rate decrescente nel tempo' }
      ],
      validity: 'Sia $\\eta(t)$ sia l’ampiezza $\\sigma(t)$ decrescono monotonicamente: prima fase di ordering globale (dispiegamento della griglia), poi fase di fine-tuning locale.',
      sourceRef: 'Note Cap. 17 · Note Esame 12',
      examIds: ['T03', 'T10']
    },
    u12_som_neigh: {
      symbols: [
        { sym: '$\\mathbf{r}_i, \\mathbf{r}_{i^*}$', desc: 'Coordinate dei neuroni SULLA GRIGLIA 2D di uscita (NON nello spazio input!)' },
        { sym: '$\\sigma(t)$', desc: 'Raggio del vicinato decrescente col tempo $t$' }
      ],
      validity: 'Trappola classica d’esame (T10 Q4): usare la distanza sulla griglia $\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|$ è ciò che distingue la SOM dal soft-max K-Means e genera l’ordine topologico (U-Matrix). Per $\\sigma \\to 0$ torna al WTA.',
      sourceRef: 'Note Cap. 17 · Note Esame 12',
      examIds: ['T03', 'T10']
    },
    u12_kmeans_batch: {
      symbols: [
        { sym: '$\\mathrm{cluster}_k$', desc: 'Insieme dei pattern assegnati al $k$-esimo centroide' },
        { sym: '$|\\mathrm{cluster}_k|$', desc: 'Numero di punti nel cluster $k$ (NON tutti gli $l$ dati!)' }
      ],
      validity: 'Passo M dell’algoritmo di Lloyd: ottenuto annullando il gradiente della distorsione rispetto a $\\mathbf{w}_k$. Converge in passi finiti a un minimo locale.',
      sourceRef: 'Note Cap. 17 · Note Esame 12',
      examIds: ['T05']
    },
    u12_som_bmu: {
      symbols: [
        { sym: '$i^*(\\mathbf{x})$', desc: 'Indice del neurone vincitore (BMU)' },
        { sym: '$\\|\\mathbf{x} - \\mathbf{w}_i\\|$', desc: 'Distanza nello spazio di INPUT tra pattern e prototipo' }
      ],
      validity: 'Fase competitiva della SOM: avviene nello spazio dei dati di INPUT ($\\mathbf{x}, \\mathbf{w}_i$), mentre la fase cooperativa usa le posizioni sulla GRIGLIA ($\\mathbf{r}_i$).',
      sourceRef: 'Note Cap. 17 · Note Esame 12',
      examIds: ['T03']
    },

    // =========================================================================
    // UNIT 13 — RNN, ESN e Grafi (GNN)
    // =========================================================================
    u13_rnn_state: {
      symbols: [
        { sym: '$\\mathbf{x}(t)$', desc: 'Stato nascosto ricorrente al tempo $t$ ($\\mathbf{x}(0) = \\mathbf{0}$)' },
        { sym: '$\\mathbf{l}(t)$', desc: 'Vettore di ingresso al tempo $t$' },
        { sym: '$W, \\hat{W}, \\boldsymbol{\\theta}$', desc: 'Pesi ingresso-stato, matrice ricorrente condivisa nel tempo e bias' }
      ],
      validity: 'Si basa su causalità (usa $\\mathbf{x}(t-1)$, mai il futuro), stazionarietà (pesi condivisi) e adattività. Con BPTT (unfolding di $T$ passi) soffre di vanishing/exploding gradient su dipendenze lunghe.',
      sourceRef: 'Note Cap. 18 · Note Esame 13',
      examIds: ['T10']
    },
    u13_esn_esp: {
      symbols: [
        { sym: '$W_{\\mathrm{in}}, \\hat{W}$', desc: 'Pesi del reservoir ricorrente casuali e FISSI' },
        { sym: '$\\rho(\\hat{W})$', desc: 'Raggio spettrale (massimo modulo degli autovalori di $\\hat{W}$)' },
        { sym: '$W_{\\mathrm{out}}$', desc: 'Unico strato addestrato (readout lineare chiuso Ridge)' }
      ],
      validity: 'Condizione pratica per la Echo State Property (ESP): $\\rho(\\hat{W}) \\lt 1$ garantisce dinamica contrattiva affinché l’influenza dello stato iniziale $\\mathbf{x}(0)$ decada nel tempo.',
      sourceRef: 'Note Cap. 18 · Note Esame 13',
      examIds: ['T07']
    },
    u13_dgn_mp: {
      symbols: [
        { sym: '$\\mathbf{h}_v^{(l)}$', desc: 'Embedding del nodo $v$ al livello $l$ (contesto $l$-hop)' },
        { sym: '$\\mathbf{L}_v$', desc: 'Feature/etichetta iniziale del nodo $v$' },
        { sym: '$\\mathcal{N}(v)$', desc: 'Insieme dei vicini adiacenti a $v$ nel grafo' },
        { sym: '$\\mathrm{AGG}_{W^{(l)}}$', desc: 'Funzione di aggregazione invariante alle permutazioni (es. somma, media)' }
      ],
      validity: 'Supera i limiti dell’MLP sui grafi (taglia variabile, $|V|!$ permutazioni, topologia). Troppi strati $L$ causano over-smoothing (stati indistinguibili) e over-squashing.',
      sourceRef: 'Note Cap. 19 · Note Esame 13',
      examIds: ['T11', 'T08']
    },
    u13_oversquashing: {
      symbols: [
        { sym: '$\\partial \\mathbf{h}_v^{(L)} / \\partial \\mathbf{x}_u$', desc: 'Sensibilità dello stato del nodo $v$ al livello $L$ rispetto al nodo lontano $u$' },
        { sym: '$(A^L)_{u,v}$', desc: 'Numero di cammini di lunghezza $L$ tra $u$ e $v$ (potenza matrice di adiacenza)' },
        { sym: '$\\prod_{l=1}^L \\|W^{(l)}\\|$', desc: 'Prodotto delle norme dei pesi lungo gli $L$ strati' }
      ],
      validity: 'Formalizza il collo di bottiglia dell’over-squashing: un vicinato $L$-hop che cresce esponenzialmente deve essere compresso in un vettore $\\mathbf{h}_v^{(L)}$ di dimensione fissa.',
      sourceRef: 'Note Cap. 19 · Note Esame 13',
      examIds: ['T11']
    },
    u13_gcn_matrix: {
      symbols: [
        { sym: '$\\hat{A}$', desc: 'Matrice di adiacenza normalizzata con auto-archi (include il nodo stesso)' },
        { sym: '$H^{(l-1)}$', desc: 'Matrice degli stati di tutti i nodi al livello precedente' },
        { sym: '$W^{(l)}$', desc: 'Matrice dei pesi condivisi dello strato $l$' }
      ],
      validity: 'Approccio DGN a strati (layered, es. NN4G/GCN): $l$ strati con pesi distinti $W^{(l)}$ aggregano vicinati a $l$ salti, senza richiedere la contrattività al punto fisso delle GNN ricorsive.',
      sourceRef: 'Note Cap. 19 · Note Esame 13',
      examIds: ['T11']
    }
  };

  // Merge anatomy into every formula in window.DUO_UNITS
  (window.DUO_UNITS || []).forEach(u => {
    (u.formulas || []).forEach(f => {
      if (ANATOMY[f.id]) {
        f.anatomy = ANATOMY[f.id];
      }
    });
  });

  window.DUO_ANATOMY = ANATOMY;
})();
