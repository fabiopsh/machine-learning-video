// DuoML — All 12 Exam Simulations (T01–T12) + Official Demo (Prof. Micheli, 654AA)
// Each exam has 4 blocks (Q1–Q2 Part 1 Base, Q3–Q4 Part 2 Approfondimento), interactive micro-steps,
// full written model solution, and exam checklist.
window.DUO_EXAMS = [
  {
    id: 'DEMO',
    code: 'DEMO UFFICIALE',
    title: 'Simulazione Demo del Docente',
    topics: ['Sigmoide Logistica', 'SVM Primale Hard-Margin', 'Proprietà Simple RNN', 'Deep vs Shallow'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 3 · Reti Neurali I',
        prompt: 'Scrivi equazione, derivata, forma del grafico e regola di apprendimento (Delta rule) della sigmoide logistica per 1 unità neurale.',
        steps: [
          { fromFormula: 'u7_logistic', kind: 'cloze' },
          {
            type: 'mcq',
            prompt: 'Qual è la Delta rule on-line per 1 unità con sigmoide logistica (loss $E_p = \\frac{1}{2}(d_p - o_p)^2$)?',
            options: [
              '$\\Delta w_j = \\eta\\,(d_p - o_p)\\,o_p(1 - o_p)\\,x_{p,j}$',
              '$\\Delta w_j = \\eta\\,(d_p - o_p)\\,(1 - o_p^2)\\,x_{p,j}$',
              '$\\Delta w_j = \\frac{1}{2}\\eta\\,(d_p - o_p)\\,x_{p,j}$',
              '$\\Delta w_j = -\\eta\\,o_p(1 - o_p)\\,x_{p,j}$'
            ],
            correctIndex: 0,
            explanation: 'Con $f\'_\\sigma(\\mathrm{net}) = o(1-o)$ e chain rule su $E_p = \\frac{1}{2}(d_p-o_p)^2$, si ottiene $\\Delta w_j = \\eta(d_p-o_p)o_p(1-o_p)x_{p,j}$.'
          }
        ],
        writtenSolution: `
          <p><strong>1) Equazione e derivata:</strong> $$o = f_\\sigma(\\mathrm{net}) = \\frac{1}{1+e^{-\\mathrm{net}}}, \\quad f\'_\\sigma(\\mathrm{net}) = o(1-o)$$</p>
          <p><strong>2) Grafico:</strong> curva a S in $(0,1)$, passa per $(0, 0.5)$ con pendenza massima $0.25$; asintoti $0$ ($-\\infty$) e $1$ ($+\\infty$).</p>
          <p><strong>3) Regola di apprendimento:</strong> $$\\Delta w_j = \\eta(d_p - o_p)\\,o_p(1-o_p)\\,x_{p,j}$$</p>`,
        checklist: ['Equazione logistica e derivata $o(1-o)$', 'Grafico in $(0,1)$ con passaggio per $(0,0.5)$', 'Delta rule sviluppata con chain rule']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 7 · SVM Hard-Margin',
        prompt: 'Scrivi il problema primale della SVM Hard-Margin in forma matematica, spiegando il legame tra norma dei pesi e margine.',
        steps: [
          { fromFormula: 'u10_svm_primal', kind: 'build' },
          {
            type: 'mcq',
            prompt: 'Quanto vale il margine geometrico $\\rho$ per gli iperpiani canonici ($d_i(\\mathbf{w}^T\\mathbf{x}_i+b)\\ge 1$)?',
            options: ['$\\rho = \\frac{2}{\\|\\mathbf{w}\\|}$', '$\\rho = \\frac{1}{2}\\|\\mathbf{w}\\|^2$', '$\\rho = \\|\\mathbf{w}\\|$', '$\\rho = \\frac{\\|\\mathbf{w}\\|}{2}$'],
            correctIndex: 0,
            explanation: 'Ogni Support Vector dista $1/\\|\\mathbf{w}\\|$ dall’iperpiano, quindi il margine totale è $\\rho = 2/\\|\\mathbf{w}\\|$.'
          }
        ],
        writtenSolution: `
          <p><strong>Problema Primale Hard-Margin:</strong> $$\\min_{\\mathbf{w}, b}\\;\\frac{1}{2}\\mathbf{w}^T\\mathbf{w} \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 \\;\\forall i=1,\\dots,N$$</p>
          <p>Margine $\\rho = 2/\\|\\mathbf{w}\\|$: massimizzare $\\rho \\iff$ minimizzare $\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}$ (QP convesso con ottimo globale unico).</p>`,
        checklist: ['Funzione obiettivo $\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w}$', 'Vincoli canonici $d_i(\\mathbf{w}^T\\mathbf{x}_i+b)\\ge 1$', 'Legame $\\rho = 2/\\|\\mathbf{w}\\|$']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 13 · Simple RNN',
        prompt: 'Elenca per punti le proprietà fondamentali della Simple RNN (assunzioni, stato/memoria, potere espressivo e limite).',
        steps: [
          {
            type: 'mcq',
            prompt: 'Quali sono le tre assunzioni fondanti del modello Simple RNN (Elman)?',
            options: [
              'Causalità, stazionarietà (stessi pesi a ogni $t$) e adattività (pesi appresi dai dati).',
              'Convessità, sparsità $L_1$ e invarianza alle traslazioni.',
              'Indipendenza i.i.d. nel tempo, finestra fissa e pesi casuali fissi.',
              'Contrattività $\\rho\\lt 1$, pooling locale e margini canonici.'
            ],
            correctIndex: 0,
            explanation: 'Causalità (no futuro), stazionarietà (pesi condivisi $W, \\hat{W}$ per lunghezza arbitraria) e adattività.'
          },
          {
            type: 'mcq',
            prompt: 'Quale affermazione sul potere espressivo e il limite principale della Simple RNN è corretta?',
            options: [
              'È approssimatore universale di sistemi dinamici e Turing-equivalente, ma soffre sulle dipendenze a lungo termine (vanishing/exploding BPTT).',
              'Può solo elaborare sequenze di lunghezza fissa $T \\le 10$.',
              'Non è in grado di contare gli "1" in una sequenza binaria.',
              'Non usa backpropagation per l’addestramento.'
            ],
            correctIndex: 0,
            explanation: 'Grazie allo stato interno continuo $\\mathbf{x}(t)$ è Turing-equivalente, ma con BPTT i gradienti svaniscono/esplodono su sequenze lunghe.'
          }
        ],
        writtenSolution: `
          <ul>
            <li><strong>Stato interno e memoria adattiva:</strong> $\\mathbf{x}(t)$ riassume storie di lunghezza arbitraria.</li>
            <li><strong>3 assunzioni:</strong> causalità ($t\\le t_0$), stazionarietà (stessi pesi $W,\\hat{W}$), adattività.</li>
            <li><strong>Espressività:</strong> approssimatore universale di sistemi dinamici e <strong>Turing-equivalente</strong>.</li>
            <li><strong>Limite:</strong> difficoltà sulle dipendenze a lungo termine in BPTT (vanishing/exploding).</li>
          </ul>`,
        checklist: ['Causalità, stazionarietà, adattività', 'Stato interno continuo e sequenze di lunghezza arbitraria', 'Turing-equivalenza e limite su dipendenze a lungo termine']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 10 · Deep Learning',
        prompt: 'Vero o Falso: le reti profonde (deep) sono strettamente più espressive degli MLP shallow a 1 strato nascosto? Motiva.',
        steps: [
          { fromTrap: { unitId: 11, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Per il Teorema di Approssimazione Universale, un solo strato nascosto basta ad approssimare ogni funzione continua su compatti.</p>
          <p>Il vantaggio del deep è l’<strong>efficienza rappresentativa (compattezza)</strong>: funzioni composizionali (es. parità su $n$ bit) richiedono numero <strong>esponenziale</strong> di unità shallow ($2^{n-1}+1$) contro numero <strong>polinomiale/lineare</strong> deep ($3(n-1)$).</p>`,
        checklist: ['Risposta esplicita FALSO', 'Richiamo all’UAT (stessa espressività teorica)', 'Efficienza esponenziale vs polinomiale (esempio parità $n$ bit)']
      }
    ]
  },

  {
    id: 'T01',
    code: 'SIMULAZIONE #01',
    title: 'Equazioni Normali, Hold-out, CNN, VC-Dim',
    topics: ['Normal Eq.', 'Hold-out TR/VL/TS', 'Proprietà CNN', 'VC-Dim vs Parametri'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 2 · Modelli Lineari',
        prompt: '1) Equazione regressione lineare multivariata e loss $E(\\mathbf{w})$ per $l$ esempi. 2) Soluzione chiusa (equazioni normali). 3) Quando fallisce e rimedi.',
        steps: [
          { fromFormula: 'u2_normal_eq', kind: 'build' },
          { fromTrap: { unitId: 2, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p>$$h_{\\mathbf{w}}(\\mathbf{x}) = \\mathbf{w}^T\\mathbf{x} = w_0 + \\sum_{j=1}^n w_j x_j, \\quad E(\\mathbf{w}) = \\|\\mathbf{d} - X\\mathbf{w}\\|^2$$</p>
          <p><strong>Equazioni normali:</strong> $$\\mathbf{w} = (X^T X)^{-1} X^T \\mathbf{d} = X^+ \\mathbf{d}$$</p>
          <p><strong>Fallisce se:</strong> feature collineari, $l < n+1$ ($X^T X$ singolare/mal condizionata), o $n$ grande ($O(n^3)$). <strong>Rimedi:</strong> SVD, Ridge ($+\\lambda I$), Gradient Descent.</p>`,
        checklist: ['Modello lineare + bias $w_0$ e loss SSE', 'Equazioni normali $(X^T X)^{-1} X^T \\mathbf{d}$', 'Casi di fallimento e rimedi (SVD, Ridge, GD)']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 5 · Validazione',
        prompt: '1) Differenza tra Model Selection e Model Assessment. 2) Schema Hold-out combinato (TR / VL / TS) con ruolo di ogni insieme.',
        steps: [
          { fromFormula: 'u6_selection', kind: 'cloze' },
          { fromFormula: 'u6_holdout_split', kind: 'bug' }
        ],
        writtenSolution: `
          <ul>
            <li><strong>Model Selection:</strong> sceglie modello/iperparametri migliori $m^*$ usando $VL$.</li>
            <li><strong>Model Assessment:</strong> stima imparzialmente il rischio di generalizzazione $R(h)$ su $TS$ (mai toccato prima).</li>
            <li><strong>Hold-out $D = TR \\cup VL \\cup TS$ (disgiunti):</strong> addestra su $TR$, scegli $m^*$ su $VL$, (opzionale riaddestra su $TR\\cup VL$), valuta <strong>una sola volta</strong> su $TS$.</li>
          </ul>`,
        checklist: ['Distinzione netta Selection vs Assessment', '3 insiemi disgiunti $TR, VL, TS$', 'Divieto assoluto di usare $TS$ in selezione']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 9 · CNN',
        prompt: 'Elenca per punti le proprietà architetturali di una CNN evidenziando perché riducono drasticamente i parametri rispetto a un MLP.',
        steps: [
          {
            type: 'mcq',
            prompt: 'Da cosa dipende il numero di pesi di una feature map convoluzionale rispetto a un MLP denso?',
            options: [
              'Solo dalla dimensione del filtro (es. $3\\times 3 + 1 = 10$), NON dalla risoluzione dell’immagine (grazie a campi recettivi locali + weight sharing).',
              'Dal prodotto tra numero di pixel dell’immagine e numero di unità nascoste.',
              'Solo dalla dimensione dello strato di pooling.',
              'Dal numero di esempi del training set $l$.'
            ],
            correctIndex: 0,
            explanation: 'Local receptive fields + weight sharing rendono il conteggio pesi indipendente dalla risoluzione spaziale.'
          },
          {
            type: 'mcq',
            prompt: 'Quale coppia associa correttamente operazione CNN e proprietà geometrica?',
            options: [
              'Convoluzione $\\to$ equivarianza alle traslazioni; Pooling $\\to$ invarianza locale alle traslazioni e subsampling.',
              'Convoluzione $\\to$ invarianza globale alle rotazioni; Pooling $\\to$ aumento dei pesi addestrabili.',
              'Convoluzione $\\to$ connettività densa; Pooling $\\to$ weight sharing.',
              'Entrambe distruggono la gerarchia delle feature.'
            ],
            correctIndex: 0,
            explanation: 'La convoluzione è equivariante alle traslazioni; il pooling (senza pesi) introduce invarianza locale e riduce la risoluzione.'
          }
        ],
        writtenSolution: `
          <ul>
            <li><strong>Campi recettivi locali</strong> (sparse connectivity) + <strong>Weight sharing</strong> (stesso filtro scorre ovunque).</li>
            <li><strong>Riduzione parametri:</strong> dipendono dal filtro ($k\\times k + 1$), non dai pixel dell’immagine.</li>
            <li><strong>Equivarianza</strong> alle traslazioni (conv), <strong>invarianza locale</strong> e subsampling (pooling), <strong>gerarchia</strong> di feature (bordi $\\to$ oggetti).</li>
          </ul>`,
        checklist: ['Local receptive fields + weight sharing', 'Parametri indipendenti dalla risoluzione', 'Equivarianza, pooling (invarianza locale) e gerarchia']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 6 · SLT & VC-Dim',
        prompt: 'Vero o Falso: la VC-dimension di uno spazio delle ipotesi coincide sempre con il numero di parametri liberi? Motiva con un esempio.',
        steps: [
          { fromTrap: { unitId: 4, trapIndex: 0 } },
          { fromFormula: 'u4_sin_counterexample', kind: 'cloze' }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> La VC-dim misura la capacità di shattering, non il conteggio dei pesi.</p>
          <p><strong>Controesempio:</strong> $h_\\alpha(x) = \\mathrm{sign}(\\sin(\\alpha x))$ ha <strong>1 solo parametro</strong> ma $\\mathrm{VC} = \\infty$. Caso opposto: SVM con margine ampio in dimensione $m_0$ altissima/infinita ha VC controllata da $D^2/\\rho^2 + 1$.</p>`,
        checklist: ['Risposta esplicita FALSO', 'Controesempio $h_\\alpha(x)=\\mathrm{sign}(\\sin(\\alpha x))$', 'Caso opposto (SVM margine grande)']
      }
    ]
  },

  {
    id: 'T02',
    code: 'SIMULAZIONE #02',
    title: 'Tanh & Delta Rule, ERM, SVM Duale, Unbiased Learner',
    topics: ['Tanh & Delta Rule', 'R(h) vs Remp', 'SVM Duale', 'Unbiased Learner'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 3 · Reti Neurali I',
        prompt: '1) Equazione e derivata di $\\tanh(\\mathrm{net})$. 2) Grafico. 3) Sviluppa la Delta rule per 1 unità neurale $\\tanh$.',
        steps: [
          { fromFormula: 'u7_tanh', kind: 'cloze' },
          { fromFormula: 'u7_delta_tanh', kind: 'build' }
        ],
        writtenSolution: `
          <p>$$o = \\tanh(\\mathrm{net}) = \\frac{e^{\\mathrm{net}}-e^{-\\mathrm{net}}}{e^{\\mathrm{net}}+e^{-\\mathrm{net}}}, \\quad f\'(\\mathrm{net}) = 1 - o^2$$</p>
          <p><strong>Grafico:</strong> dispari, passa per $(0,0)$ con pendenza $1$, asintoti $\\pm 1$.</p>
          <p><strong>Delta rule:</strong> $$\\Delta w_j = \\eta(d_p - o_p)(1 - o_p^2)\\,x_{p,j}$$</p>`,
        checklist: ['Equazione $\\tanh$ e derivata $1-o^2$', 'Grafico in $(-1,+1)$ passante per $(0,0)$', 'Chain rule completa con $(1-o_p^2)$']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 6 · SLT',
        prompt: '1) Equazioni matematiche di Expected Risk $R(h)$ ed Empirical Risk $R_{\\mathrm{emp}}(h)$. 2) Perché minimizzare solo $R_{\\mathrm{emp}}$ (ERM) non garantisce generalizzazione.',
        steps: [
          { fromFormula: 'u4_expected_risk', kind: 'build' },
          { fromFormula: 'u4_emp_risk', kind: 'cloze' }
        ],
        writtenSolution: `
          <p>$$R(h) = \\int L(d, h(\\mathbf{x}))\\,dP(\\mathbf{x},d), \\qquad R_{\\mathrm{emp}}(h) = \\frac{1}{l}\\sum_{p=1}^l L(d_p, h(\\mathbf{x}_p))$$</p>
          <p>Con spazio $H$ ad alta capacità ($VC$) rispetto a $l$, l’ERM memorizza dati e rumore ($R_{\\mathrm{emp}}\\approx 0$, overfitting) con $R(h)$ alto: occorre controllare anche la capacità (SRM).</p>`,
        checklist: ['Integrale su $dP(\\mathbf{x},d)$ per $R(h)$', 'Media su $l$ esempi per $R_{\\mathrm{emp}}(h)$', 'Spiegazione overfitting ERM con $VC$ alta']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 7 · SVM',
        prompt: '1) Problema duale SVM hard-margin in forma matematica. 2) Definisci i Support Vector tramite $\\alpha_i$ e scrivi la funzione di decisione.',
        steps: [
          { fromFormula: 'u10_svm_dual', kind: 'cloze' },
          {
            type: 'mcq',
            prompt: 'Quale condizione KKT caratterizza i Support Vector e qual è la funzione di decisione risultante?',
            options: [
              'SV $\\iff \\alpha_i > 0$ (sul margine $d_i(\\mathbf{w}^T\\mathbf{x}_i+b)=1$); $h(\\mathbf{x}) = \\mathrm{sign}(\\sum_i \\alpha_{o,i} d_i \\mathbf{x}_i^T \\mathbf{x} + b_o)$.',
              'SV $\\iff \\alpha_i = 0$; $h(\\mathbf{x}) = \\mathrm{sign}(\\sum_i d_i \\mathbf{x}_i^T \\mathbf{x})$.',
              'SV $\\iff \\alpha_i < 0$; tutti gli $N$ esempi sono sempre Support Vector.',
              'I Support Vector sono i punti più lontani dall’iperpiano separatore.'
            ],
            correctIndex: 0,
            explanation: 'Per complementarità KKT $\\alpha_i[d_i(\\mathbf{w}^T\\mathbf{x}_i+b)-1]=0$: solo i punti sul margine hanno $\\alpha_i>0$ e determinano $\\mathbf{w}_o$.'
          }
        ],
        writtenSolution: `
          <p>$$\\max_{\\boldsymbol{\\alpha}} Q(\\boldsymbol{\\alpha}) = \\sum_{i=1}^N \\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j \\quad \\text{s.t. } \\sum_i \\alpha_i d_i = 0,\\; \\alpha_i\\ge 0$$</p>
          <p><strong>SV:</strong> pattern con $\\alpha_i>0$ sul margine. <strong>Decisione:</strong> $h(\\mathbf{x})=\\mathrm{sign}(\\sum_i \\alpha_{o,i} d_i \\mathbf{x}_i^T\\mathbf{x} + b_o)$.</p>`,
        checklist: ['Obiettivo duale con segno $-$ e $\\mathbf{x}_i^T\\mathbf{x}_j$', 'Vincoli $\\sum \\alpha_i d_i = 0$ e $\\alpha_i \\ge 0$', 'SV ($\\alpha_i > 0$) + funzione di decisione']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 1 · Bias Induttivo',
        prompt: 'Vero o Falso: un unbiased learner è il learner migliore perché non fa assunzioni a priori? Motiva.',
        steps: [
          { fromTrap: { unitId: 1, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> L’apprendimento da dati finiti è mal posto ($2^{2^n-l}$ ipotesi booleane consistenti). Su ogni $\\mathbf{x}\\notin TR$ metà del version space vota $+1$ e metà $-1$: impossibile generalizzare senza bias induttivo (language o search bias).</p>`,
        checklist: ['Risposta esplicita FALSO', 'Parità perfetta del voto nel version space su $\\mathbf{x}\\notin TR$', 'Necessità di bias induttivo (restriction / preference)']
      }
    ]
  },

  {
    id: 'T03',
    code: 'SIMULAZIONE #03',
    title: 'Ridge L2, Bias–Varianza, SOM, Init a Zero',
    topics: ['Ridge L2', 'Bias–Varianza', 'SOM Equazioni', 'Init a Zero'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 2 · Regolarizzazione',
        prompt: '1) Funzione obiettivo Ridge ($L_2$). 2) Soluzione chiusa e regola iterativa Weight Decay. 3) Ruolo di $\\lambda$.',
        steps: [
          { fromFormula: 'u2_ridge_loss', kind: 'build' },
          { fromFormula: 'u2_ridge_closed', kind: 'cloze' }
        ],
        writtenSolution: `
          <p>$$E_{\\mathrm{reg}}(\\mathbf{w}) = \\|\\mathbf{d}-X\\mathbf{w}\\|^2 + \\lambda\\|\\mathbf{w}\\|_2^2, \\quad \\mathbf{w} = (X^T X + \\lambda I)^{-1} X^T \\mathbf{d}$$</p>
          <p><strong>Weight Decay:</strong> $\\mathbf{w}_{\\mathrm{new}} = (1 - 2\\lambda_{\\mathrm{wd}})\\mathbf{w} + \\eta\\Delta\\mathbf{w}_{\\mathrm{data}}$. <strong>Ruolo $\\lambda$:</strong> bilancia fit/complessità e rende $X^T X + \\lambda I$ strettamente definita positiva (sempre invertibile).</p>`,
        checklist: ['Loss Ridge $+\\lambda\\|\\mathbf{w}\\|^2$', 'Forma chiusa + Weight Decay $-2\\lambda\\mathbf{w}$', 'Ruolo $\\lambda$: compromesso bias/var + invertibilità']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 8 · Bias–Varianza',
        prompt: '1) Formula della decomposizione Bias–Varianza. 2) Definisci i 3 termini. 3) Grafico vs complessità.',
        steps: [
          { fromFormula: 'u5_bv_decomp', kind: 'cloze' },
          { fromFormula: 'u5_var_term', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$$\\mathbb{E}_P[(y - h(\\mathbf{x}))^2] = \\underbrace{\\mathbb{E}_P[(h(\\mathbf{x})-\\bar{h}(\\mathbf{x}))^2]}_{\\text{Varianza}} + \\underbrace{(\\bar{h}(\\mathbf{x})-f(\\mathbf{x}))^2}_{\\text{Bias}^2} + \\underbrace{\\sigma^2}_{\\text{Rumore}}$$</p>
          <p><strong>Grafico vs complessità:</strong> $\\mathrm{Bias}^2$ decrescente, Varianza crescente, Errore totale a U sopra la soglia orizzontale $\\sigma^2$.</p>`,
        checklist: ['Formula esatta con $\\bar{h}(\\mathbf{x})=\\mathbb{E}_D[h(\\mathbf{x})]$', 'Significato di Bias², Varianza e $\\sigma^2$', 'Grafico a U sopra $\\sigma^2$']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 12 · SOM',
        prompt: '1) Equazioni competitiva e cooperativa di una SOM. 2) Ruolo di $h_{i,i^*}(t)$ ed evoluzione nel tempo di $\\eta(t)$ e $\\sigma(t)$.',
        steps: [
          { fromFormula: 'u12_som_coop', kind: 'cloze' },
          { fromFormula: 'u12_som_neigh', kind: 'cloze' }
        ],
        writtenSolution: `
          <p><strong>Competitiva:</strong> $i^*(\\mathbf{x})=\\arg\\min_i\\|\\mathbf{x}-\\mathbf{w}_i\\|$. <strong>Cooperativa:</strong> $$\\mathbf{w}_i(t+1)=\\mathbf{w}_i(t)+\\eta(t)h_{i,i^*}(t)[\\mathbf{x}-\\mathbf{w}_i(t)], \\quad h_{i,i^*}(t)=\\exp\\!\\left(-\\frac{\\|\\mathbf{r}_i-\\mathbf{r}_{i^*}\\|^2}{2\\sigma^2(t)}\\right)$$</p>
          <p>$h_{i,i^*}$ opera sulla <strong>griglia 2D</strong> creando ordine topologico; $\\eta(t),\\sigma(t)$ decrescono (ordering globale $\\to$ fine-tuning).</p>`,
        checklist: ['BMU $i^*(\\mathbf{x})$ e aggiornamento cooperativo', 'Gaussiana su coordinate griglia $\\mathbf{r}_i$', 'Decrescita di $\\eta(t)$ e $\\sigma(t)$']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 4 · Addestramento NN',
        prompt: 'Vero o Falso: inizializzare tutti i pesi di un MLP a zero è un buon punto di partenza neutro? Motiva.',
        steps: [
          { fromTrap: { unitId: 9, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Con pesi a zero tutte le unità nascoste calcolano lo stesso output e ricevono lo stesso $\\delta_j$: la <strong>simmetria non si rompe mai</strong> (e i gradienti possono annullarsi). Servono pesi <strong>casuali</strong> (symmetry breaking) e <strong>piccoli</strong> (evitare saturazione).</p>`,
        checklist: ['Risposta esplicita FALSO', 'Symmetry breaking (unità identiche)', 'Pratica corretta: casuali e piccoli']
      }
    ]
  },

  {
    id: 'T04',
    code: 'SIMULAZIONE #04',
    title: 'Backpropagation, Overfitting, Vanishing, K-Fold Pitfalls',
    topics: ['Backprop Derivation', 'Overfitting M vs l', 'Vanishing Gradient', 'K-Fold Pitfalls'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 3 · Backpropagation',
        prompt: 'Deriva tramite regola della catena le equazioni di Backpropagation per $\\Delta_p w_{tu}$ per: 1) unità di uscita ($t=k$); 2) unità nascosta ($t=j$).',
        steps: [
          { fromFormula: 'u8_bp_out', kind: 'build' },
          { fromFormula: 'u8_bp_hid', kind: 'build' }
        ],
        writtenSolution: `
          <p>$$\\Delta_p w_{tu} = -\\frac{\\partial E_p}{\\partial w_{tu}} = \\delta_t o_u, \\quad \\delta_t = -\\frac{\\partial E_p}{\\partial \\mathrm{net}_t}$$</p>
          <p><strong>Uscita ($t=k$):</strong> $\\delta_k = (d_k - o_k) f\'_k(\\mathrm{net}_k)$, $\\Delta_p w_{kj}=\\delta_k o_j$.</p>
          <p><strong>Nascosta ($t=j$):</strong> $\\delta_j = f\'_j(\\mathrm{net}_j)\\sum_k \\delta_k w_{kj}$, $\\Delta_p w_{ji}=\\delta_j o_i$.</p>`,
        checklist: ['Regola generale $\\Delta_p w_{tu}=\\delta_t o_u$', 'Uscita $\\delta_k = (d_k-o_k)f\'_k$', 'Nascosta $\\delta_j = f\'_j\\sum_k \\delta_k w_{kj}$']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 1 · Overfitting',
        prompt: 'Fitting polinomiale di grado $M$ su $l$ dati: 1) Grafico errore TR e TS vs $M$. 2) Spiega underfitting, overfitting ed effetto di $l$.',
        steps: [
          { fromTrap: { unitId: 1, trapIndex: 3 } },
          {
            type: 'mcq',
            prompt: 'Nel fitting polinomiale su $l$ punti, quando l’errore di training raggiunge esattamente $0$?',
            options: [
              'Per $M \\ge l - 1$ (interpolazione esatta di tutti gli $l$ punti con pesi enormi oscillanti).',
              'Per $M = 0$ (polinomio costante).',
              'Solo quando $l \\to \\infty$.',
              'Mai: l’errore di training non può mai essere 0.'
            ],
            correctIndex: 0,
            explanation: 'Con $M+1 \\ge l$ parametri liberi il polinomio interpola perfettamente i $l$ punti (incluso il rumore!), facendo esplodere l’errore di test.'
          }
        ],
        writtenSolution: `
          <p><strong>Grafico vs $M$:</strong> TR decresce fino a $0$ per $M\\ge l-1$; TS fa una curva a U (alto per $M$ piccolo, minimo intermedio, esplode per $M$ grande).</p>
          <p><strong>Underfitting</strong> ($M$ basso): entrambi alti. <strong>Overfitting</strong> ($M$ alto): TR $\\approx 0$, TS esplode. <strong>Aumentare $l$:</strong> vincola il polinomio e riduce drasticamente l’overfitting.</p>`,
        checklist: ['Grafico TR decrescente e TS a U', 'Definizione underfitting e overfitting', 'Effetto dell’aumento di $l$']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 10 · Deep Learning',
        prompt: '1) Causa matematica del vanishing gradient (chain rule). 2) Elenco per punti delle tecniche di mitigazione.',
        steps: [
          { fromFormula: 'u11_vanishing', kind: 'bug' },
          { fromFormula: 'u11_vanishing', kind: 'cloze' }
        ],
        writtenSolution: `
          <p><strong>Causa:</strong> $\\frac{\\partial F}{\\partial w_l} = \\prod_{i=l+1}^M \\frac{\\partial F_i}{\\partial \\mathbf{h}_{i-1}}\\cdot\\frac{\\partial F_l}{\\partial w_l}$. Con sigmoidi ($f\'\\le 0.25$) il prodotto di molti fattori $\\lt 1$ decade esponenzialmente con la profondità.</p>
          <p><strong>Mitigazioni:</strong> ReLU ($f\'=1$ per $x>0$), ResNet skip connections ($\\mathbf{h}_l = \\mathbf{h}_{l-1}+\\mathcal{F}$), Batch Normalization, init Xavier/He (e Gradient Clipping per exploding).</p>`,
        checklist: ['Prodotto di Jacobiani (chain rule) e $f\'\\le 0.25$', 'Decadimento esponenziale negli strati iniziali', 'Almeno 3 mitigazioni (ReLU, ResNet, BatchNorm, Xavier/He)']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 5 · Validazione Pitfalls',
        prompt: 'Vero o Falso: la K-Fold CV impedisce l’overfitting della validazione e fornisce una stima imparziale del rischio? Motiva.',
        steps: [
          { fromTrap: { unitId: 6, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Scegliere il minimo errore di CV tra molti modelli sugli stessi fold induce <strong>selection bias</strong> (overfitting del punteggio CV) e una stima <strong>ottimisticamente distorta</strong>. Serve un $TS$ separato o la <strong>Double (Nested) K-Fold CV</strong>.</p>`,
        checklist: ['Risposta esplicita FALSO', 'Selection bias / overfitting della CV', 'Necessità di $TS$ separato o Double CV']
      }
    ]
  },

  {
    id: 'T05',
    code: 'SIMULAZIONE #05',
    title: 'Iperpiano, VQ & K-Means, Soft-Margin SVM, Strati Lineari',
    topics: ['Iperpiano & Distanza', 'VQ & K-Means', 'Soft-Margin SVM', 'Strati Lineari'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 2 · Classificazione Lineare',
        prompt: '1) Disegna l’iperpiano $\\mathbf{w}^T\\mathbf{x}+w_0=0$ in $\\mathbb{R}^2$ mostrando $\\mathbf{w}$, $w_0$ e regioni. 2) Formula distanza con segno.',
        steps: [
          { fromFormula: 'u2_dist_hyperplane', kind: 'build' },
          {
            type: 'mcq',
            prompt: 'Qual è il significato geometrico del bias $w_0$ rispetto all’origine $\\mathbf{0}$?',
            options: [
              'Controlla la traslazione: la posizione con segno dall’origine è $-w_0/\\|\\mathbf{w}\\|$ ($w_0=0 \\iff$ passa per l’origine).',
              'Controlla la direzione normale all’iperpiano.',
              'Misura il margine della SVM.',
              'Deve essere sempre positivo.'
            ],
            correctIndex: 0,
            explanation: '$\\mathbf{w}$ fissa l’orientamento (normale verso $+1$); $w_0$ trasla l’iperpiano a distanza con segno $-w_0/\\|\\mathbf{w}\\|$ dall’origine.'
          }
        ],
        writtenSolution: `
          <p>$\\mathbf{w}$ è <strong>ortogonale</strong> all’iperpiano e punta alla regione $+1$; $w_0$ regola la traslazione dall’origine ($-w_0/\\|\\mathbf{w}\\|$). <strong>Distanza con segno:</strong> $$r = \\frac{\\mathbf{w}^T\\mathbf{x} + w_0}{\\|\\mathbf{w}\\|}$$</p>`,
        checklist: ['Disegno $\\mathbb{R}^2$ con $\\mathbf{w}$ ortogonale verso $+1$', 'Significato di $w_0$ ($-w_0/\\|\\mathbf{w}\\|$)', 'Formula $r = (\\mathbf{w}^T\\mathbf{x}+w_0)/\\|\\mathbf{w}\\|$']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 12 · VQ & K-Means',
        prompt: '1) Equazione errore di quantizzazione (VQ/K-Means). 2) Regole K-Means on-line (WTA) e batch (Lloyd).',
        steps: [
          { fromFormula: 'u12_vq_error', kind: 'cloze' },
          { fromFormula: 'u12_kmeans_online', kind: 'build' }
        ],
        writtenSolution: `
          <p><strong>Errore VQ:</strong> $E = \\sum_{i=1}^l\\sum_{j=1}^K \\|\\mathbf{x}_i-\\mathbf{w}_j\\|^2 \\delta_{\\mathrm{winner}}(i,j)$.</p>
          <p><strong>On-line WTA:</strong> $\\mathbf{w}_{i^*}^{\\mathrm{new}} = \\mathbf{w}_{i^*} + \\eta(\\mathbf{x}_i - \\mathbf{w}_{i^*})$. <strong>Batch Lloyd:</strong> (1) assegna ogni $\\mathbf{x}_i$ al centroide più vicino; (2) $\\mathbf{w}_k = \\frac{1}{|C_k|}\\sum_{\\mathbf{x}_i\\in C_k}\\mathbf{x}_i$.</p>`,
        checklist: ['Errore di quantizzazione $E$', 'Aggiornamento WTA solo sul vincitore', 'Algoritmo batch (assegnazione + media)']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 7 · SVM Soft-Margin',
        prompt: '1) Problema primale SVM soft-margin. 2) Significato geometrico di $\\xi_i$ e ruolo di $C$.',
        steps: [
          { fromFormula: 'u10_svm_soft', kind: 'build' },
          {
            type: 'mcq',
            prompt: 'Un pattern di training con variabile slack $0 < \\xi_i < 1$ dove si trova?',
            options: [
              'Dentro la fascia di margine (viola il margine), ma ancora dal lato corretto dell’iperpiano separatore.',
              'Classificato male dal lato sbagliato dell’iperpiano.',
              'Fuori dal margine e classificato correttamente.',
              'Esattamente sull’origine.'
            ],
            correctIndex: 0,
            explanation: 'Tre regimi: $\\xi_i=0$ fuori/sul margine; $0\\lt \\xi_i\\lt 1$ nel margine corretto; $\\xi_i>1$ errato.'
          }
        ],
        writtenSolution: `
          <p>$$\\min_{\\mathbf{w},b,\\boldsymbol{\\xi}} \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_{i=1}^N \\xi_i \\quad \\text{s.t. } d_i(\\mathbf{w}^T\\mathbf{x}_i+b)\\ge 1-\\xi_i,\\; \\xi_i\\ge 0$$</p>
          <p>$\\xi_i=0$: corretto fuori/sul margine; $0\\lt \\xi_i\\lt 1$: nel margine corretto; $\\xi_i>1$: errato. $C$ piccolo $\\to$ margine largo (underfitting); $C$ grande $\\to$ poche violazioni (overfitting).</p>`,
        checklist: ['Primale con $+C\\sum\\xi_i$ e vincoli $1-\\xi_i, \\xi_i\\ge 0$', 'I 3 regimi di $\\xi_i$', 'Ruolo di $C$ (piccolo vs grande)']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 3 · Reti Neurali I',
        prompt: 'Vero o Falso: impilare più strati nascosti con attivazioni lineari aumenta l’espressività della rete? Motiva.',
        steps: [
          { fromTrap: { unitId: 8, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> La composizione di trasformazioni lineari/affini è un’unica trasformazione lineare: $\\mathbf{o} = W^{(2)}W^{(1)}\\mathbf{x} = W_{\\mathrm{eq}}\\mathbf{x}$ (anche con i bias). Servono attivazioni non lineari.</p>`,
        checklist: ['Risposta esplicita FALSO', 'Prova algebrica $W^{(2)}W^{(1)}\\mathbf{x} = W_{\\mathrm{eq}}\\mathbf{x}$', 'Conclusione: non linearità indispensabili']
      }
    ]
  },

  {
    id: 'T06',
    code: 'SIMULAZIONE #06',
    title: 'Shattering VC=3, Momentum & 1/l, Double CV, SVM Critica',
    topics: ['Shattering VC=3', 'Momentum & 1/l', 'Double K-Fold CV', 'SVM Convessità'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 6 · VC-Dimension',
        prompt: '1) Definisci shattering e VC-dimension. 2) Dimostra con disegno perché $VC=3$ in $\\mathbb{R}^2$ e dai il valore in $\\mathbb{R}^n$.',
        steps: [
          { fromFormula: 'u4_vc_hyperplanes', kind: 'cloze' },
          { fromTrap: { unitId: 4, trapIndex: 1 } }
        ],
        writtenSolution: `
          <p><strong>Shattering:</strong> $H$ realizza tutte le $2^m$ dicotomie su $m$ punti. <strong>VC(H):</strong> massimo $m$ frammentabile ($n+1$ per iperpiani in $\\mathbb{R}^n$).</p>
          <p>In $\\mathbb{R}^2$: $m=3$ non allineati (triangolo) $\\to$ tutte le 8 dicotomie separabili ($VC\\ge 3$). $m=4$: quadrilatero convesso (XOR), punto interno al triangolo, o punti allineati $\\to$ mai frammentabile ($VC=3$).</p>`,
        checklist: ['Definizioni shattering ($2^m$) e VC-dim', '$m=3$ non allineati + 3 casi esaustivi per $m=4$', 'Generalizzazione $VC = n + 1$']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 4 · Ottimizzazione NN',
        prompt: '1) Equazione discesa del gradiente con Momentum ($\\alpha$). 2) Effetto su valli strette/plateau. 3) Perché scalare $\\eta$ per $1/l$ in batch LMS.',
        steps: [
          { fromFormula: 'u9_momentum', kind: 'build' },
          { fromFormula: 'u9_lr_scale', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$$\\Delta\\mathbf{w}_{\\mathrm{new}} = -\\eta\\nabla E(\\mathbf{w}) + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}, \\quad \\mathbf{w}_{\\mathrm{new}} = \\mathbf{w}+\\Delta\\mathbf{w}_{\\mathrm{new}},\\; \\alpha\\in[0,1)$$</p>
          <p><strong>Effetti:</strong> smorza oscillazioni in valli strette, accelera sui plateau ($\\frac{1}{1-\\alpha}$), supera piccoli minimi locali. <strong>$1/l$ in batch:</strong> compensa la crescita lineare del gradiente somma con $l$.</p>`,
        checklist: ['Equazione momentum con $\\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$', 'Valli strette, plateau e minimi locali', 'Scaling $\\eta\' = \\eta/l$ in batch LMS']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 5 · Double CV',
        prompt: '1) Schema formale della Double (Nested) K-Fold CV. 2) Perché due cicli annidati sono strettamente necessari.',
        steps: [
          { fromFormula: 'u6_double_cv', kind: 'cloze' },
          { fromTrap: { unitId: 6, trapIndex: 1 } }
        ],
        writtenSolution: `
          <p><strong>Ciclo esterno ($k=1\\dots K_{\\mathrm{out}}$):</strong> separa $TS_k=F_k$ e $D_k=D\\setminus F_k$. <strong>Ciclo interno ($K_{\\mathrm{in}}$-fold su $D_k$):</strong> model selection di $m_k^*$. Riaddestra $m_k^*$ su $D_k$, valuta $e_k$ su $TS_k$, media finale $\\hat{R}_{TS} = \\frac{1}{K_{\\mathrm{out}}}\\sum e_k$.</p>
          <p>Necessari per separare <strong>selection</strong> (interno) e <strong>assessment</strong> imparziale (esterno, zero data leakage).</p>`,
        checklist: ['Ciclo esterno ($TS_k$) + ciclo interno (solo su $D_k$)', 'Riaddestramento + media finale $\\hat{R}_{TS}$', 'Necessità: selection vs assessment senza leakage']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 7 · SVM Critica',
        prompt: 'Vero o Falso: poiché le SVM risolvono un QP convesso con minimo globale unico, sono immuni all’overfitting? Motiva.',
        steps: [
          { fromTrap: { unitId: 10, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> La convessità garantisce l’ottimo globale dell’obiettivo di training, non la generalizzazione. $C$ alto e $\\gamma$ RBF alto ($\\sigma$ piccolo) creano picchi attorno a ogni dato $\\implies$ grave overfitting. Serve CV congiunta su $(C,\\gamma)$.</p>`,
        checklist: ['Risposta esplicita FALSO', 'Ottimo training $\\neq$ generalizzazione', 'Ruolo critico di $C$ e $\\gamma/\\sigma$ RBF']
      }
    ]
  },

  {
    id: 'T07',
    code: 'SIMULAZIONE #07',
    title: 'K-NN & Voronoi, Perceptron vs LMS, ESN, Effetto λ e K',
    topics: ['K-NN & Voronoi', 'Perceptron vs LMS', 'ESN & ESP', 'λ e K su Bias–Var'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 2 · K-NN',
        prompt: '1) Regole K-NN (classificazione, regressione, distance-weighted). 2) Voronoi 1-NN, effetto di $K$ e curse of dimensionality.',
        steps: [
          { fromFormula: 'u3_knn_class', kind: 'build' },
          { fromFormula: 'u3_knn_weighted', kind: 'cloze' }
        ],
        writtenSolution: `
          <p>Class: $\\arg\\max_v \\sum_{i\\in N_K} \\delta(v, d_i)$; Regr: $\\frac{1}{K}\\sum d_i$; Pesata: $w_i = 1/\\mathrm{dist}(\\mathbf{x}_q,\\mathbf{x}_i)^2$.</p>
          <p><strong>Voronoi 1-NN:</strong> celle poligonali, errore 0 su TR. $K$ piccolo $\\to$ overfitting (alta var); $K$ grande $\\to$ underfitting (alto bias). <strong>Curse:</strong> lato $s=r^{1/n}\\to 1$, distanze si appiattiscono, feature irrilevanti dominano.</p>`,
        checklist: ['Regole class, regr e distance-weighted $1/d^2$', 'Voronoi 1-NN ed effetto di $K$', 'Curse of dimensionality']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 3 · Perceptron vs LMS',
        prompt: '1) Regola Perceptron e Teorema di Convergenza. 2) Confronto Perceptron vs LMS (loss, dati non separabili).',
        steps: [
          { fromFormula: 'u7_perceptron', kind: 'cloze' },
          { fromTrap: { unitId: 7, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>Perceptron:</strong> $\\mathbf{w}_{\\mathrm{new}}=\\mathbf{w}+\\frac{1}{2}\\eta(d-o)\\mathbf{x}$ con $o=\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x})$. Su dati separabili converge in passi finiti a 0 errori; su dati NON separabili oscilla all’infinito.</p>
          <p><strong>LMS:</strong> gradiente su MSE liscio con uscita lineare $\\mathbf{w}^T\\mathbf{x}$; converge sempre al minimo MSE (anche su dati non separabili) e si estende agli MLP.</p>`,
        checklist: ['Regola Perceptron e Teorema di Convergenza', 'Output sogliato vs lineare', 'Comportamento su dati separabili vs non separabili']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 13 · ESN',
        prompt: '1) Architettura ed equazioni di una Echo State Network (ESN). 2) Echo State Property (ESP), condizione matematica e vantaggio.',
        steps: [
          { fromFormula: 'u13_esn_esp', kind: 'cloze' },
          { fromFormula: 'u13_esn_esp', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$\\mathbf{x}(t)=f(W_{\\mathrm{in}}\\mathbf{u}(t)+\\hat{W}\\mathbf{x}(t-1))$ (reservoir casuale fisso); $\\mathbf{y}(t)=W_{\\mathrm{out}}\\mathbf{x}(t)$ (unico strato addestrato in forma chiusa Ridge).</p>
          <p><strong>ESP:</strong> lo stato dipende asintoticamente solo dalla storia input e non da $\\mathbf{x}(0)$; condizione pratica: raggio spettrale $\\rho(\\hat{W}) < 1$. <strong>Vantaggio:</strong> training convesso rapidissimo, niente BPTT né vanishing.</p>`,
        checklist: ['Schema ed equazioni (fisso vs readout)', 'Definizione ESP e $\\rho(\\hat{W})\\lt 1$', 'Vantaggio computazionale (no BPTT)']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 8 · Bias–Varianza',
        prompt: 'Vero o Falso: aumentare $\\lambda$ in Ridge o $K$ in K-NN riduce il bias e aumenta la varianza? Motiva.',
        steps: [
          { fromTrap: { unitId: 5, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Entrambi vincolano/lisciano il modello: <strong>AUMENTANO il bias</strong> e <strong>RIDUCONO la varianza</strong> ($\\lambda\\to\\infty \\implies \\mathbf{w}\\to 0$; $K=l \\implies$ predizione costante).</p>`,
        checklist: ['Risposta esplicita FALSO', 'Motivazione Ridge ($\\lambda$)', 'Motivazione K-NN ($K$)']
      }
    ]
  },

  {
    id: 'T08',
    code: 'SIMULAZIONE #08',
    title: 'Metriche & ROC, Early Stopping/WD, Kernel Trick, MLP su Grafi',
    topics: ['Confusion & ROC', 'Early Stopping & WD', 'Kernel & Mercer', 'MLP su Grafi'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 1 · Metriche',
        prompt: '1) Matrice di confusione e formule Accuracy, Precision, Recall. 2) Curva ROC e limiti dell’Accuracy.',
        steps: [
          { fromFormula: 'u1_precision', kind: 'cloze' },
          { fromFormula: 'u1_fpr', kind: 'cloze' }
        ],
        writtenSolution: `
          <p>$$\\mathrm{Acc}=\\frac{TP+TN}{Tot}, \\quad \\mathrm{Prec}=\\frac{TP}{TP+FP}, \\quad \\mathrm{Rec\\;(TPR)}=\\frac{TP}{TP+FN}, \\quad \\mathrm{FPR}=\\frac{FP}{FP+TN}$$</p>
          <p><strong>ROC:</strong> TPR (Y) vs FPR (X), diagonale casuale $AUC=0.5$, ideale $(0,1)$. <strong>Limiti Accuracy:</strong> classi sbilanciate (99% neg $\\to$ Acc 99% con Recall 0) e costi asimmetrici.</p>`,
        checklist: ['Matrice TP/FP/TN/FN + 3 formule', 'ROC: assi, diagonale e $(0,1)$', 'Limiti Accuracy (sbilanciamento e costi)']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 4 · Regolarizzazione NN',
        prompt: '1) Early Stopping con grafico $TR$/$VL$ vs epoche. 2) Equazione Weight Decay e legame con $L_2$.',
        steps: [
          { fromFormula: 'u9_weight_decay', kind: 'build' },
          { fromTrap: { unitId: 9, trapIndex: 1 } }
        ],
        writtenSolution: `
          <p><strong>Early Stopping:</strong> arresto al minimo $t^*$ di $VL$ (mai $TS$!); limita la crescita dei pesi da valori iniziali piccoli.</p>
          <p><strong>Weight Decay:</strong> da $\\mathrm{Loss}=E_{\\mathrm{data}}+\\lambda\\|\\mathbf{w}\\|^2$ segue $\\mathbf{w}_{\\mathrm{new}}=(1-2\\lambda)\\mathbf{w}+\\eta\\Delta\\mathbf{w}_{\\mathrm{data}}$.</p>`,
        checklist: ['Grafico TR/VL con arresto in $t^*$', 'Uso obbligatorio di $VL$ (mai $TS$)', 'Equazione Weight Decay e derivazione da $L_2$']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 7 · Kernel & Mercer',
        prompt: '1) Kernel Trick e condizione di Mercer (matrice di Gram). 2) Kernel Polinomiale, RBF e funzione di decisione SVM kernelizzata.',
        steps: [
          { fromFormula: 'u10_kernel_rbf', kind: 'cloze' },
          { fromFormula: 'u10_kernel_rbf', kind: 'build' }
        ],
        writtenSolution: `
          <p><strong>Kernel Trick:</strong> $k(\\mathbf{x}_i,\\mathbf{x}_j)=\\Phi(\\mathbf{x}_i)^T\\Phi(\\mathbf{x}_j)$ senza calcolare $\\Phi$. <strong>Mercer:</strong> $k$ simmetrico e matrice di Gram $K_{ij}=k(\\mathbf{x}_i,\\mathbf{x}_j)$ semidefinita positiva (PSD).</p>
          <p>Polinomiale: $(\\mathbf{x}^T\\mathbf{x}\'+c)^p$; RBF: $\\exp(-\\|\\mathbf{x}-\\mathbf{x}\'\\|^2/(2\\sigma^2))$; Decisione: $\\mathrm{sign}(\\sum_i \\alpha_{o,i} d_i k(\\mathbf{x}_i,\\mathbf{x})+b_o)$.</p>`,
        checklist: ['$k=\\Phi^T\\Phi$ senza calcolo esplicito', 'Mercer: simmetria + Gram PSD', 'Polinomiale, RBF e decisione kernelizzata']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 14 · Grafi',
        prompt: 'Vero o Falso: un MLP standard elabora efficacemente grafi generici concatenando le feature dei nodi? Motiva.',
        steps: [
          { fromTrap: { unitId: 13, trapIndex: 0 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Tre motivi strutturali: (1) <strong>dimensione variabile</strong> $|V|,|E|$; (2) <strong>nessun ordinamento canonico</strong> ($|V|!$ permutazioni dello stesso grafo); (3) <strong>perdita della topologia</strong> (archi $A$). Servono DGN/GNN con aggregazione invariante alle permutazioni.</p>`,
        checklist: ['Risposta esplicita FALSO', '3 motivi: taglia variabile, permutazioni, topologia', 'Soluzione: DGN/GNN message passing']
      }
    ]
  },

  {
    id: 'T09',
    code: 'SIMULAZIONE #09',
    title: 'MLP & UAT, RVFL/ELM, Vapnik Bound & SRM, Rapp. Distribuite',
    topics: ['MLP & UAT', 'RVFL / ELM', 'Vapnik Bound & SRM', 'Distribuite vs Locali'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 3 · MLP & UAT',
        prompt: '1) Equazione completa MLP a 1 strato nascosto. 2) Enunciato dell’UAT e limiti pratici.',
        steps: [
          { fromFormula: 'u8_mlp_eq', kind: 'cloze' },
          { fromTrap: { unitId: 8, trapIndex: 1 } }
        ],
        writtenSolution: `
          <p>$$o(\\mathbf{x}) = f_o\\!\\left(w_{o,0} + \\sum_{j=1}^H w_{o,j} f_h\\!\\left(w_{j,0}+\\sum_{i=1}^n w_{j,i} x_i\\right)\\right)$$</p>
          <p><strong>UAT:</strong> 1 strato nascosto non lineare approssima ogni funzione continua su compatti a precisione $\\varepsilon$. <strong>Limiti:</strong> sola esistenza ($H$ può essere esponenziale), no garanzie su GD né su generalizzazione.</p>`,
        checklist: ['Equazione MLP completa con bias e attivazioni', 'Enunciato UAT (funzioni continue su compatti)', '3 limiti pratici']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 11 · Reti Randomizzate',
        prompt: '1) Equazioni RVFL/ELM (strato nascosto casuale + readout Ridge). 2) Pro e contro per punti rispetto a MLP backprop.',
        steps: [
          { fromFormula: 'u11_rvfl', kind: 'cloze' },
          { fromFormula: 'u11_rvfl', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$$\\mathbf{h}(\\mathbf{x}) = f(W\\mathbf{x}), \\quad \\mathbf{o}(\\mathbf{x}) = W^{\\mathrm{out}}\\mathbf{h}(\\mathbf{x}), \\quad \\mathbf{w}^{\\mathrm{out}} = (H^T H + \\lambda I)^{-1}H^T\\mathbf{d}$$</p>
          <p><strong>Pro:</strong> velocissimo (forma chiusa), convesso (no minimi locali/vanishing), UAT. <strong>Contro:</strong> molte più unità nascoste, nessun representation learning adattivo, sensibile a init e $\\lambda$.</p>`,
        checklist: ['Equazione forward + readout chiuso Ridge', 'Pro (velocità, convessità, no backprop)', 'Contro (molte unità, no representation learning)']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 6 · Vapnik Bound & SRM',
        prompt: '1) Bound di Vapnik–Chervonenkis. 2) Grafico SRM e i due modi pratici per implementare la SRM.',
        steps: [
          { fromFormula: 'u4_vc_bound', kind: 'cloze' },
          {
            type: 'mcq',
            prompt: 'Quali sono i due modi pratici per implementare la Structural Risk Minimization (SRM)?',
            options: [
              '(1) Fissare capacità e minimizzare $R_{\\mathrm{emp}}$ (Reti Neurali); (2) Fissare $R_{\\mathrm{emp}}$ e minimizzare capacità $VC$ (SVM hard-margin).',
              '(1) Aumentare sempre $VC$; (2) Diminuire il numero di dati $N$.',
              '(1) Usare solo K-NN; (2) Usare solo K-Means.',
              'Minimizzare $\\varepsilon$ ignorando $R_{\\mathrm{emp}}$.'
            ],
            correctIndex: 0,
            explanation: 'Le reti neurali fissano architettura/regolarizzazione e minimizzano $R_{\\mathrm{emp}}$; le SVM hard-margin fissano $R_{\\mathrm{emp}}=0$ e minimizzano $VC$ massimizzando il margine!'
          }
        ],
        writtenSolution: `
          <p>$$R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{\\mathrm{VC}(\\ln\\frac{2N}{\\mathrm{VC}}+1)-\\ln\\frac{\\delta}{4}}{N}}$$</p>
          <p><strong>Grafico SRM vs VC:</strong> $R_{\\mathrm{emp}}$ decrescente, $\\varepsilon$ crescente, bound $R_{\\mathrm{emp}}+\\varepsilon$ a U. <strong>Due modi:</strong> fissa VC e minimizza $R_{\\mathrm{emp}}$ (NN); fissa $R_{\\mathrm{emp}}$ e minimizza VC (SVM).</p>`,
        checklist: ['Bound esatto di Vapnik', 'Grafico SRM a U', 'I 2 modi pratici (NN vs SVM)']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 10 · Deep Representations',
        prompt: 'Vero o Falso: i modelli locali (K-NN, RBF) sono efficienti quanto le rappresentazioni distribuite in alta dimensione? Motiva.',
        steps: [
          { fromTrap: { unitId: 11, trapIndex: 1 } }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Modelli locali distinguono $O(k)$ regioni (un prototipo a regione $\\implies$ curse of dimensionality); rappresentazioni distribuite combinano feature condivise fino a $O(2^k)$ regioni con <strong>generalizzazione combinatoria</strong>.</p>`,
        checklist: ['Risposta esplicita FALSO', '$O(k)$ locale vs $O(2^k)$ distribuito', 'Generalizzazione combinatoria']
      }
    ]
  },

  {
    id: 'T10',
    code: 'SIMULAZIONE #10',
    title: 'ReLU, Simple RNN & BPTT, Bagging vs Boosting, SOM vs K-Means',
    topics: ['ReLU', 'RNN & BPTT', 'Bagging vs Boosting', 'SOM vs Soft-max K-Means'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 10 · ReLU',
        prompt: '1) Equazione e derivata della ReLU. 2) Grafico. 3) Vantaggi rispetto alle sigmoidi e uno svantaggio (Dying ReLU).',
        steps: [
          { fromFormula: 'u11_relu', kind: 'cloze' },
          { fromFormula: 'u11_relu', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$f(x)=\\max(0,x)$, $f\'(x)=0$ ($x\\lt 0$), $1$ ($x>0$). <strong>Vantaggi:</strong> mitiga vanishing gradient ($f\'=1$ su $x>0$), veloce (no esponenziali), attivazioni sparse. <strong>Svantaggio:</strong> Dying ReLU (mitigato da Leaky ReLU/ELU).</p>`,
        checklist: ['Equazione e derivata a tratti', 'Grafico 0 per $x\\lt 0$ e bisettrice per $x\\ge 0$', '3 vantaggi + Dying ReLU']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 13 · Simple RNN',
        prompt: '1) Equazioni di stato e uscita Simple RNN (Elman). 2) Unfolding nel tempo (BPTT) e difficoltà sulle dipendenze a lungo termine.',
        steps: [
          { fromFormula: 'u13_rnn_state', kind: 'build' },
          { fromFormula: 'u13_rnn_state', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$$\\mathbf{x}(t) = f(W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t-1) + \\boldsymbol{\\theta}), \\quad \\mathbf{y}(t) = f_{\\mathrm{out}}(W_{\\mathrm{out}}\\mathbf{x}(t))$$</p>
          <p><strong>BPTT unfolding:</strong> srotola su $t=1\\dots T$ in rete profonda con pesi condivisi $(W,\\hat{W},W_{\\mathrm{out}})$. Moltiplicare ripetutamente $\\hat{W}$ e $f\'$ fa svanire o esplodere il gradiente con $T$ (serve LSTM/GRU o Attention).</p>`,
        checklist: ['Equazioni stato/uscita con $\\mathbf{x}(t-1)$', 'Unfolding con pesi condivisi', 'Vanishing/exploding su dipendenze lunghe']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 8 · Ensemble',
        prompt: 'Confronto per punti tra Bagging e Boosting su meccanismo, varianza, bias e dati rumorosi.',
        steps: [
          { fromTrap: { unitId: 5, trapIndex: 1 } },
          {
            type: 'mcq',
            prompt: 'Quale riga sintetizza correttamente Bagging vs Boosting?',
            options: [
              'Bagging: parallelo su bootstrap, voto uniforme, riduce Varianza. Boosting: sequenziale su errori ripesati, voto pesato, riduce Bias.',
              'Bagging: sequenziale, riduce Bias. Boosting: parallelo, riduce Varianza.',
              'Entrambi sono robustissimi al rumore sulle etichette.',
              'Entrambi usano solo media uniforme su campioni bootstrap.'
            ],
            correctIndex: 0,
            explanation: 'Bagging = parallelo/bootstrap/riduce varianza/robusto; Boosting = sequenziale/weak learners/riduce bias/sensibile al rumore.'
          }
        ],
        writtenSolution: `
          <ul>
            <li><strong>Bagging:</strong> $K$ modelli indipendenti in parallelo su bootstrap + voto/media uniforme; riduce <strong>varianza</strong>; <strong>robusto</strong> a rumore/outlier.</li>
            <li><strong>Boosting (AdaBoost):</strong> sequenziale su weak learner ripesando gli errori + voto pesato; riduce <strong>bias</strong>; <strong>sensibile</strong> a rumore/outlier.</li>
          </ul>`,
        checklist: ['Parallelo bootstrap vs sequenziale ripesato', 'Riduce varianza vs riduce bias', 'Robusto vs sensibile al rumore']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 12 · SOM vs K-Means',
        prompt: 'Vero o Falso: una SOM è equivalente al K-Means on-line con aggiornamento soft-max nello spazio di input? Motiva.',
        steps: [
          { fromTrap: { unitId: 12, trapIndex: 0 } },
          { fromFormula: 'u12_som_neigh', kind: 'bug' }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Nel soft-max K-Means i pesi dipendono dalla distanza nello <strong>spazio di input</strong> (nessun ordine tra indici). Nella SOM $h_{i,i^*}(t)$ dipende dalla distanza <strong>sulla griglia 2D di uscita</strong> $\\|\\mathbf{r}_i-\\mathbf{r}_{i^*}\\|$, producendo ordine topologico e U-Matrix.</p>`,
        checklist: ['Risposta esplicita FALSO', 'Distanza su griglia $\\mathbf{r}_i$ vs spazio input', 'Ordine topologico e visualizzazione 2D']
      }
    ]
  },

  {
    id: 'T11',
    code: 'SIMULAZIONE #11',
    title: 'XOR & Basi, Conv 1D & Pooling, SVR, Deep Graph Networks',
    topics: ['XOR & Basi', 'Conv 1D & Pooling', 'SVR ε-insensitive', 'DGN & Over-*'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 2 · Limiti Lineari',
        prompt: '1) Perché un singolo classificatore lineare non risolve lo XOR (disegno/prova). 2) Soluzione con basis functions $\\Phi(\\mathbf{x})$ o MLP.',
        steps: [
          { fromTrap: { unitId: 2, trapIndex: 2 } },
          {
            type: 'mcq',
            prompt: 'In un MLP a 1 strato nascosto che risolve lo XOR con $h_1 = \\mathrm{AND}(x_1,x_2)$ e $h_2 = \\mathrm{OR}(x_1,x_2)$, cosa accade nello spazio $(h_1, h_2)$?',
            options: [
              'I due punti positivi $(0,1)$ e $(1,0)$ collassano nello stesso punto $(0,1)$, separabile linearmente da $(0,0)$ e $(1,1)$ con $h_2 - h_1 = 0.5$.',
              'I quattro punti restano non linearmente separabili.',
              'Servono almeno 10 unità nascoste per separare 4 punti.',
              'Lo strato di uscita deve essere necessariamente non lineare.'
            ],
            correctIndex: 0,
            explanation: 'Le unità nascoste agiscono da basis functions adattive che rendono le classi linearmente separabili nello spazio nascosto.'
          }
        ],
        writtenSolution: `
          <p><strong>XOR:</strong> $(0,0),(1,1)\\mapsto 0$; $(0,1),(1,0)\\mapsto 1$. Le disuguaglianze $w_0\\lt 0, w_1+w_0\\ge 0, w_2+w_0\\ge 0$ implicano $w_1+w_2+w_0>0$ (contraddizione in $(1,1)$).</p>
          <p><strong>Soluzioni:</strong> mappa fissa $\\Phi(x_1,x_2)=(x_1,x_2,x_1 x_2)$ (piano $x_1+x_2-2x_1 x_2=0.5$) oppure MLP con $h_1=\\mathrm{AND}, h_2=\\mathrm{OR}$.</p>`,
        checklist: ['Disegno/contraddizione XOR', 'Mappa non lineare $\\Phi(x_1,x_2)=(x_1,x_2,x_1x_2)$', 'Soluzione MLP con 2 unità nascoste']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 9 · CNN',
        prompt: '1) Equazione convoluzione 1D (filtro taglia 3), stride e feature map. 2) Pooling (Max vs Average) e suoi scopi.',
        steps: [
          { fromFormula: 'u11_conv1d', kind: 'build' },
          { fromFormula: 'u11_conv1d', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$$\\mathrm{out}_t = \\sum_{i=1}^3 w_i x_{t+i-2} = w_1 x_{t-1} + w_2 x_t + w_3 x_{t+1}$$</p>
          <p><strong>Feature map:</strong> attivazioni di 1 filtro su tutto l’input. <strong>Stride $s$:</strong> passo di scorrimento ($s>1$ fa downsampling). <strong>Pooling</strong> (Max/Avg, zero pesi): riduce taglia, amplia campo recettivo, dà invarianza locale alle traslazioni.</p>`,
        checklist: ['Equazione conv 1D con pesi condivisi', 'Definizione feature map e stride', 'Max vs Average pooling + 3 scopi']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 7 · SVR',
        prompt: '1) Equazione e grafico loss $\\varepsilon$-insensitive. 2) Primale SVR, tubo $\\varepsilon$ e Support Vector.',
        steps: [
          { fromFormula: 'u10_svr', kind: 'cloze' },
          { fromFormula: 'u10_svr', kind: 'bug' }
        ],
        writtenSolution: `
          <p>$L_\\varepsilon(d,y) = \\max(0, |d-y|-\\varepsilon)$ (V a fondo piatto in $[-\\varepsilon,+\\varepsilon]$).</p>
          <p><strong>Primale SVR:</strong> $\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w}+C\\sum(\\xi_i+\\xi\'_i)$ s.t. $d_i-(\\mathbf{w}^T\\Phi(\\mathbf{x}_i)+b)\\le\\varepsilon+\\xi_i$, $(\\mathbf{w}^T\\Phi(\\mathbf{x}_i)+b)-d_i\\le\\varepsilon+\\xi\'_i$, $\\xi_i,\\xi\'_i\\ge 0$. <strong>SV:</strong> punti sul bordo o fuori dal tubo $\\varepsilon$ (sparsità).</p>`,
        checklist: ['Loss $\\varepsilon$-insensitive e grafico', 'Primale SVR con $\\xi_i, \\xi\'_i \\ge 0$ e doppi vincoli', 'Tubo $\\varepsilon$ e SV (sparsità)']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 14 · DGN / GNN',
        prompt: '1) Equazione Message Passing DGN e analogia con CNN. 2) Layered vs Recursive, over-smoothing e over-squashing.',
        steps: [
          { fromFormula: 'u13_dgn_mp', kind: 'cloze' },
          { fromFormula: 'u13_oversquashing', kind: 'cloze' }
        ],
        writtenSolution: `
          <p>$$\\mathbf{h}_v^{(l)} = \\mathrm{AGG}_{W^{(l)}}(\\mathbf{L}_v, \\mathbf{h}_v^{(l-1)}, \\{\\mathbf{h}_u^{(l-1)}: u\\in\\mathcal{N}(v)\\})$$</p>
          <p><strong>Analogia CNN:</strong> generalizza la convoluzione a vicinati irregolari non ordinati (località + weight sharing; $l$ strati $\\to l$-hop). <strong>Layered (NN4G/GCN)</strong> vs <strong>Recursive (GNN/GraphESN, punto fisso contrattivo)</strong>. <strong>Over-smoothing:</strong> nodi indistinguibili; <strong>Over-squashing:</strong> collo di bottiglia esponenziale $\\|\\partial \\mathbf{h}_v^{(L)}/\\partial\\mathbf{x}_u\\|\\le \\prod\\|W^{(l)}\\|(A^L)_{u,v}$.</p>`,
        checklist: ['Equazione DGN + analogia CNN', 'Layered vs Recursive (contrattività)', 'Over-smoothing e Over-squashing']
      }
    ]
  },

  {
    id: 'T12',
    code: 'SIMULAZIONE #12',
    title: 'Loss 0–1 vs MSE, Batch/SGD/Mini-batch, L2 vs L1, SVM Vapnik',
    topics: ['Loss 0–1 vs MSE', 'Batch/SGD/Mini-batch', 'L2 vs L1 Geometria', 'SVM Bound Vapnik'],
    questions: [
      {
        qNum: 'Q1', part: 1, module: 'Mod. 1 · Loss',
        prompt: '1) Formule matematiche della loss 0–1 e dell’MSE. 2) Perché in pratica si minimizza una smooth surrogate loss.',
        steps: [
          { fromFormula: 'u1_loss01', kind: 'build' },
          { fromTrap: { unitId: 1, trapIndex: 1 } }
        ],
        writtenSolution: `
          <p>$E_{0/1}(\\mathbf{w}) = \\frac{1}{l}\\sum_{p=1}^l L_{0/1}(h_{\\mathbf{w}}(\\mathbf{x}_p), d_p)$, $E(\\mathbf{w})=\\frac{1}{l}\\sum_{p=1}^l (d_p - h_{\\mathbf{w}}(\\mathbf{x}_p))^2$.</p>
          <p>La 0–1 è discontinua, non convessa (NP-hard), con derivata $0$ quasi ovunque e non definita sul confine: servono surrogati lisci (MSE, cross-entropy, hinge).</p>`,
        checklist: ['Equazioni 0–1 e MSE', 'Derivata nulla / non differenziabile / non convessa', 'Ruolo smooth surrogate loss']
      },
      {
        qNum: 'Q2', part: 1, module: 'Mod. 4 · Training Modes',
        prompt: 'Elenca per punti proprietà, pro e contro di Batch, On-line (SGD) e Mini-batch gradient descent.',
        steps: [
          {
            type: 'mcq',
            prompt: 'Quale modalità di addestramento offre il miglior compromesso tra varianza del gradiente, fuga dai minimi locali e parallelismo GPU?',
            options: [
              'Mini-batch Gradient Descent ($B = 32\\text{--}256$ esempi con shuffling a ogni epoca).',
              'Batch Gradient Descent puro (intero $TR$).',
              'On-line SGD ($B = 1$) senza shuffling.',
              'Inversione matriciale $(X^T X)^{-1}$ ad ogni epoca.'
            ],
            correctIndex: 0,
            explanation: 'Batch = gradiente esatto ma lento/minimi locali; SGD = veloce/rumoroso ma sfrutta male le GPU; Mini-batch = compromesso ottimale.'
          },
          {
            type: 'mcq',
            prompt: 'Qual è un vantaggio chiave dell’On-line SGD rispetto al Batch GD su dataset molto grandi e ridondanti?',
            options: [
              'Progressi iniziali rapidi, adatto allo streaming, e il rumore stocastico aiuta a fuggire da minimi locali poco profondi e selle.',
              'Calcola sempre il gradiente esatto senza oscillazioni.',
              'Massimizza l’utilizzo parallelo delle GPU rispetto al mini-batch.',
              'Non necessita mai di un learning rate $\\eta$.'
            ],
            correctIndex: 0,
            explanation: 'SGD aggiorna dopo ogni singolo esempio: il rumore evita minimi locali piatti, ma richiede $\\eta$ decrescente per convergere.'
          }
        ],
        writtenSolution: `
          <ul>
            <li><strong>Batch ($l$ esempi):</strong> gradiente esatto/stabile, ma lento/pesante in memoria e rischia minimi locali.</li>
            <li><strong>On-line SGD ($1$ esempio):</strong> rapido/streaming, rumore aiuta a fuggire da selle/minimi locali, ma oscillante e scarso uso GPU.</li>
            <li><strong>Mini-batch ($B=32\\text{--}256$):</strong> varianza moderata, mantiene stocasticità e sfrutta parallelismo GPU (richiede shuffling e scelta di $B$).</li>
          </ul>`,
        checklist: ['Frequenza aggiornamento ($l$, $1$, $B$)', 'Pro/contro Batch e SGD', 'Mini-batch come compromesso + GPU']
      },
      {
        qNum: 'Q3', part: 2, module: 'Mod. 2 · L2 vs L1',
        prompt: '1) Loss regolarizzate $L_2$ (Ridge) e $L_1$ (Lasso). 2) Disegno geometrico 2D che spiega perché $L_1$ induce sparsità e $L_2$ no.',
        steps: [
          { fromFormula: 'u2_lasso', kind: 'build' },
          { fromTrap: { unitId: 2, trapIndex: 1 } }
        ],
        writtenSolution: `
          <p>$E_{L_2} = E_{\\mathrm{data}} + \\lambda\\sum w_j^2$; $E_{L_1} = E_{\\mathrm{data}} + \\lambda\\sum |w_j|$.</p>
          <p><strong>Geometria 2D:</strong> le ellissi dell’errore toccano il <strong>cerchio</strong> $L_2$ (liscio) fuori dagli assi ($w_j\\neq 0$), mentre colpiscono gli <strong>spigoli sugli assi</strong> del <strong>rombo</strong> $L_1$, portando pesi esattamente a $0$ (sparsità / feature selection).</p>`,
        checklist: ['Equazioni $L_2$ e $L_1$', 'Ellissi + cerchio ($L_2$) vs rombo ($L_1$)', 'Spigoli sugli assi $\\implies w_j=0$']
      },
      {
        qNum: 'Q4', part: 2, module: 'Mod. 7 · SVM & SLT',
        prompt: 'Vero o Falso: mappare in uno spazio feature di dimensione altissima/infinita in una SVM porta necessariamente a grave overfitting? Motiva col bound di Vapnik.',
        steps: [
          { fromTrap: { unitId: 10, trapIndex: 1 } },
          { fromFormula: 'u10_vapnik_margin', kind: 'cloze' }
        ],
        writtenSolution: `
          <p><strong>FALSO.</strong> Per il Teorema di Vapnik sul margine $\\rho = 2/\\|\\mathbf{w}\\|$: $$\\mathrm{VC}(H) \\le \\min\\!\\left(\\left\\lceil\\frac{D^2}{\\rho^2}\\right\\rceil, m_0\\right) + 1$$</p>
          <p>Massimizzando il margine $\\rho$, la capacità effettiva è limitata da $D^2/\\rho^2 + 1$, <strong>indipendentemente da $m_0$</strong> (anche $m_0=\\infty$ con RBF), purché $(C,\\gamma)$ siano regolati bene.</p>`,
        checklist: ['Risposta esplicita FALSO', 'Bound di Vapnik $\\min(D^2/\\rho^2, m_0)+1$', 'Capacità indipendente da $m_0$ grazie al margine']
      }
    ]
  }
];
