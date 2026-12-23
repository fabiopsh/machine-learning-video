// DuoML — Slide-Complete Expansion Pack 1 (Units 1–6)
// 100% grounded in Prof. Micheli's ML-24 & ML-26 slides (zero hallucinations).
// Adds missing formulas (with anatomy, surgical confusables, cloze, tokens, bug & scenario variants),
// combinatorial Concept Cards, 50/50 Polar V/F traps, slide "Exercise" derivations & balanced stages.
(function () {
  const PACK1 = {
    // =========================================================================
    // UNIT 1 — Fondamenti, Bias Induttivo, Loss e Metriche (ML-24 & ML-26)
    // =========================================================================
    1: {
      extraSummaryPoints: [
        'Condizione formale di overfitting (Mitchell): esiste $h\' \\in H$ con $E\' > E$ sul training ma rischio vero $R\' < R$.',
        'Overfitting può verificarsi anche su dati privi di rumore per squilibrio tra complessità di $H$ e taglia $l$.',
        'ML-26: nel Self-Supervised Learning le etichette si generano dalla struttura dei dati (GPT next-word, BERT masking, MAE).'
      ],
      formulas: [
        {
          id: 'u1_overfit_def',
          name: 'Condizione formale di Overfitting (Mitchell)',
          examTag: 'Slide Lect 4',
          family: 'risk_vc',
          scenario: 'Vuoi enunciare formalmente quando un’ipotesi $h \\in H$ con errore empirico $E$ e rischio vero $R$ sta andando in overfitting:',
          latex: '\\exists\\, h\' \\in H \\text{ tale che } E\' > E \\;\\land\\; R\' < R',
          blindLatex: '\\exists\\, h\' \\in H :\\; E\' > E \\;\\land\\; R\' < R',
          confusables: [
            '\\exists\\, h\' \\in H :\\; E\' < E \\;\\land\\; R\' < R',
            '\\exists\\, h\' \\in H :\\; E\' > E \\;\\land\\; R\' > R',
            '\\forall\\, h\' \\in H :\\; E\' = E \\;\\land\\; R\' > R'
          ],
          meaning: 'Un’ipotesi $h$ fa overfitting se esiste un’altra ipotesi $h\' \\in H$ peggiore sul training ($E\' > E$) ma migliore sull’intera distribuzione ($R\' < R$).',
          notationHint: 'Definizione rigorosa di Mitchell (Slide Lect 4): non richiede necessariamente $E = 0$.',
          tokens: ['\\exists\\, h\' \\in H', ':', 'E\' > E', '\\land', 'R\' < R'],
          distractors: ['E\' < E', 'R\' > R'],
          cloze: {
            before: '\\exists\\, h\' \\in H :\\; E\' > E \\;\\land\\; ',
            after: '',
            answer: 'R\' < R',
            options: ['R\' < R', 'R\' > R', 'R\' = E', 'E\' < R']
          },
          extraClozes: [
            { before: '\\exists\\, h\' \\in H :\\; ', after: ' \\;\\land\\; R\' < R', answer: 'E\' > E', options: ['E\' > E', 'E\' < E', 'E\' = 0', 'R\' > E'] }
          ],
          bug: {
            wrongLatex: '\\exists\\, h\' \\in H :\\; E\' < E \\;\\land\\; R\' < R',
            prompt: 'Questa condizione non descrive l’overfitting di $h$, ma un’ipotesi $h\'$ semplicemente migliore ovunque. Qual è il verso errato?',
            options: ['E\' < E', 'R\' < R', 'h\' \\in H', '\\exists'],
            correctIndex: 0,
            explanation: 'Nell’overfitting l’ipotesi alternativa $h\'$ ha errore di training MAGGIORE ($E\' > E$) ma rischio vero MINORE ($R\' < R$).'
          },
          anatomy: {
            symbols: [
              { sym: '$h, h\' \\in H$', desc: 'Due ipotesi nello stesso spazio delle ipotesi $H$' },
              { sym: '$E, E\'$', desc: 'Errori empirici sul training set $TR$ di $h$ e $h\'$' },
              { sym: '$R, R\'$', desc: 'Rischi veri (errori attesi sull’intera distribuzione) di $h$ e $h\'$' }
            ],
            validity: 'Definizione formale di Mitchell: cattura l’overfitting anche quando $E > 0$ e persino in assenza di rumore nei dati.',
            sourceRef: 'Slide ML-24/26 Lect 4 (slide 6, 26)',
            examIds: ['T04']
          }
        },
        {
          id: 'u1_nll_loss',
          name: 'Loss per Density Estimation (NLL)',
          examTag: 'Slide Lect 2-3',
          family: 'regression_errors',
          scenario: 'Stai stimando una densità di probabilità $h(\\mathbf{x}_p)$ in apprendimento non supervisionato: quale loss penalizza densità basse sui dati osservati?',
          latex: 'L\\big(h(\\mathbf{x}_p)\\big) = -\\ln\\big(h(\\mathbf{x}_p)\\big)',
          blindLatex: '-\\ln\\big(h(\\mathbf{x}_p)\\big)',
          confusables: [
            '\\ln\\big(h(\\mathbf{x}_p)\\big)',
            '\\big(d_p - h(\\mathbf{x}_p)\\big)^2',
            '\\big|1 - h(\\mathbf{x}_p)\\big|'
          ],
          meaning: 'Negative Log-Likelihood sul pattern $\\mathbf{x}_p$: minimizzarla equivale a massimizzare la probabilità assegnata ai dati.',
          notationHint: 'Quarta loss fondamentale introdotta in Lect 2-3 (accanto a 0/1, MSE e VQ).',
          tokens: ['L(h(\\mathbf{x}_p))', '=', '-', '\\ln', '(h(\\mathbf{x}_p))'],
          distractors: ['+', 'd_p'],
          cloze: {
            before: 'L\\big(h(\\mathbf{x}_p)\\big) = ',
            after: '\\ln\\big(h(\\mathbf{x}_p)\\big)',
            answer: '-',
            options: ['-', '+', '\\frac{1}{l}', '\\lambda']
          },
          bug: {
            wrongLatex: 'L\\big(h(\\mathbf{x}_p)\\big) = +\\ln\\big(h(\\mathbf{x}_p)\\big)',
            prompt: 'Con questa loss (minimizzata), il modello spingerebbe $h(\\mathbf{x}_p) \\to 0$ invece di massimizzarla. Cosa manca?',
            options: ['Il segno meno $-$', 'Il quadrato $(\\cdot)^2$', 'Il target $d_p$', 'Il fattore $1/2$'],
            correctIndex: 0,
            explanation: 'Minimizzare $-\\ln(h(\\mathbf{x}_p))$ equivale a massimizzare la log-verosimiglianza $\\ln(h(\\mathbf{x}_p))$.'
          },
          anatomy: {
            symbols: [
              { sym: '$h(\\mathbf{x}_p)$', desc: 'Densità di probabilità stimata dal modello sul punto $\\mathbf{x}_p$' },
              { sym: '$-\\ln(\\cdot)$', desc: 'Logaritmo naturale negativo (decrescente: più è alta la densità, minore è la loss)' }
            ],
            validity: 'Richiede $h(\\mathbf{x}_p) > 0$. Unifica la stima di densità (non supervisionata) nel framework di minimizzazione del rischio empirico.',
            sourceRef: 'Slide ML-24 Lect 2-3 (75) · ML-26 (79)',
            examIds: []
          }
        },
        {
          id: 'u1_boolean_space',
          name: 'Spazio booleano completo e Consistenza su TR',
          examTag: 'Slide Lect 2-3',
          family: 'risk_vc',
          scenario: 'Senza alcun bias induttivo su $n$ attributi binari, quante funzioni booleane esistono e cosa significa essere consistenti su $TR$?',
          latex: '|H| = 2^{2^n}, \\qquad h(\\mathbf{x}) = d(\\mathbf{x})\\;\\forall \\langle \\mathbf{x}, d(\\mathbf{x})\\rangle \\in TR',
          blindLatex: '2^{2^n}, \\quad h(\\mathbf{x}) = d(\\mathbf{x})\\;\\forall \\langle \\mathbf{x}, d(\\mathbf{x})\\rangle \\in TR',
          confusables: [
            '2^n, \\quad h(\\mathbf{x}) = d(\\mathbf{x})\\;\\forall \\mathbf{x} \\in TR',
            '3^n + 1, \\quad h(\\mathbf{x}) = d(\\mathbf{x})\\;\\forall \\mathbf{x} \\in TR',
            'n^2, \\quad h(\\mathbf{x}) = d(\\mathbf{x})\\;\\forall \\mathbf{x} \\in TR'
          ],
          meaning: 'Su $2^n$ istanze di input binarie esistono $2^{2^n}$ funzioni booleane; la sola consistenza su $TR$ lascia $2^{2^n - l}$ ipotesi indistinguibili.',
          notationHint: 'Base della dimostrazione dell’impossibilità di generalizzare senza bias induttivo.',
          tokens: ['|H|', '=', '2^{2^n}', ',', 'h(\\mathbf{x}) = d(\\mathbf{x})'],
          distractors: ['2^n', '3^n + 1'],
          cloze: {
            before: '|H_{\\mathrm{unbiased}}| = ',
            after: '\\quad (\\text{su } n \\text{ attributi binari})',
            answer: '2^{2^n}',
            options: ['2^{2^n}', '2^n', '3^n + 1', 'n!']
          },
          bug: {
            wrongLatex: '|H_{\\mathrm{unbiased}}| = 2^n',
            prompt: 'Questa cardinalità conta le possibili istanze di input $\\mathbf{x}$, non tutte le funzioni booleane. Qual è la formula corretta?',
            options: ['2^{2^n}', '3^n + 1', '2\\cdot n', 'n^2'],
            correctIndex: 0,
            explanation: 'Le istanze binarie sono $2^n$; poiché ciascuna può avere uscita $0$ o $1$, le funzioni booleane totali sono $2^{2^n}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$2^n$', desc: 'Numero di istanze distinte in $\\{0,1\\}^n$' },
              { sym: '$2^{2^n}$', desc: 'Cardinalità dello spazio di tutte le funzioni booleane' },
              { sym: '$h(\\mathbf{x})=d(\\mathbf{x})$', desc: 'Condizione di consistenza esatta su ogni esempio di $TR$' }
            ],
            validity: 'Con $|H|=2^{2^n}$, per ogni nuovo punto $\\mathbf{x} \\notin TR$ esattamente metà delle ipotesi consistenti predice $0$ e metà predice $1$.',
            sourceRef: 'Slide ML-24 Lect 2-3 (60–62) · ML-26 (64–66)',
            examIds: ['T02']
          }
        },
        {
          id: 'u1_norms',
          name: 'Norme vettoriali (L1, L2, L∞)',
          examTag: 'Slide Lect 1',
          family: 'regularization',
          scenario: 'Devi confrontare le tre norme vettoriali usate nel corso per distanze e regolarizzazione ($L_1$, Euclidea $L_2$ e norma infinito):',
          latex: '\\|\\mathbf{x}\\|_2 = \\sqrt{\\mathbf{x}^T\\mathbf{x}}, \\quad \\|\\mathbf{x}\\|_1 = \\sum_i |x_i|, \\quad \\|\\mathbf{x}\\|_\\infty = \\max_i |x_i|',
          blindLatex: '\\sqrt{\\mathbf{x}^T\\mathbf{x}}, \\quad \\sum_i |x_i|, \\quad \\max_i |x_i|',
          confusables: [
            '\\mathbf{x}^T\\mathbf{x}, \\quad \\sum_i x_i, \\quad \\min_i |x_i|',
            '\\sum_i |x_i|, \\quad \\sqrt{\\mathbf{x}^T\\mathbf{x}}, \\quad \\sum_i x_i^2',
            '\\sqrt{\\sum_i |x_i|}, \\quad \\sum_i x_i^2, \\quad \\max_i x_i'
          ],
          meaning: 'Definizioni delle norme Euclidea ($L_2$), Manhattan ($L_1$) e del massimo ($L_\\infty$) usate in K-NN, Ridge, Lasso e SVM.',
          notationHint: 'Nota: $\\|\\mathbf{x}\\|_2^2 = \\mathbf{x}^T\\mathbf{x} = \\sum_i x_i^2$ senza radice.',
          tokens: ['\\|\\mathbf{x}\\|_2 = \\sqrt{\\mathbf{x}^T\\mathbf{x}}', ',', '\\|\\mathbf{x}\\|_1 = \\sum_i |x_i|', ',', '\\|\\mathbf{x}\\|_\\infty = \\max_i |x_i|'],
          distractors: ['\\min_i |x_i|', '\\sum_i x_i'],
          cloze: {
            before: '\\|\\mathbf{x}\\|_2 = ',
            after: ', \\quad \\|\\mathbf{x}\\|_\\infty = \\max_i |x_i|',
            answer: '\\sqrt{\\mathbf{x}^T\\mathbf{x}}',
            options: ['\\sqrt{\\mathbf{x}^T\\mathbf{x}}', '\\mathbf{x}^T\\mathbf{x}', '\\sum_i |x_i|', '\\mathbf{x}\\mathbf{x}^T']
          },
          bug: {
            wrongLatex: '\\|\\mathbf{x}\\|_2 = \\mathbf{x}^T\\mathbf{x}',
            prompt: 'Questa espressione calcola il quadrato della norma Euclidea ($\\|\\mathbf{x}\\|_2^2$). Cosa manca per avere $\\|\\mathbf{x}\\|_2$?',
            options: ['La radice quadrata $\\sqrt{\\cdot}$', 'Il valore assoluto $|\\cdot|$', 'Il fattore $1/n$', 'La trasposta sul secondo vettore'],
            correctIndex: 0,
            explanation: '$\\mathbf{x}^T\\mathbf{x} = \\sum_i x_i^2 = \\|\\mathbf{x}\\|_2^2$; per la norma $L_2$ serve la radice quadrata $\\sqrt{\\mathbf{x}^T\\mathbf{x}}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\|\\mathbf{x}\\|_2$', desc: 'Norma Euclidea: $\\sqrt{\\sum_i x_i^2}$ (base di Ridge e SVM)' },
              { sym: '$\\|\\mathbf{x}\\|_1$', desc: 'Norma Manhattan: $\\sum_i |x_i|$ (base di Lasso)' },
              { sym: '$\\|\\mathbf{x}\\|_\\infty$', desc: 'Norma del massimo: $\\max_i |x_i|$' }
            ],
            validity: 'Preliminare matematico di Lect 1: distinguere sempre $\\|\\mathbf{w}\\|_2$ da $\\|\\mathbf{w}\\|_2^2 = \\mathbf{w}^T\\mathbf{w}$.',
            sourceRef: 'Slide ML-24 Lect 1 (60–61) · ML-26 (72–73)',
            examIds: []
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_self_supervised',
          examTag: 'Slide ML-26 Lect 2-3',
          prompts: [
            'Come funziona il Self-Supervised Learning introdotto nelle slide ML-26 e quali esempi canonici riporta il docente?',
            'In che modo il Self-Supervised Learning costruisce segnali di supervisione senza etichettatura manuale?',
            'Quale paradigma usa pre-training su etichette auto-generate dalla struttura dei dati seguito da fine-tuning?'
          ],
          correctVariants: [
            'Genera automaticamente target dalla struttura stessa dei dati (pre-training + fine-tuning): es. next-word prediction (GPT), masking (BERT) e masked autoencoders.',
            'Trasforma dati non etichettati in task supervisionati interni (predire parole/patch mascherate in GPT, BERT, MAE) per poi fare fine-tuning sul task finale.',
            'Sfrutta relazioni intrinseche dei dati come pseudo-target durante il pre-training (next-word in GPT, token masking in BERT, masked image patches).'
          ],
          plausibleDistractors: [
            'Assegna etichette tramite un oracolo umano interattivo a ogni iterazione di gradient descent senza pre-training.',
            'Massimizza una ricompensa scalare ritardata interagendo con un ambiente tramite azioni e stati (Reinforcement Learning).',
            'Raggruppa i punti in $K$ celle di Voronoi minimizzando la distorsione Euclidea senza usare alcuna funzione obiettivo predittiva.',
            'Calcola la soluzione chiusa $(X^TX)^{-1}X^T\\mathbf{d}$ su dati etichettati manualmente escludendo ogni fase di fine-tuning.',
            'Sostituisce la validazione incrociata usando il test set per generare etichette sintetiche sui dati di training.'
          ],
          explanation: 'Novità ML-26 (Lect 2-3 slide 40): Self-Supervised Learning = supervisione ricavata dalla struttura dei dati (GPT next-word, BERT masking, Masked Autoencoders).'
        },
        {
          type: 'polar_tf',
          id: 'ptf_overfit_no_noise',
          examTag: 'Slide Lect 4',
          trueVersion: {
            isTrue: true,
            statement: 'L’overfitting può verificarsi anche su un dataset completamente privo di rumore nei target.',
            reasons: [
              'Nasce dallo squilibrio tra complessità di $H$ e taglia finita $l$: un’ipotesi troppo complessa oscilla tra punti puliti.',
              'Perché in assenza di rumore la loss 0–1 non è mai calcolabile sul training set.',
              'Perché senza rumore il modello lineare non ammette soluzione alle equazioni normali.'
            ],
            correctReason: 0,
            explanation: 'VERO (Esercizio Lect 4 slide 26): il rumore aggrava l’overfitting, ma non è l’unica causa — troppa complessità su pochi punti puliti produce comunque overfitting.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Se il dataset di training è completamente privo di rumore, l’overfitting è matematicamente impossibile.',
            reasons: [
              'Anche senza rumore, un modello troppo complesso rispetto a $l$ interpola $TR$ ma generalizza peggio di $h\'$ ($R\' < R$).',
              'Perché senza rumore ogni modello raggiunge automaticamente errore di test pari a zero.',
              'Perché l’assenza di rumore implica che lo spazio delle ipotesi $H$ abbia VC-dimension nulla.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Lect 4 slide 26): anche su una curva pulita, un polinomio di grado troppo alto con pochi punti oscilla tra i campioni e fa overfitting.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_poly_weight_explosion',
          examTag: 'Slide Lect 4',
          prompts: [
            'Nell’esperimento di fitting polinomiale delle slide, cosa accade ai pesi $w^*$ passando da $M=3$ a $M=9$?',
            'Qual è il sintomo numerico nei coefficienti $w_j^*$ che accompagna l’overfitting del polinomio di grado $M=9$?',
            'Perché l’andamento dei pesi $w^*$ nel caso $M=9$ motiva direttamente la regolarizzazione di Tikhonov?'
          ],
          correctVariants: [
            'I coefficienti $w^*$ esplodono in modulo (fino a ordini di grandezza enormi con segni opposti) per compensarsi e oscillare passando esattamente per i punti rumorosi.',
            'Passando da $M=3$ a $M=9$ i pesi crescono drasticamente in valore assoluto con segni alternati per forzare l’interpolazione, giustificando la penalità $\\lambda\\|\\mathbf{w}\\|^2$.',
            'La norma $\\|\\mathbf{w}^*\\|$ esplode con termini positivi e negativi enormi che si cancellano sui punti di $TR$ ma fanno divergere il polinomio altrove.'
          ],
          plausibleDistractors: [
            'Tutti i coefficienti $w^*$ si azzerano progressivamente tranne l’intercetta $w_0$, appiattendo la curva sulla media.',
            'I pesi restano dell’ordine di $10^{-1}$ perché il grado $M=9$ riduce automaticamente la varianza della stima.',
            'Il termine di bias $w_0$ diverge all’infinito mentre tutti i coefficienti di grado superiore restano identicamente nulli.',
            'I pesi convergono esattamente ai coefficienti della serie di Taylor di $\\sin(2\\pi x)$ indipendentemente dal numero di dati $l$.',
            'L’errore sul training set $E_{\\mathrm{RMS}}(TR)$ esplode verso infinito mentre i pesi restano limitati in $[-1, 1]$.'
          ],
          explanation: 'Slide Lect 4 (slide 15): a $M=9$ i pesi esplodono in modulo per inseguire il rumore; limitare $\\|\\mathbf{w}\\|^2$ (Tikhonov) controlla direttamente le oscillazioni.'
        },
        {
          type: 'concept_card',
          id: 'cc_lang_vs_search_bias',
          examTag: 'Slide Lect 2-3',
          prompts: [
            'Qual è la differenza tra Language (Restriction) Bias e Search (Preference) Bias, e quale approccio prevale nel ML moderno?',
            'Perché nel Machine Learning moderno si tende a preferire il Search Bias rispetto a un rigido Language Bias?',
            'Confrontando restriction bias e preference bias nelle slide del corso, quale vantaggio offre il secondo?'
          ],
          correctVariants: [
            'Language bias restringe a priori lo spazio $H$; Search bias ordina/guida la ricerca in un $H$ ampio (universale) senza escludere a priori la funzione target $f$.',
            'Restriction bias elimina ipotesi da $H$ prima di vedere i dati; Preference bias mantiene $H$ flessibile controllando la complessità tramite la procedura di ricerca.',
            'Il ML moderno preferisce il Search bias (es. regolarizzazione/early stopping su spazi ricchi) perché un Language bias rigido rischia di tagliare fuori la vera $f$.'
          ],
          plausibleDistractors: [
            'Il Language bias modifica il learning rate $\\eta$ durante il training, mentre il Search bias fissa le metriche di confusione sul test set.',
            'Il ML moderno preferisce il Language bias estremo perché ridurre $|H|$ a 2 ipotesi garantisce sempre errore di test pari a zero.',
            'Il Search bias elimina la necessità di avere un training set, mentre il Language bias richiede sempre dati non etichettati.',
            'Restriction bias e Preference bias sono sinonimi che indicano entrambi la presenza di rumore gaussiano nei dati.',
            'Il Search bias impone di usare esclusivamente regole congiuntive booleane di cardinalità $3^n + 1$.'
          ],
          explanation: 'Slide Lect 2-3 (58, 67): meglio uno spazio $H$ espressivo guidato da preference/search bias che escludere a priori la funzione vera con un restriction bias troppo rigido.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_no_free_lunch',
          examTag: 'Slide Lect 2-3',
          trueVersion: {
            isTrue: true,
            statement: 'Per il teorema No Free Lunch, senza assunzioni a priori sul problema non esiste un algoritmo di apprendimento universalmente migliore di tutti gli altri.',
            reasons: [
              'Ogni algoritmo ha un bias induttivo che lo favorisce su certi task e lo penalizza su altri; differiscono però flessibilità e controllo.',
              'Perché tutti gli algoritmi di Machine Learning convergono sempre alla stessa identica ipotesi su qualunque dataset.',
              'Perché il teorema dimostra che l’errore di training non può mai essere ridotto sotto il 50%.'
            ],
            correctReason: 0,
            explanation: 'VERO (Lect 2-3 slide 50 / ML-26 slide 54): nessun algoritmo domina su tutti i problemi possibili senza prior; la scelta dipende dal dominio e dalla controllabilità del modello.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Il teorema No Free Lunch dimostra che le reti neurali profonde sono matematicamente superiori a qualunque altro modello su qualsiasi distribuzione possibile.',
            reasons: [
              'Al contrario, il teorema afferma che senza assunzioni a priori nessun learner è universalmente superiore su tutte le possibili distribuzioni di problemi.',
              'Perché il teorema riguarda esclusivamente l’algoritmo K-Means e non si applica ai modelli supervisionati.',
              'Perché il teorema dimostra che solo i classificatori lineari possono generalizzare fuori dal training set.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Lect 2-3 slide 50): il No Free Lunch esclude l’esistenza di un "super-modello" universale privo di assunzioni a priori.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_encoding_1ofk',
          examTag: 'Slide Lect 2-3',
          prompts: [
            'Perché codificare una variabile categorica non ordinale (es. 3 colori) con i numeri 1, 2, 3 è un errore e come si risolve?',
            'Quale problema introduce la codifica scalare 1, 2, 3 per classi simboliche e quale rappresentazione raccomandano le slide?',
            'Come vanno codificati gli attributi simbolici (in input e in output) secondo le slide di Data Representation?'
          ],
          correctVariants: [
            'Codificare simboli con 1, 2, 3 introduce un ordinamento e una similitudine artificiali tra categorie; si usa invece la codifica binaria 1-of-k (one-hot).',
            'I numeri 1, 2, 3 fanno apparire la classe 2 più vicina a 1 e 3 che non 1 a 3: va usata la rappresentazione 1-of-k (vettori ortogonali equidistanti).',
            'Per evitare relazioni metriche fittizie fra simboli non ordinali, le slide prescrivono la codifica 1-of-k (one-hot) sia in input sia in output multi-classe.'
          ],
          plausibleDistractors: [
            'La codifica 1, 2, 3 è sempre preferibile perché riduce la dimensione dell’input e garantisce separabilità lineare immediata.',
            'Bisogna sostituire i simboli con numeri casuali estratti da una distribuzione gaussiana a ogni epoca di training.',
            'La codifica 1-of-k si usa solo nei problemi di regressione continua e mai nella classificazione multi-classe.',
            'Assegnare 1, 2, 3 impedisce al modello di calcolare la derivata della funzione MSE rispetto ai pesi.',
            'Per categorie simboliche non ordinali si deve usare la distanza di Mahalanobis senza codifica binaria.'
          ],
          explanation: 'Slide Lect 2-3 (slide 23): la codifica 1, 2, 3 impone ordinamento e distanze inesistenti; 1-of-k (one-hot) rende le categorie equidistanti.'
        }
      ]
    },

    // =========================================================================
    // UNIT 2 — Modelli Lineari e Regolarizzazione (ML-24 & ML-26)
    // =========================================================================
    2: {
      extraSummaryPoints: [
        'SVD fornisce la pseudoinversa $X^+ = V\\Sigma^+ U^T$ e la soluzione di norma minima anche se $X^T X$ è singolare.',
        'Da Tikhonov in poi $\\mathrm{Loss}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|^2$ si distingue da $E(\\mathbf{w})$ (errore sui dati).',
        'In classificazione LMS si minimizza su $\\mathbf{x}_p^T\\mathbf{w}$ (differenziabile) e si applica $\\mathrm{sign}(\\cdot)$ solo in predizione.'
      ],
      extraPlotIds: ['lr_curves'],
      formulas: [
        {
          id: 'u2_svd_pinv',
          name: 'Pseudoinversa tramite SVD (Norma Minima)',
          examTag: 'Slide Linear',
          family: 'linear_closed_form',
          scenario: 'Vuoi risolvere il problema ai minimi quadrati anche quando $X^T X$ è singolare o mal condizionata, ottenendo la soluzione di norma minima:',
          latex: 'X = U\\Sigma V^T \\implies X^+ = V\\Sigma^+ U^T, \\qquad \\mathbf{w} = X^+\\mathbf{y}',
          blindLatex: 'X^+ = V\\Sigma^+ U^T, \\qquad \\mathbf{w} = X^+\\mathbf{y}',
          confusables: [
            'X^+ = U\\Sigma^+ V^T, \\qquad \\mathbf{w} = X^+\\mathbf{y}',
            'X^+ = V\\Sigma U^T, \\qquad \\mathbf{w} = X^+\\mathbf{y}',
            'X^+ = (X X^T)^{-1} X, \\qquad \\mathbf{w} = X^+\\mathbf{y}'
          ],
          meaning: 'La Singular Value Decomposition inverte solo i valori singolari non nulli in $\\Sigma^+$ e restituisce la soluzione di norma minima $\\|\\mathbf{w}\\|_2$.',
          notationHint: 'Nota l’inversione dell’ordine dei fattori: da $U\\Sigma V^T$ si passa a $V\\Sigma^+ U^T$.',
          tokens: ['X^+', '=', 'V', '\\Sigma^+', 'U^T', ',', '\\mathbf{w} = X^+\\mathbf{y}'],
          distractors: ['U', 'V^T', '\\Sigma'],
          cloze: {
            before: 'X = U\\Sigma V^T \\implies X^+ = ',
            after: ', \\quad \\mathbf{w} = X^+\\mathbf{y}',
            answer: 'V\\Sigma^+ U^T',
            options: ['V\\Sigma^+ U^T', 'U\\Sigma^+ V^T', 'V^T\\Sigma^+ U', 'V\\Sigma U^T']
          },
          bug: {
            wrongLatex: 'X = U\\Sigma V^T \\implies X^+ = U\\Sigma^+ V^T',
            prompt: 'In questa pseudoinversa via SVD i fattori ortogonali sono nell’ordine sbagliato. Qual è l’espressione corretta?',
            options: ['V\\Sigma^+ U^T', 'U^T\\Sigma^+ V', 'V\\Sigma U^T', '(U\\Sigma V^T)^{-1}'],
            correctIndex: 0,
            explanation: 'Poiché $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$ e $U, V$ sono ortogonali ($U^{-1}=U^T$), si ha $X^+ = V\\Sigma^+ U^T$.'
          },
          anatomy: {
            symbols: [
              { sym: '$U, V$', desc: 'Matrici ortogonali dei vettori singolari sinistri e destri' },
              { sym: '$\\Sigma^+$', desc: 'Trasposta di $\\Sigma$ con il reciproco $1/\\sigma_i$ per ogni valore singolare non nullo' },
              { sym: '$\\mathbf{w}=X^+\\mathbf{y}$', desc: 'Soluzione ai minimi quadrati con norma euclidea minima' }
            ],
            validity: 'Funziona anche quando $X^T X$ non è invertibile (collinearità o $l < n+1$). Costo computazionale elevato per $n$ molto grande.',
            sourceRef: 'Slide ML-24 Linear (37) · ML-26 Linear (43)',
            examIds: ['T01']
          }
        },
        {
          id: 'u2_sse_grad',
          name: 'Gradiente SSE e Sistema delle Equazioni Normali',
          examTag: 'Slide Linear',
          family: 'linear_closed_form',
          scenario: 'Devi calcolare la derivata parziale dell’errore quadratico rispetto al peso $w_j$ e porre il gradiente a zero in forma matriciale:',
          latex: '\\frac{\\partial E(\\mathbf{w})}{\\partial w_j} = -2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\qquad (X^T X)\\mathbf{w} = X^T\\mathbf{y}',
          blindLatex: '-2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\qquad (X^T X)\\mathbf{w} = X^T\\mathbf{y}',
          confusables: [
            '+2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\qquad (X^T X)\\mathbf{w} = X^T\\mathbf{y}',
            '-2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w}), \\qquad (X X^T)\\mathbf{w} = X\\mathbf{y}',
            '-2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})^2\\,x_{p,j}, \\qquad (X^T X)\\mathbf{w} = X^T\\mathbf{y}'
          ],
          meaning: 'Annullare il gradiente della SSE porta al sistema lineare $(X^T X)\\mathbf{w} = X^T\\mathbf{y}$ (equazioni normali).',
          notationHint: 'Esercizio esplicito delle slide ("Make as an Exercise !!!"); $\\Delta w_j = -\\frac{\\partial E}{\\partial w_j}$.',
          tokens: ['\\frac{\\partial E}{\\partial w_j}', '=', '-2\\sum_{p=1}^{l}', '(y_p - \\mathbf{x}_p^T\\mathbf{w})', 'x_{p,j}'],
          distractors: ['+2\\sum_{p=1}^{l}', 'y_p'],
          cloze: {
            before: '\\frac{\\partial E(\\mathbf{w})}{\\partial w_j} = -2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,',
            after: '',
            answer: 'x_{p,j}',
            options: ['x_{p,j}', 'w_j', 'y_p', '(y_p - \\mathbf{x}_p^T\\mathbf{w})']
          },
          bug: {
            wrongLatex: '\\frac{\\partial E(\\mathbf{w})}{\\partial w_j} = +2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}',
            prompt: 'Quale segno è sbagliato in questa derivata parziale di $E(\\mathbf{w}) = \\sum_p (y_p - \\mathbf{x}_p^T\\mathbf{w})^2$?',
            options: ['Il segno $+2$ (deve essere $-2$)', 'Il segno meno dentro $(y_p - \\mathbf{x}_p^T\\mathbf{w})$', 'L’indice $p$ della sommatoria', 'La variabile $x_{p,j}$'],
            correctIndex: 0,
            explanation: 'Derivando $(y_p - \\mathbf{x}_p^T\\mathbf{w})^2$ rispetto a $w_j$ esce un fattore $-x_{p,j}$ per la regola della catena: quindi $-2\\sum_p (y_p - \\mathbf{x}_p^T\\mathbf{w})x_{p,j}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\delta_p = y_p - \\mathbf{x}_p^T\\mathbf{w}$', desc: 'Errore residuo sul pattern $p$' },
              { sym: '$x_{p,j}$', desc: '$j$-esima componente del vettore di input $\\mathbf{x}_p$' },
              { sym: '$(X^T X)\\mathbf{w} = X^T\\mathbf{y}$', desc: 'Sistema lineare delle Equazioni Normali ($n+1$ equazioni)' }
            ],
            validity: 'Funzione quadratica convessa: ogni punto con $\\nabla E(\\mathbf{w})=\\mathbf{0}$ è minimo globale.',
            sourceRef: 'Slide ML-24 Linear (36–42) · ML-26 Linear (42–50)',
            examIds: ['T01', 'T12']
          }
        },
        {
          id: 'u2_lms_online',
          name: 'Regola LMS On-line / SGD (Widrow–Hoff)',
          examTag: 'Slide Linear',
          family: 'gd_updates',
          scenario: 'Aggiorni i pesi dopo ogni singolo pattern $p$ (anziché sommare su tutto il dataset $TR$) usando la discesa del gradiente stocastica:',
          latex: '\\Delta_p w_j = 2(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\qquad \\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta_p\\mathbf{w}',
          blindLatex: '\\Delta_p w_j = 2(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\quad \\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta_p\\mathbf{w}',
          confusables: [
            '\\Delta_p w_j = 2\\sum_{p=1}^l (y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\quad \\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta_p\\mathbf{w}',
            '\\Delta_p w_j = -2(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\quad \\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta_p\\mathbf{w}',
            '\\Delta_p w_j = 2(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,w_j, \\quad \\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta_p\\mathbf{w}'
          ],
          meaning: 'Aggiornamento stocastico per singolo pattern $p$: segue la direzione del gradiente locale negativo $-\\nabla E_p(\\mathbf{w})$.',
          notationHint: 'Nessuna sommatoria su $l$: il fattore $2$ può essere assorbito in $\\eta$.',
          tokens: ['\\Delta_p w_j', '=', '2', '(y_p - \\mathbf{x}_p^T\\mathbf{w})', 'x_{p,j}'],
          distractors: ['\\sum_{p=1}^{l}', '-2'],
          cloze: {
            before: '\\Delta_p w_j = -\\frac{\\partial E_p(\\mathbf{w})}{\\partial w_j} = ',
            after: '(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}',
            answer: '2',
            options: ['2', '-2', '\\frac{1}{l}', '2\\sum_{p=1}^l']
          },
          bug: {
            wrongLatex: '\\Delta_p w_j = -2(y_p - \\mathbf{x}_p^T\\mathbf{w})\\,x_{p,j}, \\quad \\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta_p\\mathbf{w}',
            prompt: 'Con questo segno, l’aggiornamento $\\mathbf{w} + \\eta\\Delta_p\\mathbf{w}$ fa aumentare l’errore invece di ridurlo. Qual è il termine errato?',
            options: ['-2', 'x_{p,j}', '\\eta', '\\mathbf{x}_p^T\\mathbf{w}'],
            correctIndex: 0,
            explanation: 'Poiché $\\Delta_p w_j = -\\partial E_p/\\partial w_j$ e la derivata porta già un segno meno, i due segni meno si cancellano: $+2(y_p - \\mathbf{x}_p^T\\mathbf{w})x_{p,j}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$E_p(\\mathbf{w})$', desc: 'Errore quadratico sul singolo pattern $p$: $(y_p - \\mathbf{x}_p^T\\mathbf{w})^2$' },
              { sym: '$\\Delta_p\\mathbf{w}$', desc: 'Direzione di aggiornamento per il pattern $p$ (senza somma su $l$)' },
              { sym: '$\\eta$', desc: 'Learning rate (piccolo e decrescente per convergenza stocastica)' }
            ],
            validity: 'Efficace su dataset molto grandi o in streaming; richiede shuffling dei pattern per evitare drift ciclici.',
            sourceRef: 'Slide ML-24 Linear (48) · ML-26 Linear (55)',
            examIds: ['T01']
          }
        },
        {
          id: 'u2_ltu_threshold',
          name: 'Classificatore Lineare (LTU) e Soglia −w₀',
          examTag: 'Slide Linear',
          family: 'linear_closed_form',
          scenario: 'Vuoi scrivere la regola di decisione di una Linear Threshold Unit evidenziando il ruolo del termine di bias $w_0$ come soglia:',
          latex: 'h(\\mathbf{x}) = \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x} + w_0), \\qquad \\mathbf{w}^T\\mathbf{x} + w_0 \\ge 0 \\iff \\mathbf{w}^T\\mathbf{x} \\ge -w_0',
          blindLatex: '\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x} + w_0), \\quad \\mathbf{w}^T\\mathbf{x} \\ge -w_0',
          confusables: [
            '\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x} + w_0), \\quad \\mathbf{w}^T\\mathbf{x} \\ge +w_0',
            '\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x} - w_0), \\quad \\mathbf{w}^T\\mathbf{x} \\ge -w_0',
            '\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x} + w_0), \\quad \\|\\mathbf{w}\\| \\ge -w_0'
          ],
          meaning: 'Il bias $w_0$ sposta l’iperpiano fuori dall’origine: la soglia di attivazione sul prodotto scalare $\\mathbf{w}^T\\mathbf{x}$ è esattamente $-w_0$.',
          notationHint: 'Assorbendo $w_0$ nel vettore $\\mathbf{w}$ con input fittizio $x_0 = 1$, si scrive compattamente $\\mathbf{w}^T\\mathbf{x} \\ge 0$.',
          tokens: ['\\mathbf{w}^T\\mathbf{x} + w_0 \\ge 0', '\\iff', '\\mathbf{w}^T\\mathbf{x}', '\\ge', '-w_0'],
          distractors: ['+w_0', '\\le'],
          cloze: {
            before: '\\mathbf{w}^T\\mathbf{x} + w_0 \\ge 0 \\iff \\mathbf{w}^T\\mathbf{x} \\ge ',
            after: '',
            answer: '-w_0',
            options: ['-w_0', '+w_0', '0', '\\frac{1}{w_0}']
          },
          bug: {
            wrongLatex: '\\mathbf{w}^T\\mathbf{x} + w_0 \\ge 0 \\iff \\mathbf{w}^T\\mathbf{x} \\ge w_0',
            prompt: 'Quale errore algebrico è presente nel passaggio dal bias alla soglia (threshold)?',
            options: ['Manca il segno meno davanti a $w_0$ ($-w_0$)', 'Il verso deve essere $\\le$', 'Manca la norma $\\|\\mathbf{w}\\|$', 'Serve $\\mathbf{w}\\mathbf{x}^T$'],
            correctIndex: 0,
            explanation: 'Portando $+w_0$ a destra della disuguaglianza cambia segno: $\\mathbf{w}^T\\mathbf{x} \\ge -w_0$ (quindi $-w_0$ è la soglia).'
          },
          anatomy: {
            symbols: [
              { sym: '$w_0$', desc: 'Bias (peso associato all’input costante $x_0 = 1$)' },
              { sym: '$-w_0$', desc: 'Soglia (threshold) di decisione del classificatore lineare' },
              { sym: '$\\mathrm{sign}(\\cdot)$', desc: 'Funzione segno ($+1$ o $-1$)' }
            ],
            validity: 'Senza $w_0$ l’iperpiano è vincolato a passare per l’origine (es. non separa neanche semplici traslazioni).',
            sourceRef: 'Slide ML-24 Linear (23–25) · ML-26 Linear (28–30)',
            examIds: []
          }
        },
        {
          id: 'u2_hyperplane_ortho',
          name: 'Ortogonalità di w all’Iperpiano',
          examTag: 'Slide Linear',
          family: 'linear_closed_form',
          scenario: 'Dati due punti qualsiasi $\\mathbf{x}_a, \\mathbf{x}_b$ che giacciono sull’iperpiano separatore, quale relazione algebrica dimostra che $\\mathbf{w}$ è ortogonale al confine?',
          latex: '\\mathbf{w}^T\\mathbf{x}_a + w_0 = 0,\\; \\mathbf{w}^T\\mathbf{x}_b + w_0 = 0 \\implies \\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0',
          blindLatex: '\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0',
          confusables: [
            '\\mathbf{w}^T(\\mathbf{x}_a + \\mathbf{x}_b) = 0',
            '\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = -w_0',
            '(\\mathbf{x}_a - \\mathbf{x}_b)^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0'
          ],
          meaning: 'Sottraendo le equazioni di due punti sul confine si elimina $w_0$: il prodotto scalare nullo prova che $\\mathbf{w}$ è perpendicolare a ogni vettore dell’iperpiano.',
          notationHint: 'Base geometrica usata sia nei modelli lineari sia nel calcolo del margine SVM.',
          tokens: ['\\mathbf{w}^T', '(', '\\mathbf{x}_a - \\mathbf{x}_b', ')', '=', '0'],
          distractors: ['\\mathbf{x}_a + \\mathbf{x}_b', '-w_0'],
          cloze: {
            before: '\\mathbf{w}^T\\mathbf{x}_a + w_0 = 0,\\; \\mathbf{w}^T\\mathbf{x}_b + w_0 = 0 \\implies \\mathbf{w}^T(',
            after: ') = 0',
            answer: '\\mathbf{x}_a - \\mathbf{x}_b',
            options: ['\\mathbf{x}_a - \\mathbf{x}_b', '\\mathbf{x}_a + \\mathbf{x}_b', '\\mathbf{x}_a \\cdot \\mathbf{x}_b', '\\mathbf{w} - \\mathbf{x}_a']
          },
          bug: {
            wrongLatex: '\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = w_0',
            prompt: 'Sottraendo $\\mathbf{w}^T\\mathbf{x}_b + w_0 = 0$ da $\\mathbf{w}^T\\mathbf{x}_a + w_0 = 0$, cosa c’è di sbagliato a destra?',
            options: ['Deve essere $0$ perché $w_0 - w_0 = 0$', 'Deve essere $2w_0$', 'Deve essere $\\|\\mathbf{w}\\|$', 'Deve essere $-w_0$'],
            correctIndex: 0,
            explanation: 'Il bias $w_0$ si cancella nella sottrazione: $\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0 \\implies \\mathbf{w} \\perp (\\mathbf{x}_a - \\mathbf{x}_b)$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{x}_a, \\mathbf{x}_b$', desc: 'Due punti arbitrari appartenenti all’iperpiano $\\mathbf{w}^T\\mathbf{x}+w_0=0$' },
              { sym: '$\\mathbf{x}_a - \\mathbf{x}_b$', desc: 'Vettore parallelo (giacente) sull’iperpiano' }
            ],
            validity: 'Vale in qualunque dimensione $\\mathbb{R}^n$ e permette di definire il versore normale $\\mathbf{w}/\\|\\mathbf{w}\\|$.',
            sourceRef: 'Slide ML-24 Linear (28) · ML-26 Linear (33)',
            examIds: ['T01']
          }
        },
        {
          id: 'u2_elastic_net',
          name: 'Regolarizzazione Elastic Net (L1 + L2)',
          examTag: 'Slide Linear',
          family: 'regularization',
          scenario: 'Vuoi combinare la sparsità di Lasso ($L_1$) con la stabilità su feature correlate di Ridge ($L_2$) nella stessa funzione obiettivo:',
          latex: '\\mathrm{Loss}_{\\mathrm{EN}}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda_1\\|\\mathbf{w}\\|_1 + \\lambda_2\\|\\mathbf{w}\\|_2^2',
          blindLatex: 'E(\\mathbf{w}) + \\lambda_1\\|\\mathbf{w}\\|_1 + \\lambda_2\\|\\mathbf{w}\\|_2^2',
          confusables: [
            'E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|_2^2',
            'E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|_1',
            'E(\\mathbf{w}) - \\lambda_1\\|\\mathbf{w}\\|_1 - \\lambda_2\\|\\mathbf{w}\\|_2^2'
          ],
          meaning: 'Elastic Net combina penalità $L_1$ e $L_2$ bilanciando selezione delle feature e shrinkage liscio.',
          notationHint: 'Citata esplicitamente nelle slide di regolarizzazione accanto a Ridge e Lasso.',
          tokens: ['E(\\mathbf{w})', '+', '\\lambda_1\\|\\mathbf{w}\\|_1', '+', '\\lambda_2\\|\\mathbf{w}\\|_2^2'],
          distractors: ['-', '\\|\\mathbf{w}\\|_\\infty'],
          cloze: {
            before: '\\mathrm{Loss}_{\\mathrm{EN}}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda_1\\|\\mathbf{w}\\|_1 + ',
            after: '',
            answer: '\\lambda_2\\|\\mathbf{w}\\|_2^2',
            options: ['\\lambda_2\\|\\mathbf{w}\\|_2^2', '\\lambda_2\\|\\mathbf{w}\\|_\\infty', '-\\lambda_2\\|\\mathbf{w}\\|_2^2', '\\lambda_2\\mathbf{w}']
          },
          bug: {
            wrongLatex: '\\mathrm{Loss}_{\\mathrm{EN}}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda_1\\|\\mathbf{w}\\|_1 - \\lambda_2\\|\\mathbf{w}\\|_2^2',
            prompt: 'Quale segno distrugge l’effetto di penalizzazione $L_2$ in questa Elastic Net?',
            options: ['Il segno meno $-\\lambda_2\\|\\mathbf{w}\\|_2^2$', 'Il segno $+\\lambda_1$', 'Il quadrato su $\\|\\mathbf{w}\\|_2^2$', 'Il termine $E(\\mathbf{w})$'],
            correctIndex: 0,
            explanation: 'Entrambe le penalità $L_1$ e $L_2$ devono essere sommate con segno positivo ($+\\lambda_1\\|\\mathbf{w}\\|_1 + \\lambda_2\\|\\mathbf{w}\\|_2^2$).'
          },
          anatomy: {
            symbols: [
              { sym: '$\\lambda_1\\|\\mathbf{w}\\|_1$', desc: 'Termine Lasso che promuove sparsità ($w_j = 0$)' },
              { sym: '$\\lambda_2\\|\\mathbf{w}\\|_2^2$', desc: 'Termine Ridge che stabilizza feature correlate' }
            ],
            validity: 'Combina i vantaggi di $L_1$ e $L_2$ al costo di gestire due iperparametri di regolarizzazione.',
            sourceRef: 'Slide ML-24 Linear (80) · ML-26 Linear (92)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_lms_normal_eq',
          examTag: 'Exercise Slide Linear',
          prompt: 'Ordina i 4 passaggi della derivazione del gradiente SSE fino alle Equazioni Normali (esercizio esplicito delle slide):',
          steps: [
            'Scrivere la SSE: $E(\\mathbf{w}) = \\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})^2 = \\|\\mathbf{y} - X\\mathbf{w}\\|^2$.',
            'Derivare rispetto a $w_j$: $\\frac{\\partial E}{\\partial w_j} = -2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})x_{p,j}$.',
            'Porre il gradiente a zero in forma matriciale: $-2X^T(\\mathbf{y} - X\\mathbf{w}) = \\mathbf{0} \\iff (X^T X)\\mathbf{w} = X^T\\mathbf{y}$.',
            'Se $X^T X$ è invertibile ricavare $\\mathbf{w} = (X^T X)^{-1}X^T\\mathbf{y}$; altrimenti usare la pseudoinversa SVD $X^+ = V\\Sigma^+ U^T$.'
          ],
          explanation: 'Esercizio chiave di ML-24/26 Linear: dalla derivata per componente si ottiene il sistema $(X^T X)\\mathbf{w} = X^T\\mathbf{y}$ e poi la soluzione chiusa o SVD.'
        },
        {
          id: 'drv_tikhonov_wd',
          examTag: 'Exercise Slide Linear',
          prompt: 'Ordina i 4 passaggi per derivare la regola del Weight Decay dalla loss regolarizzata di Tikhonov:',
          steps: [
            'Definire la loss regolarizzata: $\\mathrm{Loss}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|_2^2$.',
            'Calcolare il gradiente separando data term e penalty term: $\\nabla\\mathrm{Loss}(\\mathbf{w}) = \\nabla E(\\mathbf{w}) + 2\\lambda\\mathbf{w}$.',
            'Applicare la discesa del gradiente con passo $\\eta$: $\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta\\mathbf{w}_{\\mathrm{data}} - 2\\lambda' + '\\mathbf{w}$ (con $\\lambda$ che assorbe $\\eta$).',
            'Raccogliere $\\mathbf{w}$: $\\mathbf{w}_{\\mathrm{new}} = (1 - 2\\lambda)\\mathbf{w} + \\eta\\,\\Delta\\mathbf{w}_{\\mathrm{data}}$, che riduce i pesi a ogni passo.'
          ],
          explanation: 'Esercizio delle slide di Tikhonov: derivare $\\lambda\\|\\mathbf{w}\\|^2$ produce $-2\\lambda\\mathbf{w}$, cioè il fattore di decadimento $(1 - 2\\lambda)$ sui pesi.'
        },
        {
          id: 'drv_ortho_hyperplane',
          examTag: 'Slide Linear',
          prompt: 'Ordina i 3 passaggi che dimostrano l’ortogonalità del vettore dei pesi $\\mathbf{w}$ all’iperpiano separatore:',
          steps: [
            'Prendere due punti distinti $\\mathbf{x}_a, \\mathbf{x}_b$ sull’iperpiano: $\\mathbf{w}^T\\mathbf{x}_a + w_0 = 0$ e $\\mathbf{w}^T\\mathbf{x}_b + w_0 = 0$.',
            'Sottrarre le due equazioni membro a membro eliminando il bias $w_0$: $\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0$.',
            'Concludere che $\\mathbf{w}$ è perpendicolare a ogni vettore $(\\mathbf{x}_a - \\mathbf{x}_b)$ giacente sull’iperpiano.'
          ],
          explanation: 'La dimostrazione in 3 righe delle slide prova che $\\mathbf{w}$ punta sempre ortogonalmente alla superficie di decisione.'
        }
      ],
      traps: [
        {
          type: 'polar_tf',
          id: 'ptf_lms_sign_loss',
          examTag: 'Slide Linear',
          trueVersion: {
            isTrue: true,
            statement: 'Quando si addestra un classificatore lineare con LMS, la loss quadratica usa l’uscita lineare $\\mathbf{x}_p^T\\mathbf{w}$ e non la soglia discontinua $\\mathrm{sign}(\\mathbf{x}_p^T\\mathbf{w})$.',
            reasons: [
              'Usare $\\mathbf{x}_p^T\\mathbf{w}$ mantiene la loss liscia e convessa in training; $\\mathrm{sign}(\\cdot)$ si applica solo in predizione.',
              'Perché la funzione $\\mathrm{sign}(\\cdot)$ restituisce numeri complessi incompatibili con i target binari.',
              'Perché in classificazione binaria non è mai consentito applicare una soglia in fase di test.'
            ],
            correctReason: 0,
            explanation: 'VERO (ML-24 slide 34 / ML-26 slide 40): si minimizza $\\sum (y_p - \\mathbf{x}_p^T\\mathbf{w})^2$ per avere derivabilità, e si soglia con $\\mathrm{sign}$ solo per decidere la classe.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Nel training LMS di un classificatore lineare conviene inserire direttamente $\\mathrm{sign}(\\mathbf{x}_p^T\\mathbf{w})$ dentro la somma dei quadrati per ottimizzare col gradiente.',
            reasons: [
              '$\\mathrm{sign}(\\cdot)$ è discontinua con derivata nulla quasi ovunque: in LMS si minimizza su $\\mathbf{x}_p^T\\mathbf{w}$ e si soglia a test.',
              'Perché $\\mathbf{x}_p^T\\mathbf{w}$ non è una funzione differenziabile rispetto ai pesi $\\mathbf{w}$.',
              'Perché LMS può essere usato solo in regressione e mai per addestrare classificatori binari.'
            ],
            correctReason: 0,
            explanation: 'FALSO (ML-24 slide 34 / ML-26 slide 40): inserire $\\mathrm{sign}$ distrugge la differenziabilità; si usa l’uscita lineare in training.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_loss_vs_error',
          examTag: 'Slide Linear',
          prompts: [
            'Da Tikhonov in poi nel corso, qual è la distinzione terminologica precisa tra $\\mathrm{Loss}(\\mathbf{w})$ ed $E(\\mathbf{w})$?',
            'Perché dopo l’introduzione della regolarizzazione, "Loss" ed "Error" ($E$) non sono più sinonimi nelle slide?',
            'Come si differenziano $\\mathrm{Loss}(\\mathbf{w})$ e il termine $E(\\mathbf{w})$ in un modello regolarizzato?'
          ],
          correctVariants: [
            '$\\mathrm{Loss}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|^2$ è l’obiettivo di training regolarizzato, mentre $E(\\mathbf{w})$ misura il solo errore sui dati (usato in valutazione).',
            'La Loss comprende sia il data term $E(\\mathbf{w})$ sia la penalità di regolarizzazione, mentre $E(\\mathbf{w})$ (Error/Risk) valuta solo lo scarto dalle etichette.',
            'Durante il training si minimizza $\\mathrm{Loss}(\\mathbf{w})$ (con penalità $\\lambda$), mentre su VL e TS si confrontano i modelli tramite il solo errore $E(\\mathbf{w})$.'
          ],
          plausibleDistractors: [
            '$E(\\mathbf{w})$ include sempre la penalità $\\lambda\\|\\mathbf{w}\\|^2$, mentre $\\mathrm{Loss}(\\mathbf{w})$ indica esclusivamente la loss 0–1 sul test set.',
            'Loss indica l’errore di regressione (MSE) mentre Error indica esclusivamente l’errore di classificazione (Accuracy).',
            'Loss si calcola su un singolo pattern e Error si calcola sempre sull’intero test set dopo l’aggiunta di rumore.',
            'Non esiste alcuna differenza: anche con Tikhonov si confrontano i modelli su Validation Set includendo $\\lambda\\|\\mathbf{w}\\|^2$.',
            '$E(\\mathbf{w})$ è la norma dei pesi $\\|\\mathbf{w}\\|^2$, mentre $\\mathrm{Loss}(\\mathbf{w})$ è il learning rate $\\eta$.'
          ],
          explanation: 'Slide ML-24 Linear (69) / ML-26 (80): la Loss include la penalità di regolarizzazione per il training; l’errore/rischio $E$ misura la sola prestazione sui dati.'
        },
        {
          type: 'concept_card',
          id: 'cc_l1_nondiff',
          examTag: 'Slide Linear',
          prompts: [
            'Oltre alla forma geometrica a rombo, quale difficoltà algoritmica introduce la penalità $L_1$ (Lasso) rispetto a $L_2$ (Ridge)?',
            'Perché Lasso ($\\lambda\\sum_j |w_j|$) non ammette la semplice soluzione chiusa né il gradiente classico di Ridge?',
            'Qual è il principale limite analitico della norma $L_1$ evidenziato nelle slide di regolarizzazione?'
          ],
          correctVariants: [
            '$|w_j|$ non è differenziabile in $w_j = 0$: manca una soluzione chiusa elementare e servono algoritmi di ottimizzazione dedicati.',
            '$L_1$ non è liscia sugli assi coordinati (spigoli del rombo): manca la derivata in $0$ e servono metodi dedicati (es. subgradiente).',
            'A differenza di $\\|\\mathbf{w}\\|_2^2$ (liscia e con forma chiusa), $\\|\\mathbf{w}\\|_1$ non è differenziabile in zero e richiede risolutori specifici.'
          ],
          plausibleDistractors: [
            'La penalità $L_1$ è non convessa e produce sempre un numero infinito di massimi locali.',
            'La penalità $L_1$ costringe tutti i pesi a essere strettamente positivi impedendo la separazione di classi bilanciate.',
            'La norma $L_1$ aumenta il numero di parametri effettivi rendendo la matrice $X^T X$ di dimensione $l \\times l$.',
            'Lasso non funziona con più di 2 feature di ingresso perché il rombo esiste solo in $\\mathbb{R}^2$.',
            'La penalità $L_1$ converge sempre più velocemente di Ridge tramite una singola inversione matriciale.'
          ],
          explanation: 'Slide ML-24 Linear (80) / ML-26 (92): il valore assoluto rende la loss $L_1$ non differenziabile in $w_j=0$, richiedendo ottimizzatori dedicati.'
        },
        {
          type: 'concept_card',
          id: 'cc_lbe_critique',
          examTag: 'Slide Linear',
          prompts: [
            'Quali sono i due limiti strutturali della Linear Basis Expansion (LBE) evidenziati nelle slide rispetto alle Reti Neurali?',
            'Perché le slide definiscono la LBE un "dictionary approach" e quale rischio comporta aumentare il numero di basi $K$?',
            'Qual è la critica principale del corso alle espansioni lineari in funzioni di base fisse $\\phi_k(\\mathbf{x})$?'
          ],
          correctVariants: [
            'Le basi $\\phi_k$ sono fissate a priori (non adattive come nelle NN), e con $K > n$ crescono curse of dimensionality e overfitting.',
            'LBE fissa le feature prima dei dati (non adattive); servono molte basi $K$, aumentando dimensionalità, costo e rischio overfitting.',
            'Due limiti: (1) basi fisse non apprese dai dati (vs basi adattive MLP); (2) proliferazione di parametri e curse of dimensionality al crescere di $K$.'
          ],
          plausibleDistractors: [
            'LBE rende il problema non lineare nei parametri $\\mathbf{w}$, impedendo l’uso delle equazioni normali e di Ridge.',
            'LBE non può mai rappresentare funzioni non lineari nello spazio originale degli input $\\mathbf{x}$.',
            'LBE richiede sempre di calcolare il prodotto scalare tra tutte le coppie di esempi del training set ($O(l^2)$).',
            'LBE funziona esclusivamente su input booleani e non supporta variabili reali continue.',
            'Le funzioni di base $\\phi_k$ vengono modificate via backpropagation a ogni epoca, causando vanishing gradient.'
          ],
          explanation: 'Slide ML-24 Linear (68) / ML-26 (77): LBE usa basi fisse (<em>dictionary approach</em>) e soffre l’esplosione dimensionale; le NN superano il limite apprendendo basi adattive.'
        },
        {
          type: 'concept_card',
          id: 'cc_multiclass_ova_ava',
          examTag: 'Slide Linear',
          prompts: [
            'Nel multi-classe con $K$ classi, quanti classificatori binari addestrano OVA (One-vs-All) e AVA (All-vs-All / One-vs-One), e cos’è il Masking?',
            'Confrontando OVA e AVA per $K$ classi nelle slide sui modelli lineari, qual è il numero esatto di classificatori binari nei due schemi?',
            'Quale difetto può colpire la regressione lineare 1-of-K su più classi e come si differenziano OVA ($K$) e AVA?'
          ],
          correctVariants: [
            'OVA allena $K$ classificatori (1 vs resto), AVA $K(K-1)/2$ (a coppie); nel Masking una classe centrale viene oscurata dalle altre.',
            'OVA usa $K$ binari e AVA usa $\\binom{K}{2} = K(K-1)/2$ coppie (non $K(K-1)$); in regressione lineare multi-classe una classe può essere "mascherata" dalle altre.',
            'One-vs-All richiede $K$ modelli, All-vs-All richiede $K(K-1)/2$ modelli a coppie; il Masking nasconde una classe intermedia rendendola mai vincente.'
          ],
          plausibleDistractors: [
            'OVA addestra $K(K-1)$ classificatori e AVA ne addestra esattamente $2^K$; il Masking è il dropout applicato ai pesi.',
            'OVA usa sempre un solo iperpiano per tutte le $K$ classi, mentre AVA usa $K$ iperpiani paralleli tra loro.',
            'AVA richiede $K^2$ classificatori e garantisce che non esistano mai zone di ambiguità tra i voti.',
            'Il Masking è la tecnica di BERT che oscura token nel testo e non ha nulla a che fare coi modelli lineari.',
            'OVA e AVA addestrano entrambi esattamente $K-1$ classificatori indipendentemente dal numero di classi.'
          ],
          explanation: 'Slide ML-24 Linear (83–84) / ML-26 (95–96): OVA = $K$, AVA = $K(K-1)/2$ (trabocchetto slide!); nella regressione lineare multi-classe una classe intermedia può subire Masking.'
        },
        {
          type: 'concept_card',
          id: 'cc_scenarios_lin',
          examTag: 'Slide Linear',
          prompts: [
            'Nel confronto Scenario 1 vs Scenario 2 (HTF nelle slide), quando il classificatore lineare ai minimi quadrati è quasi ottimo e quando è troppo rigido?',
            'Come si comporta il modello lineare tra Scenario 1 (1 Gaussiana per classe) e Scenario 2 (mistura di 10 Gaussiane per classe)?',
            'Perché il confine lineare fallisce nello Scenario 2 e cosa significa la "scaling freedom" ($K\\mathbf{w}$) di un iperpiano?'
          ],
          correctVariants: [
            'Scenario 1 (1 Gaussiana/classe): confine lineare quasi ottimo; Scenario 2 (mistura 10 Gaussiane): alto bias. $K\\mathbf{w}$ ($K>0$) mantiene il confine.',
            'Con 1 Gaussiana per classe il confine ottimo di Bayes è lineare (LS quasi ideale); con misture di Gaussiane il confine vero è non lineare e il modello lineare ha alto bias.',
            'Scenario 1 favorisce i modelli lineari (bassa varianza, bias minimo); Scenario 2 richiede modelli flessibili (es. K-NN/MLP) perché il confine ottimo è curvo.'
          ],
          plausibleDistractors: [
            'Nello Scenario 1 il modello lineare va sempre in overfitting, mentre nello Scenario 2 raggiunge l’errore di Bayes esatto.',
            'Moltiplicare $\\mathbf{w}$ e $w_0$ per una costante $K > 0$ ruota l’iperpiano di $90^\\circ$ cambiando tutte le predizioni.',
            'In entrambi gli scenari il classificatore lineare raggiunge sempre errore $0$ grazie alla proprietà di massima verosimiglianza.',
            'Nello Scenario 2 basta aumentare il learning rate $\\eta$ per curvare l’iperpiano lineare attorno alle 10 Gaussiane.',
            'La scaling freedom implica che un modello lineare abbia $K$ parametri liberi aggiuntivi indipendenti da $n$.'
          ],
          explanation: 'Slide ML-24 Linear (57, 106) / ML-26: 1 Gaussiana/classe $\\implies$ lineare quasi Bayes-ottimo; mistura di 10 Gaussiane $\\implies$ lineare troppo rigido (alto bias).'
        }
      ]
    },

    // =========================================================================
    // UNIT 3 — K-Nearest Neighbors (ML-24 & ML-26)
    // =========================================================================
    3: {
      extraSummaryPoints: [
        'K-NN pesato in classificazione somma $1_{v,y_i}/d(\\mathbf{x},\\mathbf{x}_i)^2$ sui vicini (se $d=0$ ritorna subito $y_i$).',
        'K-NN NON ha 1 solo parametro: i parametri effettivi sono $\\approx l/K$ (curva a U da $K=l \\equiv M=0$ a $K=1$ overfitting).',
        'Inductive bias del K-NN: scelta della metrica (Euclidea, Manhattan, Hamming) + ipotesi di località (local smoothness).'
      ],
      extraPlotIds: ['knn_u_curve'],
      formulas: [
        {
          id: 'u3_knn_weighted_class',
          name: 'K-NN Pesato con la distanza (Classificazione)',
          examTag: 'Slide ML-26 K-NN',
          family: 'knn_rules',
          scenario: 'Vuoi applicare la regola K-NN pesata con l’inverso del quadrato della distanza in un problema di CLASSIFICAZIONE (formula esatta delle slide):',
          latex: 'h(\\mathbf{x}) = \\arg\\max_v \\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} 1_{v, y_i} \\cdot \\frac{1}{d(\\mathbf{x}, \\mathbf{x}_i)^2}',
          blindLatex: '\\arg\\max_v \\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} 1_{v, y_i} \\cdot \\frac{1}{d(\\mathbf{x}, \\mathbf{x}_i)^2}',
          confusables: [
            '\\frac{\\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} y_i / d(\\mathbf{x}, \\mathbf{x}_i)^2}{\\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} 1 / d(\\mathbf{x}, \\mathbf{x}_i)^2}',
            '\\arg\\max_v \\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} 1_{v, y_i} \\cdot d(\\mathbf{x}, \\mathbf{x}_i)^2',
            '\\arg\\min_v \\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} 1_{v, y_i} \\cdot \\frac{1}{d(\\mathbf{x}, \\mathbf{x}_i)^2}'
          ],
          meaning: 'Ogni vicino vota la propria classe con peso $1/d^2$ (se $d(\\mathbf{x},\\mathbf{x}_i)=0$ per un vicino, si ritorna direttamente $y_i$); rende K-NN più robusto a $K$ grandi.',
          notationHint: 'Non serve dividere per $\\sum w_i$ perché il denominatore è costante rispetto alla classe $v$ in $\\arg\\max_v$.',
          tokens: ['\\arg\\max_v', '\\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})}', '1_{v, y_i}', '\\cdot', '\\frac{1}{d(\\mathbf{x}, \\mathbf{x}_i)^2}'],
          distractors: ['\\arg\\min_v', 'd(\\mathbf{x}, \\mathbf{x}_i)^2'],
          cloze: {
            before: 'h(\\mathbf{x}) = \\arg\\max_v \\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} 1_{v, y_i} \\cdot ',
            after: '',
            answer: '\\frac{1}{d(\\mathbf{x}, \\mathbf{x}_i)^2}',
            options: ['\\frac{1}{d(\\mathbf{x}, \\mathbf{x}_i)^2}', 'd(\\mathbf{x}, \\mathbf{x}_i)^2', '\\frac{1}{K}', 'y_i']
          },
          bug: {
            wrongLatex: 'h(\\mathbf{x}) = \\arg\\max_v \\sum_{\\mathbf{x}_i \\in N_k(\\mathbf{x})} 1_{v, y_i} \\cdot d(\\mathbf{x}, \\mathbf{x}_i)^2',
            prompt: 'Questo peso premia i punti più LONTANI invece dei più vicini. Quale fattore va invertito?',
            options: ['d(\\mathbf{x}, \\mathbf{x}_i)^2 \\to \\frac{1}{d(\\mathbf{x}, \\mathbf{x}_i)^2}', '\\arg\\max_v \\to \\arg\\min_v', '1_{v, y_i} \\to y_i', 'N_k(\\mathbf{x}) \\to TR'],
            correctIndex: 0,
            explanation: 'I vicini più prossimi devono pesare di più: il peso è l’inverso del quadrato della distanza $1/d(\\mathbf{x},\\mathbf{x}_i)^2$.'
          },
          anatomy: {
            symbols: [
              { sym: '$1_{v, y_i}$', desc: 'Indicatrice: vale $1$ se il vicino $i$ ha classe $y_i = v$, $0$ altrimenti' },
              { sym: '$1 / d(\\mathbf{x}, \\mathbf{x}_i)^2$', desc: 'Peso inversamente proporzionale al quadrato della distanza' },
              { sym: 'Caso $d=0$', desc: 'Se $\\mathbf{x}$ coincide con un punto di $TR$, si restituisce direttamente $y_i$' }
            ],
            validity: 'Riduce la sensibilità alla scelta di $K$ (anche con $K=l$ globale i punti lontani pesano quasi zero — Shepard’s method).',
            sourceRef: 'Slide ML-24 Linear-KNN (103) · ML-26 K-NN (15)',
            examIds: []
          }
        },
        {
          id: 'u3_curse_density',
          name: 'Curse of Dimensionality: Densità Campionaria',
          examTag: 'Slide ML-26 K-NN',
          family: 'knn_rules',
          scenario: 'Vuoi esprimere come varia la densità campionaria effettiva al crescere della dimensione $n$ (e perché 100 punti in $\\mathbb{R}^1$ diventano $100^{10}$ in $\\mathbb{R}^{10}$):',
          latex: '\\mathrm{Sampling\\;density} \\propto l^{1/n}, \\qquad \\mathrm{vol}(s) = s^n',
          blindLatex: 'l^{1/n}, \\qquad \\mathrm{vol}(s) = s^n',
          confusables: [
            'l^{n}, \\qquad \\mathrm{vol}(s) = n\\cdot s',
            '\\frac{l}{n}, \\qquad \\mathrm{vol}(s) = s/n',
            'n^{1/l}, \\qquad \\mathrm{vol}(s) = n^s'
          ],
          meaning: 'Per mantenere la stessa densità di 100 punti in 1D dentro uno spazio $n$-dimensionale servono $100^n$ esempi; un cubo di lato $s=0.3$ in 10D copre solo $(0.3)^{10} \\approx 0.0006\\%$ del volume.',
          notationHint: 'Duale di $s = r^{1/n}$: la taglia campionaria necessaria cresce esponenzialmente con $n$.',
          tokens: ['\\mathrm{density}', '\\propto', 'l^{1/n}', ',', '\\mathrm{vol}', '=', 's^n'],
          distractors: ['l^n', 'l/n'],
          cloze: {
            before: '\\mathrm{Sampling\\;density} \\propto ',
            after: '\\quad (\\text{es. } 100 \\text{ in } \\mathbb{R}^1 \\Rightarrow 100^{10} \\text{ in } \\mathbb{R}^{10})',
            answer: 'l^{1/n}',
            options: ['l^{1/n}', 'l^n', '\\frac{l}{n}', 'n^{1/l}']
          },
          bug: {
            wrongLatex: '\\mathrm{Sampling\\;density} \\propto \\frac{l}{n}',
            prompt: 'Questa formula sottostima drasticamente la curse of dimensionality (crescita lineare invece che esponenziale in $n$). Qual è la legge corretta?',
            options: ['l^{1/n}', 'l \\cdot n', 'n / l', '\\log(l)/n'],
            correctIndex: 0,
            explanation: 'Il volume scala come $s^n$, quindi la densità lineare equivalente per dimensione scala come $l^{1/n}$ (servono $l_1^n$ punti in $\\mathbb{R}^n$).'
          },
          anatomy: {
            symbols: [
              { sym: '$l$', desc: 'Numero totale di esempi nel training set' },
              { sym: '$n$', desc: 'Dimensione dello spazio delle feature' },
              { sym: '$s^n$', desc: 'Volume di un sottocubo di lato $s \\in (0,1)$ dentro $[0,1]^n$' }
            ],
            validity: 'In alta dimensione tutti i punti diventano quasi equidistanti e gli intorni $N_k$ non sono più locali, degradando K-NN.',
            sourceRef: 'Slide ML-24 Linear-KNN (117–119) · ML-26 K-NN (29–31)',
            examIds: ['T05']
          }
        },
        {
          id: 'u3_1nn_euclid',
          name: 'Regola 1-NN e Distanza Euclidea',
          examTag: 'Slide ML-26 K-NN',
          family: 'knn_rules',
          scenario: 'Vuoi individuare l’indice $i(\\mathbf{x})$ del singolo vicino più prossimo usando la distanza Euclidea in $\\mathbb{R}^n$:',
          latex: 'i(\\mathbf{x}) = \\arg\\min_p d(\\mathbf{x}, \\mathbf{x}_p), \\qquad d(\\mathbf{x}, \\mathbf{x}_p) = \\sqrt{\\sum_{t=1}^{n}(x_t - x_{p,t})^2}',
          blindLatex: '\\arg\\min_p \\sqrt{\\sum_{t=1}^{n}(x_t - x_{p,t})^2}',
          confusables: [
            '\\arg\\max_p \\sqrt{\\sum_{t=1}^{n}(x_t - x_{p,t})^2}',
            '\\arg\\min_p \\sum_{t=1}^{n}(x_t - x_{p,t})',
            '\\arg\\min_p \\frac{1}{n}\\sum_{t=1}^{n} x_t x_{p,t}'
          ],
          meaning: 'La regola 1-NN assegna al punto query $\\mathbf{x}$ il target del punto di training più vicino secondo la metrica Euclidea, inducendo una tassellazione di Voronoi.',
          notationHint: 'Ha errore di training sempre $0$ (se non esistono duplicati con etichette opposte), ma alta varianza.',
          tokens: ['i(\\mathbf{x})', '=', '\\arg\\min_p', '\\sqrt{\\sum_{t=1}^{n}(x_t - x_{p,t})^2}'],
          distractors: ['\\arg\\max_p', 'x_t + x_{p,t}'],
          cloze: {
            before: 'd(\\mathbf{x}, \\mathbf{x}_p) = \\sqrt{\\sum_{t=1}^{n} ',
            after: '}',
            answer: '(x_t - x_{p,t})^2',
            options: ['(x_t - x_{p,t})^2', '|x_t - x_{p,t}|', '(x_t + x_{p,t})^2', 'x_t \\cdot x_{p,t}']
          },
          bug: {
            wrongLatex: 'i(\\mathbf{x}) = \\arg\\max_p \\|\\mathbf{x} - \\mathbf{x}_p\\|_2',
            prompt: 'Questa regola seleziona il punto più LONTANO anziché il più vicino. Quale operatore va corretto?',
            options: ['\\arg\\max_p \\to \\arg\\min_p', '\\|\\cdot\\|_2 \\to \\|\\cdot\\|_1', '\\mathbf{x} - \\mathbf{x}_p \\to \\mathbf{x} + \\mathbf{x}_p', 'p \\to t'],
            correctIndex: 0,
            explanation: 'Per trovare il Nearest Neighbor si minimizza la distanza: $\\arg\\min_p d(\\mathbf{x}, \\mathbf{x}_p)$.'
          },
          anatomy: {
            symbols: [
              { sym: '$i(\\mathbf{x})$', desc: 'Indice del prototipo di training più vicino alla query $\\mathbf{x}$' },
              { sym: '$x_t, x_{p,t}$', desc: '$t$-esima coordinata della query e del $p$-esimo punto di training' }
            ],
            validity: 'Sensibile alle scale diverse tra feature (richiede standardizzazione/normalizzazione) e alle feature irrilevanti.',
            sourceRef: 'Slide ML-24 Linear-KNN (96) · ML-26 K-NN (7)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_curse_cube',
          examTag: 'Slide ML-26 K-NN',
          prompt: 'Ordina i 3 passaggi per ricavare il lato $s$ del sottocubo che racchiude una frazione $r$ dei dati in $[0,1]^n$:',
          steps: [
            'Assumere dati distribuiti uniformemente nell’ipercubo unitario $[0,1]^n$ (volume totale $= 1$).',
            'Imporre che il volume di un sottocubo di lato $s$ uguagli la frazione desiderata $r$: $\\mathrm{vol}(s) = s^n = r$.',
            'Risolvere rispetto a $s$: $s = r^{1/n}$ (es. per $r=0.1, n=10$ si ha $s = 0.1^{0.1} \\approx 0.794$, quasi tutto l’intervallo!).'
          ],
          explanation: 'In 10 dimensioni, per catturare appena il 10% dei dati bisogna coprire quasi l’80% del range lungo ogni singolo asse.'
        }
      ],
      traps: [
        {
          type: 'polar_tf',
          id: 'ptf_knn_eff_params',
          examTag: 'Slide ML-26 K-NN',
          trueVersion: {
            isTrue: true,
            statement: 'Anche se K-NN sembra dipendere dal solo iperparametro $K$, il suo numero effettivo di parametri è circa $l/K$, molto maggiore rispetto a un modello lineare quando $K$ è piccolo.',
            reasons: [
              'Con $l/K$ intorni disgiunti si stima una media/classe ciascuno: al calare di $K$ i gradi di libertà crescono fino a $l$ ($K=1$).',
              'Perché K-NN allena una matrice di pesi di dimensione $l \\times K$ tramite discesa del gradiente.',
              'Perché $K$ è sempre un numero reale continuo che moltiplica la dimensione $n$ dello spazio.'
            ],
            correctReason: 0,
            explanation: 'VERO (ML-24 slide 106 / ML-26 slide 18): $l/K$ parametri effettivi! Con $K=l$ si ha 1 sola media globale (come polinomio $M=0$); con $K=1$ si hanno $l$ gradi di libertà (overfitting).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché K-NN ha un unico iperparametro $K$, la sua complessità effettiva corrisponde sempre a 1 solo parametro, inferiore a quella di un modello lineare ($n+1$).',
            reasons: [
              'I parametri effettivi di K-NN sono $\\approx l/K$: per $K$ piccolo è molto più flessibile di un lineare (fino a $l$ per $K=1$).',
              'Perché K-NN possiede esattamente $n \\cdot K$ pesi addestrati tramite le equazioni normali.',
              'Perché il modello lineare ha sempre esattamente 1 parametro indipendentemente da $n$.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Trappola esplicita delle slide "Does K-nn use 1 parameter?"): NO! I parametri effettivi sono $\\approx l/K$.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_knn_inductive_bias',
          examTag: 'Slide ML-26 K-NN',
          prompts: [
            'Quali sono le due componenti fondamentali dell’Inductive Bias del K-NN, spesso sottovalutate nei manuali secondo il docente?',
            'In che senso anche un metodo "non parametrico" come K-NN possiede un preciso bias induttivo?',
            'Quali assunzioni a priori governano le predizioni di K-NN e quale metrica si usa per stringhe/simboli?'
          ],
          correctVariants: [
            '(1) La metrica di distanza assunta (Euclidea, Manhattan, Hamming per stringhe/simboli) e (2) l’ipotesi di località (local smoothness: punti vicini hanno target simili).',
            'Anche K-NN ha un forte bias induttivo: sceglie a priori una funzione di distanza (es. Hamming su simboli) e assume regolarità locale nello spazio delle feature.',
            'Metrica di prossimità prefissata + prior di smoothness locale (in contrasto col bias distribuito/gerarchico del Deep Learning).'
          ],
          plausibleDistractors: [
            'K-NN è completamente privo di bias induttivo perché non assume alcuna forma parametrica per il confine di decisione.',
            'L’inductive bias del K-NN consiste esclusivamente nell’assumere che le classi siano separabili da un singolo iperpiano.',
            'K-NN assume che tutte le feature siano statisticamente indipendenti e distribuite normalmente con varianza unitaria.',
            'L’unico bias di K-NN è la regolarizzazione $L_1$ sui pesi che azzera automaticamente le coordinate irrilevanti.',
            'K-NN assume che la risposta dipenda solo dal massimo valore assoluto delle coordinate ($L_\\infty$) in ogni dominio.'
          ],
          explanation: 'Slide ML-24 (111, 124) / ML-26 K-NN (23, 36): il bias di K-NN è nella metrica scelta (Euclidea, Manhattan, Hamming) + local smoothness prior.'
        },
        {
          type: 'concept_card',
          id: 'cc_knn_bayes_approx',
          examTag: 'Slide ML-26 K-NN',
          prompts: [
            'Attraverso quali due approssimazioni pratiche il classificatore K-NN stima il Classificatore Ottimo di Bayes?',
            'Come passa K-NN dalla distribuzione teorica $P(v \\mid \\mathbf{x})$ alla regola del voto di maggioranza sui $K$ vicini?',
            'Quali due rilassamenti legano il Bayes Optimal Classifier $\\arg\\max_v P(v \\mid \\mathbf{x})$ alla regola K-NN?'
          ],
          correctVariants: [
            'Rilassa $P(v\\mid\\mathbf{x})$ alla probabilità nell’intorno $N_k(\\mathbf{x})$ e la stima con le proporzioni empiriche sui $K$ vicini di $TR$.',
            'Sostituisce il punto $\\mathbf{x}$ con un piccolo intorno $N_k(\\mathbf{x})$ e approssima le posteriori con le frequenze di classe in $N_k(\\mathbf{x})$.',
            'Applica prima un’approssimazione locale su $N_k(\\mathbf{x})$ e poi una stima frequentista empirica basata sul campione finito $TR$.'
          ],
          plausibleDistractors: [
            'Assume che ogni classe segua una singola Gaussiana sferica e ne stima media e covarianza globale sull’intero $TR$.',
            'Calcola esattamente $P(v\\mid\\mathbf{x})$ invertendo la matrice $X^TX$ con regolarizzazione di Tikhonov.',
            'Massimizza il margine geometrico $2/\\|\\mathbf{w}\\|$ selezionando i $K$ support vector più vicini al confine.',
            'Minimizza la cross-entropy con backpropagation finché la softmax non eguaglia esattamente $P(v\\mid\\mathbf{x})$.',
            'Campiona $K$ ipotesi casuali da $H$ e applica la disuguaglianza di Jensen sulle loro probabilità.'
          ],
          explanation: 'Slide ML-24 (109) / ML-26 K-NN (21): (1) probabilità puntuale $\\to$ probabilità in $N_k(\\mathbf{x})$; (2) stima con frequenze empiriche sul training set.'
        },
        {
          type: 'concept_card',
          id: 'cc_knn_inference_cost',
          examTag: 'Slide ML-26 K-NN',
          prompts: [
            'Qual è il prezzo computazionale del carattere "lazy" di K-NN in inferenza e quali rimedi indicano le slide (incluse ML-26)?',
            'Perché K-NN ha training nullo ma inferenza costosa, e come si mitigano retrieval cost e feature irrilevanti?',
            'Quali svantaggi pratici presenta K-NN su grandi dataset e quali tecniche li riducono?'
          ],
          correctVariants: [
            'Spazio e tempo di query $O(l)$ (memorizza $TR$); rimedi: indicizzazione / ANN, selezione prototipi, feature weighting e selection.',
            'Lavoro differito alla query ($O(l)$ tempo/memoria); si mitiga con alberi/ANN, prototipi (clustering) e pesatura o selezione feature.',
            'Non estrae una rappresentazione compatta: a ogni test calcola distanze su $TR$. Rimedi: ANN/indexing, riduzione a prototipi e feature weighting (stiramento assi).'
          ],
          plausibleDistractors: [
            'Il training costa $O(l^3)$ per invertire la matrice delle distanze, mentre l’inferenza ha costo costante $O(1)$ indipendente da $l$.',
            'K-NN memorizza soltanto i $K$ centroidi medi delle classi e può cancellare il training set subito dopo il fit.',
            'Il costo di inferenza si azzera aumentando $K$ fino a $l$, perché così non occorre più calcolare le distanze.',
            'L’unico rimedio possibile è sostituire la distanza Euclidea con la loss 0–1 durante il training.',
            'K-NN soffre solo di tempo di training lento ma è il modello più compatto e interpretabile in memoria.'
          ],
          explanation: 'Slide ML-24 (113–122) / ML-26 K-NN (25–34): lazy = costo $O(l)$ in spazio e query; rimedi: indexing/ANN, prototipi, feature weighting & feature selection.'
        },
        {
          type: 'concept_card',
          id: 'cc_knn_vs_linear',
          examTag: 'Slide ML-26 K-NN',
          prompts: [
            'Nel confronto strutturale tra Modello Lineare e K-NN (Fig. 2.4 HTF), quali proprietà opposte rappresentano i due estremi del corso?',
            'Perché il docente affianca Modello Lineare e K-NN come i due poli opposti dello spettro bias–varianza?',
            'Come si confrontano Modello Lineare e K-NN per natura (eager/lazy), parametri e forma del confine?'
          ],
          correctVariants: [
            'Lineare = eager, $n+1$ param., alto bias/bassa varianza; K-NN = lazy, $\\approx l/K$ param., confine flessibile (alta varianza se $K$ piccolo).',
            'Il lineare stima $n+1$ pesi globali a bassa varianza; K-NN è lazy/locale con $\\approx l/K$ gradi di libertà, flessibile ma ad alta varianza.',
            'Estremi opposti: rigido/parametrico/globale (Lineare) vs flessibile/non-parametrico/locale (K-NN), confrontati col limite di Bayes.'
          ],
          plausibleDistractors: [
            'Il modello lineare è lazy con $l/K$ parametri, mentre K-NN è eager con $n+1$ parametri globali.',
            'Entrambi i modelli hanno esattamente lo stesso numero di parametri effettivi e lo stesso confine lineare.',
            'K-NN ha sempre bias più alto e varianza più bassa del modello lineare qualunque sia il valore di $K$.',
            'Il modello lineare funziona solo in classificazione binaria, mentre K-NN funziona esclusivamente in regressione.',
            'Solo il modello lineare soffre la curse of dimensionality, mentre K-NN ne è del tutto immune per ogni $n$.'
          ],
          explanation: 'Slide ML-24 (106–107) / ML-26 K-NN (18–19): Lineare (rigido, eager, $n+1$) e K-NN (flessibile, lazy, $l/K$) incarnano i due estremi del compromesso bias–varianza.'
        }
      ]
    },

    // =========================================================================
    // UNIT 4 — SLT e VC-Dimension (ML-24-SLT1)
    // =========================================================================
    4: {
      extraSummaryPoints: [
        'Il bound VC vale con probabilità $\\ge 1-\\delta$ sotto condizione $\\mathrm{VC} < N$ per loss 0/1: è worst-case e spesso troppo largo (loose) per Model Assessment, ma utile per Model Selection.',
        'Controesempi a "VC = # parametri": cerchi in 2D con raggio fisso (2 param.) vs libero (3 param.) hanno entrambi $\\mathrm{VC}=3$; $1$-NN ha $\\mathrm{VC}=\\infty$.',
        'Per $\\mathrm{VC}(H) \\ge p$ basta UNA configurazione di $p$ punti frammentabile; per $\\mathrm{VC}(H) < p+1$ NESSUNA configurazione di $p+1$ punti deve esserlo.'
      ],
      formulas: [
        {
          id: 'u4_srm_nested',
          name: 'Struttura Annidata SRM e Monotonicità VC',
          examTag: 'Slide SLT1',
          family: 'risk_vc',
          scenario: 'Vuoi formalizzare la gerarchia di spazi di ipotesi su cui opera la Structural Risk Minimization (SRM):',
          latex: '\\mathcal{H}_1 \\subseteq \\mathcal{H}_2 \\subseteq \\cdots \\subseteq \\mathcal{H}_n, \\qquad \\mathrm{VC}(\\mathcal{H}_1) \\le \\cdots \\le \\mathrm{VC}(\\mathcal{H}_n)',
          blindLatex: '\\mathcal{H}_1 \\subseteq \\mathcal{H}_2 \\subseteq \\cdots \\subseteq \\mathcal{H}_n, \\quad \\mathrm{VC}(\\mathcal{H}_1) \\le \\cdots \\le \\mathrm{VC}(\\mathcal{H}_n)',
          confusables: [
            '\\mathcal{H}_1 \\supseteq \\mathcal{H}_2 \\supseteq \\cdots \\supseteq \\mathcal{H}_n, \\quad \\mathrm{VC}(\\mathcal{H}_1) \\le \\cdots \\le \\mathrm{VC}(\\mathcal{H}_n)',
            '\\mathcal{H}_1 \\cap \\mathcal{H}_2 = \\emptyset, \\quad \\mathrm{VC}(\\mathcal{H}_1) = \\cdots = \\mathrm{VC}(\\mathcal{H}_n)',
            '\\mathcal{H}_1 \\subseteq \\mathcal{H}_2 \\subseteq \\cdots \\subseteq \\mathcal{H}_n, \\quad R_{\\mathrm{emp}}(\\mathcal{H}_1) \\le \\cdots \\le R_{\\mathrm{emp}}(\\mathcal{H}_n)'
          ],
          meaning: 'SRM organizza gli spazi in una catena annidata a capacità crescente e sceglie il livello $k$ che minimizza la somma $R_{\\mathrm{emp}} + \\varepsilon(\\mathrm{VC}_k, N, \\delta)$.',
          notationHint: 'Al crescere di $k$, $R_{\\mathrm{emp}}$ scende (o resta uguale) mentre la VC-confidence $\\varepsilon$ cresce.',
          tokens: ['\\mathcal{H}_1 \\subseteq \\mathcal{H}_2 \\subseteq \\cdots \\subseteq \\mathcal{H}_n', ',', '\\mathrm{VC}(\\mathcal{H}_1) \\le \\cdots \\le \\mathrm{VC}(\\mathcal{H}_n)'],
          distractors: ['\\mathcal{H}_1 \\supseteq \\mathcal{H}_2', '\\mathrm{VC}(\\mathcal{H}_1) \\ge \\mathrm{VC}(\\mathcal{H}_n)'],
          cloze: {
            before: '\\mathcal{H}_1 \\subseteq \\mathcal{H}_2 \\subseteq \\cdots \\subseteq \\mathcal{H}_n \\implies ',
            after: '',
            answer: '\\mathrm{VC}(\\mathcal{H}_1) \\le \\cdots \\le \\mathrm{VC}(\\mathcal{H}_n)',
            options: [
              '\\mathrm{VC}(\\mathcal{H}_1) \\le \\cdots \\le \\mathrm{VC}(\\mathcal{H}_n)',
              '\\mathrm{VC}(\\mathcal{H}_1) \\ge \\cdots \\ge \\mathrm{VC}(\\mathcal{H}_n)',
              'R(\\mathcal{H}_1) \\le \\cdots \\le R(\\mathcal{H}_n)',
              'R_{\\mathrm{emp}}(\\mathcal{H}_1) \\le \\cdots \\le R_{\\mathrm{emp}}(\\mathcal{H}_n)'
            ]
          },
          bug: {
            wrongLatex: '\\mathcal{H}_1 \\subseteq \\mathcal{H}_2 \\subseteq \\cdots \\implies R_{\\mathrm{emp}}(\\mathcal{H}_1) \\le R_{\\mathrm{emp}}(\\mathcal{H}_2)',
            prompt: 'Con spazi annidati crescenti, l’errore empirico minimo NON cresce ma decresce! Cosa è invertito?',
            options: ['R_{\\mathrm{emp}}(\\mathcal{H}_1) \\ge R_{\\mathrm{emp}}(\\mathcal{H}_2)', '\\mathcal{H}_1 \\supseteq \\mathcal{H}_2', '\\mathrm{VC}(\\mathcal{H}_1) \\ge \\mathrm{VC}(\\mathcal{H}_2)', 'R_{\\mathrm{emp}}(\\mathcal{H}_1) = R_{\\mathrm{emp}}(\\mathcal{H}_2)'],
            correctIndex: 0,
            explanation: 'Più lo spazio $\\mathcal{H}_k$ è grande, meglio fitta il training set ($R_{\\mathrm{emp}}$ decresce) mentre la VC-confidence cresce.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathcal{H}_1 \\subseteq \\dots \\subseteq \\mathcal{H}_n$', desc: 'Famiglia annidata di spazi di ipotesi (es. polinomi grado $M$, norme $\\|\\mathbf{w}\\| < c$, # epoche)' },
              { sym: '$\\mathrm{VC}(\\mathcal{H}_k)$', desc: 'Capacità crescente di ogni livello della struttura' }
            ],
            validity: 'Base teorica della regolarizzazione (Tikhonov limita $\\|\\mathbf{w}\\|$) e dell’Early Stopping (NN come spazio a taglia crescente).',
            sourceRef: 'Slide ML-24 SLT1 (17–18, 22)',
            examIds: ['T04', 'T06']
          }
        },
        {
          id: 'u4_guaranteed_risk',
          name: 'Guaranteed Risk e Condizione VC < N',
          examTag: 'Slide SLT1',
          family: 'risk_vc',
          scenario: 'Vuoi scrivere la forma generale del Guaranteed Risk di Vapnik esplicitando la condizione di validità tra $\\mathrm{VC}$ e $N$ e il livello di confidenza:',
          latex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\varepsilon(\\mathrm{VC}, N, \\delta) \\quad \\text{con prob. } \\ge 1-\\delta,\\; \\mathrm{VC} < N',
          blindLatex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\varepsilon(\\mathrm{VC}, N, \\delta), \\quad \\mathrm{VC} < N',
          confusables: [
            'R[h] \\le R_{\\mathrm{emp}}[h] + \\varepsilon(\\mathrm{VC}, N, \\delta), \\quad \\mathrm{VC} > N',
            'R_{\\mathrm{emp}}[h] \\le R[h] + \\varepsilon(\\mathrm{VC}, N, \\delta), \\quad \\mathrm{VC} < N',
            'R[h] = R_{\\mathrm{emp}}[h] + \\varepsilon(\\mathrm{VC}, N, \\delta), \\quad \\forall N'
          ],
          meaning: 'Il rischio vero è maggiorato dalla somma di rischio empirico e VC-confidence $\\varepsilon$ con probabilità almeno $1-\\delta$, purché $\\mathrm{VC} < N$ (e nella forma con radice vale per loss 0/1).',
          notationHint: 'Se $\\mathrm{VC} \\ge N$ (es. $\\mathrm{VC}=\\infty$), il bound diventa triviale/inutilizzabile.',
          tokens: ['R[h]', '\\le', 'R_{\\mathrm{emp}}[h]', '+', '\\varepsilon(\\mathrm{VC}, N, \\delta)', ',', '\\mathrm{VC} < N'],
          distractors: ['\\mathrm{VC} > N', '-'],
          cloze: {
            before: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\varepsilon(\\mathrm{VC}, N, \\delta) \\quad (\\text{valido per } ',
            after: ')',
            answer: '\\mathrm{VC} < N',
            options: ['\\mathrm{VC} < N', '\\mathrm{VC} > N', '\\mathrm{VC} = \\infty', '\\delta > 1']
          },
          bug: {
            wrongLatex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\varepsilon(\\mathrm{VC}, N, \\delta) \\quad \\text{valido per } \\mathrm{VC} > N',
            prompt: 'Quale condizione di validità rende errato questo enunciato del Guaranteed Risk?',
            options: ['\\mathrm{VC} > N \\to \\mathrm{VC} < N', 'R[h] \\le R_{\\mathrm{emp}}[h] \\to \\ge', '+\\varepsilon \\to -\\varepsilon', '1-\\delta \\to \\delta'],
            correctIndex: 0,
            explanation: 'Per avere una garanzia non banale sul rischio vero serve una capacità finita inferiore al numero di esempi: $\\mathrm{VC} < N$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\varepsilon(\\mathrm{VC}, N, \\delta)$', desc: 'VC-confidence: calcolabile a priori prima del training, cresce con $\\mathrm{VC}$ e cala con $N$' },
              { sym: '$1 - \\delta$', desc: 'Probabilità minima che il bound valga ($\\delta \\in (0,1)$ piccolo)' },
              { sym: '$\\mathrm{VC} < N$', desc: 'Condizione necessaria affinché il bound sia significativo' }
            ],
            validity: 'La forma esplicita con radice quadrata vale per classificazione binaria con loss 0/1; è un bound worst-case valido per ogni distribuzione $P$.',
            sourceRef: 'Slide ML-24 SLT1 (15, 18, 22)',
            examIds: ['T04', 'T06']
          }
        },
        {
          id: 'u4_vc_circles',
          name: 'VC-Dim di Intervalli e Cerchi in 2D',
          examTag: 'Slide SLT1',
          family: 'risk_vc',
          scenario: 'Devi ricordare i valori canonici di VC-dimension delle slide per intervalli in $\\mathbb{R}$ e cerchi in $\\mathbb{R}^2$ (incluso il controesempio del raggio fisso):',
          latex: '\\mathrm{VC}(\\text{intervalli }\\mathbb{R})=2, \\; \\mathrm{VC}(\\text{cerchi origine})=1\\text{ o }2, \\; \\mathrm{VC}(\\text{cerchi }2\\text{D})=3',
          blindLatex: '\\mathrm{VC}(\\text{intervalli})=2, \\; \\mathrm{VC}(\\text{cerchi 2D raggio fisso o libero})=3',
          confusables: [
            '\\mathrm{VC}(\\text{intervalli})=1, \\; \\mathrm{VC}(\\text{cerchi 2D raggio fisso})=2',
            '\\mathrm{VC}(\\text{intervalli})=3, \\; \\mathrm{VC}(\\text{cerchi 2D raggio libero})=4',
            '\\mathrm{VC}(\\text{intervalli})=2, \\; \\mathrm{VC}(\\text{cerchi 2D raggio libero})=\\infty'
          ],
          meaning: 'In 2D sia i cerchi con centro e raggio liberi (3 parametri) sia quelli con raggio fisso e centro libero (2 parametri) hanno $\\mathrm{VC} = 3$!',
          notationHint: 'Cerchi centrati nell’origine: $\\mathrm{sign}(\\mathbf{x}\\cdot\\mathbf{x}-b)$ ha $\\mathrm{VC}=1$; con segno $k$ libero ha $\\mathrm{VC}=2$.',
          tokens: ['\\mathrm{VC}(\\text{intervalli }\\mathbb{R})=2', ',', '\\mathrm{VC}(\\text{cerchi 2D})=3', ',', '\\mathrm{VC}(1\\text{-NN})=\\infty'],
          distractors: ['\\mathrm{VC}(\\text{cerchi 2D})=4', '\\mathrm{VC}(1\\text{-NN})=1'],
          cloze: {
            before: '\\text{Cerchi 2D a raggio fisso (2 param.): } \\mathrm{VC}(H) = ',
            after: '\\; (\\text{uguale al raggio libero!})',
            answer: '3',
            options: ['3', '2', '4', '1']
          },
          bug: {
            wrongLatex: '\\text{Cerchi 2D raggio fisso (2 param.)} \\implies \\mathrm{VC}(H) = 2',
            prompt: 'Questo calcolo assume erroneamente $\\mathrm{VC} = \\#\\text{parametri}$. Qual è la vera VC-dim dei cerchi 2D a raggio fisso?',
            options: ['3', '1', '4', '\\infty'],
            correctIndex: 0,
            explanation: 'Slide SLT1 (13): anche fissando il raggio (solo 2 parametri per il centro), un cerchio 2D può comunque frammentare 3 punti $\\implies \\mathrm{VC} = 3$.'
          },
          anatomy: {
            symbols: [
              { sym: 'Intervalli $\\mathbb{R}$', desc: '$\\mathrm{VC} = 2$ (come le rette/soglie in $\\mathbb{R}$)' },
              { sym: 'Cerchi origine', desc: '$\\mathrm{VC} = 1$ (solo $b$) oppure $2$ (con segno $k$ libero)' },
              { sym: 'Cerchi 2D', desc: '$\\mathrm{VC} = 3$ sia a raggio libero (3 param.) sia a raggio fisso (2 param.)' }
            ],
            validity: 'Prova concreta (insieme a $\\mathrm{sign}(\\sin(\\alpha x))$ e $1$-NN) che la VC-dimension NON coincide in generale con il numero di parametri liberi.',
            sourceRef: 'Slide ML-24 SLT1 (13–14)',
            examIds: ['T04']
          }
        }
      ],
      traps: [
        {
          type: 'polar_tf',
          id: 'ptf_shattering_exists',
          examTag: 'Slide SLT1',
          trueVersion: {
            isTrue: true,
            statement: 'Per dimostrare che $\\mathrm{VC}(H) \\ge 3$ per le rette in $\\mathbb{R}^2$ basta trovare UNA configurazione di 3 punti frammentabile, anche se 3 punti allineati non lo sono.',
            reasons: [
              'La VC-dim è esistenziale (basta UN insieme di $h$ punti frammentabile); solo per $\\mathrm{VC}<4$ vanno escluse tutte le configurazioni.',
              'Perché le rette in $\\mathbb{R}^2$ riescono comunque a frammentare 3 punti allineati con etichette $(+1, -1, +1)$.',
              'Perché la VC-dimension richiede che soltanto la metà delle $2^3$ dicotomie sia realizzabile.'
            ],
            correctReason: 0,
            explanation: 'VERO (SLT1 slide 10–11): per $\\mathrm{VC} \\ge p$ basta UNA configurazione di $p$ punti ($\\exists$); per $\\mathrm{VC} < p+1$ non deve esisterne NESSUNA di $p+1$ punti ($\\forall$).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché 3 punti allineati nel piano non possono essere separati con etichette $(+1,-1,+1)$ da una retta, la VC-dimension delle rette in $\\mathbb{R}^2$ è strettamente minore di 3.',
            reasons: [
              'Basta che esista ALMENO UNA terna frammentabile: 3 punti non allineati lo sono $\\implies \\mathrm{VC} = 3$.',
              'Perché 3 punti allineati possono essere sempre frammentati da una retta aumentando il bias $w_0$.',
              'Perché la VC-dimension delle rette in $\\mathbb{R}^2$ vale $2$, non $3$.'
            ],
            correctReason: 0,
            explanation: 'FALSO (SLT1 slide 10–11): 3 punti non allineati realizzano tutte le $2^3=8$ dicotomie, quindi $\\mathrm{VC}(\\text{rette in }\\mathbb{R}^2) = 3$.'
          }
        },
        {
          type: 'polar_tf',
          id: 'ptf_vc_loose_assessment',
          examTag: 'Slide SLT1',
          trueVersion: {
            isTrue: true,
            statement: 'Il bound di Vapnik è spesso troppo conservativo (loose) per stimare il valore esatto del rischio (Model Assessment), ma resta utile per confrontare modelli (Model Selection) e guidare la SRM.',
            reasons: [
              'Essendo worst-case e distribution-free sovrastima molto l’errore reale, ma preserva spesso il ranking e giustifica Tikhonov/Early Stopping.',
              'Perché il bound di Vapnik richiede di conoscere la distribuzione vera $P(\\mathbf{x}, d)$ prima di poter essere applicato.',
              'Perché la VC-confidence può essere calcolata soltanto dopo aver misurato l’errore sul test set.'
            ],
            correctReason: 0,
            explanation: 'VERO (SLT1 slide 15, 19–22): worst-case e a priori $\\implies$ stima numerica troppo larga per assessment, ma preziosa per ranking (selection) e SRM.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Il bound VC di Vapnik fornisce sempre una stima numerica stretta e accurata dell’errore di test, rendendo superfluo il resampling (Validation / Test set) per il Model Assessment.',
            reasons: [
              'Bound worst-case troppo largo (molto sopra l’errore reale): inadatto al Model Assessment, dove si usa il resampling.',
              'Perché il bound VC è sempre strettamente minore dell’errore empirico $R_{\\mathrm{emp}}[h]$.',
              'Perché il bound VC si applica solo alle reti neurali profonde e non ai modelli lineari.'
            ],
            correctReason: 0,
            explanation: 'FALSO (SLT1 slide 19–21): il bound è troppo conservativo per stimare il rischio assoluto; in pratica per l’assessment si usano hold-out / CV.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_vc_counterexamples',
          examTag: 'Slide SLT1',
          prompts: [
            'Quali controesempi riportano le slide SLT1 per dimostrare che $\\mathrm{VC}(H)$ NON coincide con il numero di parametri liberi?',
            'Oltre a $\\mathrm{sign}(\\sin(\\alpha x))$, quali altri modelli mostrano che i parametri liberi non bastano a determinare la VC-dimension?',
            'Come si comportano $1$-NN e i cerchi 2D a raggio fisso rispetto al mito "$\\mathrm{VC} = \\#\\text{parametri}$"?'
          ],
          correctVariants: [
            '$\\mathrm{sign}(\\sin(\\alpha x))$ (1 param., $\\mathrm{VC}=\\infty$), $1$-NN (0 param., $\\mathrm{VC}=\\infty$), cerchi raggio fisso/libero (2 vs 3 param., $\\mathrm{VC}=3$).',
            '$1$-NN ha $\\mathrm{VC}=\\infty$ senza pesi; cerchi 2D raggio fisso (2 param.) e libero (3 param.) hanno entrambi $\\mathrm{VC}=3$; $\\sin(\\alpha x)$ ha $\\mathrm{VC}=\\infty$.',
            'VC e #parametri divergono: $\\mathrm{VC}\\gg\\#\\text{param}$ ($\\sin(\\alpha x)$, $1$-NN, cerchi raggio fisso) o $\\mathrm{VC}<\\#\\text{param}$ (pesi ridondanti, SVM).'
          ],
          plausibleDistractors: [
            'Per qualunque modello parametrico vale esattamente l’identità $\\mathrm{VC}(H) = \\#\\text{parametri} + 1$ senza eccezioni.',
            'Il solo controesempio esistente è il classificatore lineare in $\\mathbb{R}^n$, che ha $n+1$ parametri ma $\\mathrm{VC}=1$.',
            '1-NN ha $\\mathrm{VC}=1$ perché guarda un solo vicino, mentre i cerchi 2D a raggio fisso hanno $\\mathrm{VC}=1$.',
            'Aggiungere parametri ridondanti (es. due pesi sommati $w_1+w_2$) raddoppia sempre la VC-dimension dello spazio.',
            'I polinomi di grado $M$ hanno sempre $\\mathrm{VC}=\\infty$ per ogni $M \\ge 2$.'
          ],
          explanation: 'Slide SLT1 (13–14): $\\sin(\\alpha x)$, $1$-NN ($\\mathrm{VC}=\\infty$), cerchi 2D a raggio fisso (2 param., $\\mathrm{VC}=3$) e parametri ridondanti smentiscono $\\mathrm{VC} = \\#\\text{param}$.'
        },
        {
          type: 'concept_card',
          id: 'cc_error_est_taxonomy',
          examTag: 'Slide SLT1',
          prompts: [
            'Come classifica la slide 3 di SLT1 i metodi per stimare l’errore di generalizzazione (analitici vs resampling)?',
            'Quali limiti hanno i criteri analitici AIC e BIC rispetto a SRM/VC-dim e ai metodi di resampling?',
            'Quali famiglie di metodi di stima dell’errore mette a confronto l’introduzione di SLT1?'
          ],
          correctVariants: [
            'Metodi analitici (AIC, BIC — lineari nei parametri — MDL, SRM/VC-dim) contro resampling sui dati (Cross-Validation, Bootstrap).',
            'Distingue stime analitiche (AIC/BIC su modelli lineari nei parametri, MDL, bound VC/SRM) da stime empiriche per ricampionamento (hold-out, CV, bootstrap).',
            'Analitici (AIC, BIC, MDL, SRM) usano penalità teoriche di complessità; Resampling (CV, Bootstrap) stima il rischio direttamente su partizioni dei dati.'
          ],
          plausibleDistractors: [
            'AIC e BIC sono metodi di resampling basati su K-Fold cross-validation, mentre la VC-dim è un algoritmo di clustering.',
            'AIC e BIC valgono esattamente per reti neurali profonde arbitrarie ma non per i modelli lineari.',
            'Esistono solo metodi analitici: le slide escludono la cross-validation dalla stima dell’errore di generalizzazione.',
            'Il resampling stima l’errore a priori senza usare dati, mentre SRM richiede sempre un test set separato.',
            'MDL e Bootstrap sono entrambi sinonimi della regolarizzazione $L_1$ (Lasso).'
          ],
          explanation: 'Slide SLT1 (3): analitici (AIC, BIC limitati a modelli lineari nei parametri; MDL; SRM) vs resampling (CV, Bootstrap).'
        },
        {
          type: 'concept_card',
          id: 'cc_srm_examples',
          examTag: 'Slide SLT1',
          prompts: [
            'Quali esempi concreti di strutture annidate SRM ($\\mathcal{H}_1 \\subseteq \\dots \\subseteq \\mathcal{H}_n$) riportano le slide SLT1?',
            'Come si realizza concretamente la SRM nei polinomi, nelle reti neurali e nei modelli regolarizzati secondo le slide?',
            'In che modo il numero di epoche di training o la norma $\\|\\mathbf{w}\\| < c$ costruiscono una struttura SRM?'
          ],
          correctVariants: [
            'Polinomi di grado $M$, NN con # unità nascoste o # epoche (Early Stopping), regolarizzazione $\\|\\mathbf{w}\\| < c$ (via $\\lambda$), # nodi di un albero.',
            'Catena annidata variando grado $M$, # hidden units, # epoche di training (NN come $H$ variabile), vincolo $\\|\\mathbf{w}\\| < c$ o taglia di un albero.',
            'Sia la regolarizzazione di Tikhonov ($\\|\\mathbf{w}\\| < c$) sia l’Early Stopping (# epoche) implementano una SRM implicita lungo spazi di capacità crescente.'
          ],
          plausibleDistractors: [
            'La SRM si applica soltanto cambiando il learning rate $\\eta$ mantenendo fisso lo spazio delle ipotesi $\\mathcal{H}$.',
            'Le reti neurali non possono mai formare una struttura SRM perché il numero di epoche non altera la capacità effettiva.',
            'La SRM richiede di diminuire il numero di esempi $N$ del training set a ogni livello $\\mathcal{H}_k$.',
            'Una struttura SRM si costruisce prendendo spazi di ipotesi mutuamente disgiunti $\\mathcal{H}_i \\cap \\mathcal{H}_j = \\emptyset$.',
            'Solo i classificatori K-NN con $K=1$ formano una struttura SRM a VC-dimension crescente.'
          ],
          explanation: 'Slide SLT1 (17, 22): esempi concreti di SRM: grado $M$, # hidden units, # epoche (Early Stopping), $\\|\\mathbf{w}\\| < c$ (Tikhonov), # nodi decision tree.'
        }
      ]
    },

    // =========================================================================
    // UNIT 5 — Bias–Varianza ed Ensemble (ML-24-Bias-Variance)
    // =========================================================================
    5: {
      extraSummaryPoints: [
        'Modello generativo della decomposizione: $y = f(\\mathbf{x}) + \\varepsilon$ con $\\varepsilon \\sim \\mathcal{N}(0,\\sigma)$ (loss $L_2$, dati i.i.d.) e Lemma $\\mathrm{Var}[Z] = E[Z^2] - \\bar{Z}^2$.',
        'Ensemble: media semplice $o(\\mathbf{x})=\\frac{1}{K}\\sum h_i(\\mathbf{x})$, Voting vs Stacking (combiner = modello ML), requisito chiave di diversità.',
        'Bagging aumenta il margine ("In medio stat virtus"); Boosting/AdaBoost usa weak learner ($\\text{err}<1/2$) riducendo bias senza far esplodere varianza.'
      ],
      formulas: [
        {
          id: 'u5_noise_model',
          name: 'Modello Generativo con Rumore Gaussiano',
          examTag: 'Slide Bias-Var',
          family: 'bias_variance',
          scenario: 'Quale ipotesi sul processo generativo dei target $y$ fa comparire esattamente il termine irriducibile $\\sigma^2$ nella decomposizione Bias–Varianza?',
          latex: 'y = f(\\mathbf{x}) + \\varepsilon, \\quad \\varepsilon \\sim \\mathcal{N}(0, \\sigma) \\implies \\mathbb{E}_P[(y - f(\\mathbf{x}))^2] = \\sigma^2',
          blindLatex: 'y = f(\\mathbf{x}) + \\varepsilon, \\quad \\varepsilon \\sim \\mathcal{N}(0, \\sigma), \\quad \\mathbb{E}_P[\\varepsilon^2] = \\sigma^2',
          confusables: [
            'y = f(\\mathbf{x}) \\cdot \\varepsilon, \\quad \\varepsilon \\sim \\mathcal{N}(1, \\sigma) \\implies \\mathbb{E}_P[(y - f(\\mathbf{x}))^2] = \\sigma',
            'y = f(\\mathbf{x}) + \\varepsilon, \\quad \\varepsilon \\sim \\mathcal{N}(\\mu, \\sigma) \\implies \\mathbb{E}_P[y] = f(\\mathbf{x})',
            'y = h(\\mathbf{x}) + \\varepsilon, \\quad \\varepsilon \\sim \\mathcal{N}(0, \\sigma) \\implies \\mathbb{E}_P[(y - h(\\mathbf{x}))^2] = 0'
          ],
          meaning: 'Il target osservato è la funzione vera $f(\\mathbf{x})$ più rumore additivo a media nulla e varianza $\\sigma^2$: questo fissa il limite inferiore irriducibile dell’MSE.',
          notationHint: 'Poiché $\\mathbb{E}[\\varepsilon]=0$, vale $\\mathbb{E}_P[y] = f(\\mathbf{x})$ e i termini incrociati con $\\varepsilon$ si annullano.',
          tokens: ['y = f(\\mathbf{x}) + \\varepsilon', ',', '\\varepsilon \\sim \\mathcal{N}(0, \\sigma)', '\\implies', '\\mathbb{E}_P[\\varepsilon^2] = \\sigma^2'],
          distractors: ['\\varepsilon \\sim \\mathcal{N}(1, \\sigma)', '\\sigma'],
          cloze: {
            before: 'y = f(\\mathbf{x}) + \\varepsilon,\\; \\varepsilon \\sim \\mathcal{N}(0, \\sigma) \\implies \\mathbb{E}_P[(y - f(\\mathbf{x}))^2] = ',
            after: '',
            answer: '\\sigma^2',
            options: ['\\sigma^2', '\\sigma', '0', 'f(\\mathbf{x})^2']
          },
          bug: {
            wrongLatex: 'y = f(\\mathbf{x}) + \\varepsilon,\\; \\varepsilon \\sim \\mathcal{N}(0, \\sigma) \\implies \\mathbb{E}_P[(y - f(\\mathbf{x}))^2] = \\sigma',
            prompt: 'Manca un esponente nel termine di errore irriducibile: quale?',
            options: ['\\sigma \\to \\sigma^2', '\\varepsilon \\to \\varepsilon^2', 'f(\\mathbf{x}) \\to \\bar{h}(\\mathbf{x})', '0 \\to 1'],
            correctIndex: 0,
            explanation: 'Con $\\varepsilon$ a media nulla, $\\mathbb{E}[\\varepsilon^2] = \\mathrm{Var}[\\varepsilon] = \\sigma^2$ (la varianza del rumore).'
          },
          anatomy: {
            symbols: [
              { sym: '$f(\\mathbf{x})$', desc: 'Funzione vera deterministica (target medio $\\mathbb{E}_P[y]$)' },
              { sym: '$\\varepsilon \\sim \\mathcal{N}(0,\\sigma)$', desc: 'Rumore additivo indipendente a media zero' },
              { sym: '$\\sigma^2$', desc: 'Errore irriducibile (nessun modello può scendere sotto $\\sigma^2$)' }
            ],
            validity: 'Ipotesi chiave della dimostrazione Bias–Varianza su MSE: estrazione i.i.d. e indipendenza tra $y$ e il training set che genera $h(\\mathbf{x})$.',
            sourceRef: 'Slide ML-24 Bias-Variance (5, 12–13)',
            examIds: ['T02']
          }
        },
        {
          id: 'u5_var_lemma',
          name: 'Lemma della Varianza (Dimostrazione Bias–Var)',
          examTag: 'Slide Bias-Var',
          family: 'bias_variance',
          scenario: 'Quale identità algebrica (dimostrata su una slide dedicata) permette di scomporre $\\mathbb{E}[Z^2]$ nella derivazione Bias–Varianza?',
          latex: '\\mathrm{Var}[Z] = \\mathbb{E}[(Z - \\bar{Z})^2] = \\mathbb{E}[Z^2] - \\bar{Z}^2 \\iff \\mathbb{E}[Z^2] = \\bar{Z}^2 + \\mathrm{Var}[Z]',
          blindLatex: '\\mathbb{E}[(Z - \\bar{Z})^2] = \\mathbb{E}[Z^2] - \\bar{Z}^2',
          confusables: [
            '\\mathbb{E}[(Z - \\bar{Z})^2] = \\mathbb{E}[Z^2] + \\bar{Z}^2',
            '\\mathbb{E}[(Z - \\bar{Z})^2] = \\bar{Z}^2 - \\mathbb{E}[Z^2]',
            '\\mathbb{E}[(Z - \\bar{Z})^2] = (\\mathbb{E}[Z] - \\bar{Z})^2'
          ],
          meaning: 'Sviluppando il quadrato $(Z - \\bar{Z})^2$ e usando la linearità dell’attesa si ottiene $\\mathbb{E}[Z^2] = \\bar{Z}^2 + \\mathrm{Var}[Z]$.',
          notationHint: 'Usata due volte nella dimostrazione: una per $Z=y$ e una per $Z=h(\\mathbf{x})$.',
          tokens: ['\\mathrm{Var}[Z]', '=', '\\mathbb{E}[Z^2]', '-', '\\bar{Z}^2'],
          distractors: ['+', '2\\bar{Z}'],
          cloze: {
            before: '\\mathrm{Var}[Z] = \\mathbb{E}[(Z - \\bar{Z})^2] = \\mathbb{E}[Z^2] ',
            after: '',
            answer: '- \\bar{Z}^2',
            options: ['- \\bar{Z}^2', '+ \\bar{Z}^2', '- 2\\bar{Z}', '- \\mathbb{E}[Z]']
          },
          bug: {
            wrongLatex: '\\mathrm{Var}[Z] = \\mathbb{E}[Z^2] + \\bar{Z}^2',
            prompt: 'Con questo segno la varianza sarebbe sempre maggiore di $\\mathbb{E}[Z^2]$, contraddicendo $\\mathrm{Var} \\ge 0$ su costanti! Correggi:',
            options: ['+ \\bar{Z}^2 \\to - \\bar{Z}^2', '\\mathbb{E}[Z^2] \\to \\mathbb{E}[Z]', '\\bar{Z}^2 \\to \\bar{Z}', '\\mathrm{Var}[Z] \\to \\mathrm{Bias}^2'],
            correctIndex: 0,
            explanation: '$\\mathbb{E}[Z^2 - 2Z\\bar{Z} + \\bar{Z}^2] = \\mathbb{E}[Z^2] - 2\\bar{Z}^2 + \\bar{Z}^2 = \\mathbb{E}[Z^2] - \\bar{Z}^2$.'
          },
          anatomy: {
            symbols: [
              { sym: '$Z$', desc: 'Variabile casuale generica (applicata a $y$ e a $h(\\mathbf{x})$)' },
              { sym: '$\\bar{Z} = \\mathbb{E}[Z]$', desc: 'Valore atteso di $Z$' }
            ],
            validity: 'Vale per ogni variabile casuale con momento secondo finito; è il mattone algebrico centrale della derivazione scritta d’esame.',
            sourceRef: 'Slide ML-24 Bias-Variance (9, 11–12)',
            examIds: ['T02']
          }
        },
        {
          id: 'u5_committee_avg',
          name: 'Comitato a Media Semplice (Ensemble)',
          examTag: 'Slide Bias-Var',
          family: 'bias_variance',
          scenario: 'Come si calcola l’uscita di un comitato (ensemble) di $K$ modelli $h_1, \\dots, h_K$ in regressione per approssimare $\\bar{h}(\\mathbf{x})$?',
          latex: 'o(\\mathbf{x}) = \\frac{1}{K}\\sum_{i=1}^{K} h_i(\\mathbf{x}) \\approx \\bar{h}(\\mathbf{x})',
          blindLatex: '\\frac{1}{K}\\sum_{i=1}^{K} h_i(\\mathbf{x})',
          confusables: [
            '\\sum_{i=1}^{K} h_i(\\mathbf{x})',
            '\\arg\\max_{i=1,\\dots,K} h_i(\\mathbf{x})',
            '\\frac{1}{K}\\sum_{i=1}^{K} \\big(h_i(\\mathbf{x}) - \\bar{h}(\\mathbf{x})\\big)^2'
          ],
          meaning: 'Mediare $K$ modelli diversificati riduce la varianza dell’errore (es. slide: $t=5, h_1=2, h_2=4 \\implies$ MSE medio $5 >$ MSE comitato $4$).',
          notationHint: 'Con la disuguaglianza di Jensen per loss convesse, il comitato non è mai peggiore dell’errore medio dei singoli membri.',
          tokens: ['o(\\mathbf{x})', '=', '\\frac{1}{K}', '\\sum_{i=1}^{K}', 'h_i(\\mathbf{x})'],
          distractors: ['\\frac{1}{l}', 'h_i(\\mathbf{x})^2'],
          cloze: {
            before: 'o(\\mathbf{x}) = ',
            after: '\\sum_{i=1}^{K} h_i(\\mathbf{x})',
            answer: '\\frac{1}{K}',
            options: ['\\frac{1}{K}', '\\frac{1}{l}', 'K', '\\frac{1}{2}']
          },
          bug: {
            wrongLatex: 'o(\\mathbf{x}) = \\sum_{i=1}^{K} h_i(\\mathbf{x})',
            prompt: 'Questa somma cresce proporzionalmente al numero di modelli $K$ invece di restare sulla scala del target. Cosa manca?',
            options: ['Il fattore di media $\\frac{1}{K}$', 'Il segno $\\arg\\max$', 'Il quadrato $(\\cdot)^2$', 'La radice $\\sqrt{\\cdot}$'],
            correctIndex: 0,
            explanation: 'Per stimare la predizione media $\\bar{h}(\\mathbf{x})$ occorre dividere la somma per il numero di modelli $K$.'
          },
          anatomy: {
            symbols: [
              { sym: '$K$', desc: 'Numero di modelli componenti il comitato (ensemble)' },
              { sym: '$h_i(\\mathbf{x})$', desc: 'Predizione dell’$i$-esimo modello su $\\mathbf{x}$' }
            ],
            validity: 'Il guadagno di varianza è tanto maggiore quanto più gli errori dei modelli $h_i$ sono diversificati (poco correlati).',
            sourceRef: 'Slide ML-24 Bias-Variance (27)',
            examIds: ['T07']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_stacking_vs_voting',
          examTag: 'Slide Bias-Var',
          prompts: [
            'In un’architettura Ensemble, cosa distingue lo Stacking dal semplice Voting / Media e quale condizione è essenziale affinché il comitato porti beneficio?',
            'Come funziona lo schema di Stacking mostrato nelle slide e perché modelli identici non migliorano in ensemble?',
            'Qual è il ruolo del combiner nello Stacking e qual è il requisito fondamentale sui modelli base di un comitato?'
          ],
          correctVariants: [
            'Nello Stacking il combiner è un modello ML addestrato sulle uscite base; ogni ensemble richiede modelli con risposte diversificate.',
            'Voting/Media usano regole fisse, Stacking apprende un meta-combiner; senza diversità tra modelli l’ensemble non migliora i singoli.',
            'Lo Stacking impara a combinare i modelli base con un secondo learner; il guadagno dipende sempre dalla diversità degli errori tra i membri.'
          ],
          plausibleDistractors: [
            'Lo Stacking consiste nell’addestrare un solo modello su $K$ copie identiche dello stesso training set senza alcun combiner.',
            'Un ensemble riduce la varianza al massimo quando tutti i $K$ modelli producono esattamente le stesse identiche predizioni.',
            'In classificazione non è mai possibile fare media delle uscite continue prima di applicare la soglia finale.',
            'Lo Stacking è sinonimo di Early Stopping applicato in parallelo su più fold della cross-validation.',
            'Il Voting richiede obbligatoriamente che tutti i modelli base siano addestrati con perdita $L_1$ non differenziabile.'
          ],
          explanation: 'Slide Bias-Variance (27): nello Stacking il combiner è un modello ML; per qualunque ensemble serve diversità tra i modelli base.'
        },
        {
          type: 'concept_card',
          id: 'cc_bagging_margin',
          examTag: 'Slide Bias-Var',
          prompts: [
            'Quale effetto geometrico ha il Bagging in classificazione ("In medio stat virtus") e come lo giustifica l’esperimento di Bishop a $\\lambda$ basso?',
            'Perché mediare $K$ modelli ad alta varianza (bassa regolarizzazione $\\lambda$) nel Bagging produce un classificatore migliore?',
            'Come collega la decomposizione Bias–Varianza l’esperimento di Bishop al principio del Bagging?'
          ],
          correctVariants: [
            'Modelli a basso bias/alta varianza oscillano attorno a $f$, ma la media $\\bar{h}$ è quasi esatta e in classificazione aumenta il margine.',
            'Mediando $K$ curve di separazione rumorose (Bootstrap Aggregating) la varianza cala e il confine medio tende a collocarsi in mezzo alle classi, ampliando il margine.',
            'A $\\lambda$ piccolo ogni modello fa overfitting, ma la media $\\bar{h}(\\mathbf{x})$ approssima bene $f$: il Bagging la emula via bootstrap.'
          ],
          plausibleDistractors: [
            'Il Bagging riduce principalmente il bias addestrando sequenzialmente ogni modello sugli errori del precedente.',
            'Il Bagging funziona meglio su modelli con altissimo bias e varianza quasi nulla (come una costante $M=0$).',
            'Mediare $K$ confini di separazione riduce sistematicamente il margine avvicinando la frontiera ai punti di training.',
            'L’esperimento di Bishop mostra che a $\\lambda$ molto alto i singoli modelli hanno alta varianza ma media esatta.',
            'Il Bagging elimina completamente il rumore irriducibile $\\sigma^2$ portando l’MSE atteso a zero.'
          ],
          explanation: 'Slide Bias-Variance (23, 28): Bagging abbatte la varianza di modelli a basso bias e tende ad aumentare il margine ("In medio stat virtus").'
        },
        {
          type: 'concept_card',
          id: 'cc_boosting_weak',
          examTag: 'Slide Bias-Var',
          prompts: [
            'Nel Boosting (es. AdaBoost), cos’è un "weak learner" e quale effetto ha l’algoritmo su bias, varianza, errore di training e margine?',
            'Come opera AdaBoost rispetto al Bagging, e perché un weak learner basta in classificazione binaria?',
            'Quali proprietà del Boosting evidenzia la slide 29 di Bias–Varianza?'
          ],
          correctVariants: [
            'Weak learner ($\\text{err}<1/2$) in sequenza: abbatte il bias senza far esplodere la varianza (tende al max-margin; non fermato porta $E_{TR}\\to 0$).',
            'Combina weak learner ($\\text{err}<50\\%$) ripesando gli errori: riduce il bias e tende al max-margin, ma non è immune dall’overfitting.',
            'Boosting usa weak learner ($\\text{err}<1/2$) sequenziali: riduce il bias e tende al max-margin, ma può comunque fare overfitting.'
          ],
          plausibleDistractors: [
            'Un weak learner è un modello profondo con errore di training esattamente $0$ addestrato in parallelo su campioni bootstrap indipendenti.',
            'Il Boosting garantisce matematicamente l’assenza totale di overfitting anche proseguendo all’infinito le iterazioni.',
            'Un weak learner in classificazione binaria deve avere errore compreso tra $0.5$ e $0.9$.',
            'Il Boosting non modifica mai i pesi degli esempi di training e riduce esclusivamente il rumore $\\sigma^2$.',
            'AdaBoost aumenta il bias a ogni iterazione per forzare una regolarizzazione $L_1$ sui parametri.'
          ],
          explanation: 'Slide Bias-Variance (29): weak learner ($\\text{err}<1/2$), costruzione incrementale, riduzione bias senza far esplodere varianza, effetto max-margin, ma non immune da overfitting.'
        },
        {
          type: 'concept_card',
          id: 'cc_bishop_lambda',
          examTag: 'Slide Bias-Var',
          prompts: [
            'Nel celebre grafico di Bishop (RBF + LMS al variare di $\\ln\\lambda$), come è orientato l’asse della complessità e quale peso è escluso dalla penalità?',
            'Cosa bisogna fare attenzione a leggere sull’asse orizzontale $\\ln\\lambda$ nelle curve Bias²–Varianza di Bishop?',
            'Osservando il plot di Bishop su $\\ln\\lambda$, dove si trova l’alta complessità e come si comportano Bias² e Varianza?'
          ],
          correctVariants: [
            'Asse invertito: a sinistra ($\\ln\\lambda$ piccolo) alta varianza/basso bias, a destra alto bias; l’intercetta $w_0$ è esclusa dalla penalità.',
            'A sinistra ($\\lambda\\to 0$) alta varianza; a destra ($\\lambda$ grande) pesi piccoli e alto bias²; il bias $w_0$ non entra in $\\lambda\\|\\mathbf{w}\\|^2$.',
            'Complessità alta a sinistra e bassa a destra su $\\ln\\lambda$; ottimo di test al trade-off Bias²–Varianza, con intercetta esclusa.'
          ],
          plausibleDistractors: [
            'A destra ($\\ln\\lambda$ molto grande) il modello raggiunge la massima complessità e la varianza esplode verso infinito.',
            'La penalità $\\lambda\\|\\mathbf{w}\\|^2$ viene applicata esclusivamente al termine di intercetta $w_0$ lasciando liberi gli altri pesi.',
            'Al variare di $\\ln\\lambda$, sia $\\mathrm{Bias}^2$ sia $\\mathrm{Varianza}$ crescono sempre insieme nella stessa direzione.',
            'Il punto ottimo di $\\ln\\lambda$ coincide sempre con il valore in cui la varianza è esattamente pari a zero.',
            'L’asse $\\ln\\lambda$ misura il numero di epoche di Early Stopping e non l’iperparametro di regolarizzazione.'
          ],
          explanation: 'Slide Bias-Variance (20–24): su $\\ln\\lambda$ l’alta complessità è a sinistra ($\\lambda$ piccolo), la bassa a destra ($\\lambda$ grande); $w_0$ è escluso dalla penalità.'
        },
        {
          type: 'concept_card',
          id: 'cc_bv_assumptions_darts',
          examTag: 'Slide Bias-Var',
          prompts: [
            'Quali ipotesi richiede la decomposizione Bias–Varianza delle slide, e quale avvertimento dà il docente sull’analogia del tiro a segno (Darts)?',
            'Su cosa si calcola il valore atteso $\\mathbb{E}_P$ nella decomposizione Bias–Varianza e perché l’analogia dei Darts non è perfetta?',
            'Quali condizioni matematiche reggono $\\mathrm{MSE} = \\mathrm{Var} + \\mathrm{Bias}^2 + \\sigma^2$ nelle slide?'
          ],
          correctVariants: [
            'Regressione $L_2$, campioni i.i.d. da $P$, media sui possibili $TR$ a $\\mathbf{x}$ fissato; l’analogia Darts è solo intuitiva, non esatta in ML.',
            'Richiede loss $L_2$, i.i.d. e indipendenza tra rumore test $y$ e $TR$; i Darts non mappano esattamente lo spazio delle funzioni.',
            'Media sui possibili $TR$ a $\\mathbf{x}$ fissato sotto $L_2$ e i.i.d.; i Darts illustrano bias/varianza puntuali, non funzionali.'
          ],
          plausibleDistractors: [
            'La decomposizione vale identica senza modifiche per la loss 0–1 di classificazione e non richiede campioni i.i.d.',
            'L’aspettazione $\\mathbb{E}_P$ è calcolata unicamente variando i pesi iniziali su un singolo training set fissato.',
            'L’analogia dei Darts è una dimostrazione formale equivalente al teorema di Vapnik–Chervonenkis.',
            'La dimostrazione assume che il target $y$ dipenda deterministicamente dal training set ($\\mathbb{E}[yh] \\neq \\mathbb{E}[y]\\mathbb{E}[h]$).',
            'Nella decomposizione il termine $\\sigma^2$ scompare sempre se si aumenta il numero di dati $l$.'
          ],
          explanation: 'Slide Bias-Variance (4–12, 19): ipotesi i.i.d., $L_2$, indipendenza tra $y$ e $h(\\mathbf{x})$ su nuovi punti; l’analogia Darts è utile ma non perfetta in ML.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_fs_bias',
          examTag: 'Slide Bias-Var',
          trueVersion: {
            isTrue: true,
            statement: 'La Feature Selection riduce dimensionalità, VC-dimension e curse of dimensionality, ma eseguirla sull’intero dataset prima di separare il test introduce un grave selection bias.',
            reasons: [
              'Scegliere feature guardando il test set causa data leakage e stime ottimistiche; inoltre è un problema combinatorio (euristiche greedy).',
              'Perché eliminare feature irrilevanti aumenta sempre la VC-dimension dello spazio delle ipotesi.',
              'Perché la Feature Selection è applicabile soltanto ai problemi di clustering non supervisionato.'
            ],
            correctReason: 0,
            explanation: 'VERO (Bias-Variance slide 30 & Valid1 slide 12–13): la FS aiuta contro curse/VC-dim e migliora interpretabilità, ma va fatta SOLO dentro il training/fold per evitare selection bias.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché la Feature Selection è un passo di preprocessing che non addestra i pesi finali, si può eseguire senza rischi sull’intero dataset prima della cross-validation o del test split.',
            reasons: [
              'Selezionare feature su tutto il dataset causa Feature Subset Selection Bias (leakage), dando accuratezze finte anche su rumore puro.',
              'Perché la Feature Selection modifica direttamente la funzione di attivazione delle unità nascoste.',
              'Perché la Feature Selection va sempre eseguita esclusivamente sul test set finale.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Bias-Variance slide 30 & Valid1 slide 12–13): ogni scelta guidata dalle etichette (inclusa la FS) fa parte del training e va isolata dal test/validation fold.'
          }
        }
      ]
    },

    // =========================================================================
    // UNIT 6 — Validazione e Double CV (ML-24 Valid1 + Valid2 + Valid3)
    // =========================================================================
    6: {
      extraSummaryPoints: [
        'K-Fold CV: ogni fold parte <em>from scratch</em>; la stima è la media sui $K$ fold $\\frac{1}{K}\\sum_k R_{\\mathrm{emp}}(h^*(\\bar{D}_k), D_k)$, seguita da retraining su $D_l$.',
        'Schemi Merge: (1) K-Fold interna + Hold-out $TS$; (2) K-Fold esterna + Hold-out interno; (3) Double CV (assessment prima della selection finale, riporta MEAN ± SD).',
        'FAQ Valid3: selezione guardando SOLO VL; mai sequential selection; Early Stopping in CV usa media del TR error nel retraining; LOOCV per K-NN ha costo trascurabile.'
      ],
      formulas: [
        {
          id: 'u6_remp_partition',
          name: 'Rischio Empirico su Partizione e Training su H_θm',
          examTag: 'Slide Valid2',
          family: 'validation',
          scenario: 'Vuoi scrivere la definizione generalizzata di rischio empirico su un qualunque insieme $D_r$ (di $r$ esempi) e la ricerca dell’ipotesi ottima nel modello $\\theta_m$ sul $TR$:',
          latex: 'R_{\\mathrm{emp}}(h, D_r) = \\frac{1}{r}\\sum_{p=1}^{r} L(z_p, h), \\qquad h_{\\theta_m}^*(D_{TR}) = \\arg\\min_{h \\in H_{\\theta_m}} R_{\\mathrm{emp}}(h, D_{TR})',
          blindLatex: '\\frac{1}{r}\\sum_{p=1}^{r} L(z_p, h), \\quad \\arg\\min_{h \\in H_{\\theta_m}} R_{\\mathrm{emp}}(h, D_{TR})',
          confusables: [
            '\\frac{1}{r}\\sum_{p=1}^{r} L(z_p, h), \\quad \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, D_{TR})',
            '\\frac{1}{r}\\sum_{p=1}^{r} L(z_p, h), \\quad \\arg\\min_{h \\in H_{\\theta_m}} R_{\\mathrm{emp}}(h, D_{TS})',
            '\\sum_{p=1}^{r} L(z_p, h), \\quad \\arg\\max_{h \\in H_{\\theta_m}} R_{\\mathrm{emp}}(h, D_{TR})'
          ],
          meaning: 'La notazione $R_{\\mathrm{emp}}(h, D_r)$ distingue il dataset su cui si valuta ($TR$, $VL$ o $TS$); il training minimizza su $H_{\\theta_m}$ usando SOLO $D_{TR}$.',
          notationHint: 'Valid2 p. 2: $R_{\\mathrm{emp}}(h, D_r)$ generalizza il training error della SLT a qualsiasi partizione $D_r$.',
          tokens: ['h_{\\theta_m}^*(D_{TR})', '=', '\\arg\\min_{h \\in H_{\\theta_m}}', 'R_{\\mathrm{emp}}(h, D_{TR})'],
          distractors: ['R_{\\mathrm{emp}}(h, D_{TS})', '\\arg\\max_{h \\in H_{\\theta_m}}'],
          cloze: {
            before: 'h_{\\theta_m}^*(D_{TR}) = \\arg\\min_{h \\in H_{\\theta_m}} R_{\\mathrm{emp}}(h, ',
            after: ')',
            answer: 'D_{TR}',
            options: ['D_{TR}', 'D_{VL}', 'D_{TS}', 'D_l']
          },
          bug: {
            wrongLatex: 'h_{\\theta_m}^*(D_{TR}) = \\arg\\min_{h \\in H_{\\theta_m}} R_{\\mathrm{emp}}(h, D_{VL})',
            prompt: 'I parametri interni $h \\in H_{\\theta_m}$ vengono ottimizzati sull’insieme sbagliato! Quale partizione va usata nel training?',
            options: ['D_{VL} \\to D_{TR}', 'D_{VL} \\to D_{TS}', 'H_{\\theta_m} \\to \\mathcal{M}', '\\arg\\min \\to \\arg\\max'],
            correctIndex: 0,
            explanation: 'I pesi $h \\in H_{\\theta_m}$ si apprendono su $D_{TR}$; $D_{VL}$ serve solo a scegliere l’iperparametro/modello $m^*$.'
          },
          anatomy: {
            symbols: [
              { sym: '$D_r$', desc: 'Qualunque partizione di $r$ coppie $z_p = (\\mathbf{x}_p, y_p)$ ($TR$, $VL$ o $TS$)' },
              { sym: '$H_{\\theta_m}$', desc: 'Spazio delle ipotesi associato alla configurazione di iperparametri $\\theta_m$' },
              { sym: '$h_{\\theta_m}^*(D_{TR})$', desc: 'Ipotesi addestrata su $D_{TR}$ per il modello $m$' }
            ],
            validity: 'Separare notazionalmente $D_{TR}$, $D_{VL}$ e $D_{TS}$ evita ogni confusione tra training, model selection e model assessment.',
            sourceRef: 'Slide ML-24 Valid2 (p. 2, 4, 6)',
            examIds: ['T03', 'T06']
          }
        },
        {
          id: 'u6_kfold_est',
          name: 'Stima K-Fold Cross-Validation Singola',
          examTag: 'Slide Valid2',
          family: 'validation',
          scenario: 'Dato un modello fissato $\\theta_m$ e una partizione di $D_l$ in $K$ fold disgiunti $D_1, \\dots, D_K$ (con $\\bar{D}_k = D_l \\setminus D_k$), come stimi il suo rischio in K-Fold CV?',
          latex: '\\hat{R}\\big(h_{\\theta_m}^*(D_l)\\big) = \\frac{1}{K}\\sum_{k=1}^{K} R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(\\bar{D}_k),\\, D_k\\big)',
          blindLatex: '\\frac{1}{K}\\sum_{k=1}^{K} R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(\\bar{D}_k),\\, D_k\\big)',
          confusables: [
            '\\frac{1}{K}\\sum_{k=1}^{K} R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(D_k),\\, \\bar{D}_k\\big)',
            '\\min_{k=1,\\dots,K} R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(\\bar{D}_k),\\, D_k\\big)',
            '\\frac{1}{K}\\sum_{k=1}^{K} R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(D_l),\\, D_k\\big)'
          ],
          meaning: 'A ogni iterazione $k$ si addestra da zero su $\\bar{D}_k$ ($K-1$ fold) e si valuta sul fold lasciato fuori $D_k$; poi si fa la media dei $K$ rischi.',
          notationHint: 'Usabile per Model Selection (su $D_{TR}$) oppure per Model Assessment di un singolo modello fissato.',
          tokens: ['\\hat{R}', '=', '\\frac{1}{K}\\sum_{k=1}^{K}', 'R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(\\bar{D}_k), D_k\\big)'],
          distractors: ['R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(D_l), D_k\\big)', '\\min_k'],
          cloze: {
            before: '\\hat{R} = \\frac{1}{K}\\sum_{k=1}^{K} R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(',
            after: '),\\, D_k\\big)',
            answer: '\\bar{D}_k',
            options: ['\\bar{D}_k', 'D_k', 'D_l', 'D_{TS}']
          },
          bug: {
            wrongLatex: '\\hat{R} = \\frac{1}{K}\\sum_{k=1}^{K} R_{\\mathrm{emp}}\\big(h_{\\theta_m}^*(D_l),\\, D_k\\big)',
            prompt: 'Questa media valuta un modello addestrato su TUTTO $D_l$ sopra i suoi stessi fold (leakage!). Cosa va sostituito a $D_l$?',
            options: ['\\bar{D}_k = D_l \\setminus D_k', 'D_k', 'D_{TS}', '\\frac{1}{K}'],
            correctIndex: 0,
            explanation: 'Sul fold $D_k$ va valutato il modello addestrato esclusivamente sul complemento $\\bar{D}_k = D_l \\setminus D_k$.'
          },
          anatomy: {
            symbols: [
              { sym: '$D_k$', desc: '$k$-esimo fold di validazione/test ($1/K$ dei dati)' },
              { sym: '$\\bar{D}_k = D_l \\setminus D_k$', desc: 'Complemento usato per addestrare da zero il $k$-esimo modello' },
              { sym: '$K$', desc: 'Numero di fold (tipicamente $5$ o $10$, oppure $K=l$ in LOOCV)' }
            ],
            validity: 'Stima il rischio dell’ipotesi finale $h_{\\theta_m}^*(D_l)$ con bias leggermente pessimistico (addestrata su $(K-1)/K$ dei dati) ma varianza ridotta.',
            sourceRef: 'Slide ML-24 Valid2 (p. 5, 7)',
            examIds: ['T03', 'T06']
          }
        },
        {
          id: 'u6_retraining',
          name: 'Retraining Finale dopo Model Selection / Assessment',
          examTag: 'Slide Valid2',
          family: 'validation',
          scenario: 'Una volta identificata la configurazione migliore $\\theta_{m^*}$ via Validation o CV, come ottieni il modello finale pronto per la produzione?',
          latex: 'h^*(D_l) = \\arg\\min_{h \\in H_{\\theta_{m^*}}} R_{\\mathrm{emp}}(h, D_l)',
          blindLatex: '\\arg\\min_{h \\in H_{\\theta_{m^*}}} R_{\\mathrm{emp}}(h, D_l)',
          confusables: [
            '\\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, D_l)',
            '\\arg\\min_{h \\in H_{\\theta_{m^*}}} R_{\\mathrm{emp}}(h, D_{VL})',
            '\\frac{1}{K}\\sum_{k=1}^{K} R_{\\mathrm{emp}}(h_{\\theta_{m^*}}^*, D_k)'
          ],
          meaning: 'Scelto $\\theta_{m^*}$, si riaddestra il modello su tutti i dati disponibili ($D_{TR}\\cup D_{VL}$ prima del test, oppure tutto $D_l$ dopo il test finale) senza più cambiare scelte.',
          notationHint: 'Valid2 p. 9: riaddestrare su tutto $D_l$ dopo il test è lecito purché i risultati su $TS$ non influenzino alcuna decisione.',
          tokens: ['h^*(D_l)', '=', '\\arg\\min_{h \\in H_{\\theta_{m^*}}}', 'R_{\\mathrm{emp}}(h, D_l)'],
          distractors: ['\\arg\\min_{m}', 'D_{VL}'],
          cloze: {
            before: 'h^*(D_l) = \\arg\\min_{h \\in H_{\\theta_{m^*}}} R_{\\mathrm{emp}}(h, ',
            after: ')',
            answer: 'D_l',
            options: ['D_l', 'D_{VL}', 'D_k', 'D_{TS}']
          },
          bug: {
            wrongLatex: 'h^*(D_l) = \\arg\\min_{m \\in \\mathcal{M}} R_{\\mathrm{emp}}(h_m, D_l)',
            prompt: 'Questa espressione rifà la Model Selection su tutto $D_l$ invece di fare retraining del modello già scelto $\\theta_{m^*}$. Cosa è sbagliato?',
            options: ['\\arg\\min_{m \\in \\mathcal{M}} \\to \\arg\\min_{h \\in H_{\\theta_{m^*}}}', 'D_l \\to D_{VL}', 'R_{\\mathrm{emp}} \\to R', 'D_l \\to D_{TS}'],
            correctIndex: 0,
            explanation: 'Nel retraining gli iperparametri $\\theta_{m^*}$ sono FISSI: si ottimizzano solo i parametri $h \\in H_{\\theta_{m^*}}$ su $D_l$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\theta_{m^*}$', desc: 'Configurazione di iperparametri già selezionata (fissa)' },
              { sym: '$D_l$', desc: 'Tutti i dati di sviluppo (o l’intero dataset dopo il test finale)' }
            ],
            validity: 'Sfrutta il 100% dei dati per il modello finale; in presenza di Early Stopping attenzione al cambio di taglia del TR (usare media TR error target).',
            sourceRef: 'Slide ML-24 Valid1 (22) · Valid2 (p. 9, 12)',
            examIds: ['T03', 'T06']
          }
        },
        {
          id: 'u6_grid_cost_r2',
          name: 'Costo Grid Search, Max Error e Correlazione R',
          examTag: 'Slide Valid1',
          family: 'validation',
          scenario: 'Vuoi valutare il costo combinatorio di una Grid Search e le metriche aggiuntive di regressione presentate in Valid1 ($\\max_i |r_i|$ e $R$):',
          latex: '\\mathrm{Costo} = V^{P}, \\qquad R = \\sqrt{1 - \\frac{S^2}{S_y^2}}, \\qquad \\max_i |y_i - o_i|',
          blindLatex: '(\\#\\text{valori})^{\\#\\text{iperparam.}}, \\quad R = \\sqrt{1 - \\frac{S^2}{S_y^2}}',
          confusables: [
            '(\\#\\text{valori}) \\cdot (\\#\\text{iperparam.}), \\quad R = \\sqrt{1 + \\frac{S^2}{S_y^2}}',
            '(\\#\\text{iperparam.})^{\\#\\text{valori}}, \\quad R = \\frac{S^2}{S_y^2}',
            '(\\#\\text{valori}) + (\\#\\text{iperparam.}), \\quad R = 1 - \\frac{S_y^2}{S^2}'
          ],
          meaning: 'La Grid Search esplode esponenzialmente nel numero di iperparametri $P$; $R$ (e $R^2$) misura la frazione di varianza $S_y^2$ spiegata dal modello rispetto all’MSE $S^2$.',
          notationHint: 'Valid1 slide 16 & 26: se $S^2 = 0$ allora $R = 1$ (fit perfetto); se $S^2 = S_y^2$ (media costante) allora $R = 0$.',
          tokens: ['R', '=', '\\sqrt{1 - \\frac{S^2}{S_y^2}}', ',', '\\mathrm{Costo} = V^P'],
          distractors: ['\\sqrt{1 + \\frac{S^2}{S_y^2}}', 'V \\cdot P'],
          cloze: {
            before: 'R = \\sqrt{1 - ',
            after: '}',
            answer: '\\frac{S^2}{S_y^2}',
            options: ['\\frac{S^2}{S_y^2}', '\\frac{S_y^2}{S^2}', 'S^2 \\cdot S_y^2', '\\frac{S}{S_y}']
          },
          bug: {
            wrongLatex: 'R = \\sqrt{1 + \\frac{S^2}{S_y^2}}',
            prompt: 'Con questo segno un modello pessimo ($S^2$ grande) avrebbe $R > 1$! Quale segno va corretto?',
            options: ['+ \\to -', 'S^2 \\to S', '\\sqrt{\\cdot} \\to (\\cdot)^2', '1 \\to 0'],
            correctIndex: 0,
            explanation: 'Con $R^2 = 1 - S^2/S_y^2$, un modello perfetto ($S^2=0$) ha $R=1$, mentre la media costante ($S^2=S_y^2$) ha $R=0$.'
          },
          anatomy: {
            symbols: [
              { sym: '$V^P$', desc: '$\\#(\\text{valori nel range})^{\\#\\text{iperparametri}}$: esplosione combinatoria della Grid Search' },
              { sym: '$S^2$', desc: 'MSE residuo del modello: $\\mathrm{mean}_i[(y_i - o_i)^2]$' },
              { sym: '$S_y^2$', desc: 'Varianza del target: $\\mathrm{mean}_i[(y_i - \\bar{y})^2]$' }
            ],
            validity: 'Per $P$ alto si usano griglie annidate (coarse-to-fine), Random Search o Bayesian/Hyperband.',
            sourceRef: 'Slide ML-24 Valid1 (16, 26)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_double_cv_flow',
          examTag: 'Slide Valid2',
          prompt: 'Ordina i 4 passaggi della Double (Nested) K-Fold Cross-Validation (notando l’ordine controintuitivo!):',
          steps: [
            'Dividere $D_l$ in $K_{\\mathrm{out}}$ fold esterni $TS_k$ (con complemento $\\bar{D}_k = D_l \\setminus TS_k$).',
            'Dentro ogni $\\bar{D}_k$, eseguire una CV interna per scegliere il modello migliore $m_k^*$, riaddestrarlo su $\\bar{D}_k$ e testarlo sul fold cieco $TS_k$.',
            'Calcolare la stima di Model Assessment come media e deviazione standard ($\\text{MEAN} \\pm \\text{SD}$) sui $K_{\\mathrm{out}}$ fold esterni (prima della selection finale!).',
            'Eseguire infine una CV su tutto $D_l$ per scegliere l’unico modello finale $m^*$ e riaddestrarlo su tutto $D_l$.'
          ],
          explanation: 'Slide Valid2 (p. 12): nella Double CV l’assessment del metodo avviene PRIMA della model selection finale, perché i $K_{\\mathrm{out}}$ fold possono selezionare $m_k^*$ diversi.'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_merge_schemes',
          examTag: 'Slide Valid2',
          prompts: [
            'Oltre a Hold-out puro e Double CV, quali 2 schemi combinati (Merge) descrive Valid2 per fare insieme Model Selection e Model Assessment?',
            'Come si combinano K-Fold CV e Hold-out nei due schemi ibridi di Valid2, e quale dei due NON produce un unico modello finale?',
            'Quali sono le due alternative ibride tra Hold-out e K-Fold CV presentate nelle slide di Validazione?'
          ],
          correctVariants: [
            '(1) K-Fold CV interna (Selection) + Hold-out $TS$ esterno (Assessment); (2) K-Fold esterna (Assessment) + Hold-out interno (Selection).',
            'Schema A: $TS$ hold-out esterno + K-Fold CV su $D_{TR}$ per selezionare; Schema B: K-Fold esterna per assessment + hold-out $TR/VL$ interno.',
            'Incrociano CV e Hold-out nei due ruoli: CV interna + TS hold-out, oppure CV esterna + VL hold-out interno (senza unico modello finale).'
          ],
          plausibleDistractors: [
            'I due schemi Merge usano entrambi il Test Set dentro la K-Fold CV interna per scegliere gli iperparametri.',
            'Non è mai possibile combinare Hold-out e K-Fold CV: bisogna sempre scegliere o solo Hold-out o solo Double CV.',
            'Lo schema K-Fold esterna + Hold-out interno restituisce automaticamente un unico modello finale senza bisogno di retraining.',
            'Nei due schemi Merge il Validation Set coincide con il Training Set per risparmiare esempi.',
            'Entrambi gli schemi richiedono obbligatoriamente $K = l$ (Leave-One-Out) sul ciclo esterno.'
          ],
          explanation: 'Slide Valid2 (p. 8, 10–11, 14): i due Merge completano la famiglia dei 4 protocolli con Hold-out 3-way e Double CV.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_fs_leakage',
          examTag: 'Slide Valid1/3',
          trueVersion: {
            isTrue: true,
            statement: 'Su 20–30 esempi con 1000 feature casuali e target 0/1 casuale, fare Feature Selection prima della CV può dare ~99% di accuratezza fittizia invece del vero 50%.',
            reasons: [
              'Tra 1000 variabili random qualcuna correla per caso coi target: filtrarla prima dello split contamina tutti i fold (va fatta DENTRO).',
              'Perché con 1000 feature il classificatore raggiunge davvero il 99% di generalizzazione su dati casuali.',
              'Perché la cross-validation non funziona mai quando il numero di feature supera 100.'
            ],
            correctReason: 0,
            explanation: 'VERO (Controesempio celebre di Valid1 slide 12–13 & Valid3 slide 11): su rumore puro il vero rischio è 50%, ma fare FS fuori dai fold genera leakage drammatico.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Su un dataset di 30 esempi con 1000 feature casuali e target 0/1 casuale, selezionare le 5 feature più correlate prima della K-Fold CV fornisce comunque una stima CV corretta attorno al 50%.',
            reasons: [
              'Selezionare feature su tutto il dataset introduce leakage nei fold, facendo scendere falsamente l’errore CV vicino a 0%.',
              'Perché con 30 esempi la K-Fold CV sovrastima sempre l’errore portandolo vicino al 100%.',
              'Perché su target casuali l’errore vero di un classificatore binario è sempre 0%.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Valid1 slide 12–13): ogni selezione basata sui target va inclusa DENTRO il singolo fold della CV (o dopo aver isolato $TS$).'
          }
        },
        {
          type: 'polar_tf',
          id: 'ptf_kfold_scratch',
          examTag: 'Slide Valid2',
          trueVersion: {
            isTrue: true,
            statement: 'Nella K-Fold Cross-Validation ogni iterazione $k$ deve addestrare il modello da zero (from scratch) senza riusare i pesi dello split precedente.',
            reasons: [
              'Riusare i pesi dello split 1 nello split 2 causa leakage, perché il fold $D_2$ era già nel training set $\\bar{D}_1$!',
              'Perché nella K-Fold CV ogni fold cambia completamente l’architettura della rete neurale.',
              'Perché i pesi dello split 1 hanno sempre norma nulla al termine dell’addestramento.'
            ],
            correctReason: 0,
            explanation: 'VERO (Valid2 p. 5): $D_2 \\subset \\bar{D}_1$, quindi continuare il training dai pesi dello split 1 significa valutare su dati già visti!'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Per velocizzare la K-Fold CV è buona pratica inizializzare i pesi del fold $k$ partendo dai pesi già addestrati nel fold $k-1$.',
            reasons: [
              'Il fold di validazione $D_k$ era dentro il training set $\\bar{D}_{k-1}$ dello split precedente: riusare quei pesi introduce data leakage!',
              'Perché i pesi del fold $k-1$ hanno dimensione diversa rispetto a quelli del fold $k$.',
              'Perché in K-Fold CV non è consentito usare algoritmi iterativi come la discesa del gradiente.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Valid2 p. 5): ogni fold della CV deve iniziare tassativamente <em>from scratch</em>.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_nested_grid_seq',
          examTag: 'Slide Valid1/3',
          prompts: [
            'Perché la "Sequential Selection" (ottimizzare un iperparametro alla volta) è una trappola, e come funziona invece la Nested Grid Search?',
            'Quale difetto ha fissare $\\eta$ con 10 unità nascoste per poi riusarlo con 100 unità, e quali alternative propongono le slide?',
            'Come si esplora lo spazio degli iperparametri evitando l’esplosione della griglia ma senza cadere nella selezione sequenziale?'
          ],
          correctVariants: [
            'La Sequential Selection ignora i cross-effects tra iperparametri; si usa Nested (coarse-to-fine) Grid Search, Random o Bayesian/Hyperband.',
            'Ottimizzare un parametro per volta ignora le interazioni; meglio griglia coarse $\\to$ fine congiunta, Random Search o Hyperband.',
            'Gli iperparametri interagiscono (cross-effects): servono griglie annidate coarse-to-fine o strategie adattive (Random, Bayesian).'
          ],
          plausibleDistractors: [
            'La Sequential Selection è matematicamente equivalente alla Grid Search completa perché gli iperparametri di una NN sono sempre indipendenti.',
            'La Nested Grid Search consiste nell’eseguire la ricerca degli iperparametri direttamente sul Test Set esterno.',
            'Conviene sempre scegliere prima il numero di epoche fisso e poi fissare $\\eta$ senza mai incrociarli.',
            'Random Search esplora sempre una griglia regolare fissa con costo esattamente pari a $V^P$.',
            'Hyperband e Bayesian Optimization si usano solo per calcolare la pseudoinversa SVD nei modelli lineari.'
          ],
          explanation: 'Slide Valid1 (16–17) & Valid3 (9): mai sequential selection (cross-effects!); usare griglie coarse-to-fine congiunte, Random Search, Bayesian o Hyperband.'
        },
        {
          type: 'concept_card',
          id: 'cc_es_inside_cv',
          examTag: 'Slide Valid3 FAQ',
          prompts: [
            'FAQ Valid3: come si gestisce l’Early Stopping dentro una K-Fold CV al momento del retraining finale su tutto $D_l$?',
            'Perché mediare il numero di epoche di arresto dei $K$ fold può fallire nel retraining, e qual è il rimedio pratico di Valid3?',
            'Perché fissare un numero fisso di epoche in Grid Search è sconsigliato e come si ferma il retraining con Early Stopping?'
          ],
          correctVariants: [
            'Cambiando taglia del TR la media delle epoche può fallire: meglio fermarsi alla media del TR error al miglior VL (o tenere un VL).',
            'Un # fisso di epoche penalizza $\\eta$ piccoli e varia con la taglia del TR; nel retraining si punta alla media dell’errore di training registrato al punto ottimo di VL nei fold.',
            'In ogni fold l’Early Stopping si ferma a un’epoca diversa: per il retraining su $D_l$ conviene usare la media del TR error ottimo (oppure un VL dedicato) invece delle epoche fisse.'
          ],
          plausibleDistractors: [
            'Nel retraining finale bisogna sempre moltiplicare il numero massimo di epoche per $K$ e fermarsi quando l’errore di test raggiunge zero.',
            'È sempre obbligatorio fissare 100 epoche identiche per tutte le combinazioni di $\\eta$ e architettura nella Grid Search.',
            'Durante il retraining si usa il Test Set come Validation Set per decidere l’epoca esatta di Early Stopping.',
            'Con l’Early Stopping non si deve mai eseguire il retraining finale perché i pesi non dipendono dalla taglia del dataset.',
            'Si prende sempre il minimo numero di epoche osservato tra i $K$ fold e si dimezza il learning rate.'
          ],
          explanation: 'Slide Valid3 (7): # epoche fisso penalizza $\\eta$ piccoli; nel retraining dopo CV+ES, usare come target la media del TR error al punto ottimo di VL (o un VL dedicato).'
        },
        {
          type: 'concept_card',
          id: 'cc_mlp_random_init_cv',
          examTag: 'Slide Valid3 FAQ',
          prompts: [
            'FAQ Valid3: come si gestisce l’inizializzazione casuale dei pesi di un MLP nella validazione e nella scelta del modello finale?',
            'Avendo addestrato un MLP su più trial con pesi iniziali casuali, come si stima la prestazione e come si sceglie un singolo modello?',
            'Perché non puoi semplicemente prendere il trial con errore di test più basso tra 10 inizializzazioni casuali di un MLP?'
          ],
          correctVariants: [
            'Si riportano media e varianza sui trial; per scegliere un modello serve un VL (o si fa l’ensemble dei trial, o scelta controllando TR).',
            'I trial multipli servono a calcolare media ± varianza; selezionare il migliore richiede un VL separato (mai il TS!), altrimenti si combinano in comitato.',
            'Scegliere il miglior trial è una decisione di Model Selection: richiede un VL (non il TS), oppure si evita la scelta combinando tutti i trial in ensemble.'
          ],
          plausibleDistractors: [
            'Si sceglie direttamente il trial che ottiene l’errore più basso sul Test Set finale perché l’inizializzazione non è un iperparametro.',
            'Con un MLP i pesi vanno sempre inizializzati tutti a zero così tutti i trial danno il medesimo risultato.',
            'Si scartano tutti i trial tranne quello con errore di training esattamente pari a zero, senza guardare il Validation Set.',
            'L’inizializzazione casuale non influisce mai sul risultato finale perché la superficie di errore di un MLP è strettamente convessa.',
            'Si mediano direttamente i pesi grezzi dei 10 trial in un unico vettore prima di valutarli.'
          ],
          explanation: 'Slide Valid3 (8): multi-trial $\\implies$ media e varianza; scegliere il miglior/mediano richiede VL, altrimenti ensemble dei trial o scelta casuale controllando TR.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_vl_only_select',
          examTag: 'Slide Valid3 FAQ',
          trueVersion: {
            isTrue: true,
            statement: 'Nella Model Selection bisogna scegliere il modello migliore guardando esclusivamente l’errore sul Validation Set (VL), senza mediarlo o combinarlo con il Training Error.',
            reasons: [
              'Il TR error premia modelli più complessi/overfittanti; la selezione deve basarsi solo su dati fuori training (VL).',
              'Perché il Training Error non è mai calcolabile durante la fase di Model Selection.',
              'Perché il Validation Set coincide sempre con il Test Set nella fase di selezione.'
            ],
            correctReason: 0,
            explanation: 'VERO (Valid3 slide 13): mai combinare o mediare TR e VL per scegliere il modello — decide solo VL!'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Per scegliere il miglior modello in Model Selection è consigliabile ordinare i candidati secondo la media aritmetica tra Training Error e Validation Error.',
            reasons: [
              'Usare il Training Error introduce bias pro-overfitting: la selezione deve guardare SOLO il Validation Set.',
              'Perché bisogna usare esclusivamente il Training Error ignorando il Validation Set.',
              'Perché la media aritmetica tra TR e VL coincide sempre con il Test Error finale.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Valid3 slide 13): regola ferrea — scegliere guardando SOLO il Validation Set!'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_loocv_knn',
          examTag: 'Slide Valid3 FAQ',
          prompts: [
            'FAQ Valid3: perché la Leave-One-Out CV (LOOCV) è particolarmente vantaggiosa per K-NN e come va cercato $K$ sulla curva LOOCV?',
            'Qual è il costo della LOOCV su K-NN rispetto a un MLP, e quale forma può avere la curva errore LOOCV vs $K$?',
            'Come raccomanda Valid3 di impostare $K$-Fold in generale (Hastie) e la ricerca di $K$ via LOOCV in K-NN?'
          ],
          correctVariants: [
            'Per K-NN la LOOCV è quasi gratis, ma la curva vs $K$ è "bumpy" $\\implies$ griglia esponenziale ($1,2,4,8\\dots$); in generale 5 o 10 fold.',
            'Su K-NN basta escludere il punto dai vicini, ma la curva è irregolare (griglia $2^p$); per altri modelli Hastie consiglia 5/10-fold.',
            'LOOCV è quasi gratis su K-NN (non richiede $l$ retraining) ma ha curva irregolare (esplorare $K$ in scala esponenziale); per gli altri modelli si preferiscono 5 o 10 fold.'
          ],
          plausibleDistractors: [
            'La LOOCV su K-NN richiede di invertire $l$ matrici $l \\times l$, quindi è sempre molto più lenta che su un MLP profondo.',
            'La curva LOOCV in funzione di $K$ è sempre strettamente convessa con un unico minimo locale, quindi basta fermarsi al primo rialzo.',
            'Hastie raccomanda sempre $K=2$ fold per qualunque modello perché riduce al minimo il bias di stima.',
            'La LOOCV non può mai essere applicata a K-NN perché togliere 1 punto rende impossibile calcolare la distanza Euclidea.',
            'In K-NN conviene cercare $K$ solo nell’intervallo $\\{1, 2, 3\\}$ ignorando valori più grandi.'
          ],
          explanation: 'Slide Valid3 (12, 15–17): LOOCV quasi gratis su K-NN, curva bumpy $\\implies$ griglia esponenziale $K=1,2,4,8\\dots$; in generale 5 o 10-fold CV (Hastie).'
        },
        {
          type: 'concept_card',
          id: 'cc_strat_rep_boot',
          examTag: 'Slide Valid1',
          prompts: [
            'A cosa servono Stratification e Repeated CV in validazione, e quali rischi emergono con pochi dati o su un Blind Test?',
            'Quali accorgimenti pratici indica Valid1 su stratificazione dei fold, ripetizioni, Bootstrap e rischi di Blind Test?',
            'Perché conviene verificare l’ordinamento dei dati prima della K-Fold CV e cosa si intende per rischio di extrapolation su Blind Test?'
          ],
          correctVariants: [
            'Stratification preserva proporzioni di classe (occhio a dati ordinati); Repeated CV/Bootstrap stabilizzano; su Blind Test occhio a outlier/extrapolation.',
            'Stratificare evita fold sbilanciati; Repeated CV riduce varianza dello split; su Blind Test bisogna prevenire shift, scale incoerenti ed extrapolation.',
            'Fold stratificati + ripetizioni (o Bootstrap) stabilizzano la stima; su pochi dati/Blind Test pesano outlier, classi assenti ed extrapolation.'
          ],
          plausibleDistractors: [
            'La Stratification ordina il dataset per etichetta in modo che ogni fold contenga esempi di una sola classe.',
            'Repeated CV consiste nell’addestrare lo stesso modello 10 volte sullo stesso Test Set per migliorarne il voto.',
            'Il Bootstrap è un metodo analitico che sostituisce la validazione usando la formula di AIC.',
            'Su un Blind Test è corretto rifare la normalizzazione dei parametri media/std sul test set prima di valutare.',
            'L’extrapolation garantisce sempre accuratezza superiore rispetto all’interpolazione all’interno del dominio di training.'
          ],
          explanation: 'Slide Valid1 (7, 24–25, 27): Stratification, controllo ordinamento, Repeated CV, Bootstrap e rischi di Blind Test (scale, outlier, classi mancanti, extrapolation).'
        }
      ]
    }
  };

  // Rebalanced thematic stages for Units 1–6 (preserves ALL legacy stage IDs for localStorage compatibility!)
  const PACK1_STAGES = {
    1: [
      { id: 'u1_s1', kind: 'topic', iconName: 'star', title: 'Bias Induttivo, NFL & Spazio H', stepsTotal: 2, formulaIds: ['u1_conjunctive', 'u1_boolean_space', 'u1_loss01'], derivationIds: ['drv_unbiased'], trapIds: ['ptf_unbiased', 'cc_loss01', 'cc_lang_vs_search_bias', 'ptf_no_free_lunch'] },
      { id: 'u1_s2', kind: 'topic', iconName: 'blocks', title: 'Overfitting, MSE, RMS & MAE', stepsTotal: 2, formulaIds: ['u1_overfit_def', 'u1_mse', 'u1_rms', 'u1_mae'], plotIds: ['overfitting'], trapIds: ['cc_poly_overfit', 'ptf_overfit_no_noise', 'cc_poly_weight_explosion'] },
      { id: 'u1_s3', kind: 'topic', iconName: 'shield', title: 'Precision, Recall & Accuracy', stepsTotal: 2, formulaIds: ['u1_precision', 'u1_recall', 'u1_accuracy'], trapIds: ['cc_imbalanced', 'cc_encoding_1ofk'] },
      { id: 'u1_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u1_s4', kind: 'topic', iconName: 'star', title: 'ROC, NLL, Norme & Self-Sup', stepsTotal: 2, formulaIds: ['u1_fpr', 'u1_specificity', 'u1_nll_loss', 'u1_norms'], plotIds: ['roc'], trapIds: ['cc_self_supervised'] },
      { id: 'u1_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u1_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 1', stepsTotal: 1 }
    ],
    2: [
      { id: 'u2_s1', kind: 'topic', iconName: 'star', title: 'Equazioni Normali, SVD & Gradiente', stepsTotal: 2, formulaIds: ['u2_normal_eq', 'u2_sse_grad', 'u2_svd_pinv'], derivationIds: ['drv_lms_normal_eq'], trapIds: ['cc_normal_fail', 'ptf_lms_sign_loss'] },
      { id: 'u2_s2', kind: 'topic', iconName: 'blocks', title: 'LMS Batch, SGD & Learning Rate', stepsTotal: 2, formulaIds: ['u2_lms_gd', 'u2_lms_online', 'u2_ltu_threshold'], plotIds: ['lr_curves'], trapIds: ['cc_scenarios_lin', 'cc_multiclass_ova_ava'] },
      { id: 'u2_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u2_s3', kind: 'topic', iconName: 'shield', title: 'Ridge, Lasso, Elastic Net & WD', stepsTotal: 2, formulaIds: ['u2_ridge_loss', 'u2_ridge_closed', 'u2_lasso', 'u2_elastic_net'], plotIds: ['l1_l2'], derivationIds: ['drv_ridge_pd', 'drv_tikhonov_wd'], trapIds: ['cc_lasso_geom', 'cc_loss_vs_error', 'cc_l1_nondiff'] },
      { id: 'u2_s4', kind: 'topic', iconName: 'star', title: 'Iperpiani, Ortogonalità & LBE', stepsTotal: 2, formulaIds: ['u2_dist_hyperplane', 'u2_hyperplane_ortho', 'u2_basis_exp'], derivationIds: ['drv_hyperplane_dist', 'drv_ortho_hyperplane'], trapIds: ['cc_xor_basis', 'cc_lbe_critique'] },
      { id: 'u2_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u2_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 2', stepsTotal: 1 }
    ],
    3: [
      { id: 'u3_s1', kind: 'topic', iconName: 'star', title: '1-NN, K-NN, Bayes & Voronoi', stepsTotal: 2, formulaIds: ['u3_1nn_euclid', 'u3_knn_class', 'u3_knn_reg', 'u3_bayes_opt'], plotIds: ['voronoi', 'knn_u_curve'], trapIds: ['cc_voronoi', 'cc_knn_bayes_approx', 'ptf_knn_eff_params'] },
      { id: 'u3_s2', kind: 'topic', iconName: 'blocks', title: 'K-NN Pesato & Curse of Dim.', stepsTotal: 2, formulaIds: ['u3_knn_weighted_class', 'u3_knn_weighted', 'u3_curse_side', 'u3_curse_density'], derivationIds: ['drv_curse_cube'], trapIds: ['cc_knn_irrel', 'cc_knn_scale'] },
      { id: 'u3_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u3_s3', kind: 'topic', iconName: 'shield', title: 'Bias Metrico, Costi & Lineare', stepsTotal: 2, formulaIds: ['u3_knn_weighted_class', 'u3_curse_density'], plotIds: ['knn_u_curve'], trapIds: ['cc_knn_inductive_bias', 'cc_knn_inference_cost', 'cc_knn_vs_linear'] },
      { id: 'u3_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u3_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 3', stepsTotal: 1 }
    ],
    4: [
      { id: 'u4_s1', kind: 'topic', iconName: 'star', title: 'Rischio Atteso, ERM & Tassonomia', stepsTotal: 2, formulaIds: ['u4_expected_risk', 'u4_emp_risk', 'u4_guaranteed_risk'], trapIds: ['cc_error_est_taxonomy', 'ptf_vc_loose_assessment'] },
      { id: 'u4_s2', kind: 'topic', iconName: 'blocks', title: 'Shattering, VC-Dim & Controesempi', stepsTotal: 2, formulaIds: ['u4_vc_hyperplanes', 'u4_vc_circles', 'u4_sin_counterexample'], trapIds: ['ptf_vc_params', 'ptf_shattering_exists', 'cc_vc_counterexamples'] },
      { id: 'u4_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u4_s3', kind: 'topic', iconName: 'shield', title: 'Bound di Vapnik & Strutture SRM', stepsTotal: 2, formulaIds: ['u4_vc_bound', 'u4_srm_nested', 'u4_guaranteed_risk'], plotIds: ['srm'], trapIds: ['cc_vc_r2_cases', 'cc_srm_examples'] },
      { id: 'u4_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u4_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 4', stepsTotal: 1 }
    ],
    5: [
      { id: 'u5_s1', kind: 'topic', iconName: 'star', title: 'Rumore, Lemma Var & Decomposizione', stepsTotal: 2, formulaIds: ['u5_noise_model', 'u5_var_lemma', 'u5_bv_decomp', 'u5_mean_pred'], derivationIds: ['drv_bv_decomp'], trapIds: ['cc_bv_assumptions_darts'] },
      { id: 'u5_s2', kind: 'topic', iconName: 'blocks', title: 'Trade-off, Bishop ln λ & FS Bias', stepsTotal: 2, formulaIds: ['u5_var_term', 'u5_bias_term'], plotIds: ['bias_var'], trapIds: ['ptf_lambda_k_bv', 'cc_bishop_lambda', 'ptf_fs_bias'] },
      { id: 'u5_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u5_s3', kind: 'topic', iconName: 'shield', title: 'Ensemble: Jensen, Bagging, Boosting, Stacking', stepsTotal: 2, formulaIds: ['u5_jensen_ens', 'u5_committee_avg'], trapIds: ['cc_boost_noise', 'cc_stacking_vs_voting', 'cc_bagging_margin', 'cc_boosting_weak'] },
      { id: 'u5_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u5_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 5', stepsTotal: 1 }
    ],
    6: [
      { id: 'u6_s1', kind: 'topic', iconName: 'star', title: 'Hold-out, Selection vs Assessment', stepsTotal: 2, formulaIds: ['u6_holdout_split', 'u6_remp_partition', 'u6_selection'], trapIds: ['cc_double_cv_deploy', 'ptf_vl_only_select', 'ptf_fs_leakage'] },
      { id: 'u6_s2', kind: 'topic', iconName: 'blocks', title: 'K-Fold CV, Retraining & Merge', stepsTotal: 2, formulaIds: ['u6_kfold_est', 'u6_retraining', 'u6_double_cv'], derivationIds: ['drv_double_cv_flow'], trapIds: ['ptf_kfold_bias', 'ptf_kfold_scratch', 'cc_merge_schemes', 'cc_loocv'] },
      { id: 'u6_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u6_s3', kind: 'topic', iconName: 'shield', title: 'Grid Search & FAQ Valid3 (ES, MLP, K-NN)', stepsTotal: 2, formulaIds: ['u6_grid_cost_r2', 'u6_retraining'], trapIds: ['cc_random_grid', 'cc_nested_grid_seq', 'cc_es_inside_cv', 'cc_mlp_random_init_cv', 'cc_loocv_knn', 'cc_strat_rep_boot'] },
      { id: 'u6_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u6_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 6', stepsTotal: 1 }
    ]
  };

  // Merge Pack 1 cleanly into window.DUO_UNITS (preserving all legacy indices and IDs!)
  (window.DUO_UNITS || []).forEach(u => {
    const p = PACK1[u.id];
    if (p) {
      if (p.extraSummaryPoints) u.summaryPoints = (u.summaryPoints || []).concat(p.extraSummaryPoints);
      if (p.extraPlotIds) u.plotIds = Array.from(new Set([...(u.plotIds || []), ...p.extraPlotIds]));
      if (p.formulas) {
        const existing = new Set((u.formulas || []).map(f => f.id));
        p.formulas.forEach(f => {
          if (!existing.has(f.id)) u.formulas.push(f);
        });
      }
      if (p.derivations) {
        u.derivations = (u.derivations || []).concat(p.derivations);
      }
      if (p.traps) {
        // APPEND ONLY so existing trapIndices used by data-exams.js stay 100% valid!
        u.traps = (u.traps || []).concat(p.traps);
      }
    }
    if (PACK1_STAGES[u.id]) {
      u.stages = PACK1_STAGES[u.id];
    }
  });
})();
