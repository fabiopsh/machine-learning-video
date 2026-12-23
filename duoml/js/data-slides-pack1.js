// DuoML — Complete Expansion Pack 1 (Units 1–6)
// Grounded in the Machine Learning curriculum (Units 1–6).
// Adds formulas (with anatomy, surgical confusables, cloze, tokens, bug & scenario variants),
// combinatorial Concept Cards, 50/50 Polar V/F traps, step-by-step derivations & balanced stages.
(function () {
  const PACK1 = {
    // =========================================================================
    // UNIT 1 — Fondamenti, Bias Induttivo, Loss e Metriche
    // =========================================================================
    1: {
      extraSummaryPoints: [
        'Condizione formale di overfitting (Mitchell): esiste $h\' \\in H$ con $E\' > E$ sul training ma rischio vero $R\' < R$.',
        'Overfitting può verificarsi anche su dati privi di rumore per squilibrio tra complessità di $H$ e taglia $l$.',
        'Nel Self-Supervised Learning le etichette si generano dalla struttura dei dati (GPT next-word, BERT masking, MAE).'
      ],
      formulas: [
        {
          id: 'u1_overfit_def',
          name: 'Condizione formale di Overfitting (Mitchell)',
          examTag: 'Esame T04',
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
          notationHint: 'Definizione rigorosa di Mitchell: non richiede necessariamente $E = 0$.',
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
            prompt: 'Individua l’errore nella definizione formale di overfitting di $h$:',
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
            sourceRef: 'Cap. 1 · Fondamenti (Mitchell §3.7)',
            examIds: ['T04']
          }
        },
        {
          id: 'u1_nll_loss',
          name: 'Loss per Density Estimation (NLL)',
          examTag: 'Cap. 1 · Fondamenti',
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
          notationHint: 'Quarta loss fondamentale del corso, accanto a 0/1, MSE e VQ.',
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
            prompt: 'Individua cosa manca in questa Negative Log-Likelihood:',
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
            sourceRef: 'Cap. 1 · Fondamenti (Bishop §1.2)',
            examIds: []
          }
        },
        {
          id: 'u1_boolean_space',
          name: 'Spazio booleano completo e Consistenza su TR',
          examTag: 'Esame T02',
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
            prompt: 'Questa espressione NON conta tutte le funzioni booleane su $n$ bit. Qual è la cardinalità corretta?',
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
            sourceRef: 'Cap. 1 · Fondamenti (Mitchell §2.7)',
            examIds: ['T02']
          }
        },
        {
          id: 'u1_norms',
          name: 'Norme vettoriali (L1, L2, L∞)',
          examTag: 'Cap. 1 · Fondamenti',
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
            prompt: 'Individua cosa manca per ottenere la norma Euclidea $\\|\\mathbf{x}\\|_2$:',
            options: ['La radice quadrata $\\sqrt{\\cdot}$', 'Il valore assoluto $|\\cdot|$', 'Il fattore $1/n$', 'La trasposta sul vettore'],
            correctIndex: 0,
            explanation: '$\\mathbf{x}^T\\mathbf{x} = \\sum_i x_i^2 = \\|\\mathbf{x}\\|_2^2$; per la norma $L_2$ serve la radice quadrata $\\sqrt{\\mathbf{x}^T\\mathbf{x}}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\|\\mathbf{x}\\|_2$', desc: 'Norma Euclidea: $\\sqrt{\\sum_i x_i^2}$ (base di Ridge e SVM)' },
              { sym: '$\\|\\mathbf{x}\\|_1$', desc: 'Norma Manhattan: $\\sum_i |x_i|$ (base di Lasso)' },
              { sym: '$\\|\\mathbf{x}\\|_\\infty$', desc: 'Norma del massimo: $\\max_i |x_i|$' }
            ],
            validity: 'Preliminare di algebra lineare: distinguere $\\|\\mathbf{w}\\|_2$ da $\\|\\mathbf{w}\\|_2^2 = \\mathbf{w}^T\\mathbf{w}$.',
            sourceRef: 'Cap. 1 · Fondamenti (Algebra Lineare)',
            examIds: []
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_self_supervised',
          examTag: 'Cap. 1 · Fondamenti',
          prompts: [
            'Come funziona il Self-Supervised Learning e quali esempi canonici ne illustrano il meccanismo di pre-training?',
            'In che modo il Self-Supervised Learning costruisce segnali di supervisione senza etichettatura manuale?',
            'Qual è il vantaggio pratico del Self-Supervised Learning rispetto al Supervised Learning su dataset poco etichettati?'
          ],
          correctVariants: [
            'Ricava target dalla struttura dei dati (pre-training + fine-tuning): next-word (GPT), masking (BERT) e MAE.',
            'Trasforma dati non etichettati in task predittivi interni (GPT, BERT, MAE) e adatta poi le feature con fine-tuning.',
            'Usa parti dei dati come pseudo-target in pre-training (token successivi, patch mascherate) prima del fine-tuning finale.'
          ],
          plausibleDistractors: [
            'Combina una frazione etichettata e una non etichettata propagando le classi via grafo senza pretext task.',
            'Interroga selettivamente un oracolo umano sui campioni più incerti vicino al confine decisionale per ridurre i costi di labeling.',
            'Ottimizza una policy sequenziale massimizzando una ricompensa scalare ritardata dall’ambiente tramite esplorazione.',
            'Stima una densità parametrica minimizzando la negative log-likelihood per generare campioni sintetici da unire al training set.',
            'Allena un classificatore supervisionato su etichette rumorose e riutilizza le sue predizioni più confidenti come pseudo-label.'
          ],
          explanation: 'Nel Self-Supervised Learning la supervisione nasce dalla struttura intrinseca dei dati (GPT next-word, BERT token masking, Masked Autoencoders), seguita da fine-tuning.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_overfit_no_noise',
          examTag: 'Cap. 1 · Fondamenti',
          trueVersion: {
            isTrue: true,
            statement: 'L’overfitting può verificarsi anche su un dataset completamente privo di rumore nei target.',
            reasons: [
              'Nasce dallo squilibrio tra complessità di $H$ e taglia finita $l$: un modello troppo flessibile oscilla tra punti puliti.',
              'Con rumore $\\sigma^2 = 0$, ogni ipotesi con $E = 0$ viola la disuguaglianza $R\' < R$ rendendo nullo il termine di bias.',
              'In assenza di rumore nei target, la matrice $X^T X$ diventa singolare non appena la taglia del campione supera la dimensione $n$.'
            ],
            correctReason: 0,
            explanation: 'VERO: il rumore aggrava l’overfitting, ma non è l’unica causa — una complessità eccessiva di $H$ rispetto a $l$ fa oscillare il modello anche su dati puliti.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Se il dataset di training è privo di rumore nei target, l’overfitting non può verificarsi per alcuna ipotesi $h \\in H$.',
            reasons: [
              'Anche con $\\sigma^2 = 0$, un modello troppo flessibile rispetto a $l$ interpola $TR$ ma generalizza peggio di $h\'$ ($R\' < R$).',
              'Con $\\sigma^2 = 0$, la condizione $E\' > E$ e $R\' < R$ vale solo se la taglia $l$ del training set eccede la capacità di $H$.',
              'In assenza di rumore nei target, il rischio empirico $E$ coincide con il rischio atteso $R$ purché la funzione $f$ appartenga a $H$.'
            ],
            correctReason: 0,
            explanation: 'FALSO: anche su una curva pulita senza rumore, un polinomio di grado troppo alto con pochi campioni $l$ oscilla fra i punti e fa overfitting.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_poly_weight_explosion',
          examTag: 'Cap. 1 · Fondamenti',
          prompts: [
            'Nel fitting polinomiale su pochi dati rumorosi, cosa accade ai pesi $w^*$ passando da grado $M=3$ a $M=9$?',
            'Qual è il sintomo numerico nei coefficienti $w_j^*$ che accompagna l’overfitting del polinomio di grado $M=9$?',
            'Perché l’andamento dei pesi $w^*$ nel caso $M=9$ motiva direttamente la regolarizzazione di Tikhonov?'
          ],
          correctVariants: [
            'I pesi $w_j^*$ esplodono in modulo con segni alternati per compensarsi sui dati di $TR$, motivando la penalità $\\lambda\\|\\mathbf{w}\\|^2$.',
            'Da $M=3$ a $M=9$ la norma $\\|\\mathbf{w}^*\\|$ cresce di ordini di grandezza con cancellazioni fra termini opposti per interpolare il rumore.',
            'I coefficienti $w_j^*$ assumono valori enormi di segno opposto che si bilanciano sui punti di $TR$ ma fanno oscillare il polinomio altrove.'
          ],
          plausibleDistractors: [
            'I pesi di grado alto $w_4^*,\\dots,w_9^*$ decadono verso zero mentre l’intercetta $w_0^*$ cresce per assorbire la varianza residua del rumore.',
            'La norma $\\|\\mathbf{w}^*\\|_2$ resta stabile nell’intervallo $[0, 1]$ perché l’aumento di grado $M$ distribuisce il segnale su più coefficienti.',
            'Il termine lineare $w_1^*$ diverge positivamente mentre i termini pari $w_{2k}^*$ si annullano per simmetria della base polinomiale su $[0, 1]$.',
            'I coefficienti $w_j^*$ convergono ai termini della serie di Taylor di $f(x)$ con modulo decrescente $O(1/j!)$ al crescere del grado $M$.',
            'L’errore empirico $E_{\\mathrm{RMS}}(TR)$ diverge con $M=9$ perché la soluzione $(X^T X)^{-1}X^T\\mathbf{y}$ limita superiormente $\\|\\mathbf{w}^*\\|_2$.'
          ],
          explanation: 'A $M=9$ su pochi punti i pesi esplodono in modulo con segni opposti per interpolare il rumore; vincolare $\\|\\mathbf{w}\\|^2$ (Tikhonov) smorza direttamente le oscillazioni.'
        },
        {
          type: 'concept_card',
          id: 'cc_lang_vs_search_bias',
          examTag: 'Cap. 1 · Fondamenti',
          prompts: [
            'Qual è la differenza tra Language (Restriction) Bias e Search (Preference) Bias, e quale approccio prevale nel ML moderno?',
            'Perché nel Machine Learning moderno si preferisce il Search Bias rispetto a un rigido Language Bias?',
            'Confrontando restriction bias e preference bias, quale vantaggio strutturale offre il secondo sullo spazio $H$?'
          ],
          correctVariants: [
            'Language bias restringe a priori $H$; Search bias ordina la ricerca in un $H$ ampio senza escludere a priori il target $f$.',
            'Restriction bias taglia ipotesi da $H$ prima dei dati; Preference bias mantiene $H$ ricco controllando la complessità durante la ricerca.',
            'Si preferisce il Search bias (es. regolarizzazione su $H$ espressivi) perché un Language bias rigido rischia di escludere la vera $f$.'
          ],
          plausibleDistractors: [
            'Language bias ordina le ipotesi in $H$ via $\\lambda\\|\\mathbf{w}\\|^2$, mentre Search bias elimina funzioni non lineari da $H$.',
            'Restriction bias include la vera $f \\in H$ con errore nullo, mentre Preference bias riduce $|H|$ prima del training.',
            'Search bias agisce selezionando la metrica di valutazione su $VL$, mentre Language bias fissa il learning rate $\\eta$ durante il gradient descent.',
            'Nel ML moderno si preferisce il Language bias stretto perché ridurre $|H|$ minimizza il bias di approssimazione rispetto alla funzione vera $f$.',
            'Preference bias vincola lo spazio $H$ a sole congiunzioni di letterali di taglia $3^n + 1$, mentre Restriction bias consente spazi continui in $\\mathbb{R}^n$.'
          ],
          explanation: 'Un Language (restriction) bias rigido rischia di escludere $f$ da $H$; il ML moderno privilegia uno spazio $H$ espressivo guidato da Search (preference) bias (regolarizzazione, early stopping).'
        },
        {
          type: 'polar_tf',
          id: 'ptf_no_free_lunch',
          examTag: 'Cap. 1 · Fondamenti',
          trueVersion: {
            isTrue: true,
            statement: 'Per il teorema No Free Lunch, senza assunzioni a priori sul problema non esiste un algoritmo di apprendimento universalmente migliore di tutti gli altri.',
            reasons: [
              'Ogni learner ha un bias induttivo che lo avvantaggia su certi compiti e lo penalizza su altri; variano però flessibilità e controllo.',
              'Senza assunzioni sul dominio, ogni algoritmo supervisionato converge asintoticamente allo stesso errore empirico sul campione finito.',
              'Il teorema dimostra che mediando su tutte le distribuzioni i modelli parametrici dominano quelli non parametrici per efficienza campionaria.'
            ],
            correctReason: 0,
            explanation: 'VERO: senza assunzioni a priori nessun algoritmo domina su tutti i problemi possibili; la scelta dipende dal dominio e dalla controllabilità del bias.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Il teorema No Free Lunch dimostra che un modello universale come un MLP profondo supera qualsiasi altro learner su qualunque distribuzione di dati.',
            reasons: [
              'Al contrario, senza assunzioni a priori nessun algoritmo è universalmente superiore mediando su tutte le possibili distribuzioni.',
              'Il teorema garantisce superiorità universale solo per classificatori K-NN con metrica Euclidea adattata ai dati.',
              'La proprietà di approssimazione universale degli MLP implica un rischio atteso minore di quello di Bayes sulle distribuzioni non lineari.'
            ],
            correctReason: 0,
            explanation: 'FALSO: il teorema No Free Lunch esclude l’esistenza di un learner universalmente ottimo in assenza di assunzioni a priori sul problema.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_encoding_1ofk',
          examTag: 'Cap. 1 · Fondamenti',
          prompts: [
            'Perché codificare una variabile categorica non ordinale (es. 3 colori) con i numeri 1, 2, 3 è un errore e come si risolve?',
            'Quale problema introduce la codifica scalare 1, 2, 3 per classi simboliche e quale rappresentazione va usata al suo posto?',
            'Come vanno codificati gli attributi simbolici non ordinali in input e in output per modelli numerici?'
          ],
          correctVariants: [
            'Codificare con $1, 2, 3$ crea ordine e distanze fittizie fra simboli; la codifica $1$-of-$k$ (one-hot) in $\\mathbb{R}^k$ li rende equidistanti.',
            'I codici scalari $1, 2, 3$ rendono la classe $2$ intermedia fra $1$ e $3$: serve la codifica $1$-of-$k$ con vettori ortogonali in $\\mathbb{R}^k$.',
            'Per evitare relazioni metriche arbitrarie tra categorie nominali si usa la codifica $1$-of-$k$ (one-hot), sia in input sia in output multi-classe.'
          ],
          plausibleDistractors: [
            'La codifica $1, 2, 3$ è adeguata se standardizzata a media $0$ e varianza $1$, perché la normalizzazione elimina l’ordinamento tra categorie.',
            'I codici scalari $1, 2, 3$ rendono singolare la matrice $X^T X$, mentre i vettori $1$-of-$k$ riducono la dimensione dello spazio a $k - 1$ feature.',
            'La codifica $1$-of-$k$ trasforma l’output in probabilità calibrate a somma $1$, ma in input va sostituita da interi $0, 1, \\dots, k-1$ per evitare sparsità.',
            'Assegnare $1, 2, 3$ introduce rumore additivo $\\sigma^2$ nei target; per categorie nominali conviene usare la norma $L_1$ sulla colonna intera.',
            'La codifica $1$-of-$k$ serve a ordinare le classi per frequenza crescente in $\\mathbb{R}^k$ così che il confine lineare separi prima la classe maggioritaria.'
          ],
          explanation: 'La codifica scalare 1, 2, 3 impone ordinamento e distanze fittizie tra simboli non ordinali; la codifica 1-of-k (one-hot) colloca le categorie su vettori ortogonali equidistanti.'
        }
      ]
    },

    // =========================================================================
    // UNIT 2 — Modelli Lineari e Regolarizzazione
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
          examTag: 'Esame T01',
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
            prompt: 'Individua l’espressione esatta della pseudoinversa $X^+$ via SVD:',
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
            sourceRef: 'Cap. 2 · Modelli Lineari (Algebra Lineare · HTF §3.2)',
            examIds: ['T01']
          }
        },
        {
          id: 'u2_sse_grad',
          name: 'Gradiente SSE e Sistema delle Equazioni Normali',
          examTag: 'Esame T01',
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
          notationHint: 'Derivazione diretta della regola delta: $\\Delta w_j = -\\frac{\\partial E}{\\partial w_j}$.',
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
            prompt: 'Individua l’errore in questa derivata parziale di $E(\\mathbf{w}) = \\sum_p (y_p - \\mathbf{x}_p^T\\mathbf{w})^2$:',
            options: ['Il coefficiente $+2$', 'Il segno dentro $(y_p - \\mathbf{x}_p^T\\mathbf{w})$', 'L’indice $p$ della sommatoria', 'Il fattore $x_{p,j}$'],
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
            sourceRef: 'Cap. 2 · Modelli Lineari (Bishop §3.1)',
            examIds: ['T01', 'T12']
          }
        },
        {
          id: 'u2_lms_online',
          name: 'Regola LMS On-line / SGD (Widrow–Hoff)',
          examTag: 'Esame T01',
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
            prompt: 'Individua il termine errato in questa regola di aggiornamento LMS on-line:',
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
            sourceRef: 'Cap. 2 · Modelli Lineari (Widrow–Hoff · Bishop §3.1)',
            examIds: ['T01']
          }
        },
        {
          id: 'u2_ltu_threshold',
          name: 'Classificatore Lineare (LTU) e Soglia −w₀',
          examTag: 'Cap. 2 · Lineari',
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
            prompt: 'Individua l’errore nel passaggio dal bias $w_0$ alla forma con soglia (threshold):',
            options: ['Il segno di $w_0$ a destra', 'Il verso della disuguaglianza $\\ge$', 'La norma mancante $\\|\\mathbf{w}\\|$', 'Il prodotto scalare $\\mathbf{w}^T\\mathbf{x}$'],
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
            sourceRef: 'Cap. 2 · Modelli Lineari (LTU · Perceptron)',
            examIds: []
          }
        },
        {
          id: 'u2_hyperplane_ortho',
          name: 'Ortogonalità di w all’Iperpiano',
          examTag: 'Esame T01',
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
            prompt: 'Individua il valore corretto a destra sottraendo le equazioni di due punti sull’iperpiano:',
            options: ['Deve essere $0$', 'Deve essere $2w_0$', 'Deve essere $\\|\\mathbf{w}\\|$', 'Deve essere $-w_0$'],
            correctIndex: 0,
            explanation: 'Il bias $w_0$ si cancella nella sottrazione: $\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0 \\implies \\mathbf{w} \\perp (\\mathbf{x}_a - \\mathbf{x}_b)$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{x}_a, \\mathbf{x}_b$', desc: 'Due punti arbitrari appartenenti all’iperpiano $\\mathbf{w}^T\\mathbf{x}+w_0=0$' },
              { sym: '$\\mathbf{x}_a - \\mathbf{x}_b$', desc: 'Vettore parallelo (giacente) sull’iperpiano' }
            ],
            validity: 'Vale in qualunque dimensione $\\mathbb{R}^n$ e permette di definire il versore normale $\\mathbf{w}/\\|\\mathbf{w}\\|$.',
            sourceRef: 'Cap. 2 · Modelli Lineari (Geometria dell’Iperpiano)',
            examIds: ['T01']
          }
        },
        {
          id: 'u2_elastic_net',
          name: 'Regolarizzazione Elastic Net (L1 + L2)',
          examTag: 'Cap. 2 · Lineari',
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
          notationHint: 'Interpola tra Ridge ($\\lambda_1=0$) e Lasso ($\\lambda_2=0$) in un unico obiettivo convesso.',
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
            prompt: 'Individua il termine errato in questa funzione obiettivo Elastic Net:',
            options: ['$-\\lambda_2\\|\\mathbf{w}\\|_2^2$', '$+\\lambda_1\\|\\mathbf{w}\\|_1$', '$\\|\\mathbf{w}\\|_2^2$', '$E(\\mathbf{w})$'],
            correctIndex: 0,
            explanation: 'Entrambe le penalità $L_1$ e $L_2$ devono essere sommate con segno positivo ($+\\lambda_1\\|\\mathbf{w}\\|_1 + \\lambda_2\\|\\mathbf{w}\\|_2^2$).'
          },
          anatomy: {
            symbols: [
              { sym: '$\\lambda_1\\|\\mathbf{w}\\|_1$', desc: 'Termine Lasso che promuove sparsità ($w_j = 0$)' },
              { sym: '$\\lambda_2\\|\\mathbf{w}\\|_2^2$', desc: 'Termine Ridge che stabilizza feature correlate' }
            ],
            validity: 'Combina i vantaggi di $L_1$ e $L_2$ al costo di gestire due iperparametri di regolarizzazione.',
            sourceRef: 'Cap. 2 · Regolarizzazione (HTF §3.4 · Zou & Hastie)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_lms_normal_eq',
          examTag: 'Cap. 2 · Lineari',
          prompt: 'Ordina i 4 passaggi della derivazione del gradiente SSE fino alle Equazioni Normali:',
          steps: [
            'Scrivere la SSE: $E(\\mathbf{w}) = \\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})^2 = \\|\\mathbf{y} - X\\mathbf{w}\\|^2$.',
            'Derivare rispetto a $w_j$: $\\frac{\\partial E}{\\partial w_j} = -2\\sum_{p=1}^{l}(y_p - \\mathbf{x}_p^T\\mathbf{w})x_{p,j}$.',
            'Porre il gradiente a zero in forma matriciale: $-2X^T(\\mathbf{y} - X\\mathbf{w}) = \\mathbf{0} \\iff (X^T X)\\mathbf{w} = X^T\\mathbf{y}$.',
            'Se $X^T X$ è invertibile ricavare $\\mathbf{w} = (X^T X)^{-1}X^T\\mathbf{y}$; altrimenti usare la pseudoinversa SVD $X^+ = V\\Sigma^+ U^T$.'
          ],
          explanation: 'Dalla derivata parziale della SSE rispetto a ciascun $w_j$ si ottiene il sistema $(X^T X)\\mathbf{w} = X^T\\mathbf{y}$ e quindi la soluzione chiusa o via SVD.'
        },
        {
          id: 'drv_tikhonov_wd',
          examTag: 'Cap. 2 · Lineari',
          prompt: 'Ordina i 4 passaggi per derivare la regola del Weight Decay dalla loss regolarizzata di Tikhonov:',
          steps: [
            'Definire la loss regolarizzata: $\\mathrm{Loss}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|_2^2$.',
            'Calcolare il gradiente separando data term e penalty term: $\\nabla\\mathrm{Loss}(\\mathbf{w}) = \\nabla E(\\mathbf{w}) + 2\\lambda\\mathbf{w}$.',
            'Applicare la discesa del gradiente con passo $\\eta$: $\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta\\mathbf{w}_{\\mathrm{data}} - 2\\lambda\\mathbf{w}$ (con $\\lambda$ che assorbe $\\eta$).',
            'Raccogliere $\\mathbf{w}$: $\\mathbf{w}_{\\mathrm{new}} = (1 - 2\\lambda)\\mathbf{w} + \\eta\\,\\Delta\\mathbf{w}_{\\mathrm{data}}$, che riduce i pesi a ogni passo.'
          ],
          explanation: 'Derivando $\\lambda\\|\\mathbf{w}\\|^2$ compare il termine $-2\\lambda\\mathbf{w}$, che equivale a moltiplicare i pesi per il fattore di decadimento $(1 - 2\\lambda)$.'
        },
        {
          id: 'drv_ortho_hyperplane',
          examTag: 'Cap. 2 · Lineari',
          prompt: 'Ordina i 3 passaggi che dimostrano l’ortogonalità del vettore dei pesi $\\mathbf{w}$ all’iperpiano separatore:',
          steps: [
            'Prendere due punti distinti $\\mathbf{x}_a, \\mathbf{x}_b$ sull’iperpiano: $\\mathbf{w}^T\\mathbf{x}_a + w_0 = 0$ e $\\mathbf{w}^T\\mathbf{x}_b + w_0 = 0$.',
            'Sottrarre le due equazioni membro a membro eliminando il bias $w_0$: $\\mathbf{w}^T(\\mathbf{x}_a - \\mathbf{x}_b) = 0$.',
            'Concludere che $\\mathbf{w}$ è perpendicolare a ogni vettore $(\\mathbf{x}_a - \\mathbf{x}_b)$ giacente sull’iperpiano.'
          ],
          explanation: 'Sottraendo le equazioni di due punti sul confine si cancella $w_0$ e si dimostra che $\\mathbf{w}$ è ortogonale alla superficie di decisione.'
        }
      ],
      traps: [
        {
          type: 'polar_tf',
          id: 'ptf_lms_sign_loss',
          examTag: 'Cap. 2 · Lineari',
          trueVersion: {
            isTrue: true,
            statement: 'Quando si addestra un classificatore lineare con LMS, la loss quadratica usa l’uscita lineare $\\mathbf{x}_p^T\\mathbf{w}$ e non la soglia discontinua $\\mathrm{sign}(\\mathbf{x}_p^T\\mathbf{w})$.',
            reasons: [
              'Usare $\\mathbf{x}_p^T\\mathbf{w}$ mantiene la loss liscia e convessa in training; $\\mathrm{sign}(\\cdot)$ si applica solo in predizione.',
              'Con $\\mathrm{sign}(\\mathbf{x}_p^T\\mathbf{w})$ la loss resta convessa ma raddoppia i parametri nelle equazioni normali.',
              'Applicare $\\mathbf{x}_p^T\\mathbf{w}$ in training serve a rendere l’iperpiano invariante rispetto alla traslazione del termine di bias $w_0$.'
            ],
            correctReason: 0,
            explanation: 'VERO: minimizzare $\\sum (y_p - \\mathbf{x}_p^T\\mathbf{w})^2$ preserva derivabilità e convessità, applicando $\\mathrm{sign}(\\cdot)$ solo in fase di classificazione.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Nel training LMS di un classificatore lineare conviene inserire direttamente $\\mathrm{sign}(\\mathbf{x}_p^T\\mathbf{w})$ dentro la somma dei quadrati per ottimizzare col gradiente.',
            reasons: [
              '$\\mathrm{sign}(\\cdot)$ è discontinua con derivata nulla quasi ovunque: in LMS si minimizza su $\\mathbf{x}_p^T\\mathbf{w}$ e si soglia a test.',
              'Inserire $\\mathrm{sign}(\\mathbf{x}_p^T\\mathbf{w})$ mantiene $\\nabla E(\\mathbf{w})$ continuo ma costringe la norma $\\|\\mathbf{w}\\|_2$ a restare unitaria.',
              'La funzione $\\mathrm{sign}(\\cdot)$ impedisce di calcolare $(X^T X)^{-1}$ ma si può ottimizzare esattamente con SGD scegliendo $\\eta$ piccolo.'
            ],
            correctReason: 0,
            explanation: 'FALSO: inserire $\\mathrm{sign}(\\cdot)$ nella SSE distrugge la differenziabilità; in training si ottimizza sull’uscita lineare $\\mathbf{x}_p^T\\mathbf{w}$.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_loss_vs_error',
          examTag: 'Cap. 2 · Lineari',
          prompts: [
            'Introdotta la regolarizzazione di Tikhonov, qual è la distinzione terminologica precisa tra $\\mathrm{Loss}(\\mathbf{w})$ ed $E(\\mathbf{w})$?',
            'Perché in presenza di regolarizzazione $\\mathrm{Loss}(\\mathbf{w})$ ed errore $E(\\mathbf{w})$ non sono più sinonimi?',
            'Come si differenziano $\\mathrm{Loss}(\\mathbf{w})$ e il termine $E(\\mathbf{w})$ tra training e valutazione su VL/TS?'
          ],
          correctVariants: [
            '$\\mathrm{Loss}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|^2$ guida il training, mentre $E(\\mathbf{w})$ misura il solo errore sui dati in valutazione.',
            'La Loss somma il data term $E(\\mathbf{w})$ e la penalità $\\lambda\\|\\mathbf{w}\\|^2$; in validazione e test si confronta invece solo $E(\\mathbf{w})$.',
            'In training si minimizza $\\mathrm{Loss}(\\mathbf{w})$ con la penalità $\\lambda$, mentre su $VL$ e $TS$ si valuta il solo errore $E(\\mathbf{w})$.'
          ],
          plausibleDistractors: [
            'Su $VL$ si confrontano modelli con $\\lambda$ diversi usando $\\mathrm{Loss}(\\mathbf{w}) = E(\\mathbf{w}) + \\lambda\\|\\mathbf{w}\\|^2$ per tenere conto della complessità.',
            '$E(\\mathbf{w})$ include il termine $\\lambda\\|\\mathbf{w}\\|^2$ sul training set, mentre $\\mathrm{Loss}(\\mathbf{w})$ denota la media dell’errore quadratico sul test set.',
            '$\\mathrm{Loss}(\\mathbf{w})$ indica l’errore per singolo esempio $L(y_p, h(\\mathbf{x}_p))$, mentre $E(\\mathbf{w})$ aggiunge la norma $\\|\\mathbf{w}\\|_1$ per la sparsità.',
            'La distinzione riguarda il task: $\\mathrm{Loss}(\\mathbf{w})$ denota la cross-entropy in classificazione e $E(\\mathbf{w})$ la somma dei quadrati in regressione.',
            'In training si minimizza $E(\\mathbf{w})$ sui dati senza penalità e si aggiunge $\\lambda\\|\\mathbf{w}\\|^2$ solo in fase di model selection su $VL$.'
          ],
          explanation: 'La Loss regolarizzata include la penalità $\\lambda\\|\\mathbf{w}\\|^2$ per guidare il training; l’errore $E(\\mathbf{w})$ misura la sola aderenza ai dati per il confronto su VL e TS.'
        },
        {
          type: 'concept_card',
          id: 'cc_l1_nondiff',
          examTag: 'Cap. 2 · Lineari',
          prompts: [
            'Oltre alla geometria a rombo del vincolo, quale difficoltà algoritmica introduce la penalità $L_1$ (Lasso) rispetto a $L_2$ (Ridge)?',
            'Perché Lasso ($\\lambda\\sum_j |w_j|$) non ammette la semplice soluzione chiusa né il gradiente classico di Ridge?',
            'Qual è il principale limite analitico della norma $L_1$ rispetto a $L_2$ in ottimizzazione?'
          ],
          correctVariants: [
            '$|w_j|$ non è differenziabile in $w_j = 0$: manca una forma chiusa elementare e servono metodi dedicati (subgradiente, coordinate descent).',
            'La norma $\\|\\mathbf{w}\\|_1$ ha spigoli sugli assi ($w_j = 0$) dove il gradiente non esiste, richiedendo ottimizzatori specializzati.',
            'Diversamente da $\\|\\mathbf{w}\\|_2^2$ (liscia, soluzione $(X^TX+\\lambda I)^{-1}X^T\\mathbf{y}$), $\\|\\mathbf{w}\\|_1$ non è derivabile in $0$ e richiede risolutori dedicati.'
          ],
          plausibleDistractors: [
            'La penalità $\\lambda\\|\\mathbf{w}\\|_1$ rende la funzione obiettivo non convessa, generando numerosi minimi locali che bloccano la discesa del gradiente.',
            'Aggiungendo $\\lambda\\|\\mathbf{w}\\|_1$ la matrice $X^TX + \\lambda I$ diventa non simmetrica e perde la garanzia di invertibilità per valori piccoli di $\\lambda$.',
            'La norma $\\|\\mathbf{w}\\|_1$ richiede di valutare il determinante di $X^T X$ a ogni iterazione, portando il costo per passo da $O(n^2)$ a $O(l^3)$.',
            'Poiché $|w_j|$ limita la norma euclidea a $\\|\\mathbf{w}\\|_2 \\le 1$, Lasso forza tutti i pesi non nulli a condividere lo stesso valore assoluto.',
            'Il termine $\\lambda\\|\\mathbf{w}\\|_1$ è differenziabile in $w_j = 0$ ma ha derivata seconda nulla, rendendo inefficace qualsiasi schema iterativo del primo ordine.'
          ],
          explanation: 'La penalità $L_1$ resta convessa, ma $|w_j|$ non è differenziabile in $w_j = 0$: non esiste una formula chiusa come Ridge e occorrono risolutori dedicati.'
        },
        {
          type: 'concept_card',
          id: 'cc_lbe_critique',
          examTag: 'Cap. 2 · Lineari',
          prompts: [
            'Quali sono i due limiti strutturali della Linear Basis Expansion (LBE) rispetto alle Reti Neurali (MLP)?',
            'Perché la LBE è definita un "dictionary approach" e quale rischio comporta aumentare il numero di funzioni di base $K$?',
            'Qual è la critica principale alle espansioni lineari in funzioni di base fisse $\\phi_k(\\mathbf{x})$?'
          ],
          correctVariants: [
            'Le basi $\\phi_k$ sono fisse a priori (non adattive come nelle NN), e al crescere di $K > n$ aumentano dimensionalità e overfitting.',
            'LBE usa un dizionario fisso non appreso dai dati; moltiplicare le basi $K$ innesca curse of dimensionality, costo alto e varianza.',
            'Due limiti: basi $\\phi_k(\\mathbf{x})$ fissate prima dei dati (non adattive) e proliferazione di parametri in $\\mathbb{R}^K$ con rischio overfitting.'
          ],
          plausibleDistractors: [
            'Introducendo funzioni $\\phi_k(\\mathbf{x})$ non lineari, la SSE perde la convessità in $\\mathbf{w}$ e non ammette più le equazioni normali.',
            'Aumentare $K$ oltre la dimensione $n$ rende il modello più rigido, incrementando il bias di approssimazione a scapito della varianza.',
            'In LBE i parametri interni delle basi $\\phi_k(\\mathbf{x})$ si aggiornano via backpropagation, ma restano vincolati a trasformazioni ortogonali.',
            'Il modello $\\sum_{k=1}^K w_k\\phi_k(\\mathbf{x})$ può rappresentare solo superfici lineari nello spazio originale $\\mathbf{x} \\in \\mathbb{R}^n$ anche con $K > n$.',
            'LBE impone di memorizzare l’intero training set di taglia $l$ per calcolare $\\phi_k(\\mathbf{x})$ a test, con costo d’inferenza $O(l\\cdot K)$.'
          ],
          explanation: 'LBE resta lineare nei pesi $\\mathbf{w}$, ma adotta basi fisse (dictionary approach) che crescono rapidamente con $K$; le NN superano il limite apprendendo basi adattive.'
        },
        {
          type: 'concept_card',
          id: 'cc_multiclass_ova_ava',
          examTag: 'Cap. 2 · Lineari',
          prompts: [
            'Nel multi-classe con $K$ classi, quanti classificatori binari addestrano OVA (One-vs-All) e AVA (All-vs-All), e cos’è il Masking?',
            'Confrontando OVA e AVA per $K$ classi nei modelli lineari, qual è il numero esatto di classificatori binari nei due schemi?',
            'Quale difetto colpisce la regressione lineare 1-of-K su più classi e quanti modelli binari richiedono OVA e AVA?'
          ],
          correctVariants: [
            'OVA allena $K$ binari ($1$ vs resto), AVA $K(K-1)/2$ coppie; nel Masking una classe centrale viene oscurata dalle altre.',
            'OVA usa $K$ modelli e AVA $\\binom{K}{2} = K(K-1)/2$ coppie; in regressione lineare $1$-of-$K$ una classe intermedia può subire Masking.',
            'One-vs-All richiede $K$ iperpiani, All-vs-All $K(K-1)/2$ a coppie; il Masking impedisce a una classe intermedia di vincere il confronto.'
          ],
          plausibleDistractors: [
            'OVA allena $K-1$ classificatori binari e AVA ne allena $K(K-1)$ ordinati; il Masking nasce quando due classi hanno identica prior.',
            'OVA usa $K$ modelli su sottoinsiemi bilanciati e AVA usa $K^2$ coppie; il Masking si verifica quando si esclude il termine di bias $w_0$.',
            'AVA richiede $K(K-1)/2$ classificatori ed elimina per costruzione ogni regione di ambiguità tra i voti, diversamente dallo schema OVA.',
            'OVA allena $K(K-1)/2$ binari a coppie mentre AVA allena $K$ binari; il Masking è la sovrapposizione indotta da una penalità $\\lambda$ eccessiva.',
            'Con $K$ classi la regressione lineare $1$-of-$K$ produce gli stessi confini di OVA e non soffre di Masking purché le classi siano $K \\ge 3$.'
          ],
          explanation: 'OVA addestra $K$ classificatori e AVA $K(K-1)/2$ (a coppie); nella regressione lineare multi-classe una classe collocata tra altre due può subire Masking.'
        },
        {
          type: 'concept_card',
          id: 'cc_scenarios_lin',
          examTag: 'Cap. 2 · Lineari',
          prompts: [
            'Nel confronto Scenario 1 vs Scenario 2 (HTF), quando il classificatore lineare ai minimi quadrati è quasi ottimo e quando è troppo rigido?',
            'Come si comporta il classificatore lineare ai minimi quadrati tra Scenario 1 e Scenario 2 (HTF)?',
            'Perché il confine lineare fallisce nello Scenario 2 e cosa significa la "scaling freedom" ($K\\mathbf{w}$) di un iperpiano?'
          ],
          correctVariants: [
            'Scenario 1 ($1$ Gaussiana/classe): lineare quasi Bayes-ottimo; Scenario 2 ($10$ Gaussiane): alto bias. $K\\mathbf{w}$ ($K > 0$) preserva il confine.',
            'Con $1$ Gaussiana/classe il confine di Bayes è lineare (LS quasi ideale); con mistura di $10$ Gaussiane è curvo e LS soffre alto bias.',
            'Scenario 1 premia il lineare (bassa varianza, minimo bias); Scenario 2 richiede flessibilità; moltiplicare $(\\mathbf{w},w_0)$ per $K > 0$ non muta il confine.'
          ],
          plausibleDistractors: [
            'Scenario 1 produce alto bias per il lineare a causa delle code gaussiane, mentre nello Scenario 2 la media delle $10$ componenti linearizza il confine.',
            'Scalare $(\\mathbf{w}, w_0)$ per $K > 0$ riduce la varianza di un fattore $1/K^2$ spostando l’iperpiano lontano dall’origine lungo la normale.',
            'Nello Scenario 2 il classificatore lineare soffre soprattutto di alta varianza ($n+1$ pesi) e migliora sensibilmente aumentando $\\lambda\\|\\mathbf{w}\\|^2$.',
            'La scaling freedom indica che moltiplicare $\\mathbf{w}$ per $K > 0$ lascia invariata la distanza euclidea $y_p - \\mathbf{x}_p^T\\mathbf{w}$ nella loss LMS.',
            'In entrambi gli scenari il classificatore lineare raggiunge l’errore di Bayes al crescere di $l$, perché LS è uno stimatore consistente in $\\mathbb{R}^n$.'
          ],
          explanation: 'Con 1 Gaussiana per classe (stessa covarianza) il confine ottimo di Bayes è lineare; con misture di 10 Gaussiane è curvo e il modello lineare ha alto bias. Scalare $(\\mathbf{w}, w_0)$ per $K > 0$ lascia invariato l’iperpiano.'
        }
      ]
    },

    // =========================================================================
    // UNIT 3 — K-Nearest Neighbors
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
          examTag: 'Cap. 3 · K-NN',
          family: 'knn_rules',
          scenario: 'Vuoi applicare la regola K-NN pesata con l’inverso del quadrato della distanza in un problema di CLASSIFICAZIONE:',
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
            prompt: 'Individua la correzione necessaria in questo K-NN pesato per la classificazione:',
            options: ['d(\\mathbf{x}, \\mathbf{x}_i)^2 \\to d(\\mathbf{x}, \\mathbf{x}_i)^{-2}', '\\arg\\max_v \\to \\arg\\min_v', '1_{v, y_i} \\to d(\\mathbf{x}, \\mathbf{x}_i)', 'N_k(\\mathbf{x}) \\to D_{TR} \\setminus \\{\\mathbf{x}\\}'],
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
            sourceRef: 'Cap. 3 · K-NN (Mitchell §8.2 · Shepard)',
            examIds: []
          }
        },
        {
          id: 'u3_curse_density',
          name: 'Curse of Dimensionality: Densità Campionaria',
          examTag: 'Esame T05',
          family: 'knn_rules',
          scenario: 'Con $l$ dati in $\\mathbb{R}^n$, a quale legge è proporzionale la sampling density effettiva per dimensione (e qual è il volume di un sottocubo di lato $s$)?',
          latex: '\\text{Sampling density } (l\\text{ dati in }\\mathbb{R}^n) \\text{ prop. a } l^{1/n}, \\qquad \\mathrm{vol}(s) = s^n',
          blindLatex: 'l^{1/n}, \\qquad \\mathrm{vol}(s) = s^n',
          confusables: [
            'l^{n}, \\qquad \\mathrm{vol}(s) = n\\cdot s',
            '\\frac{l}{n}, \\qquad \\mathrm{vol}(s) = s/n',
            'n^{1/l}, \\qquad \\mathrm{vol}(s) = n^s'
          ],
          meaning: 'Con $l$ esempi in $\\mathbb{R}^n$, la densità campionaria per dimensione è proporzionale a $l^{1/n}$: per eguagliare $100$ punti in 1D ne servono $100^n$ in $n$D (e un cubo di lato $s=0.3$ in 10D copre solo $0.3^{10} \\approx 0.0006\\%$ del volume).',
          notationHint: 'Duale di $s = r^{1/n}$: la taglia campionaria necessaria cresce esponenzialmente con $n$.',
          tokens: ['\\text{Sampling density}', '\\text{prop. a}', 'l^{1/n}', ',', '\\mathrm{vol}(s)', '=', 's^n'],
          distractors: ['l^n', 'l/n'],
          cloze: {
            before: '\\text{Sampling density (}l\\text{ dati in }\\mathbb{R}^n\\text{) prop. a } ',
            after: '',
            answer: 'l^{1/n}',
            options: ['l^{1/n}', 'l^n', '\\frac{l}{n}', 'n^{1/l}']
          },
          bug: {
            wrongLatex: '\\text{Sampling density (}l\\text{ dati in }\\mathbb{R}^n\\text{) prop. a } \\frac{l}{n}',
            prompt: 'Individua la correzione che rende esatta la legge sulla densità campionaria:',
            options: ['\\frac{l}{n} \\to l^{1/n}', '\\frac{l}{n} \\to l \\cdot n', '\\frac{l}{n} \\to n / l', '\\frac{l}{n} \\to \\log(l)/n'],
            correctIndex: 0,
            explanation: 'Il volume scala come $s^n$, quindi la densità campionaria effettiva per dimensione è proporzionale a $l^{1/n}$ (per mantenere $100$ punti/asse servono $100^n$ esempi in $\\mathbb{R}^n$).'
          },
          anatomy: {
            symbols: [
              { sym: '$l$', desc: 'Numero totale di esempi nel training set' },
              { sym: '$n$', desc: 'Dimensione dello spazio delle feature' },
              { sym: '$s^n$', desc: 'Volume di un sottocubo di lato $s \\in (0,1)$ dentro $[0,1]^n$' }
            ],
            validity: 'In alta dimensione tutti i punti diventano quasi equidistanti e gli intorni $N_k$ non sono più locali, degradando K-NN.',
            sourceRef: 'Cap. 3 · K-NN (HTF §2.5)',
            examIds: ['T05']
          }
        },
        {
          id: 'u3_1nn_euclid',
          name: 'Regola 1-NN e Distanza Euclidea',
          examTag: 'Cap. 3 · K-NN',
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
            prompt: 'Individua la correzione che rende esatta questa regola 1-NN:',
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
            sourceRef: 'Cap. 3 · K-NN (HTF §2.3)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_curse_cube',
          examTag: 'Cap. 3 · K-NN',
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
          examTag: 'Cap. 3 · K-NN',
          trueVersion: {
            isTrue: true,
            statement: 'Anche se K-NN dipende dal solo iperparametro $K$, il suo numero effettivo di parametri è circa $l/K$, molto maggiore rispetto a un modello lineare quando $K$ è piccolo.',
            reasons: [
              'Con $l/K$ intorni disgiunti si stima una media locale ciascuno: al calare di $K$ i gradi di libertà salgono fino a $l$ ($K=1$).',
              'Il numero effettivo di parametri vale $K/l$, quindi cresce linearmente con $K$ fino a raggiungere $l$ quando $K$ eguaglia $l$.',
              'In $\\mathbb{R}^n$ ogni vicino introduce $n$ pesi adattivi, portando i gradi di libertà effettivi di K-NN a $K(n+1)$ sul training set.'
            ],
            correctReason: 0,
            explanation: 'VERO: i parametri effettivi sono $\\approx l/K$. Con $K=l$ si ottiene 1 media globale (come un polinomio di grado $M=0$); con $K=1$ si raggiungono $l$ gradi di libertà.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché K-NN ha un unico iperparametro $K$, la sua complessità effettiva corrisponde a 1 solo parametro, inferiore a quella di un modello lineare ($n+1$).',
            reasons: [
              'I parametri effettivi di K-NN sono $\\approx l/K$: per $K$ piccolo supera facilmente $n+1$ arrivando fino a $l$ con $K=1$.',
              'La complessità effettiva di K-NN è pari a $K + 1$, quindi resta inferiore al modello lineare finché si sceglie $K < n$.',
              'K-NN stima un vettore di $n$ pesi metrici per ciascuno dei $K$ vicini, per un totale di $K\\cdot n$ parametri effettivi.'
            ],
            correctReason: 0,
            explanation: 'FALSO: $K$ è un iperparametro, non il numero di parametri effettivi; K-NN ha $\\approx l/K$ gradi di libertà (crescenti al diminuire di $K$).'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_knn_inductive_bias',
          examTag: 'Cap. 3 · K-NN',
          prompts: [
            'Quali sono le due componenti fondamentali dell’Inductive Bias del K-NN, spesso trascurate perché è un metodo non parametrico?',
            'In che senso anche un metodo "non parametrico" come K-NN possiede un preciso bias induttivo?',
            'Quali assunzioni a priori governano le predizioni di K-NN e quale metrica si usa per stringhe o simboli?'
          ],
          correctVariants: [
            'La metrica di distanza scelta (Euclidea, Manhattan, Hamming per simboli) e l’ipotesi di località (local smoothness dei target).',
            'Anche K-NN ha un forte bias induttivo: prefissa una metrica di prossimità (es. Hamming su simboli) e assume regolarità locale.',
            'Due assunzioni a priori: funzione di distanza fissata (Euclidea, Manhattan, Hamming) e prior di smoothness locale tra punti vicini.'
          ],
          plausibleDistractors: [
            'K-NN è privo di bias induttivo perché non fissa alcuna forma parametrica, affidandosi solo ai campioni osservati.',
            'Il bias di K-NN consiste nell’assumere separabilità lineare a tratti con regioni pari alla dimensione dello spazio.',
            'K-NN presuppone indipendenza condizionata fra le feature data la classe, stimando densità gaussiane sferiche attorno a ciascun prototipo.',
            'L’unico bias di K-NN deriva dalla penalizzazione implicita delle feature rumorose tramite shrinkage delle distanze lungo gli assi ad alta varianza.',
            'K-NN impone un bias gerarchico distribuito che combina rappresentazioni latenti a strati successivi, analogo a quello del Deep Learning.'
          ],
          explanation: 'Essere non parametrico non equivale a non avere bias: K-NN incorpora la metrica scelta (Euclidea, Manhattan, Hamming) e l’ipotesi di local smoothness.'
        },
        {
          type: 'concept_card',
          id: 'cc_knn_bayes_approx',
          examTag: 'Cap. 3 · K-NN',
          prompts: [
            'Attraverso quali due approssimazioni pratiche il classificatore K-NN stima il Classificatore Ottimo di Bayes?',
            'Come passa K-NN dalla distribuzione teorica $P(v \\mid \\mathbf{x})$ alla regola del voto di maggioranza sui $K$ vicini?',
            'Quali due rilassamenti legano il Bayes Optimal Classifier $\\arg\\max_v P(v \\mid \\mathbf{x})$ alla regola K-NN?'
          ],
          correctVariants: [
            'Rilassa $P(v\\mid\\mathbf{x})$ alla probabilità nell’intorno $N_k(\\mathbf{x})$ e la stima con le frequenze empiriche sui $K$ vicini di $TR$.',
            'Sostituisce il punto $\\mathbf{x}$ con un intorno $N_k(\\mathbf{x})$ e approssima le posteriori $P(v\\mid\\mathbf{x})$ con le proporzioni in $N_k(\\mathbf{x})$.',
            'Applica un’approssimazione locale su $N_k(\\mathbf{x})$ e poi una stima frequentista empirica delle classi sul campione finito $TR$.'
          ],
          plausibleDistractors: [
            'Assume una densità gaussiana $P(\\mathbf{x}\\mid v)$ per ciascuna classe e stima media e covarianza globale sui punti di $TR$ tramite massima verosimiglianza.',
            'Stima $P(v\\mid\\mathbf{x})$ con minimi quadrati $(X^T X)^{-1}X^T\\mathbf{y}$ e applica $\\arg\\max_v$ sulle uscite continue.',
            'Approssima $P(v\\mid\\mathbf{x})$ con la prior $P(v)$ pesata dall’inverso di $\\|\\mathbf{x}\\|_2$ sui prototipi del training set.',
            'Sostituisce la probabilità a posteriori $P(v\\mid\\mathbf{x})$ con il margine geometrico $2/\\|\\mathbf{w}\\|$ calcolato sui $K$ punti più prossimi al confine.',
            'Calcola $P(v\\mid\\mathbf{x})$ su un intorno $N_k(\\mathbf{x})$ di raggio fisso assumendo che le $n$ coordinate di $\\mathbf{x}$ siano condizionatamente indipendenti.'
          ],
          explanation: 'K-NN approssima $\\arg\\max_v P(v\\mid\\mathbf{x})$ con due passi: (1) dalla probabilità puntuale a quella nell’intorno $N_k(\\mathbf{x})$; (2) stima con le frequenze empiriche su $TR$.'
        },
        {
          type: 'concept_card',
          id: 'cc_knn_inference_cost',
          examTag: 'Cap. 3 · K-NN',
          prompts: [
            'Qual è il prezzo computazionale del carattere "lazy" di K-NN in inferenza e quali rimedi tecnici lo mitigano?',
            'Perché K-NN ha training nullo ma inferenza costosa, e come si mitigano retrieval cost e feature irrilevanti?',
            'Quali svantaggi pratici presenta K-NN su grandi dataset e quali tecniche li riducono?'
          ],
          correctVariants: [
            'Spazio e tempo di query $O(l)$ (memorizza $TR$); rimedi: indicizzazione/ANN, selezione prototipi, feature weighting e selection.',
            'Lavoro differito alla query con costo $O(l)$ in memoria e tempo; si mitiga con alberi/ANN, prototipi e pesatura o selezione feature.',
            'Nessun modello compatto: a test calcola distanze su $TR$ ($O(l)$). Rimedi: ANN/indexing, riduzione a prototipi e feature weighting.'
          ],
          plausibleDistractors: [
            'Il training costa $O(l^3)$ per costruire la matrice delle distanze a coppie, mentre la query in inferenza ha costo costante $O(1)$ per ogni $K$.',
            'K-NN memorizza soltanto $K$ centroidi per classe (spazio $O(K\\cdot n)$), ma paga in inferenza il costo $O(n^3)$ dell’inversione della metrica.',
            'Aumentare $K$ fino a $l$ riduce la query a $O(\\log l)$ evitando l’ordinamento parziale delle distanze sui vicini di $TR$.',
            'L’indicizzazione spaziale (KD-tree) mantiene il costo di query esatto $O(\\log l)$ anche quando la dimensione $n$ supera alcune decine di feature.',
            'La pesatura delle feature (feature weighting) azzera la complessità in memoria da $O(l)$ a $O(n)$ eliminando la necessità di conservare $TR$.'
          ],
          explanation: 'Il carattere lazy sposta il costo a inferenza ($O(l)$ in spazio e query); si mitiga con strutture di indexing/ANN, selezione di prototipi, feature weighting e feature selection.'
        },
        {
          type: 'concept_card',
          id: 'cc_knn_vs_linear',
          examTag: 'Cap. 3 · K-NN',
          prompts: [
            'Nel confronto strutturale tra Modello Lineare e K-NN (HTF Fig. 2.4), quali proprietà opposte rappresentano i due estremi?',
            'Perché Modello Lineare e K-NN incarnano i due poli opposti dello spettro bias–varianza?',
            'Come si confrontano Modello Lineare e K-NN per natura (eager/lazy), numero di parametri e forma del confine?'
          ],
          correctVariants: [
            'Lineare: eager, $n+1$ param., alto bias/bassa varianza; K-NN: lazy, $\\approx l/K$ param., confine flessibile e alta varianza per $K$ piccolo.',
            'Il lineare stima $n+1$ pesi globali a bassa varianza; K-NN è lazy e locale con $\\approx l/K$ gradi di libertà, flessibile ma più sensibile al rumore.',
            'Due poli opposti: rigido, parametrico e globale ($n+1$ pesi, Lineare) contro flessibile, non parametrico e locale ($\\approx l/K$, K-NN).'
          ],
          plausibleDistractors: [
            'Il modello lineare è lazy con $\\approx l/K$ gradi di libertà locali, mentre K-NN è eager con $n+1$ parametri globali stimati sul training set.',
            'Per $K$ piccolo K-NN presenta alto bias e bassa varianza, mentre il modello lineare ha bassa distorsione e alta varianza quando $l \\gg n+1$.',
            'Entrambi hanno $n+1$ parametri effettivi nello spazio $\\mathbb{R}^n$, ma differiscono perché K-NN usa la norma $L_1$ e il lineare usa la norma $L_2$.',
            'Il modello lineare soffre la curse of dimensionality con tasso $l^{1/n}$ più severo di K-NN, perché impone un confine rigido in tutte le $n$ direzioni.',
            'K-NN con $K=l$ produce un confine flessibile a bassa distorsione, mentre il lineare riduce i gradi di libertà a $1$ escludendo l’intercetta $w_0$.'
          ],
          explanation: 'Modello Lineare (eager, globale, $n+1$ parametri, alto bias/bassa varianza) e K-NN (lazy, locale, $\\approx l/K$ parametri, flessibile) rappresentano i due estremi del compromesso bias–varianza.'
        }
      ]
    },

    // =========================================================================
    // UNIT 4 — Statistical Learning Theory e VC-Dimension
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
          examTag: 'Esame T04',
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
            prompt: 'Individua la relazione corretta per spazi di ipotesi annidati nella SRM:',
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
            sourceRef: 'Cap. 4 · SLT & VC-Dim (Vapnik · Cherkassky §4)',
            examIds: ['T04', 'T06']
          }
        },
        {
          id: 'u4_guaranteed_risk',
          name: 'Guaranteed Risk e Condizione VC < N',
          examTag: 'Esame T04',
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
            prompt: 'Individua la correzione necessaria in questo enunciato del Guaranteed Risk:',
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
            sourceRef: 'Cap. 4 · SLT & VC-Dim (Vapnik §3 · Cherkassky §4)',
            examIds: ['T04', 'T06']
          }
        },
        {
          id: 'u4_vc_circles',
          name: 'VC-Dim di Intervalli e Cerchi in 2D',
          examTag: 'Esame T04',
          family: 'risk_vc',
          scenario: 'Devi ricordare i valori canonici di VC-dimension per intervalli in $\\mathbb{R}$ e cerchi in $\\mathbb{R}^2$ (incluso il controesempio del raggio fisso):',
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
            prompt: 'Individua il valore corretto della VC-dimension per i cerchi 2D a raggio fisso:',
            options: ['3', '1', '4', '\\infty'],
            correctIndex: 0,
            explanation: 'Anche fissando il raggio (solo 2 parametri per il centro), un cerchio 2D può comunque frammentare 3 punti $\\implies \\mathrm{VC} = 3$.'
          },
          anatomy: {
            symbols: [
              { sym: 'Intervalli $\\mathbb{R}$', desc: '$\\mathrm{VC} = 2$ (come le rette/soglie in $\\mathbb{R}$)' },
              { sym: 'Cerchi origine', desc: '$\\mathrm{VC} = 1$ (solo $b$) oppure $2$ (con segno $k$ libero)' },
              { sym: 'Cerchi 2D', desc: '$\\mathrm{VC} = 3$ sia a raggio libero (3 param.) sia a raggio fisso (2 param.)' }
            ],
            validity: 'Prova concreta (insieme a $\\mathrm{sign}(\\sin(\\alpha x))$ e $1$-NN) che la VC-dimension NON coincide in generale con il numero di parametri liberi.',
            sourceRef: 'Cap. 4 · SLT & VC-Dim (Vapnik · Cherkassky §4)',
            examIds: ['T04']
          }
        }
      ],
      traps: [
        {
          type: 'polar_tf',
          id: 'ptf_shattering_exists',
          examTag: 'Cap. 4 · SLT',
          trueVersion: {
            isTrue: true,
            statement: 'Per dimostrare che $\\mathrm{VC}(H) \\ge 3$ per le rette in $\\mathbb{R}^2$ basta trovare UNA configurazione di 3 punti frammentabile, anche se 3 punti allineati non lo sono.',
            reasons: [
              'La VC-dim è esistenziale (basta UN insieme di $h$ punti frammentabile); solo per $\\mathrm{VC} < 4$ si escludono tutte le quaterne.',
              'Per $\\mathrm{VC}(H) \\ge 3$ occorre frammentare ogni terna in $\\mathbb{R}^2$, incluse terne collineari con $(+1,-1,+1)$.',
              'La definizione di shattering richiede che esistano almeno $2^3 - 1$ dicotomie separabili su una terna arbitraria di punti in $\\mathbb{R}^2$.'
            ],
            correctReason: 0,
            explanation: 'VERO: per $\\mathrm{VC} \\ge p$ basta UNA configurazione di $p$ punti ($\\exists$); per $\\mathrm{VC} < p + 1$ non deve esisterne NESSUNA di $p + 1$ punti ($\\forall$).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché 3 punti allineati nel piano non possono essere separati con etichette $(+1,-1,+1)$ da una retta, la VC-dimension delle rette in $\\mathbb{R}^2$ è strettamente minore di 3.',
            reasons: [
              'Basta che esista ALMENO UNA terna frammentabile: 3 punti non allineati realizzano tutte le $2^3 = 8$ dicotomie $\\implies \\mathrm{VC} = 3$.',
              'Le rette in $\\mathbb{R}^2$ hanno $\\mathrm{VC} = 2$ (pari alla dimensione $n$), perché la collinearità impedisce la separazione di $(+1,-1,+1)$.',
              'Il quantificatore $\\forall$ si applica al limite inferiore $\\mathrm{VC} \\ge 3$, mentre il bias $w_0$ permette di separare terne allineate.'
            ],
            correctReason: 0,
            explanation: 'FALSO: per $\\mathrm{VC} \\ge 3$ basta una singola terna non allineata che realizzi tutte le $2^3 = 8$ dicotomie, quindi $\\mathrm{VC}(\\text{rette in }\\mathbb{R}^2) = 3$.'
          }
        },
        {
          type: 'polar_tf',
          id: 'ptf_vc_loose_assessment',
          examTag: 'Cap. 4 · SLT',
          trueVersion: {
            isTrue: true,
            statement: 'Il bound di Vapnik è spesso troppo conservativo (loose) per stimare il valore esatto del rischio (Model Assessment), ma resta utile per confrontare modelli (Model Selection) e guidare la SRM.',
            reasons: [
              'Essendo worst-case e distribution-free, $R_{\\mathrm{emp}} + \\varepsilon$ sovrastima $R[h]$ ma spesso preserva il ranking in SRM.',
              'Il bound $R_{\\mathrm{emp}} + \\varepsilon(\\mathrm{VC}, N, \\delta)$ richiede la conoscenza esplicita di $P(\\mathbf{x}, y)$, limitandone l’uso al solo assessment.',
              'La VC-confidence $\\varepsilon(\\mathrm{VC}, N, \\delta)$ usa il test set $TS$, risultando stretta ma inadatta alla SRM.'
            ],
            correctReason: 0,
            explanation: 'VERO: il bound VC è worst-case e calcolabile a priori, quindi troppo largo per stimare il valore numerico di $R[h]$ (Assessment), ma utile per il confronto relativo (Selection/SRM).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Il bound VC di Vapnik fornisce una stima numerica stretta e accurata dell’errore di test, rendendo superfluo il resampling (Validation / Test set) per il Model Assessment.',
            reasons: [
              'Essendo worst-case, $R_{\\mathrm{emp}} + \\varepsilon(\\mathrm{VC}, N, \\delta)$ è molto più largo del vero $R[h]$: per Assessment serve il resampling.',
              'Il termine $\\varepsilon(\\mathrm{VC}, N, \\delta)$ sottrae complessità a $R_{\\mathrm{emp}}[h]$, producendo stime ottimistiche inadatte alla Model Selection.',
              'Il bound VC resta accurato in Assessment finché $\\mathrm{VC} > N$, ma perde validità al crescere della dimensione del campione $N$.'
            ],
            correctReason: 0,
            explanation: 'FALSO: il bound di Vapnik è troppo conservativo per stimare il rischio assoluto; per il Model Assessment in pratica si usano hold-out e cross-validation.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_vc_counterexamples',
          examTag: 'Cap. 4 · SLT',
          prompts: [
            'Quali controesempi dimostrano che $\\mathrm{VC}(H)$ NON coincide in generale con il numero di parametri liberi del modello?',
            'Quali modelli classici smentiscono l’idea che la VC-dimension coincida con il numero di parametri?',
            'Come si comportano $1$-NN e i cerchi 2D a raggio fisso rispetto all’idea intuitiva "$\\mathrm{VC} = \\#\\text{parametri}$"?'
          ],
          correctVariants: [
            '$\\mathrm{sign}(\\sin(\\alpha x))$ ($1$ param., $\\mathrm{VC}=\\infty$), $1$-NN ($0$ param., $\\mathrm{VC}=\\infty$), cerchi raggio fisso/libero ($2$ vs $3$ param., $\\mathrm{VC}=3$).',
            '$1$-NN ha $\\mathrm{VC}=\\infty$ con $0$ pesi; cerchi 2D raggio fisso ($2$ param.) e libero ($3$ param.) hanno $\\mathrm{VC}=3$; $\\sin(\\alpha x)$ ha $\\mathrm{VC}=\\infty$.',
            'VC e #parametri divergono: $\\mathrm{VC} > \\#\\text{param}$ ($\\sin(\\alpha x)$, $1$-NN, cerchi raggio fisso) o $\\mathrm{VC} < \\#\\text{param}$ (pesi ridondanti, SVM).'
          ],
          plausibleDistractors: [
            'Per i modelli parametrici vale l’identità $\\mathrm{VC}(H) = \\#\\text{param} + 1$, mentre l’unica eccezione riguarda i classificatori lineari con bias $w_0 = 0$.',
            '$1$-NN ha $\\mathrm{VC} = 1$ perché consulta un solo prototipo per query, mentre i cerchi 2D a raggio fisso hanno $\\mathrm{VC} = 2$ pari alle coordinate del centro.',
            'Introdurre parametri ridondanti come una somma $w_1 + w_2$ incrementa linearmente $\\mathrm{VC}(H)$ di un’unità per ciascun peso aggiuntivo nel vettore $\\mathbf{w}$.',
            'La famiglia $\\mathrm{sign}(\\sin(\\alpha x))$ ha $\\mathrm{VC} = 2$ (uno per la frequenza $\\alpha$ e uno per il segno), mentre i polinomi di grado $M$ hanno $\\mathrm{VC} = \\infty$.',
            'I cerchi 2D a raggio libero hanno $\\mathrm{VC} = 4$ perché separano quattro punti su una circonferenza, mentre quelli centrati nell’origine hanno $\\mathrm{VC} = 3$.'
          ],
          explanation: '$\\mathrm{sign}(\\sin(\\alpha x))$, $1$-NN ($\\mathrm{VC}=\\infty$), cerchi 2D a raggio fisso ($2$ param., $\\mathrm{VC}=3$) e parametri ridondanti smentiscono l’uguaglianza $\\mathrm{VC} = \\#\\text{param}$.'
        },
        {
          type: 'concept_card',
          id: 'cc_error_est_taxonomy',
          examTag: 'Cap. 4 · SLT',
          prompts: [
            'Come si classificano i principali metodi per stimare l’errore di generalizzazione (analitici vs resampling)?',
            'Quali limiti presentano i criteri analitici AIC e BIC rispetto a SRM/VC-dim e ai metodi di resampling?',
            'Quali famiglie di metodi di stima del rischio mette a confronto la teoria della generalizzazione?'
          ],
          correctVariants: [
            'Metodi analitici (AIC, BIC — lineari nei parametri — MDL, SRM/VC-dim) contro metodi di resampling (Cross-Validation, Bootstrap).',
            'Stime analitiche (AIC/BIC per modelli lineari nei parametri, MDL, bound SRM/VC) contro stime empiriche per resampling (hold-out, CV, bootstrap).',
            'Analitici (AIC, BIC, MDL, SRM) penalizzano l’errore con termini di complessità; Resampling (CV, Bootstrap) stima il rischio su partizioni dei dati.'
          ],
          plausibleDistractors: [
            'AIC e BIC sono tecniche di resampling basate su CV ripetuta, mentre MDL e Bootstrap sono bound analitici asintotici.',
            'AIC e BIC valgono con garanzie esatte per reti profonde non lineari, mentre la VC-dim vale solo per modelli lineari.',
            'I metodi analitici stimano l’errore di test usando partizioni disgiunte dei dati, mentre il resampling richiede la forma chiusa della distribuzione vera.',
            'SRM e Cross-Validation appartengono entrambi ai criteri analitici basati sul conteggio esatto dei parametri liberi, a differenza di Bootstrap e MDL.',
            'AIC, BIC e SRM forniscono stime non distorte del rischio assoluto per il Model Assessment, rendendo il resampling utile solo per il feature scaling.'
          ],
          explanation: 'La tassonomia distingue metodi analitici (AIC e BIC, validi per modelli lineari nei parametri; MDL; SRM/VC) e metodi di resampling empirico (Hold-out, CV, Bootstrap).'
        },
        {
          type: 'concept_card',
          id: 'cc_srm_examples',
          examTag: 'Cap. 4 · SLT',
          prompts: [
            'Quali esempi concreti di strutture annidate SRM ($\\mathcal{H}_1 \\subseteq \\dots \\subseteq \\mathcal{H}_n$) si incontrano nei modelli di ML?',
            'Come si realizza concretamente la SRM nei polinomi, nelle reti neurali e nei modelli regolarizzati?',
            'Quali leve algoritmiche consentono di costruire concretamente una catena annidata SRM?'
          ],
          correctVariants: [
            'Polinomi di grado $M$, NN con # unità nascoste o # epoche (Early Stopping), regolarizzazione $\\|\\mathbf{w}\\| < c$ (via $\\lambda$), # nodi di un albero.',
            'Catena annidata variando grado $M$, # hidden units, # epoche di training (NN a capacità crescente), vincolo $\\|\\mathbf{w}\\| < c$ o nodi di un albero.',
            'Regolarizzazione di Tikhonov ($\\|\\mathbf{w}\\| < c$), Early Stopping (# epoche), grado polinomiale $M$ e taglia di un albero realizzano strutture SRM.'
          ],
          plausibleDistractors: [
            'Una struttura SRM si costruisce prendendo famiglie disgiunte $\\mathcal{H}_i \\cap \\mathcal{H}_j = \\emptyset$ con la stessa $\\mathrm{VC}$ e variando solo il learning rate $\\eta$.',
            'L’Early Stopping non costruisce una struttura SRM perché il numero di pesi della rete resta fisso, mantenendo costante $\\mathrm{VC}(\\mathcal{H}_k)$ a ogni epoca.',
            'In SRM si tiene fisso $\\mathcal{H}$ e si costruisce una catena annidata di dataset $D_1 \\subseteq \\dots \\subseteq D_n$ di taglia $N$ crescente.',
            'Il vincolo $\\|\\mathbf{w}\\| < c$ realizza una SRM inversa in cui al crescere di $c$ calano insieme $\\mathrm{VC}(\\mathcal{H}_k)$ e $\\varepsilon$.',
            'Solo i modelli lineari con penalità $L_1$ formano una gerarchia annidata $\\mathcal{H}_1 \\subseteq \\dots \\subseteq \\mathcal{H}_n$, mentre gli alberi e le NN ne sono esclusi.'
          ],
          explanation: 'Esempi concreti di strutture annidate SRM: grado polinomiale $M$, # unità nascoste o # epoche (Early Stopping), vincolo $\\|\\mathbf{w}\\| < c$ (Tikhonov), # nodi di un albero.'
        }
      ]
    },

    // =========================================================================
    // UNIT 5 — Bias–Varianza ed Ensemble
    // =========================================================================
    5: {
      extraSummaryPoints: [
        'Modello generativo della decomposizione: $y = f(\\mathbf{x}) + \\varepsilon$ con $\\varepsilon \\sim \\mathcal{N}(0,\\sigma)$ (loss $L_2$, dati i.i.d.) e Lemma $\\mathrm{Var}[Z] = E[Z^2] - \\bar{Z}^2$.',
        'Ensemble: media semplice $o(\\mathbf{x})=\\frac{1}{K}\\sum h_i(\\mathbf{x})$, Voting vs Stacking (combiner = modello ML), requisito chiave di diversità.',
        'Bagging aumenta il margine ("In medio stat virtus"); Boosting/AdaBoost usa weak learner ($\\text{err} < 1/2$) riducendo bias senza far esplodere varianza.'
      ],
      formulas: [
        {
          id: 'u5_noise_model',
          name: 'Modello Generativo con Rumore Gaussiano',
          examTag: 'Esame T02',
          family: 'bias_variance',
          scenario: 'Quale ipotesi sul processo generativo dei target $y$ introduce il termine di rumore irriducibile nella decomposizione Bias–Varianza?',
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
            prompt: 'Individua la correzione necessaria in questa formula sul rumore irriducibile:',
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
            sourceRef: 'Cap. 5 · Bias–Varianza (Bishop §3.2 · HTF §7.3)',
            examIds: ['T02']
          }
        },
        {
          id: 'u5_var_lemma',
          name: 'Lemma della Varianza (Dimostrazione Bias–Var)',
          examTag: 'Esame T02',
          family: 'bias_variance',
          scenario: 'Quale identità algebrica fondamentale permette di scomporre $\\mathbb{E}[Z^2]$ nella derivazione della decomposizione Bias–Varianza?',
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
            prompt: 'Individua la correzione necessaria in questo Lemma della Varianza:',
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
            sourceRef: 'Cap. 5 · Bias–Varianza (Bishop §3.2)',
            examIds: ['T02']
          }
        },
        {
          id: 'u5_committee_avg',
          name: 'Comitato a Media Semplice (Ensemble)',
          examTag: 'Esame T07',
          family: 'bias_variance',
          scenario: 'Come si calcola l’uscita di un comitato (ensemble) di $K$ modelli $h_1, \\dots, h_K$ in regressione per approssimare $\\bar{h}(\\mathbf{x})$?',
          latex: 'o(\\mathbf{x}) = \\frac{1}{K}\\sum_{i=1}^{K} h_i(\\mathbf{x}) \\approx \\bar{h}(\\mathbf{x})',
          blindLatex: '\\frac{1}{K}\\sum_{i=1}^{K} h_i(\\mathbf{x})',
          confusables: [
            '\\sum_{i=1}^{K} h_i(\\mathbf{x})',
            '\\arg\\max_{i=1,\\dots,K} h_i(\\mathbf{x})',
            '\\frac{1}{K}\\sum_{i=1}^{K} \\big(h_i(\\mathbf{x}) - \\bar{h}(\\mathbf{x})\\big)^2'
          ],
          meaning: 'Mediare $K$ modelli diversificati riduce la varianza dell’errore (es. con $t=5, h_1=2, h_2=4$ si ha MSE medio $5 >$ MSE comitato $4$).',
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
            prompt: 'Individua cosa manca in questa predizione media di un Committee di $K$ modelli:',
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
            sourceRef: 'Cap. 5 · Ensemble (Bishop §14.2 · HTF §8.7)',
            examIds: ['T07']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_stacking_vs_voting',
          examTag: 'Cap. 5 · Bias–Varianza',
          prompts: [
            'In un’architettura Ensemble, cosa distingue lo Stacking dal semplice Voting o Media e quale condizione è essenziale per avere beneficio?',
            'Come funziona lo schema di Stacking e perché modelli base identici non portano alcun guadagno in un comitato?',
            'Qual è il ruolo del combiner nello Stacking e qual è il requisito fondamentale sui modelli base di un ensemble?'
          ],
          correctVariants: [
            'Nello Stacking il combiner è un modello ML addestrato sulle uscite base; il guadagno di ogni ensemble richiede modelli diversificati.',
            'Voting e Media applicano regole fisse, Stacking apprende un meta-combiner; senza diversità degli errori l’ensemble non migliora.',
            'Lo Stacking addestra un secondo learner sulle predizioni dei modelli base; il beneficio dipende dalla bassa correlazione tra i membri.'
          ],
          plausibleDistractors: [
            'Nello Stacking i modelli base vengono addestrati in sequenza sugli errori residui, mentre il Voting li combina con pesi appresi.',
            'Un ensemble riduce la varianza al massimo quando i modelli base generano predizioni fortemente correlate tra loro.',
            'Lo Stacking combina i modelli base mediando direttamente i loro vettori dei pesi interni in un unico modello compatto senza meta-learner.',
            'In classificazione il Voting richiede uscite continue calibrate, mentre lo Stacking accetta solo voti discreti a maggioranza semplice.',
            'Lo Stacking sostituisce il ricampionamento bootstrap addestrando modelli identici sugli stessi dati con learning rate leggermente diversi.'
          ],
          explanation: 'Nello Stacking il combiner è un meta-modello ML addestrato sulle uscite base (anziché media/voto fissi); per qualunque ensemble è essenziale la diversità degli errori.'
        },
        {
          type: 'concept_card',
          id: 'cc_bagging_margin',
          examTag: 'Cap. 5 · Bias–Varianza',
          prompts: [
            'Quale effetto geometrico ha il Bagging in classificazione ("In medio stat virtus") e come lo giustifica l’esperimento di Bishop a $\\lambda$ basso?',
            'Perché mediare $K$ modelli ad alta varianza (bassa regolarizzazione $\\lambda$) nel Bagging produce un classificatore migliore?',
            'Come collega la decomposizione Bias–Varianza l’esperimento di Bishop al principio del Bagging?'
          ],
          correctVariants: [
            'A $\\lambda$ basso i modelli hanno basso bias e alta varianza, ma la media $\\bar{h}$ approssima $f$ e in classificazione amplia il margine.',
            'Mediando $K$ confini rumorosi da campioni bootstrap la varianza cala e la frontiera media $\\bar{h}$ si centra tra le classi, aumentando il margine.',
            'A $\\lambda$ piccolo ogni modello oscilla attorno a $f$, ma $\\bar{h}(\\mathbf{x})$ resta accurata: il Bagging emula tale media via bootstrap.'
          ],
          plausibleDistractors: [
            'Il Bagging riduce soprattutto il termine di $\\mathrm{Bias}^2$ addestrando sequenzialmente $K$ modelli sugli errori residui dei modelli precedenti.',
            'L’esperimento di Bishop mostra che a $\\lambda$ molto grande i singoli modelli hanno alta varianza ma la media $\\bar{h}(\\mathbf{x})$ elimina il bias.',
            'Mediare $K$ modelli su campioni bootstrap riduce principalmente modelli con alto bias (come grado $M = 0$) lasciando invariata la varianza.',
            'In classificazione la media di $K$ confini di separazione sposta la frontiera verso i punti rumorosi, riducendo il margine per adattarsi al training.',
            'Aumentando il numero $K$ di repliche bootstrap il Bagging abbatte sia la varianza sia il rumore irriducibile $\\sigma^2$ fino a portarli vicino a zero.'
          ],
          explanation: 'Modelli poco regolarizzati ($\\lambda$ basso) hanno basso bias e alta varianza: il Bagging emula la media $\\bar{h}(\\mathbf{x})$ abbattendo la varianza e aumentando il margine.'
        },
        {
          type: 'concept_card',
          id: 'cc_boosting_weak',
          examTag: 'Cap. 5 · Bias–Varianza',
          prompts: [
            'Nel Boosting (es. AdaBoost), cos’è un "weak learner" e quale effetto ha l’algoritmo su bias, varianza, errore di training e margine?',
            'Come opera AdaBoost rispetto al Bagging, e perché in classificazione binaria basta un weak learner?',
            'Quali proprietà caratterizzano il Boosting sequenziale in termini di bias, varianza, margine e rischio di overfitting?'
          ],
          correctVariants: [
            'Weak learner ($\\text{err} < 1/2$) in sequenza: abbatte il bias senza far esplodere la varianza (tende al max-margin; può andare in overfitting).',
            'Combina weak learner ($\\text{err} < 50\\%$) ripesando gli errori: riduce il bias e tende al max-margin, ma non è immune da overfitting.',
            'Costruisce in sequenza un comitato da weak learner ($\\text{err} < 1/2$): riduce bias e porta $E_{TR} \\to 0$, ma resta soggetto a overfitting.'
          ],
          plausibleDistractors: [
            'Un weak learner è un modello profondo ad alta varianza ($E_{TR} \\approx 0$) addestrato in parallelo su $K$ campioni bootstrap per abbattere la varianza.',
            'AdaBoost garantisce la riduzione monotona dell’errore di test anche portando $E_{TR} \\to 0$, perché la tendenza al max-margin annulla l’overfitting.',
            'In classificazione binaria un weak learner deve avere errore compreso tra $0.5$ e $0.75$ così che il ripesamento inverta i segni sui punti difficili.',
            'Il Boosting mantiene fissi i pesi degli esempi di training e modifica solo la penalità $\\lambda\\|\\mathbf{w}\\|^2$ a ogni iterazione per ridurre $\\sigma^2$.',
            'AdaBoost riduce la varianza lasciando invariato il $\\mathrm{Bias}^2$ del weak learner, in modo duale allo Stacking.'
          ],
          explanation: 'AdaBoost combina sequenzialmente weak learner ($\\text{err} < 1/2$) ripesando gli errori: riduce il bias senza far esplodere la varianza e tende al max-margin, ma può fare overfitting (specie con rumore).'
        },
        {
          type: 'concept_card',
          id: 'cc_bishop_lambda',
          examTag: 'Cap. 5 · Bias–Varianza',
          prompts: [
            'Nel celebre grafico di Bishop (RBF + LMS al variare di $\\ln\\lambda$), come è orientato l’asse della complessità e quale peso è escluso dalla penalità?',
            'Cosa bisogna notare sull’orientamento dell’asse $\\ln\\lambda$ nelle curve $\\mathrm{Bias}^2$–Varianza di Bishop?',
            'Osservando il grafico di Bishop su $\\ln\\lambda$, dove si trova l’alta complessità e come si comportano $\\mathrm{Bias}^2$ e Varianza?'
          ],
          correctVariants: [
            'Asse invertito: a sinistra ($\\ln\\lambda$ piccolo) alta varianza e basso bias, a destra alto bias; l’intercetta $w_0$ è esclusa dalla penalità.',
            'A sinistra ($\\lambda \\to 0$) domina la varianza; a destra ($\\lambda$ grande) crescono shrinkage e $\\mathrm{Bias}^2$; $w_0$ non entra in $\\lambda\\|\\mathbf{w}\\|^2$.',
            'Su $\\ln\\lambda$ la complessità cresce andando a sinistra; il minimo di test cade al compromesso $\\mathrm{Bias}^2$–Varianza, con $w_0$ non penalizzato.'
          ],
          plausibleDistractors: [
            'A destra ($\\ln\\lambda$ grande) la complessità raggiunge il massimo e la varianza esplode, mentre a sinistra ($\\ln\\lambda$ piccolo) domina il $\\mathrm{Bias}^2$.',
            'La penalità $\\lambda\\|\\mathbf{w}\\|^2$ agisce soprattutto sull’intercetta $w_0$, lasciando liberi i pesi delle basi RBF.',
            'Al crescere di $\\ln\\lambda$, $\\mathrm{Bias}^2$ e varianza calano insieme fino a un minimo dove si annulla anche $\\sigma^2$.',
            'Il punto ottimo di $\\ln\\lambda$ coincide con il margine sinistro del grafico dove la varianza scende a zero e $\\mathrm{Bias}^2$ raggiunge il valore massimo.',
            'L’asse orizzontale $\\ln\\lambda$ misura il logaritmo del numero di funzioni di base RBF $M$, quindi la complessità cresce linearmente da sinistra a destra.'
          ],
          explanation: 'Nel grafico di Bishop su $\\ln\\lambda$ l’alta complessità è a sinistra ($\\lambda$ piccolo: alta varianza, basso bias) e la bassa a destra ($\\lambda$ grande: alto bias); $w_0$ è escluso dalla penalità.'
        },
        {
          type: 'concept_card',
          id: 'cc_bv_assumptions_darts',
          examTag: 'Cap. 5 · Bias–Varianza',
          prompts: [
            'Quali ipotesi matematiche richiede la decomposizione Bias–Varianza, e quale limite concettuale ha l’analogia del tiro a segno (Darts)?',
            'Su cosa si calcola il valore atteso $\\mathbb{E}_P$ nella decomposizione Bias–Varianza e perché l’analogia dei Darts non è esatta?',
            'Quali condizioni reggono $\\mathrm{MSE} = \\mathrm{Var} + \\mathrm{Bias}^2 + \\sigma^2$ e cosa distingue i Darts dal caso ML?'
          ],
          correctVariants: [
            'Loss $L_2$, campioni i.i.d. da $P$, media sui possibili $TR$ a $\\mathbf{x}$ fissato; l’analogia Darts è intuitiva ma non esatta nello spazio funzionale.',
            'Richiede regressione $L_2$, i.i.d. e indipendenza tra target test $y$ e $TR$; i Darts illustrano punti nel piano, non funzioni apprese da $TR$.',
            'Valore atteso $\\mathbb{E}_P$ sui possibili $TR$ a $\\mathbf{x}$ fissato sotto $L_2$ e i.i.d.; i Darts danno un’intuizione puntuale ma non una mappa formale.'
          ],
          plausibleDistractors: [
            'La decomposizione $\\mathrm{Var} + \\mathrm{Bias}^2 + \\sigma^2$ vale immutata per la loss $0$–$1$ di classificazione e non richiede campioni i.i.d. da $P$.',
            'L’aspettazione $\\mathbb{E}_P$ è calcolata mediando solo sulle diverse inizializzazioni casuali dei pesi $\\mathbf{w}$ a parità di un singolo $TR$ fissato.',
            'La derivazione assume dipendenza statistica tra $y$ e $h(\\mathbf{x})$ sul punto di test ($\\mathbb{E}[yh] \\neq \\mathbb{E}[y]\\mathbb{E}[h]$) per cancellare il doppio prodotto.',
            'Al crescere della taglia $l$ di $TR$, la decomposizione $L_2$ mostra che il termine irriducibile $\\sigma^2$ decresce asintoticamente come $O(1/l)$.',
            'L’analogia dei Darts riproduce fedelmente anche il termine di rumore $\\sigma^2$ come distanza deterministica tra il bersaglio e l’origine degli assi.'
          ],
          explanation: 'La decomposizione MSE richiede loss $L_2$, dati i.i.d. e indipendenza tra il target test $y$ e il training set $TR$ che genera $h(\\mathbf{x})$; l’analogia Darts è solo intuitiva.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_fs_bias',
          examTag: 'Cap. 5 · Bias–Varianza',
          trueVersion: {
            isTrue: true,
            statement: 'La Feature Selection riduce dimensionalità, VC-dimension e curse of dimensionality, ma eseguirla sull’intero dataset prima di separare il test introduce un grave selection bias.',
            reasons: [
              'Scegliere feature guardando i target di $TS$ causa data leakage e stime ottimistiche; inoltre è un problema combinatorio (greedy).',
              'Ridurre le feature a $k < n$ aumenta la $\\mathrm{VC}$ di $H$, rendendo il bound di generalizzazione più largo sul $TS$.',
              'La Feature Selection va eseguita sul $TS$ dopo il training su $TR$ così che la scelta delle variabili rifletta la distribuzione di test.'
            ],
            correctReason: 0,
            explanation: 'VERO: la Feature Selection aiuta contro curse of dimensionality e VC-dim, ma usando le etichette fa parte del training e va isolata dal test/validation fold per evitare selection bias.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché la Feature Selection è un passo di preprocessing che non addestra i pesi finali, si può eseguire senza rischi sull’intero dataset prima della cross-validation o del test split.',
            reasons: [
              'Selezionare feature usando tutti i target introduce Feature Subset Selection Bias (leakage), falsando la stima su $VL$ e $TS$.',
              'Eseguire la Feature Selection prima dello split rende la stima su $TS$ pessimistica perché rimuove feature utili per ridurre il $\\mathrm{Bias}^2$.',
              'La Feature Selection su $D_l$ è lecita con filtri univariati e causa leakage solo usando metodi wrapper con alberi.'
            ],
            correctReason: 0,
            explanation: 'FALSO: qualunque operazione guidata dalle etichette (inclusa la Feature Selection, anche tramite filtri semplici) va eseguita esclusivamente dentro il training/fold.'
          }
        }
      ]
    },

    // =========================================================================
    // UNIT 6 — Validazione, Model Selection e Double CV
    // =========================================================================
    6: {
      extraSummaryPoints: [
        'K-Fold CV: ogni fold parte <em>from scratch</em>; la stima è la media sui $K$ fold $\\frac{1}{K}\\sum_k R_{\\mathrm{emp}}(h^*(\\bar{D}_k), D_k)$, seguita da retraining su $D_l$.',
        'Schemi Merge: (1) K-Fold interna + Hold-out $TS$; (2) K-Fold esterna + Hold-out interno; (3) Double CV (assessment prima della selection finale, riporta MEAN ± SD).',
        'Regole pratiche di validazione: selezione guardando solo VL; mai sequential selection; Early Stopping in CV usa la media del TR error nel retraining; LOOCV per K-NN ha costo trascurabile.'
      ],
      formulas: [
        {
          id: 'u6_remp_partition',
          name: 'Rischio Empirico su Partizione e Training su H_θm',
          examTag: 'Esame T03',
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
          notationHint: '$R_{\\mathrm{emp}}(h, D_r)$ generalizza il training error della SLT a qualsiasi partizione $D_r$ ($TR$, $VL$ o $TS$).',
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
            prompt: 'Individua la correzione necessaria in questa definizione di training per $\\theta_m$:',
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
            sourceRef: 'Cap. 6 · Validazione (HTF §7.10)',
            examIds: ['T03', 'T06']
          }
        },
        {
          id: 'u6_kfold_est',
          name: 'Stima K-Fold Cross-Validation Singola',
          examTag: 'Esame T03',
          family: 'validation',
          scenario: 'Dato un modello fissato $\\theta_m$ e una partizione di $D_l$ in $K$ fold disgiunti, come si stima il suo rischio in K-Fold CV?',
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
            prompt: 'Individua cosa va sostituito a $D_l$ dentro $h^*(D_l)$ in questa stima K-Fold CV:',
            options: ['\\bar{D}_k', 'D_k', 'D_{TS}', 'D_{VL}'],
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
            sourceRef: 'Cap. 6 · Validazione (HTF §7.10)',
            examIds: ['T03', 'T06']
          }
        },
        {
          id: 'u6_retraining',
          name: 'Retraining Finale dopo Model Selection / Assessment',
          examTag: 'Esame T03',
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
          notationHint: 'Riaddestrare su tutto $D_l$ dopo il test è lecito purché i risultati su $TS$ non influenzino alcuna decisione.',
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
            prompt: 'Individua la correzione necessaria in questa formula di retraining finale su $D_l$:',
            options: ['m \\in \\mathcal{M} \\to h \\in H_{\\theta_{m^*}}', 'D_l \\to D_{VL} \\cup D_{TS}', 'R_{\\mathrm{emp}}(h_m, D_l) \\to R(h_m)', '\\arg\\min \\to \\arg\\max'],
            correctIndex: 0,
            explanation: 'Nel retraining gli iperparametri $\\theta_{m^*}$ sono FISSI: si ottimizzano solo i parametri $h \\in H_{\\theta_{m^*}}$ su $D_l$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\theta_{m^*}$', desc: 'Configurazione di iperparametri già selezionata (fissa)' },
              { sym: '$D_l$', desc: 'Tutti i dati di sviluppo (o l’intero dataset dopo il test finale)' }
            ],
            validity: 'Sfrutta il 100% dei dati per il modello finale; in presenza di Early Stopping attenzione al cambio di taglia del TR (usare media TR error target).',
            sourceRef: 'Cap. 6 · Validazione (HTF §7.10 · Raschka)',
            examIds: ['T03', 'T06']
          }
        },
        {
          id: 'u6_grid_cost_r2',
          name: 'Costo Grid Search, Max Error e Correlazione R',
          examTag: 'Cap. 6 · Validazione',
          family: 'validation',
          scenario: 'Vuoi valutare il costo combinatorio di una Grid Search e le metriche aggiuntive di regressione ($\\max_i |r_i|$ e correlazione $R$):',
          latex: '\\mathrm{Costo} = V^{P}, \\qquad R = \\sqrt{1 - \\frac{S^2}{S_y^2}}, \\qquad \\max_i |y_i - o_i|',
          blindLatex: '(\\#\\text{valori})^{\\#\\text{iperparam.}}, \\quad R = \\sqrt{1 - \\frac{S^2}{S_y^2}}',
          confusables: [
            '(\\#\\text{valori}) \\cdot (\\#\\text{iperparam.}), \\quad R = \\sqrt{1 + \\frac{S^2}{S_y^2}}',
            '(\\#\\text{iperparam.})^{\\#\\text{valori}}, \\quad R = \\frac{S^2}{S_y^2}',
            '(\\#\\text{valori}) + (\\#\\text{iperparam.}), \\quad R = 1 - \\frac{S_y^2}{S^2}'
          ],
          meaning: 'La Grid Search esplode esponenzialmente nel numero di iperparametri $P$; $R$ (e $R^2$) misura la frazione di varianza $S_y^2$ spiegata dal modello rispetto all’MSE $S^2$.',
          notationHint: 'Se $S^2 = 0$ allora $R = 1$ (fit perfetto); se $S^2 = S_y^2$ (media costante) allora $R = 0$.',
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
            prompt: 'Individua la correzione necessaria in questa formula del coefficiente di correlazione $R$:',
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
            sourceRef: 'Cap. 6 · Validazione (HTF §7 · Statistica)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_double_cv_flow',
          examTag: 'Esame T03',
          prompt: 'Ordina i 4 passaggi della Double (Nested) K-Fold Cross-Validation (notando l’ordine controintuitivo!):',
          steps: [
            'Dividere $D_l$ in $K_{\\mathrm{out}}$ fold esterni $TS_k$ (con complemento $\\bar{D}_k = D_l \\setminus TS_k$).',
            'Dentro ogni $\\bar{D}_k$, eseguire una CV interna per scegliere il modello migliore $m_k^*$, riaddestrarlo su $\\bar{D}_k$ e testarlo sul fold cieco $TS_k$.',
            'Calcolare la stima di Model Assessment come media e deviazione standard ($\\text{MEAN} \\pm \\text{SD}$) sui $K_{\\mathrm{out}}$ fold esterni (prima della selection finale!).',
            'Eseguire infine una CV su tutto $D_l$ per scegliere l’unico modello finale $m^*$ e riaddestrarlo su tutto $D_l$.'
          ],
          explanation: 'Nella Double CV l’assessment del metodo avviene PRIMA della model selection finale, perché i $K_{\\mathrm{out}}$ fold possono selezionare $m_k^*$ diversi.'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_merge_schemes',
          examTag: 'Cap. 6 · Validazione',
          prompts: [
            'Oltre a Hold-out puro e Double CV, quali 2 schemi combinati (Merge) uniscono Hold-out e K-Fold CV per Selection e Assessment?',
            'Come si combinano K-Fold CV e Hold-out nei due schemi ibridi di validazione, e quale dei due non produce un unico modello finale?',
            'Quali sono le due alternative ibride tra Hold-out e K-Fold CV per eseguire insieme Model Selection e Model Assessment?'
          ],
          correctVariants: [
            'K-Fold CV interna (Selection) + Hold-out $TS$ esterno (Assessment), oppure K-Fold esterna (Assessment) + Hold-out $TR/VL$ interno.',
            'Schema A: $TS$ hold-out esterno + K-Fold CV su $D_{TR}$ per selezionare; Schema B: K-Fold esterna per assessment + hold-out $TR/VL$ interno.',
            'Incrociano CV e Hold-out nei due livelli: CV interna + $TS$ hold-out, oppure CV esterna + $VL$ hold-out interno (senza unico modello finale).'
          ],
          plausibleDistractors: [
            'Schema A usa $TS$ dentro la K-Fold interna per fissare gli iperparametri, mentre Schema B usa $VL$ esterno sul modello finale.',
            'Lo schema K-Fold esterna + Hold-out $TR/VL$ interno seleziona direttamente un unico $m^*$ valido su $D_l$ senza richiedere una selezione finale.',
            'Per evitare selection bias occorre scegliere o Hold-out a 3 vie o Double CV, poiché mescolare Hold-out e K-Fold introduce leakage tra $VL$ e $TS$.',
            'Negli schemi ibridi il ciclo esterno usa $K = l$ (LOOCV) per ridurre la varianza, mentre l’interno usa un solo split $TR/VL$.',
            'Schema A riaddestra $m^*$ solo sul fold $D_k$ con errore minore prima di testarlo su $TS$, mentre Schema B media i pesi sui $K$ fold esterni.'
          ],
          explanation: 'I due schemi Merge (CV interna + $TS$ hold-out; CV esterna + $VL$ hold-out interno) completano la famiglia dei 4 protocolli insieme a Hold-out a 3 vie e Double CV.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_fs_leakage',
          examTag: 'Cap. 6 · Validazione',
          trueVersion: {
            isTrue: true,
            statement: 'Su 20–30 esempi con 1000 feature casuali e target 0/1 casuale, fare Feature Selection prima della CV può dare ~99% di accuratezza fittizia invece del vero 50%.',
            reasons: [
              'Tra $1000$ feature random alcune correlano per caso coi target: filtrarle prima della CV contamina tutti i fold $D_k$ (va fatta DENTRO).',
              'Con $n = 1000 \\gg l = 30$, il classificatore trova una combinazione reale che generalizza attorno al $99\\%$ anche su nuovi campioni di $TS$.',
              'La K-Fold CV diventa distorta verso il $99\\%$ solo quando $K = l$, mentre con $K = 5$ fold restituisce correttamente il vero $50\\%$.'
            ],
            correctReason: 0,
            explanation: 'VERO: su rumore puro il vero rischio è 50%, ma filtrare le feature più correlate prima dello split introduce data leakage in ogni fold della CV.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Su un dataset di 30 esempi con 1000 feature casuali e target 0/1 casuale, selezionare le 5 feature più correlate prima della K-Fold CV fornisce comunque una stima CV corretta attorno al 50%.',
            reasons: [
              'Selezionare le $5$ feature su tutto $D_l$ introduce leakage nei fold $D_k$, facendo crollare falsamente l’errore CV vicino allo $0\\%$.',
              'Ridurre da $1000$ a $5$ feature prima della CV dà un bias pessimistico che porta la stima dell’errore vicino al $95\\%$.',
              'Poiché la selezione sceglie solo $5$ variabili senza addestrare i pesi $\\mathbf{w}$, il fold di validazione $D_k$ resta indipendente e vicino al $50\\%$.'
            ],
            correctReason: 0,
            explanation: 'FALSO: ogni selezione guidata dai target fa parte del training e va eseguita DENTRO il singolo fold della CV (o dopo aver isolato $TS$).'
          }
        },
        {
          type: 'polar_tf',
          id: 'ptf_kfold_scratch',
          examTag: 'Cap. 6 · Validazione',
          trueVersion: {
            isTrue: true,
            statement: 'Nella K-Fold Cross-Validation ogni iterazione $k$ deve addestrare il modello da zero (from scratch) senza riusare i pesi dello split precedente.',
            reasons: [
              'Riusare i pesi $\\mathbf{w}$ dello split $1$ nello split $2$ causa leakage, perché il fold $D_2$ era già incluso nel training set $\\bar{D}_1$.',
              'Continuare dai pesi $\\mathbf{w}$ di $\\bar{D}_1$ peggiora l’errore su $D_2$ perché i gradienti su $\\bar{D}_2$ restano bloccati in un minimo di $D_1$.',
              'Riusare $\\mathbf{w}$ tra i fold è lecito nei modelli lineari convessi, mentre introduce leakage soltanto nelle reti neurali non convesse.'
            ],
            correctReason: 0,
            explanation: 'VERO: poiché $D_2 \\subset \\bar{D}_1$, proseguire il training dai pesi dello split precedente significa valutare su esempi già visti dal modello.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Per velocizzare la K-Fold CV è buona pratica inizializzare i pesi del fold $k$ partendo dai pesi già addestrati nel fold $k-1$.',
            reasons: [
              'Il fold di validazione $D_k$ apparteneva al training $\\bar{D}_{k-1}$ dello split precedente: riusare quei pesi $\\mathbf{w}$ introduce data leakage.',
              'Partire dai pesi $\\mathbf{w}$ di $\\bar{D}_{k-1}$ aumenta la varianza della stima CV perché modifica il numero di fold $K$ effettivamente usati.',
              'Il warm-start dei pesi $\\mathbf{w}$ è vietato solo se la funzione di loss usa regolarizzazione $L_1$, ma è equivalente al training da zero con $L_2$.'
            ],
            correctReason: 0,
            explanation: 'FALSO: ogni iterazione $k$ della K-Fold CV deve addestrare il modello tassativamente da zero (from scratch) per mantenere $D_k$ cieco.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_nested_grid_seq',
          examTag: 'Cap. 6 · Validazione',
          prompts: [
            'Perché la "Sequential Selection" (ottimizzare un iperparametro alla volta) è una trappola, e come funziona invece la Nested Grid Search?',
            'Quale difetto ha fissare il learning rate con 10 unità nascoste per poi riusarlo con 100 unità, e quali alternative esistono?',
            'Come si esplora lo spazio degli iperparametri evitando l’esplosione della griglia ma senza cadere nella selezione sequenziale?'
          ],
          correctVariants: [
            'La Sequential Selection ignora i cross-effects tra iperparametri; si usano Nested (coarse-to-fine) Grid Search, Random Search o Bayesian/Hyperband.',
            'Ottimizzare un parametro per volta trascura le interazioni congiunte; meglio griglia coarse-to-fine, Random Search o metodi Bayesian/Hyperband.',
            'Gli iperparametri interagiscono tra loro (cross-effects): servono griglie annidate coarse-to-fine o strategie adattive (Random, Bayesian, Hyperband).'
          ],
          plausibleDistractors: [
            'La Sequential Selection equivale alla Grid Search completa purché gli iperparametri siano ordinati dal più influente al meno influente sul modello.',
            'La Nested Grid Search esegue la prima griglia grossolana sul training set e la seconda griglia fine sul test set per ridurre la varianza di selezione.',
            'Random Search campiona una griglia regolare fissa con spaziatura logaritmica, riducendo il costo combinatorio solo se gli iperparametri sono due.',
            'Conviene ottimizzare prima il numero di epoche a architettura fissa e poi regolare il learning rate, poiché epoche e passo non hanno cross-effects.',
            'Bayesian Optimization e Hyperband eliminano la necessità del validation set stimando gli iperparametri ottimi tramite la sola derivata del training error.'
          ],
          explanation: 'La Sequential Selection ignora le interazioni (cross-effects) tra iperparametri; per contenere i costi si usano griglie annidate coarse-to-fine, Random Search, Bayesian Optimization o Hyperband.'
        },
        {
          type: 'concept_card',
          id: 'cc_es_inside_cv',
          examTag: 'Cap. 6 · Validazione',
          prompts: [
            'Come si gestisce l’Early Stopping dentro una K-Fold CV al momento del retraining finale su tutto $D_l$?',
            'Quale criterio conviene usare per arrestare il retraining finale su $D_l$ quando si adotta l’Early Stopping in K-Fold CV?',
            'Perché fissare un numero rigido di epoche in Grid Search è sconsigliato e come si arresta il retraining con Early Stopping?'
          ],
          correctVariants: [
            'Cambiando la taglia del $TR$ la media delle epoche può fallire: meglio fermarsi alla media del $TR$ error al miglior $VL$ (o usare un $VL$).',
            'Un numero fisso di epoche penalizza $\\eta$ piccoli e varia con $|TR|$; nel retraining su $D_l$ si punta alla media del $TR$ error al punto ottimo di $VL$.',
            'Ogni fold arresta l’Early Stopping a un’epoca diversa: nel retraining su $D_l$ conviene usare come soglia la media del $TR$ error ottimo (o un $VL$ dedicato).'
          ],
          plausibleDistractors: [
            'Nel retraining su $D_l$ si scala linearmente la media delle epoche di un fattore $K / (K - 1)$ e si arresta il training al minimo errore sul $TS$.',
            'Fissare un numero identico di epoche per tutta la Grid Search garantisce un confronto equo tra valori piccoli e grandi del learning rate $\\eta$.',
            'Dopo una K-Fold CV con Early Stopping si evita il retraining su $D_l$ e si sceglie direttamente il modello del fold $k$ con minor errore su $VL$.',
            'Durante il retraining su $D_l$ si arresta l’ottimizzazione non appena l’errore di training eguaglia la media degli errori su $VL$ ottenuti nei $K$ fold.',
            'Per compensare l’aumento di taglia da $\\bar{D}_k$ a $D_l$ si dimezza il learning rate $\\eta$ e si mantiene il minimo numero di epoche tra i $K$ fold.'
          ],
          explanation: 'Un numero fisso di epoche penalizza $\\eta$ piccoli e non scala bene col cambio di taglia del $TR$; nel retraining su $D_l$ si usa come target la media del $TR$ error al miglior $VL$ (o un $VL$ dedicato).'
        },
        {
          type: 'concept_card',
          id: 'cc_mlp_random_init_cv',
          examTag: 'Cap. 6 · Validazione',
          prompts: [
            'Come si gestisce l’inizializzazione casuale dei pesi di un MLP durante la validazione e nella scelta del modello finale?',
            'Avendo addestrato un MLP su più trial con pesi iniziali casuali, come si riporta la prestazione e come si sceglie un singolo modello?',
            'Perché non puoi scegliere il trial con errore di test più basso tra 10 inizializzazioni casuali dello stesso MLP?'
          ],
          correctVariants: [
            'Si riportano media e varianza sui trial; per scegliere un singolo modello serve un VL (o si fa l’ensemble dei trial, o si controlla solo il TR).',
            'I trial multipli danno media e varianza; scegliere il migliore è Model Selection e richiede un VL (non il TS), oppure si combinano i trial in ensemble.',
            'Scegliere il miglior trial richiede un VL separato (evitando il TS); in alternativa si aggregano tutti i trial in un comitato (ensemble).'
          ],
          plausibleDistractors: [
            'Poiché il seme casuale iniziale non è un iperparametro architetturale, si può scegliere il trial migliore direttamente sul Test Set finale senza bias.',
            'Per produrre un unico modello finale dai dieci trial si mediano componente per componente i vettori dei pesi appresi prima di valutare sul Test Set.',
            'Se si addestra con discesa del gradiente fino a convergenza, la superficie di errore di un MLP garantisce lo stesso minimo globale da qualsiasi avvio.',
            'La pratica standard è selezionare il trial con errore di training più basso, ignorando la varianza tra i trial e l’errore sul Validation Set.',
            'Per eliminare la varianza di inizializzazione conviene porre uguali a zero tutti i pesi iniziali dell’MLP così da ottenere un unico trial deterministico.'
          ],
          explanation: 'Con più trial di inizializzazione si riportano media e varianza; selezionare il miglior trial è Model Selection (richiede VL, non TS), oppure si combinano i trial in ensemble.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_vl_only_select',
          examTag: 'Cap. 6 · Validazione',
          trueVersion: {
            isTrue: true,
            statement: 'Nella Model Selection bisogna scegliere il modello migliore guardando esclusivamente l’errore sul Validation Set (VL), senza mediarlo o combinarlo con il Training Error.',
            reasons: [
              'Il Training Error premia modelli più complessi e overfittanti; la selezione deve basarsi soltanto su dati fuori dal training (VL).',
              'Combinare Training Error e Validation Error introduce una penalità eccessiva verso modelli complessi, causando underfitting.',
              'Durante la Model Selection l’errore sul Training Set è già incluso nel calcolo dell’errore sul Validation Set per proprietà della partizione.'
            ],
            correctReason: 0,
            explanation: 'VERO: inserire il Training Error nella scelta introduce bias a favore dell’overfitting — la Model Selection decide guardando solo il Validation Set.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Per scegliere il miglior modello in Model Selection è consigliabile ordinare i candidati secondo la media aritmetica tra Training Error e Validation Error.',
            reasons: [
              'Includere il Training Error nella selezione favorisce modelli che overfittano il TR: occorre confrontare i candidati solo sul VL.',
              'La media aritmetica va calcolata tra Validation Error e Test Error per bilanciare bias del VL e varianza del test.',
              'La media tra TR e VL è inadeguata solo in classificazione, mentre in regressione MSE coincide con la stima della Double Cross-Validation.'
            ],
            correctReason: 0,
            explanation: 'FALSO: nella Model Selection non si combina il Training Error con il Validation Error; la decisione si basa solo sulle prestazioni sul VL.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_loocv_knn',
          examTag: 'Cap. 6 · Validazione',
          prompts: [
            'Perché la Leave-One-Out CV (LOOCV) è particolarmente vantaggiosa per K-NN e come va cercato $K$ sulla curva LOOCV?',
            'Qual è il costo della LOOCV su K-NN rispetto a un MLP, e quale forma ha spesso la curva errore LOOCV in funzione di $K$?',
            'Come conviene impostare il numero di fold in CV in generale (Hastie) e la ricerca di $K$ via LOOCV in K-NN?'
          ],
          correctVariants: [
            'Su K-NN la LOOCV è quasi gratis, ma la curva vs $K$ è irregolare ("bumpy") $\\implies$ griglia esponenziale ($1,2,4,8\\dots$); in generale $5$ o $10$ fold.',
            'Per K-NN basta escludere il punto dai suoi vicini, ma la curva LOOCV è bumpy (griglia $2^p$); per altri modelli si preferiscono $5$ o $10$ fold.',
            'LOOCV è quasi a costo zero su K-NN (senza $l$ retraining) con curva irregolare (esplorare $K$ come $2^p$); in generale si usano $5$ o $10$ fold.'
          ],
          plausibleDistractors: [
            'La LOOCV su K-NN richiede $l$ fasi di addestramento indipendenti di costo $O(l^2)$ ciascuna, risultando più lenta che su un MLP a singolo strato.',
            'La curva di errore LOOCV in funzione di $K$ è strettamente convessa con un unico minimo, quindi basta incrementare $K$ di $1$ fino al primo rialzo.',
            'In generale si raccomanda $K = l$ (LOOCV) anche per reti neurali profonde perché minimizza simultaneamente sia il bias sia la varianza della stima.',
            'Per K-NN la LOOCV produce un bias fortemente pessimistico rispetto alla $5$-fold CV, perché esclude l’intero prototipo dal calcolo della metrica.',
            'In generale Hastie raccomanda $K = 2$ fold per contenere il bias di stima, riservando $K = 5$ o $10$ solo ai classificatori K-NN con $l$ molto grande.'
          ],
          explanation: 'Su K-NN la LOOCV ha costo trascurabile (basta escludere il punto dai vicini), ma la curva vs $K$ è bumpy (meglio griglia esponenziale $1,2,4,8\\dots$); in generale si raccomandano 5 o 10 fold.'
        },
        {
          type: 'concept_card',
          id: 'cc_strat_rep_boot',
          examTag: 'Cap. 6 · Validazione',
          prompts: [
            'A cosa servono Stratification e Repeated CV in validazione, e quali rischi emergono con pochi dati o su un Blind Test?',
            'Quali accorgimenti pratici riguardano stratificazione dei fold, ripetizioni della CV, Bootstrap e valutazione su Blind Test?',
            'Perché occorre controllare l’ordinamento dei dati prima della K-Fold CV e cosa significa rischio di extrapolation su Blind Test?'
          ],
          correctVariants: [
            'Stratification preserva proporzioni di classe (occhio a dati ordinati); Repeated CV/Bootstrap stabilizzano; su Blind Test occhio a outlier ed extrapolation.',
            'Stratificare evita fold sbilanciati; Repeated CV riduce la varianza dello split; su Blind Test pesano shift, scale incoerenti ed extrapolation.',
            'Fold stratificati e ripetizioni (o Bootstrap) stabilizzano la stima; su pochi dati o Blind Test incidono outlier, classi assenti ed extrapolation.'
          ],
          plausibleDistractors: [
            'La Stratification replica gli esempi della classe minoritaria in ogni fold finché tutte le classi raggiungono esattamente lo stesso numero di campioni.',
            'Repeated CV consiste nel ripetere la valutazione sullo stesso Test Set cambiando il seme casuale per ridurre la deviazione standard.',
            'Il Bootstrap è un criterio analitico basato sulla verosimiglianza che stima il rischio senza ricampionare i dati di training.',
            'Su un Blind Test conviene ricalcolare media e deviazione standard di normalizzazione direttamente sui dati di test per compensare eventuali shift di scala.',
            'L’extrapolation fuori dal dominio coperto dal training set riduce la varianza delle predizioni, risultando più affidabile dell’interpolazione su pochi dati.'
          ],
          explanation: 'Stratification preserva le proporzioni di classe (evitando trappole da dati ordinati), Repeated CV e Bootstrap riducono la varianza di split, e sul Blind Test vanno presidiati scale, outlier, classi mancanti ed extrapolation.'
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
      { id: 'u6_s3', kind: 'topic', iconName: 'shield', title: 'Grid Search & Validazione Pratica (ES, MLP, K-NN)', stepsTotal: 2, formulaIds: ['u6_grid_cost_r2', 'u6_retraining'], trapIds: ['cc_random_grid', 'cc_nested_grid_seq', 'cc_es_inside_cv', 'cc_mlp_random_init_cv', 'cc_loocv_knn', 'cc_strat_rep_boot'] },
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
