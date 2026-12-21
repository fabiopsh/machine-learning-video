// DuoML — Deepening formulas, conceptual traps & step-by-step derivations from all 19 chapters of note_migliorate/
// Enriches window.DUO_UNITS cleanly without duplicating existing items.
(function () {
  const ENRICHMENTS = {
    // UNIT 1 — Fondamenti, Matematica, Bias Induttivo, Metriche
    1: {
      formulas: [
        {
          id: 'u1_accuracy',
          name: 'Accuracy (Classificazione binaria)',
          examTag: 'T08 Q1',
          latex: '\\mathrm{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}',
          blindLatex: '\\frac{TP + TN}{TP + TN + FP + FN}',
          confusables: [
            '\\frac{TP}{TP + FP + FN}',
            '\\frac{FP + FN}{TP + TN + FP + FN}',
            '\\frac{TP + FP}{TP + TN + FP + FN}'
          ],
          meaning: 'Frazione totale di predizioni corrette (positivi e negativi) sull’intero insieme di valutazione.',
          notationHint: 'Può ingannare su dataset sbilanciati o con costi asimmetrici tra FP e FN.',
          tokens: ['\\frac{TP + TN}{', 'TP + TN', '+', 'FP + FN', '}'],
          distractors: ['TP + FP', 'FP + FN'],
          cloze: {
            before: '\\frac{',
            after: '}{TP + TN + FP + FN}',
            answer: 'TP + TN',
            options: ['TP + TN', 'FP + FN', 'TP + FP', 'TP']
          },
          bug: {
            wrongLatex: '\\frac{FP + FN}{TP + TN + FP + FN}',
            prompt: 'Questa frazione viene presentata come Accuracy, ma calcola l’opposto. Qual è il numeratore sbagliato?',
            options: ['FP + FN (questo è l’Error Rate! Serve TP + TN)', 'TP + TN + FP + FN', '\\text{Serve solo } TP', 'Nulla'],
            correctIndex: 0,
            explanation: '$(FP+FN)/Tot$ è il tasso d’errore ($1 - \\mathrm{Accuracy}$); l’Accuracy somma i casi corretti $TP + TN$.'
          }
        },
        {
          id: 'u1_f1',
          name: 'F1-Score (Media armonica Precision e Recall)',
          examTag: 'Note Cap. 9',
          latex: 'F_1 = \\frac{2 \\cdot \\mathrm{Precision} \\cdot \\mathrm{Recall}}{\\mathrm{Precision} + \\mathrm{Recall}}',
          blindLatex: '\\frac{2 \\cdot P \\cdot R}{P + R}',
          confusables: [
            '\\frac{P + R}{2}',
            '\\frac{P \\cdot R}{P + R}',
            '\\sqrt{P \\cdot R}'
          ],
          meaning: 'Media armonica tra Precision ($P$) e Recall ($R$): penalizza fortemente se una delle due è bassa.',
          notationHint: 'Molto più informativa dell’Accuracy su classi sbilanciate.',
          tokens: ['F_1', '=', '\\frac{2 \\cdot P \\cdot R}{', 'P + R', '}'],
          distractors: ['\\frac{P + R}{2}', 'P - R'],
          cloze: {
            before: 'F_1 = \\frac{',
            after: '}{P + R}',
            answer: '2 \\cdot P \\cdot R',
            options: ['2 \\cdot P \\cdot R', 'P \\cdot R', 'P + R', '2(P + R)']
          },
          bug: {
            wrongLatex: 'F_1 = \\frac{P + R}{2}',
            prompt: 'Qual è l’errore in questa formula dell’F1-Score?',
            options: ['È la media aritmetica: F1 è la media ARMONICA $\\frac{2PR}{P+R}$', 'Manca il quadrato', 'Serve $P-R$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Con $P=1, R=0$ la media aritmetica darebbe $0.5$, mentre la media armonica $F_1 = \\frac{2PR}{P+R}$ dà correttamente $0$.'
          }
        },
        {
          id: 'u1_conjunctive',
          name: 'Spazio delle ipotesi: Regole congiuntive',
          examTag: 'Note Cap. 3',
          latex: '|H_{\\mathrm{conj}}| = 3^n + 1 \\ll 2^{2^n}',
          blindLatex: '3^n + 1 \\ll 2^{2^n}',
          confusables: [
            '2^n + 1 \\ll 2^{2^n}',
            '3^{2^n} \\ll 2^{2^n}',
            'n^3 + 1 \\ll 2^{2^n}'
          ],
          meaning: 'Esempio di language bias su $n$ attributi binari: ogni attributo può essere positivo, negato o ignorato (3 scelte) più la regola vuota.',
          notationHint: 'Con $n=6$: tutte le funzioni sono $2^{64}$, le regole congiuntive solo $3^6+1 = 730$.',
          tokens: ['|H|', '=', '3^n + 1', '\\ll', '2^{2^n}'],
          distractors: ['2^n', 'n^3'],
          cloze: {
            before: '|H_{\\text{congiuntive su } n \\text{ bit}}| = ',
            after: '\\ll 2^{2^n}',
            answer: '3^n + 1',
            options: ['3^n + 1', '2^n + 1', 'n^3', '2^{n-1}']
          },
          bug: {
            wrongLatex: '|H_{\\text{congiuntive}}| = 2^n + 1',
            prompt: 'Perché su $n$ variabili binarie le regole congiuntive non sono $2^n+1$?',
            options: ['Ogni variabile ha 3 stati (presente, negata, "don’t care"): serve $3^n + 1$', 'Serve $n!$', 'Serve $2^{2^n}$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Tre scelte per ciascuna delle $n$ variabili (es. $x_j$, $\\neg x_j$, oppure omessa) più l’ipotesi sempre falsa: $3^n + 1$.'
          }
        }
      ],
      derivations: [
        {
          id: 'drv_unbiased',
          examTag: 'T02 Q4',
          title: 'Dimostrazione: un unbiased learner non può generalizzare',
          steps: [
            'Sia $\\mathbf{x} \\notin TR$ un’istanza mai vista e $h \\in VS_{H,TR}$ una qualunque ipotesi consistente con $TR$.',
            'Costruisco $h\'$ identica a $h$ su tutti gli input tranne in $\\mathbf{x}$, dove inverte la classe: $h\'(\\mathbf{x}) \\neq h(\\mathbf{x})$.',
            'Poiché l’unbiased learner include TUTTE le funzioni in $H$ e $\\mathbf{x} \\notin TR$, anche $h\' \\in VS_{H,TR}$.',
            'La coppia $(h, h\')$ bilancia ogni voto $+1$ con un voto $-1$: perfetta parità sul version space, nessuna generalizzazione.'
          ],
          explanation: 'Questa biiezione $h \\mapsto h\'$ dimostra che senza bias induttivo (language o search bias) l’apprendimento si riduce a una lookup table su $TR$.'
        }
      ],
      plotIds: ['roc', 'overfitting']
    },

    // UNIT 2 — Modelli lineari & Regolarizzazione
    2: {
      formulas: [
        {
          id: 'u2_lms_gd',
          name: 'Discesa del gradiente LMS (Delta Rule lineare)',
          examTag: 'Note Cap. 4',
          latex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta \\sum_{p=1}^{l} (d_p - \\mathbf{w}^T\\mathbf{x}_p)\\,\\mathbf{x}_p',
          blindLatex: '\\mathbf{w} + \\eta \\sum_{p=1}^{l} (d_p - \\mathbf{w}^T\\mathbf{x}_p)\\,\\mathbf{x}_p',
          confusables: [
            '\\mathbf{w} - \\eta \\sum_{p=1}^{l} (d_p - \\mathbf{w}^T\\mathbf{x}_p)\\,\\mathbf{x}_p',
            '\\mathbf{w} + \\frac{1}{2}\\eta\\,(d_p - \\mathrm{sign}(\\mathbf{w}^T\\mathbf{x}_p))\\,\\mathbf{x}_p',
            '\\mathbf{w} + \\eta \\sum_{p=1}^{l} (d_p - \\mathbf{w}^T\\mathbf{x}_p)'
          ],
          meaning: 'Aggiornamento iterativo batch lungo il gradiente negativo della loss quadratica (evita l’inversione $O(n^3)$).',
          notationHint: 'In modalità on-line si aggiorna sul singolo esempio $p$ senza sommatoria.',
          tokens: ['\\mathbf{w}_{\\mathrm{new}}', '=', '\\mathbf{w}', '+', '\\eta\\sum_{p=1}^l', '(d_p - \\mathbf{w}^T\\mathbf{x}_p)', '\\mathbf{x}_p'],
          distractors: ['-', '\\mathrm{sign}(\\mathbf{w}^T\\mathbf{x}_p)'],
          cloze: {
            before: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta \\sum_{p=1}^{l} ',
            after: '\\,\\mathbf{x}_p',
            answer: '(d_p - \\mathbf{w}^T\\mathbf{x}_p)',
            options: ['(d_p - \\mathbf{w}^T\\mathbf{x}_p)', '(\\mathbf{w}^T\\mathbf{x}_p - d_p)', '(d_p - \\mathbf{w}^T\\mathbf{x}_p)^2', 'd_p']
          },
          bug: {
            wrongLatex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} - \\eta \\sum_{p=1}^{l} (d_p - \\mathbf{w}^T\\mathbf{x}_p)\\mathbf{x}_p',
            prompt: 'Quale segno trasforma la discesa LMS in ascesa del gradiente?',
            options: ['- \\eta (poiché \\nabla E ha già un segno meno, serve +\\eta(d_p - \\mathbf{w}^T\\mathbf{x}_p))', '\\sum_{p=1}^l', '\\mathbf{x}_p', '\\mathbf{w}'],
            correctIndex: 0,
            explanation: '$\\nabla E(\\mathbf{w}) = -2\\sum(d_p - \\mathbf{w}^T\\mathbf{x}_p)\\mathbf{x}_p$, quindi $-\\nabla E$ ha segno $+$!'
          }
        },
        {
          id: 'u2_basis_exp',
          name: 'Espansione lineare in funzioni di base',
          examTag: 'T11 Q1',
          latex: 'h_{\\mathbf{w}}(\\mathbf{x}) = \\sum_{k=0}^{K} w_k\\,\\phi_k(\\mathbf{x}) = \\mathbf{w}^T \\boldsymbol{\\Phi}(\\mathbf{x})',
          blindLatex: '\\sum_{k=0}^{K} w_k\\,\\phi_k(\\mathbf{x})',
          confusables: [
            '\\sum_{k=0}^{K} \\phi_k(w_k \\mathbf{x})',
            '\\prod_{k=0}^{K} w_k\\,\\phi_k(\\mathbf{x})',
            '\\phi\\!\\left(\\sum_{k=0}^{K} w_k x_k\\right)'
          ],
          meaning: 'Modello non lineare nell’input $\\mathbf{x}$ ma ancora LINEARE nei parametri $\\mathbf{w}$: risolve lo XOR restando convesso.',
          notationHint: 'Con $\\phi_0(\\mathbf{x})=1$ include il bias $w_0$.',
          tokens: ['h_{\\mathbf{w}}(\\mathbf{x})', '=', '\\sum_{k=0}^{K}', 'w_k', '\\phi_k(\\mathbf{x})'],
          distractors: ['\\prod_{k=0}^K', 'x_k'],
          cloze: {
            before: 'h_{\\mathbf{w}}(\\mathbf{x}) = \\sum_{k=0}^{K} w_k\\,',
            after: '',
            answer: '\\phi_k(\\mathbf{x})',
            options: ['\\phi_k(\\mathbf{x})', 'x_k', 'd_k', 'w_k^2']
          },
          bug: {
            wrongLatex: 'h_{\\mathbf{w}}(\\mathbf{x}) = \\sum_{k=0}^{K} \\phi_k(w_k \\mathbf{x})',
            prompt: 'Perché questa formula non è una Linear Basis Expansion lineare nei pesi?',
            options: ['Il peso $w_k$ sta dentro la funzione non lineare $\\phi_k$ (non è più lineare in $\\mathbf{w}$!)', 'Usa la somma da $0$ a $K$', 'Dipende da $\\mathbf{x}$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Nella Linear Basis Expansion i pesi moltiplicano le basi fisse dall’esterno: $\\sum_k w_k \\phi_k(\\mathbf{x})$.'
          }
        }
      ],
      derivations: [
        {
          id: 'drv_hyperplane_dist',
          examTag: 'T05 Q1',
          title: 'Derivazione: distanza con segno di un punto dall’iperpiano',
          steps: [
            'Scompongo $\\mathbf{x}$ rispetto alla sua proiezione ortogonale $\\mathbf{x}_p$ sull’iperpiano: $\\mathbf{x} = \\mathbf{x}_p + r\\,\\frac{\\mathbf{w}}{\\|\\mathbf{w}\\|}$.',
            'Poiché $\\mathbf{x}_p$ giace sull’iperpiano, soddisfa $g(\\mathbf{x}_p) = \\mathbf{w}^T\\mathbf{x}_p + w_0 = 0$.',
            'Sostituisco in $g(\\mathbf{x})$: $g(\\mathbf{x}) = (\\mathbf{w}^T\\mathbf{x}_p + w_0) + r\\,\\frac{\\mathbf{w}^T\\mathbf{w}}{\\|\\mathbf{w}\\|} = 0 + r\\|\\mathbf{w}\\|$.',
            'Ricavo la distanza con segno: $r = \\frac{g(\\mathbf{x})}{\\|\\mathbf{w}\\|} = \\frac{\\mathbf{w}^T\\mathbf{x} + w_0}{\\|\\mathbf{w}\\|}$.'
          ],
          explanation: 'Per l’origine $\\mathbf{x}=\\mathbf{0}$ si ricava subito la posizione con segno dell’iperpiano $-w_0/\\|\\mathbf{w}\\|$.'
        },
        {
          id: 'drv_ridge_pd',
          examTag: 'T03 Q1',
          title: 'Dimostrazione: $X^T X + \\lambda I$ è sempre invertibile per $\\lambda > 0$',
          steps: [
            'Prendo un qualunque vettore non nullo $\\mathbf{v} \\neq \\mathbf{0}$ e calcolo la forma quadratica $\\mathbf{v}^T(X^T X + \\lambda I)\\mathbf{v}$.',
            'Sviluppo in due termini: $(X\\mathbf{v})^T(X\\mathbf{v}) + \\lambda\\,\\mathbf{v}^T\\mathbf{v} = \\|X\\mathbf{v}\\|^2 + \\lambda\\|\\mathbf{v}\\|^2$.',
            'Poiché $\\|X\\mathbf{v}\\|^2 \\ge 0$ e $\\lambda\\|\\mathbf{v}\\|^2 > 0$ (con $\\lambda > 0$), la somma è strettamente positiva ($> 0$).',
            'Una matrice strettamente definita positiva ha tutti gli autovalori $> 0$, dunque determinante non nullo ed è sempre invertibile.'
          ],
          explanation: 'Questo dimostra formalmente il beneficio numerico della Ridge Regression contro collinearità e $l < n+1$.'
        }
      ],
      plotIds: ['l1_l2']
    },

    // UNIT 3 — K-NN
    3: {
      formulas: [
        {
          id: 'u3_bayes_opt',
          name: 'Classificatore Ottimo di Bayes e bound 1-NN',
          examTag: 'Note Cap. 6',
          latex: 'h_{\\mathrm{Bayes}}(\\mathbf{x}) = \\arg\\max_{c} P(c \\mid \\mathbf{x}), \\qquad R_{1\\text{-NN}} \\le 2 R_{\\mathrm{Bayes}}',
          blindLatex: '\\arg\\max_{c} P(c \\mid \\mathbf{x}), \\qquad R_{1\\text{-NN}} \\le 2 R_{\\mathrm{Bayes}}',
          confusables: [
            '\\arg\\min_{c} P(c \\mid \\mathbf{x}), \\qquad R_{1\\text{-NN}} \\le 2 R_{\\mathrm{Bayes}}',
            '\\arg\\max_{c} P(\\mathbf{x} \\mid c), \\qquad R_{1\\text{-NN}} = 0',
            '\\arg\\max_{c} P(c \\mid \\mathbf{x}), \\qquad R_{1\\text{-NN}} \\le \\frac{1}{2} R_{\\mathrm{Bayes}}'
          ],
          meaning: 'Il classificatore di Bayes ottiene il minimo errore teorico possibile; per $l\\to\\infty$, l’errore del 1-NN non supera il doppio dell’errore di Bayes.',
          notationHint: 'Richiede di conoscere la distribuzione a posteriori $P(c\\mid\\mathbf{x})$.',
          tokens: ['h_{\\mathrm{Bayes}}(\\mathbf{x})', '=', '\\arg\\max_c', 'P(c \\mid \\mathbf{x})'],
          distractors: ['\\arg\\min_c', 'P(\\mathbf{x} \\mid c)'],
          cloze: {
            before: '\\text{Asintoticamente } (l\\to\\infty): \\quad R_{1\\text{-NN}} \\le ',
            after: '',
            answer: '2 R_{\\mathrm{Bayes}}',
            options: ['2 R_{\\mathrm{Bayes}}', 'R_{\\mathrm{Bayes}} / 2', '0', 'R_{\\mathrm{Bayes}}^2']
          },
          bug: {
            wrongLatex: 'h_{\\mathrm{Bayes}}(\\mathbf{x}) = \\arg\\max_c P(\\mathbf{x} \\mid c)',
            prompt: 'Quale probabilità è sbagliata nella regola di decisione ottima di Bayes?',
            options: ['P(\\mathbf{x} \\mid c) (serve la probabilità a posteriori P(c \\mid \\mathbf{x})!)', '\\arg\\max_c', 'h_{\\mathrm{Bayes}}', 'Nulla'],
            correctIndex: 0,
            explanation: 'La regola di Bayes massimizza la probabilità a posteriori della classe dato l’input: $P(c \\mid \\mathbf{x})$.'
          }
        },
        {
          id: 'u3_zscore',
          name: 'Standardizzazione (Z-score) delle feature',
          examTag: 'Note Cap. 6',
          latex: 'x\'_j = \\frac{x_j - \\mu_j}{\\sigma_j}',
          blindLatex: '\\frac{x_j - \\mu_j}{\\sigma_j}',
          confusables: [
            '\\frac{x_j + \\mu_j}{\\sigma_j}',
            '\\frac{x_j - \\mu_j}{\\sigma_j^2}',
            '\\frac{\\mu_j - x_j}{\\sigma_j}'
          ],
          meaning: 'Porta ogni feature a media $0$ e deviazione standard $1$ (essenziale per K-NN e SVM affinché scale diverse non falsino la distanza).',
          notationHint: '$\\mu_j$ e $\\sigma_j$ vanno calcolati SOLO sul Training Set $TR$ (mai su $TS$, per evitare data leakage!).',
          tokens: ['x\'_j', '=', '\\frac{x_j - \\mu_j}{', '\\sigma_j', '}'],
          distractors: ['\\sigma_j^2', '+ \\mu_j'],
          cloze: {
            before: 'x\'_j = \\frac{x_j - \\mu_j}{',
            after: '}',
            answer: '\\sigma_j',
            options: ['\\sigma_j', '\\sigma_j^2', 'l', '\\mu_j']
          },
          bug: {
            wrongLatex: 'x\'_j = \\frac{x_j - \\mu_j}{\\sigma_j^2}',
            prompt: 'Individua l’errore nella formula della standardizzazione z-score:',
            options: ['\\sigma_j^2 (si divide per la deviazione standard \\sigma_j, non la varianza!)', 'x_j - \\mu_j', 'x\'_j', 'Nulla'],
            correctIndex: 0,
            explanation: 'Per ottenere varianza unitaria si divide lo scarto per la deviazione standard $\\sigma_j$ (non $\\sigma_j^2$).'
          }
        }
      ],
      plotIds: ['voronoi']
    },

    // UNIT 4 — SLT
    4: {
      formulas: [
        {
          id: 'u4_hoeffding_finite',
          name: 'Bound SLT per spazio delle ipotesi finito |H|',
          examTag: 'Note Cap. 7',
          latex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{\\ln |H| + \\ln(2/\\delta)}{2N}}',
          blindLatex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{\\ln |H| + \\ln(2/\\delta)}{2N}}',
          confusables: [
            'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{|H| + \\ln(2/\\delta)}{2N}}',
            'R[h] \\le R_{\\mathrm{emp}}[h] - \\sqrt{\\frac{\\ln |H| + \\ln(2/\\delta)}{2N}}',
            'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{2N}{\\ln |H| + \\ln(2/\\delta)}}'
          ],
          meaning: 'Bound di Hoeffding + union bound per spazi finiti: fallisce per spazi continui ($|H|=\\infty$), motivando la VC-dimension.',
          notationHint: 'Cresce logaritmicamente con $|H|$ e decresce come $1/\\sqrt{N}$.',
          tokens: ['R[h]', '\\le', 'R_{\\mathrm{emp}}[h]', '+', '\\sqrt{\\frac{\\ln|H| + \\ln(2/\\delta)}{2N}}'],
          distractors: ['-', '\\sqrt{\\frac{|H|}{N}}'],
          cloze: {
            before: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{',
            after: ' + \\ln(2/\\delta)}{2N}}',
            answer: '\\ln |H|',
            options: ['\\ln |H|', '|H|', '2^{|H|}', '\\mathrm{VC}^2']
          },
          bug: {
            wrongLatex: 'R[h] \\le R_{\\mathrm{emp}}[h] + \\sqrt{\\frac{2N}{\\ln|H| + \\ln(2/\\delta)}}',
            prompt: 'Perché questo bound per $|H|$ finito ha la frazione sbagliata?',
            options: ['La frazione è capovolta: $2N$ deve stare al DENOMINATORE così il bound cala con $N$!', 'Manca $-$', 'Usa $\\ln|H|$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Con più dati $N$, l’incertezza deve diminuire ($\\propto 1/\\sqrt{N}$): quindi $2N$ va al denominatore.'
          }
        }
      ],
      plotIds: ['srm']
    },

    // UNIT 5 — Bias–Varianza ed Ensemble
    5: {
      formulas: [
        {
          id: 'u5_jensen_ens',
          name: 'Disuguaglianza di Jensen per Ensemble in regressione',
          examTag: 'Note Cap. 8',
          latex: 'E_{\\mathrm{ens}} = \\left(y - \\frac{1}{K}\\sum_{k=1}^{K} h_k(\\mathbf{x})\\right)^2 \\le \\frac{1}{K}\\sum_{k=1}^{K}\\big(y - h_k(\\mathbf{x})\\big)^2',
          blindLatex: '\\left(y - \\frac{1}{K}\\sum_{k=1}^{K} h_k(\\mathbf{x})\\right)^2 \\le \\frac{1}{K}\\sum_{k=1}^{K}\\big(y - h_k(\\mathbf{x})\\big)^2',
          confusables: [
            '\\left(y - \\frac{1}{K}\\sum_{k=1}^{K} h_k(\\mathbf{x})\\right)^2 \\ge \\frac{1}{K}\\sum_{k=1}^{K}\\big(y - h_k(\\mathbf{x})\\big)^2',
            '\\left(y - \\sum_{k=1}^{K} h_k(\\mathbf{x})\\right)^2 \\le \\sum_{k=1}^{K}\\big(y - h_k(\\mathbf{x})\\big)^2',
            '\\frac{1}{K}\\sum_{k=1}^{K} h_k(\\mathbf{x}) = f(\\mathbf{x})'
          ],
          meaning: 'Per convessità del quadrato, l’errore dell’ensemble medio non è mai peggiore dell’errore medio dei singoli membri (e migliora tanto più i modelli sono diversi).',
          notationHint: 'Con modelli identici vale l’uguaglianza: serve diversità tra i membri!',
          tokens: ['E_{\\mathrm{ens}}', '\\le', '\\frac{1}{K}\\sum_{k=1}^K', '(y - h_k(\\mathbf{x}))^2'],
          distractors: ['\\ge', '\\max_k'],
          cloze: {
            before: '\\left(y - \\frac{1}{K}\\sum_{k=1}^K h_k(\\mathbf{x})\\right)^2 ',
            after: ' \\frac{1}{K}\\sum_{k=1}^K (y - h_k(\\mathbf{x}))^2',
            answer: '\\le',
            options: ['\\le', '\\ge', '=', '>']
          },
          bug: {
            wrongLatex: 'E_{\\mathrm{ens}} \\ge \\frac{1}{K}\\sum_{k=1}^{K}(y - h_k(\\mathbf{x}))^2',
            prompt: 'Quale simbolo capovolge la disuguaglianza di Jensen per gli ensemble?',
            options: ['\\ge (l’errore dell’ensemble è MINORE O UGUALE alla media degli errori: \\le!)', '\\frac{1}{K}', '(y - h_k(\\mathbf{x}))^2', 'Nulla'],
            correctIndex: 0,
            explanation: 'Per la convessità di $z \\mapsto z^2$, la media delle predizioni ha errore $\\le$ della media degli errori individuali.'
          }
        },
        {
          id: 'u5_adaboost_comb',
          name: 'Predizione finale pesata di AdaBoost',
          examTag: 'Note Cap. 8',
          latex: 'H(\\mathbf{x}) = \\mathrm{sign}\\!\\left(\\sum_{m=1}^{M} \\alpha_m\\, h_m(\\mathbf{x})\\right)',
          blindLatex: '\\mathrm{sign}\\!\\left(\\sum_{m=1}^{M} \\alpha_m\\, h_m(\\mathbf{x})\\right)',
          confusables: [
            '\\mathrm{sign}\\!\\left(\\frac{1}{M}\\sum_{m=1}^{M} h_m(\\mathbf{x})\\right)',
            '\\arg\\max_m\\big(\\alpha_m h_m(\\mathbf{x})\\big)',
            '\\mathrm{sign}\\!\\left(\\prod_{m=1}^{M} \\alpha_m\\, h_m(\\mathbf{x})\\right)'
          ],
          meaning: 'Voto di maggioranza PESATO in cui ogni weak learner $h_m$ ha peso $\\alpha_m$ proporzionale alla propria accuratezza.',
          notationHint: 'Nel Bagging invece i pesi sono uniformi (tutti uguali a $1/K$).',
          tokens: ['H(\\mathbf{x})', '=', '\\mathrm{sign}\\Big(', '\\sum_{m=1}^M', '\\alpha_m h_m(\\mathbf{x})', '\\Big)'],
          distractors: ['\\frac{1}{M}', '\\prod_{m=1}^M'],
          cloze: {
            before: 'H(\\mathbf{x}) = \\mathrm{sign}\\!\\left(\\sum_{m=1}^{M} ',
            after: '\\, h_m(\\mathbf{x})\\right)',
            answer: '\\alpha_m',
            options: ['\\alpha_m', '1/M', '\\lambda', 'w_0']
          },
          bug: {
            wrongLatex: 'H_{\\mathrm{Boost}}(\\mathbf{x}) = \\mathrm{sign}\\!\\left(\\frac{1}{M}\\sum_{m=1}^{M} h_m(\\mathbf{x})\\right)',
            prompt: 'Cosa manca in questa combinazione affinché sia AdaBoost e non Bagging?',
            options: ['Mancano i pesi di accuratezza $\\alpha_m$ di ciascun weak learner!', 'Manca $\\mathrm{sign}$', 'Manca $M$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Il voto uniforme è tipico del Bagging; nel Boosting ogni weak learner viene pesato con $\\alpha_m$ in base alla sua accuratezza.'
          }
        }
      ],
      derivations: [
        {
          id: 'drv_bv_decomp',
          examTag: 'T03 Q2',
          title: 'Dimostrazione: Decomposizione Bias–Varianza',
          steps: [
            'Sviluppo il quadrato per linearità di $\\mathbb{E}_P$: $\\mathbb{E}_P[(y-h)^2] = \\mathbb{E}_P[h^2] + \\mathbb{E}_P[y^2] - 2\\mathbb{E}_P[y\\,h]$.',
            'Per indipendenza tra rumore del nuovo punto e training set $D$: $\\mathbb{E}_P[y\\,h] = \\mathbb{E}_P[y]\\mathbb{E}_P[h] = f(\\mathbf{x})\\bar{h}(\\mathbf{x})$.',
            'Uso il lemma $\\mathbb{E}[Z^2] = \\mathrm{Var}[Z] + \\bar{Z}^2$ su $h$ (media $\\bar{h}$) e su $y$ (media $f$).',
            'Raccolgo $\\bar{h}^2 - 2f\\bar{h} + f^2 = (\\bar{h} - f)^2$ ottenendo $\\mathrm{Var}[h] + \\mathrm{Bias}^2 + \\sigma^2$.'
          ],
          explanation: 'Il passaggio chiave è l’indipendenza del rumore di test $\\varepsilon$ dal training set $D$, che annulla il termine misto!'
        }
      ],
      plotIds: ['bias_var']
    },

    // UNIT 6 — Validazione
    6: {
      formulas: [
        {
          id: 'u6_loocv',
          name: 'Leave-One-Out Cross-Validation (LOOCV)',
          examTag: 'Note Cap. 9',
          latex: 'K = l \\implies \\hat{R}_{\\mathrm{LOO}} = \\frac{1}{l}\\sum_{p=1}^{l} L\\big(d_p, h^{(-p)}(\\mathbf{x}_p)\\big)',
          blindLatex: '\\frac{1}{l}\\sum_{p=1}^{l} L\\big(d_p, h^{(-p)}(\\mathbf{x}_p)\\big)',
          confusables: [
            '\\frac{1}{l}\\sum_{p=1}^{l} L\\big(d_p, h(\\mathbf{x}_p)\\big)',
            '\\frac{1}{K}\\sum_{k=1}^{K} L\\big(d_k, h_k(\\mathbf{x}_k)\\big)',
            '\\min_{p=1,\\dots,l} L\\big(d_p, h^{(-p)}(\\mathbf{x}_p)\\big)'
          ],
          meaning: 'Caso estremo di K-Fold CV con $K=l$: ogni fold contiene 1 solo esempio; bias di stima quasi nullo ma alta varianza e costo $l$ addestramenti.',
          notationHint: '$h^{(-p)}$ è il modello addestrato su tutti gli esempi tranne il $p$-esimo.',
          tokens: ['\\hat{R}_{\\mathrm{LOO}}', '=', '\\frac{1}{l}\\sum_{p=1}^l', 'L(d_p, h^{(-p)}(\\mathbf{x}_p))'],
          distractors: ['h(\\mathbf{x}_p)', '\\frac{1}{K}'],
          cloze: {
            before: '\\text{LOOCV equivale a K-Fold CV con } K = ',
            after: '',
            answer: 'l',
            options: ['l', '1', '2', 'l/2']
          },
          bug: {
            wrongLatex: '\\hat{R}_{\\mathrm{LOO}} = \\frac{1}{l}\\sum_{p=1}^{l} L\\big(d_p, h(\\mathbf{x}_p)\\big)',
            prompt: 'Quale dettaglio notazionale trasforma questa LOOCV in semplice errore di training?',
            options: ['Manca $(-p)$: $h^{(-p)}$ deve essere addestrata ESCLUDENDO l’esempio $p$!', 'Manca $1/K$', 'Manca il quadrato', 'Nulla'],
            correctIndex: 0,
            explanation: 'Valutare $h$ sullo stesso esempio usato in training misura $R_{\\mathrm{emp}}$; in LOOCV si valuta $h^{(-p)}$ su $\\mathbf{x}_p$.'
          }
        }
      ],
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 9',
          prompt: 'Perché la Random Search è spesso superiore alla Grid Search quando solo 1 o 2 iperparametri sono davvero influenti?',
          options: [
            'Con $B$ prove, una griglia $3\\times 3$ testa solo 3 valori distinti per asse, mentre Random Search testa $B$ valori distinti su ogni dimensione.',
            'Perché Random Search valuta sempre direttamente sul Test Set.',
            'Perché Random Search garantisce il minimo globale analitico.',
            'Perché Grid Search non funziona con la K-Fold Cross-Validation.'
          ],
          correctIndex: 0,
          explanation: 'La griglia spreca valutazioni ripetendo gli stessi valori sugli iperparametri importanti; Random Search massimizza la copertura marginale!'
        }
      ]
    },

    // UNIT 7 — Neurone, Perceptron, Sigmoidi
    7: {
      formulas: [
        {
          id: 'u7_neuron_net',
          name: 'Input netto e uscita del neurone artificiale',
          examTag: 'Note Cap. 10',
          latex: '\\mathrm{net}_i(\\mathbf{x}) = \\sum_{j} w_{ij}\\, x_j = \\mathbf{w}_i^T\\mathbf{x}, \\qquad o_i(\\mathbf{x}) = f\\big(\\mathrm{net}_i(\\mathbf{x})\\big)',
          blindLatex: '\\mathrm{net}_i(\\mathbf{x}) = \\sum_{j} w_{ij}\\, x_j, \\qquad o_i = f(\\mathrm{net}_i)',
          confusables: [
            '\\mathrm{net}_i(\\mathbf{x}) = \\sum_{j} w_{ji}\\, x_j, \\qquad o_i = f(\\mathrm{net}_i)',
            '\\mathrm{net}_i(\\mathbf{x}) = \\prod_{j} w_{ij}\\, x_j, \\qquad o_i = f(\\mathrm{net}_i)',
            '\\mathrm{net}_i(\\mathbf{x}) = \\sum_{j} w_{ij}\\, f(x_j), \\qquad o_i = \\mathrm{net}_i'
          ],
          meaning: 'Combinazione lineare pesata degli ingressi (incluso bias $x_0=1$) seguita dall’attivazione $f$.',
          notationHint: 'Convenzione indici del corso: $w_{tu}$ va dalla sorgente $u$ alla destinazione $t$.',
          tokens: ['\\mathrm{net}_i', '=', '\\sum_j w_{ij} x_j', ',\\quad', 'o_i = f(\\mathrm{net}_i)'],
          distractors: ['\\sum_j w_{ji} x_j', 'f(x_j)'],
          cloze: {
            before: '\\mathrm{net}_i(\\mathbf{x}) = \\sum_j ',
            after: '\\, x_j \\quad (\\text{peso da } j \\text{ a } i)',
            answer: 'w_{ij}',
            options: ['w_{ij}', 'w_{ji}', 'w_{ii}', 'w_{jj}']
          },
          bug: {
            wrongLatex: '\\mathrm{net}_i(\\mathbf{x}) = \\sum_{j} w_{ji}\\, x_j \\quad (\\text{convenzione corso})',
            prompt: 'Quale convenzione degli indici è violata in questa formula?',
            options: ['w_{ji} è invertito: nel corso il primo indice è il DESTINATARIO (serve w_{ij})', 'x_j', '\\sum_j', 'Nulla'],
            correctIndex: 0,
            explanation: 'Ricorda sempre la regola del corso: $w_{\\text{dest},\\text{sorg}}$, quindi da input $j$ a neurone $i$ si scrive $w_{ij}$.'
          }
        },
        {
          id: 'u7_perc_bound',
          name: 'Limite agli errori (Teorema di Convergenza Perceptron)',
          examTag: 'T07 Q2',
          latex: 'q \\le \\frac{\\beta\\,\\|\\mathbf{w}^*\\|^2}{\\alpha^2}',
          blindLatex: 'q \\le \\frac{\\beta\\,\\|\\mathbf{w}^*\\|^2}{\\alpha^2}',
          confusables: [
            'q \\le \\frac{\\alpha^2}{\\beta\\,\\|\\mathbf{w}^*\\|^2}',
            'q \\ge \\frac{\\beta\\,\\|\\mathbf{w}^*\\|^2}{\\alpha^2}',
            'q \\le \\frac{\\beta\\,\\|\\mathbf{w}^*\\|}{\\alpha}'
          ],
          meaning: 'Numero massimo finito di aggiornamenti $q$ del Perceptron su dati linearmente separabili con margine $\\alpha$ e norma max $\\beta = \\max_i\\|\\mathbf{x}_i\\|^2$.',
          notationHint: 'Margine $\\alpha$ più grande $\\implies$ convergenza molto più rapida!',
          tokens: ['q', '\\le', '\\frac{\\beta\\,\\|\\mathbf{w}^*\\|^2}{', '\\alpha^2', '}'],
          distractors: ['\\ge', '\\frac{\\alpha^2}{\\beta}'],
          cloze: {
            before: 'q \\le \\frac{\\beta\\,\\|\\mathbf{w}^*\\|^2}{',
            after: '}',
            answer: '\\alpha^2',
            options: ['\\alpha^2', '\\alpha', '\\beta^2', '\\eta^2']
          },
          bug: {
            wrongLatex: 'q \\le \\frac{\\alpha^2}{\\beta\\,\\|\\mathbf{w}^*\\|^2}',
            prompt: 'Perché questa frazione per il limite agli errori $q$ è capovolta?',
            options: ['Con margine $\\alpha$ più grande gli errori devono DIMINUIRE: $\\alpha^2$ va al denominatore!', 'Manca $\\eta$', 'Serve $\\ge$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Dall’unione di $q\\beta \\ge \\|\\mathbf{w}(q)\\|^2 \\ge (q\\alpha)^2/\\|\\mathbf{w}^*\\|^2$ segue $q \\le \\beta\\|\\mathbf{w}^*\\|^2 / \\alpha^2$.'
          }
        }
      ],
      derivations: [
        {
          id: 'drv_perceptron_conv',
          examTag: 'T07 Q2',
          title: 'Dimostrazione: Teorema di Convergenza del Perceptron',
          steps: [
            'Ribalto i negativi ponendo $\\mathbf{x}\'_i = d_i\\mathbf{x}_i$: per separabilità esiste $\\mathbf{w}^*$ con $\\alpha = \\min_i {\\mathbf{w}^*}^T\\mathbf{x}\'_i > 0$ e $\\beta = \\max_i\\|\\mathbf{x}\'_i\\|^2$.',
            'Dopo $q$ errori da $\\mathbf{w}(0)=\\mathbf{0}$ con $\\eta=1$, vale $\\mathbf{w}(q) = \\sum_{j=1}^q \\mathbf{x}\'_{i_j}$, da cui ${\\mathbf{w}^*}^T\\mathbf{w}(q) \\ge q\\alpha$.',
            'Per Cauchy–Schwarz ottengo il limite inferiore quadratico: $\\|\\mathbf{w}(q)\\|^2 \\ge (q\\alpha)^2 / \\|\\mathbf{w}^*\\|^2$.',
            'Poiché sugli errori $\\mathbf{w}(q-1)^T\\mathbf{x}\'_{i_q} \\le 0$, ottengo il limite superiore lineare $\\|\\mathbf{w}(q)\\|^2 \\le q\\beta$, da cui $q \\le \\beta\\|\\mathbf{w}^*\\|^2/\\alpha^2$.'
          ],
          explanation: 'La norma cresce almeno come $q^2$ ma al massimo come $q$: quindi $q$ deve essere finito!'
        },
        {
          id: 'drv_delta_tanh',
          examTag: 'T02 Q1',
          title: 'Derivazione: Delta Rule per 1 unità tanh',
          steps: [
            'Parto dalla loss quadratica sul singolo esempio: $E_p = \\frac{1}{2}(d_p - o_p)^2$ con $o_p = \\tanh(\\mathrm{net}_p)$.',
            'Applico la regola della catena: $\\frac{\\partial E_p}{\\partial w_j} = \\frac{\\partial E_p}{\\partial o_p}\\cdot\\frac{\\partial o_p}{\\partial \\mathrm{net}_p}\\cdot\\frac{\\partial \\mathrm{net}_p}{\\partial w_j}$.',
            'Calcolo i tre fattori: $-(d_p - o_p)$, derivata di $\\tanh$ pari a $(1 - o_p^2)$, e $\\frac{\\partial \\mathrm{net}_p}{\\partial w_j} = x_{p,j}$.',
            'Aggiorno lungo il gradiente negativo: $\\Delta w_j = -\\eta\\frac{\\partial E_p}{\\partial w_j} = \\eta(d_p - o_p)(1 - o_p^2)x_{p,j}$.'
          ],
          explanation: 'Stessa identica struttura della sigmoide logistica, sostituendo $o_p(1-o_p)$ con $(1-o_p^2)$.'
        }
      ],
      plotIds: ['activations']
    },

    // UNIT 8 — MLP & Backprop
    8: {
      formulas: [
        {
          id: 'u8_softmax',
          name: 'Funzione Softmax (Uscita classificazione multiclasse)',
          examTag: 'Note Cap. 11',
          latex: 'o_k = \\frac{e^{\\mathrm{net}_k}}{\\sum_{j=1}^{C} e^{\\mathrm{net}_j}}',
          blindLatex: '\\frac{e^{\\mathrm{net}_k}}{\\sum_{j=1}^{C} e^{\\mathrm{net}_j}}',
          confusables: [
            '\\frac{1}{1 + e^{-\\mathrm{net}_k}}',
            '\\frac{e^{-\\mathrm{net}_k}}{\\sum_{j=1}^{C} e^{\\mathrm{net}_j}}',
            '\\frac{\\mathrm{net}_k}{\\sum_{j=1}^{C} \\mathrm{net}_j}'
          ],
          meaning: 'Trasforma un vettore di punteggi reali in una distribuzione di probabilità sulle $C$ classi (tutte $>0$ e somma $1$).',
          notationHint: 'Abbinata tipicamente alla Cross-Entropy loss in classificazione multiclasse.',
          tokens: ['o_k', '=', '\\frac{e^{\\mathrm{net}_k}}{', '\\sum_{j=1}^{C} e^{\\mathrm{net}_j}', '}'],
          distractors: ['1 + e^{-\\mathrm{net}_k}', '\\mathrm{net}_k'],
          cloze: {
            before: 'o_k = \\frac{e^{\\mathrm{net}_k}}{',
            after: '}',
            answer: '\\sum_{j=1}^{C} e^{\\mathrm{net}_j}',
            options: ['\\sum_{j=1}^{C} e^{\\mathrm{net}_j}', '1 + e^{-\\mathrm{net}_k}', 'C', '\\sum_{j=1}^C \\mathrm{net}_j']
          },
          bug: {
            wrongLatex: 'o_k = \\frac{\\mathrm{net}_k}{\\sum_{j=1}^{C} \\mathrm{net}_j}',
            prompt: 'Perché questa normalizzazione lineare non è una Softmax valida?',
            options: ['Mancano gli esponenziali $e^{\\mathrm{net}}$ (punteggi negativi rompono le probabilità!)', 'Manca $1/C$', 'Serve il quadrato', 'Nulla'],
            correctIndex: 0,
            explanation: 'Gli esponenziali garantiscono uscite strettamente positive che sommano esattamente a $1$.'
          }
        },
        {
          id: 'u8_cross_entropy',
          name: 'Binary Cross-Entropy Loss',
          examTag: 'Note Cap. 11',
          latex: 'E_{CE} = -\\sum_{p=1}^{l} \\Big[ d_p \\ln o_p + (1 - d_p) \\ln(1 - o_p) \\Big]',
          blindLatex: '-\\sum_{p=1}^{l} \\Big[ d_p \\ln o_p + (1 - d_p) \\ln(1 - o_p) \\Big]',
          confusables: [
            '+\\sum_{p=1}^{l} \\Big[ d_p \\ln o_p + (1 - d_p) \\ln(1 - o_p) \\Big]',
            '-\\sum_{p=1}^{l} \\Big[ o_p \\ln d_p + (1 - o_p) \\ln(1 - d_p) \\Big]',
            '\\frac{1}{2}\\sum_{p=1}^{l} (d_p - o_p)^2'
          ],
          meaning: 'Loss probabilistica per classificazione binaria con uscita sigmoide $o_p \\in (0,1)$: evita lo stallo del gradiente in saturazione.',
          notationHint: 'Derivata rispetto a $\\mathrm{net}_k$ con sigmoide: si semplifica in $(o_k - d_k)$, senza il fattore $o_k(1-o_k)$!',
          tokens: ['E_{CE}', '=', '-\\sum_{p=1}^l', '\\big[ d_p \\ln o_p', '+ (1-d_p)\\ln(1-o_p) \\big]'],
          distractors: ['+\\sum_{p=1}^l', '(d_p - o_p)^2'],
          cloze: {
            before: 'E_{CE} = -\\sum_{p=1}^{l} \\Big[ d_p \\ln o_p + ',
            after: '\\Big]',
            answer: '(1 - d_p) \\ln(1 - o_p)',
            options: ['(1 - d_p) \\ln(1 - o_p)', '(1 - o_p) \\ln(1 - d_p)', 'd_p \\ln(1 - o_p)', '(1 + d_p) \\ln o_p']
          },
          bug: {
            wrongLatex: 'E_{CE} = +\\sum_{p=1}^{l} [d_p \\ln o_p + (1 - d_p)\\ln(1 - o_p)]',
            prompt: 'Quale segno è sbagliato in questa Binary Cross-Entropy?',
            options: ['Segno $+$ davanti alla somma (poiché $\\ln o_p \\le 0$, serve il segno $-$ per avere loss $\\ge 0$!)', 'd_p \\ln o_p', '(1 - d_p)', 'Nulla'],
            correctIndex: 0,
            explanation: 'Con $o_p \\in (0,1)$ i logaritmi sono negativi: serve il segno MENO davanti affinché la loss sia positiva e da minimizzare!'
          }
        }
      ],
      derivations: [
        {
          id: 'drv_backprop',
          examTag: 'T04 Q1',
          title: 'Derivazione completa della Backpropagation (Chain Rule)',
          steps: [
            'Applico la chain rule su $w_{tu}$: $\\Delta_p w_{tu} = -\\frac{\\partial E_p}{\\partial w_{tu}} = \\big(-\\frac{\\partial E_p}{\\partial \\mathrm{net}_t}\\big)\\frac{\\partial \\mathrm{net}_t}{\\partial w_{tu}} = \\delta_t\\, o_u$.',
            'Espando il segnale di errore $\\delta_t$ attraverso l’attivazione $o_t = f_t(\\mathrm{net}_t)$: $\\delta_t = -\\frac{\\partial E_p}{\\partial o_t}\\, f\'_t(\\mathrm{net}_t)$.',
            'Caso uscita ($t=k$): da $E_p = \\frac{1}{2}\\sum(d_{k\'}-o_{k\'})^2$ ottengo $-\\frac{\\partial E_p}{\\partial o_k} = d_k - o_k$, quindi $\\delta_k = (d_k - o_k)f\'_k(\\mathrm{net}_k)$.',
            'Caso nascosta ($t=j$): sommo sui nodi a valle $k$: $-\\frac{\\partial E_p}{\\partial o_j} = \\sum_k \\delta_k w_{kj}$, quindi $\\delta_j = f\'_j(\\mathrm{net}_j)\\sum_k \\delta_k w_{kj}$.'
          ],
          explanation: 'Calcolando ogni $\\delta_t$ una sola volta dall’uscita all’ingresso, il costo scende a $O(\\#W)$!'
        }
      ]
    },

    // UNIT 9 — Addestramento pratico NN
    9: {
      formulas: [
        {
          id: 'u9_mom_wd',
          name: 'Aggiornamento combinato Momentum + Weight Decay',
          examTag: 'Note Cap. 12',
          latex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}} + \\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}} - 2\\lambda\\,\\mathbf{w}',
          blindLatex: '\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}} + \\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}} - 2\\lambda\\,\\mathbf{w}',
          confusables: [
            '\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}} + \\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}} + 2\\lambda\\,\\mathbf{w}',
            '\\mathbf{w} + \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}} - \\alpha\\,\\mathbf{w}_{\\mathrm{old}} - 2\\lambda\\,\\mathbf{w}',
            '\\mathbf{w} - \\eta\\,\\Delta \\mathbf{w}_{\\mathrm{data}} + \\alpha\\,\\Delta \\mathbf{w}_{\\mathrm{old}} - \\lambda\\,\\|\\mathbf{w}\\|_1'
          ],
          meaning: 'Unisce accelerazione/inerzia del Momentum ($+\\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$) e regolarizzazione $L_2$ ($-2\\lambda\\mathbf{w}$).',
          notationHint: 'Regola pratica usata molto spesso negli MLP classici (es. benchmark MONK del corso).',
          tokens: ['\\mathbf{w}_{\\mathrm{new}}', '=', '\\mathbf{w}', '+ \\eta\\Delta\\mathbf{w}_{\\mathrm{data}}', '+ \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}', '- 2\\lambda\\mathbf{w}'],
          distractors: ['+ 2\\lambda\\mathbf{w}', '+ \\alpha\\mathbf{w}'],
          cloze: {
            before: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\,\\Delta\\mathbf{w}_{\\mathrm{data}} + ',
            after: ' - 2\\lambda\\,\\mathbf{w}',
            answer: '\\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
            options: ['\\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}', '\\alpha\\,\\mathbf{w}_{\\mathrm{old}}', '-\\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}', '\\frac{1}{l}\\mathbf{w}']
          },
          bug: {
            wrongLatex: '\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\Delta\\mathbf{w}_{\\mathrm{data}} + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}} + 2\\lambda\\mathbf{w}',
            prompt: 'Trova il segno errato nella regola combinata Momentum + Weight Decay:',
            options: ['+ 2\\lambda\\mathbf{w} (il weight decay deve SOTTRARRE -2\\lambda\\mathbf{w}!)', '+ \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}', '+ \\eta\\Delta\\mathbf{w}_{\\mathrm{data}}', 'Nulla'],
            correctIndex: 0,
            explanation: 'Il weight decay spinge i pesi verso zero, quindi ha sempre segno negativo: $-2\\lambda\\mathbf{w}$.'
          }
        }
      ],
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 12',
          prompt: 'Nel training di un MLP, come si combinano correttamente Early Stopping e K-Fold Cross-Validation?',
          options: [
            'L’epoca di arresto $t^*$ viene scelta monitorando i fold di validazione (mai il Test Set), evitando di fissare a priori un numero fisso di epoche.',
            'Si sceglie $t^*$ dove l’errore sul Test Set è minimo.',
            'Si fissa sempre un numero rigido di 50 epoche uguali per ogni architettura.',
            'Early Stopping e K-Fold CV sono mutuamente esclusivi.'
          ],
          correctIndex: 0,
          explanation: 'Anche il numero di epoche (e il punto di arresto) è un iperparametro: va determinato tramite $VL$ / CV e mai sul Test Set!'
        }
      ],
      plotIds: ['early_stopping']
    },

    // UNIT 10 — SVM, Kernel, SVR
    10: {
      formulas: [
        {
          id: 'u10_margin_rho',
          name: 'Margine geometrico SVM (Iperpiani canonici)',
          examTag: 'Demo',
          latex: '\\rho = \\frac{2}{\\|\\mathbf{w}\\|}',
          blindLatex: '\\frac{2}{\\|\\mathbf{w}\\|}',
          confusables: [
            '\\frac{1}{\\|\\mathbf{w}\\|}',
            '\\frac{1}{2}\\|\\mathbf{w}\\|^2',
            '2\\|\\mathbf{w}\\|'
          ],
          meaning: 'Distanza totale tra i due iperpiani di margine $\\mathbf{w}^T\\mathbf{x}+b = +1$ e $-1$ (il doppio di $1/\\|\\mathbf{w}\\|$).',
          notationHint: 'Massimizzare $\\rho = 2/\\|\\mathbf{w}\\|$ equivale a minimizzare $\\frac{1}{2}\\mathbf{w}^T\\mathbf{w}$.',
          tokens: ['\\rho', '=', '\\frac{2}{', '\\|\\mathbf{w}\\|', '}'],
          distractors: ['\\|\\mathbf{w}\\|^2', '\\frac{1}{2}'],
          cloze: {
            before: '\\rho = \\frac{',
            after: '}{\\|\\mathbf{w}\\|}',
            answer: '2',
            options: ['2', '1', 'C', 'D']
          },
          bug: {
            wrongLatex: '\\rho = \\frac{1}{\\|\\mathbf{w}\\|} \\quad (\\text{margine totale tra } +1 \\text{ e } -1)',
            prompt: 'Cosa manca in questa formula per il margine totale $\\rho$ tra i due iperpiani $\\pm 1$?',
            options: ['Manca il fattore 2: $1/\\|\\mathbf{w}\\|$ è solo metà margine, il margine totale è $2/\\|\\mathbf{w}\\|$', 'Serve $\\|\\mathbf{w}\\|^2$', 'Serve $b$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Ogni Support Vector dista $1/\\|\\mathbf{w}\\|$ dall’iperpiano separatore; tra i due lati il margine totale è $\\rho = 2/\\|\\mathbf{w}\\|$.'
          }
        },
        {
          id: 'u10_hinge_loss',
          name: 'Hinge Loss (Forma equivalente Soft-Margin SVM)',
          examTag: 'Note Cap. 13',
          latex: 'L_{\\mathrm{hinge}}(d_i, g(\\mathbf{x}_i)) = \\max\\big(0,\\; 1 - d_i g(\\mathbf{x}_i)\\big)',
          blindLatex: '\\max\\big(0,\\; 1 - d_i g(\\mathbf{x}_i)\\big)',
          confusables: [
            '\\max\\big(0,\\; |d_i - g(\\mathbf{x}_i)| - \\varepsilon\\big)',
            '\\max\\big(0,\\; d_i g(\\mathbf{x}_i) - 1\\big)',
            '\\big(1 - d_i g(\\mathbf{x}_i)\\big)^2'
          ],
          meaning: 'Loss convessa a cerniera: vale $0$ per punti corretti oltre il margine ($d_i g \\ge 1$) e cresce linearmente dentro/oltre il confine.',
          notationHint: 'Permette di scrivere la Soft-Margin SVM come $\\min \\frac{1}{2}\\|\\mathbf{w}\\|^2 + C\\sum \\max(0, 1 - d_i g(\\mathbf{x}_i))$.',
          tokens: ['L', '=', '\\max\\big(', '0,', '1 - d_i g(\\mathbf{x}_i)', '\\big)'],
          distractors: ['d_i g(\\mathbf{x}_i) - 1', '|d_i - g(\\mathbf{x}_i)| - \\varepsilon'],
          cloze: {
            before: 'L_{\\mathrm{hinge}} = \\max\\big(0,\\; ',
            after: '\\big)',
            answer: '1 - d_i g(\\mathbf{x}_i)',
            options: ['1 - d_i g(\\mathbf{x}_i)', 'd_i g(\\mathbf{x}_i) - 1', '|d_i - g(\\mathbf{x}_i)| - \\varepsilon', '1 + d_i g(\\mathbf{x}_i)']
          },
          bug: {
            wrongLatex: 'L_{\\mathrm{hinge}} = \\max\\big(0,\\; d_i g(\\mathbf{x}_i) - 1\\big)',
            prompt: 'Cosa è invertito dentro questa Hinge Loss?',
            options: ['d_i g(\\mathbf{x}_i) - 1 penalizza i punti corretti! Serve 1 - d_i g(\\mathbf{x}_i)', '\\max', '0', 'Nulla'],
            correctIndex: 0,
            explanation: 'Se $d_i g(\\mathbf{x}_i) \\ge 1$ (corretto oltre margine) $1 - d_i g \\le 0$, quindi $\\max(0, 1 - d_i g) = 0$!'
          }
        },
        {
          id: 'u10_kernel_poly',
          name: 'Kernel Polinomiale',
          examTag: 'T08 Q3',
          latex: 'k(\\mathbf{x}, \\mathbf{x}\') = (\\mathbf{x}^T \\mathbf{x}\' + c)^p',
          blindLatex: '(\\mathbf{x}^T \\mathbf{x}\' + c)^p',
          confusables: [
            '(\\mathbf{x} - \\mathbf{x}\')^p + c',
            '\\exp\\!\\left(-\\frac{\\|\\mathbf{x} - \\mathbf{x}\'\\|^2}{2\\sigma^2}\\right)',
            '\\tanh(\\kappa\\,\\mathbf{x}^T\\mathbf{x}\' + c)'
          ],
          meaning: 'Calcola il prodotto scalare nello spazio di tutti i monomi fino al grado $p$ (con $c \\ge 0$) direttamente in spazio input.',
          notationHint: 'Per $c=0, p=2$ in $\\mathbb{R}^2$ corrisponde a $\\Phi(x_1,x_2)=(x_1^2, \\sqrt{2}x_1 x_2, x_2^2)$.',
          tokens: ['k(\\mathbf{x}, \\mathbf{x}\')', '=', '(', '\\mathbf{x}^T \\mathbf{x}\'', '+ c', ')^p'],
          distractors: ['\\|\\mathbf{x}-\\mathbf{x}\'\\|^2', '- c'],
          cloze: {
            before: 'k(\\mathbf{x}, \\mathbf{x}\') = (',
            after: ' + c)^p',
            answer: '\\mathbf{x}^T \\mathbf{x}\'',
            options: ['\\mathbf{x}^T \\mathbf{x}\'', '\\|\\mathbf{x} - \\mathbf{x}\'\\|^2', '\\mathbf{x} + \\mathbf{x}\'', '\\mathbf{x} \\mathbf{x}\'^T']
          },
          bug: {
            wrongLatex: 'k(\\mathbf{x}, \\mathbf{x}\') = (\\|\\mathbf{x} - \\mathbf{x}\'\\|^2 + c)^p',
            prompt: 'Quale operazione interna è sbagliata in questo Kernel Polinomiale?',
            options: ['\\|\\mathbf{x} - \\mathbf{x}\'\\|^2 (il kernel polinomiale usa il prodotto scalare \\mathbf{x}^T\\mathbf{x}\'!)', '+ c', '^p', 'Nulla'],
            correctIndex: 0,
            explanation: 'La distanza $\\|\\mathbf{x}-\\mathbf{x}\'\\|^2$ compare nel kernel RBF; il kernel polinomiale usa il prodotto scalare $(\\mathbf{x}^T\\mathbf{x}\' + c)^p$.'
          }
        }
      ],
      derivations: [
        {
          id: 'drv_svm_dual',
          examTag: 'T02 Q3',
          title: 'Derivazione: dal Primale al Duale SVM Hard-Margin',
          steps: [
            'Costruisco la Lagrangiana con moltiplicatori $\\alpha_i \\ge 0$: $J(\\mathbf{w},b,\\boldsymbol{\\alpha}) = \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} - \\sum_{i=1}^N \\alpha_i[d_i(\\mathbf{w}^T\\mathbf{x}_i+b)-1]$.',
            'Annullo la derivata rispetto a $\\mathbf{w}$: $\\frac{\\partial J}{\\partial \\mathbf{w}} = \\mathbf{0} \\implies \\mathbf{w} = \\sum_{i=1}^N \\alpha_i d_i \\mathbf{x}_i$.',
            'Annullo la derivata rispetto al bias $b$: $\\frac{\\partial J}{\\partial b} = 0 \\implies \\sum_{i=1}^N \\alpha_i d_i = 0$.',
            'Sostituisco $\\mathbf{w}$ e il vincolo in $J$ ottenendo $\\max Q(\\boldsymbol{\\alpha}) = \\sum \\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j \\mathbf{x}_i^T\\mathbf{x}_j$.'
          ],
          explanation: 'Eliminando $(\\mathbf{w}, b)$, i dati compaiono SOLO nei prodotti scalari $\\mathbf{x}_i^T\\mathbf{x}_j$, aprendo la porta al Kernel Trick!'
        }
      ],
      plotIds: ['svr_eps']
    },

    // UNIT 11 — CNN, Deep, Randomizzate
    11: {
      formulas: [
        {
          id: 'u11_conv_size',
          name: 'Dimensione spaziale in uscita di una Convoluzione',
          examTag: 'T11 Q2',
          latex: 'H_{\\mathrm{out}} = \\left\\lfloor \\frac{H + 2p - k}{s} \\right\\rfloor + 1',
          blindLatex: '\\left\\lfloor \\frac{H + 2p - k}{s} \\right\\rfloor + 1',
          confusables: [
            '\\left\\lfloor \\frac{H - 2p + k}{s} \\right\\rfloor + 1',
            '\\left\\lfloor \\frac{H + p - k}{s} \\right\\rfloor',
            '\\left\\lfloor \\frac{H + 2p - k}{k} \\right\\rfloor + 1'
          ],
          meaning: 'Calcola la lunghezza della feature map dato ingresso $H$, filtro $k$, padding $p$ e stride $s$.',
          notationHint: 'Con $p=0, s=1$: $H_{\\mathrm{out}} = H - k + 1$.',
          tokens: ['H_{\\mathrm{out}}', '=', '\\lfloor \\frac{H + 2p - k}{s} \\rfloor', '+', '1'],
          distractors: ['- 2p', '/ k'],
          cloze: {
            before: 'H_{\\mathrm{out}} = \\left\\lfloor \\frac{H + ',
            after: ' - k}{s} \\right\\rfloor + 1',
            answer: '2p',
            options: ['2p', 'p', '2s', 'k']
          },
          bug: {
            wrongLatex: 'H_{\\mathrm{out}} = \\left\\lfloor \\frac{H + p - k}{s} \\right\\rfloor + 1',
            prompt: 'Quale fattore manca nel numeratore della formula della dimensione convoluzionale?',
            options: ['p (il padding si aggiunge su ENTRAMBI i bordi: serve 2p!)', '- k', '/ s', '+ 1'],
            correctIndex: 0,
            explanation: 'Il padding $p$ viene aggiunto sia a sinistra sia a destra (o sopra e sotto), quindi allarga l’ingresso di $2p$!'
          }
        },
        {
          id: 'u11_batchnorm',
          name: 'Batch Normalization (Normalizzazione + Rescaling)',
          examTag: 'T04 Q3',
          latex: '\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sqrt{\\sigma_B^2 + \\varepsilon}}, \\qquad y_i = \\gamma\\,\\hat{x}_i + \\beta',
          blindLatex: '\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sqrt{\\sigma_B^2 + \\varepsilon}}, \\qquad y_i = \\gamma\\,\\hat{x}_i + \\beta',
          confusables: [
            '\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sigma_B^2 + \\varepsilon}, \\qquad y_i = \\gamma\\,\\hat{x}_i + \\beta',
            '\\hat{x}_i = \\frac{x_i + \\mu_B}{\\sqrt{\\sigma_B^2 + \\varepsilon}}, \\qquad y_i = \\hat{x}_i',
            'y_i = \\mathbf{h}_{l-1} + \\mathcal{F}(\\mathbf{h}_{l-1})'
          ],
          meaning: 'Normalizza le pre-attivazioni di ciascun mini-batch e applica scala $\\gamma$ e shift $\\beta$ apprendibili per prevenire saturazione e vanishing.',
          notationHint: 'Stabilizza la scala dei gradienti e permette learning rate più alti.',
          tokens: ['\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sqrt{\\sigma_B^2 + \\varepsilon}}', ',\\quad', 'y_i =', '\\gamma\\hat{x}_i + \\beta'],
          distractors: ['\\sigma_B^2', '\\max(0, x_i)'],
          cloze: {
            before: '\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sqrt{\\sigma_B^2 + \\varepsilon}}, \\qquad y_i = ',
            after: '',
            answer: '\\gamma\\hat{x}_i + \\beta',
            options: ['\\gamma\\hat{x}_i + \\beta', '\\hat{x}_i^2', '\\lambda\\hat{x}_i', '\\max(0, \\hat{x}_i)']
          },
          bug: {
            wrongLatex: '\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sigma_B^2 + \\varepsilon}',
            prompt: 'Quale operazione manca al denominatore della Batch Normalization?',
            options: ['Manca la radice quadrata $\\sqrt{\\sigma_B^2 + \\varepsilon}$ (serve la deviazione standard!)', 'Manca $+ \\mu_B$', 'Manca $2$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Per normalizzare a varianza unitaria si divide per la deviazione standard $\\sqrt{\\sigma_B^2 + \\varepsilon}$.'
          }
        }
      ],
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 15',
          prompt: 'Come regolarizza il Dropout una rete neurale profonda?',
          options: [
            'Spegne casualmente unità con probabilità $p$ durante ogni passo di training (impedendo co-adattamenti e simulando un ensemble implicito di sottoreti), riscalando i pesi a inferenza.',
            'Elimina definitivamente i neuroni con peso negativo dopo la prima epoca.',
            'Aggiunge una penalità $L_1$ direttamente sull’errore di test.',
            'Sostituisce la ReLU con la sigmoide logistica.'
          ],
          correctIndex: 0,
          explanation: 'Il Dropout forza rappresentazioni ridondanti e distribuite, riducendo drasticamente l’overfitting negli strati densi.'
        }
      ],
      plotIds: ['activations']
    },

    // UNIT 12 — Non supervisionato
    12: {
      formulas: [
        {
          id: 'u12_kmeans_batch',
          name: 'Aggiornamento K-Means Batch (Algoritmo di Lloyd)',
          examTag: 'T05 Q2',
          latex: '\\mathbf{w}_k = \\frac{1}{|\\mathrm{cluster}_k|} \\sum_{\\mathbf{x}_i \\in \\mathrm{cluster}_k} \\mathbf{x}_i',
          blindLatex: '\\frac{1}{|C_k|} \\sum_{\\mathbf{x}_i \\in C_k} \\mathbf{x}_i',
          confusables: [
            '\\frac{1}{l} \\sum_{\\mathbf{x}_i \\in C_k} \\mathbf{x}_i',
            '\\mathbf{w}_{i^*} + \\eta\\,(\\mathbf{x}_i - \\mathbf{w}_{i^*})',
            '\\arg\\min_{k} \\|\\mathbf{x}_i - \\mathbf{w}_k\\|^2'
          ],
          meaning: 'Ricalcola ogni centroide come baricentro (media aritmetica) dei pattern assegnati al cluster $C_k$.',
          notationHint: 'Si ottiene annullando il gradiente dell’errore di distorsione rispetto a $\\mathbf{w}_k$.',
          tokens: ['\\mathbf{w}_k', '=', '\\frac{1}{|C_k|}', '\\sum_{\\mathbf{x}_i \\in C_k}', '\\mathbf{x}_i'],
          distractors: ['\\frac{1}{l}', '\\eta(\\mathbf{x}_i - \\mathbf{w}_k)'],
          cloze: {
            before: '\\mathbf{w}_k = ',
            after: '\\sum_{\\mathbf{x}_i \\in C_k} \\mathbf{x}_i',
            answer: '\\frac{1}{|C_k|}',
            options: ['\\frac{1}{|C_k|}', '\\frac{1}{l}', '\\frac{1}{K}', '\\eta']
          },
          bug: {
            wrongLatex: '\\mathbf{w}_k = \\frac{1}{l} \\sum_{\\mathbf{x}_i \\in C_k} \\mathbf{x}_i',
            prompt: 'Quale denominatore rende errato il ricalcolo del centroide nel K-Means batch?',
            options: ['\\frac{1}{l} (devi dividere per la taglia del cluster |C_k|, non per tutti gli l dati!)', '\\sum_{\\mathbf{x}_i \\in C_k}', '\\mathbf{x}_i', 'Nulla'],
            correctIndex: 0,
            explanation: 'Ogni centroide è la media dei soli punti appartenenti a quel cluster: si divide per $|C_k|$.'
          }
        },
        {
          id: 'u12_som_bmu',
          name: 'Fase Competitiva (Best Matching Unit — BMU)',
          examTag: 'T03 Q3',
          latex: 'i^*(\\mathbf{x}) = \\arg\\min_{i} \\|\\mathbf{x} - \\mathbf{w}_i\\|',
          blindLatex: '\\arg\\min_{i} \\|\\mathbf{x} - \\mathbf{w}_i\\|',
          confusables: [
            '\\arg\\max_{i} \\|\\mathbf{x} - \\mathbf{w}_i\\|',
            '\\arg\\min_{i} \\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|',
            '\\min_{i} \\|\\mathbf{x} - \\mathbf{w}_i\\|'
          ],
          meaning: 'Individua l’indice del neurone vincitore il cui vettore prototipo $\\mathbf{w}_i$ è più vicino all’input $\\mathbf{x}$.',
          notationHint: 'Restituisce l’INDICE $i^*$ ($\\arg\\min$), non il valore minimo della distanza ($\\min$).',
          tokens: ['i^*(\\mathbf{x})', '=', '\\arg\\min_i', '\\|\\mathbf{x} - \\mathbf{w}_i\\|'],
          distractors: ['\\arg\\max_i', '\\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|'],
          cloze: {
            before: 'i^*(\\mathbf{x}) = ',
            after: '\\|\\mathbf{x} - \\mathbf{w}_i\\|',
            answer: '\\arg\\min_i',
            options: ['\\arg\\min_i', '\\arg\\max_i', '\\min_i', '\\sum_i']
          },
          bug: {
            wrongLatex: 'i^*(\\mathbf{x}) = \\arg\\min_i \\|\\mathbf{r}_i - \\mathbf{r}_{i^*}\\|',
            prompt: 'Quale spazio viene confuso in questa fase competitiva della SOM?',
            options: ['Usa le coordinate griglia $\\mathbf{r}_i$: la BMU si cerca nello spazio di INPUT $\\|\\mathbf{x}-\\mathbf{w}_i\\|$!', '\\arg\\min_i', 'i^*(\\mathbf{x})', 'Nulla'],
            correctIndex: 0,
            explanation: 'Fase competitiva = distanza in spazio INPUT ($\\|\\mathbf{x}-\\mathbf{w}_i\\|$); fase cooperativa ($h_{i,i^*}$) = distanza sulla GRIGLIA ($\\|\\mathbf{r}_i-\\mathbf{r}_{i^*}\\|$)!'
          }
        }
      ]
    },

    // UNIT 13 — RNN, Transformer & Grafi
    13: {
      formulas: [
        {
          id: 'u13_gcn_matrix',
          name: 'Strato GCN in forma matriciale',
          examTag: 'T11 Q4',
          latex: 'H^{(l)} = \\mathrm{ReLU}\\big(\\hat{A}\\, H^{(l-1)}\\, W^{(l)}\\big)',
          blindLatex: '\\mathrm{ReLU}\\big(\\hat{A}\\, H^{(l-1)}\\, W^{(l)}\\big)',
          confusables: [
            '\\mathrm{ReLU}\\big(\\hat{A}\\, H^{(l+1)}\\, W^{(l)}\\big)',
            '\\mathrm{ReLU}\\big(H^{(l-1)}\\, W^{(l)}\\big)',
            '\\mathrm{ReLU}\\big(\\hat{A}\\, W^{(l)}\\big)'
          ],
          meaning: 'Propagazione simultanea su tutti i nodi del grafo tramite matrice di adiacenza normalizzata con auto-archi $\\hat{A}$.',
          notationHint: 'Gli auto-archi in $\\hat{A}$ servono a includere anche lo stato precedente del nodo stesso!',
          tokens: ['H^{(l)}', '=', '\\mathrm{ReLU}\\big(', '\\hat{A}', 'H^{(l-1)}', 'W^{(l)}\\big)'],
          distractors: ['H^{(l+1)}', 'A^T'],
          cloze: {
            before: 'H^{(l)} = \\mathrm{ReLU}\\big(',
            after: '\\, H^{(l-1)}\\, W^{(l)}\\big)',
            answer: '\\hat{A}',
            options: ['\\hat{A}', 'I', 'W_{\\mathrm{out}}', 'X^T X']
          },
          bug: {
            wrongLatex: 'H^{(l)} = \\mathrm{ReLU}\\big(H^{(l-1)}\\, W^{(l)}\\big) \\quad (\\text{strato GCN})',
            prompt: 'Cosa manca affinché questo strato sia una Graph Convolutional Network e non un MLP per nodo?',
            options: ['Manca la matrice di adiacenza normalizzata $\\hat{A}$ che aggrega i vicini!', 'Manca ReLU', 'Manca $W^{(l)}$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Senza $\\hat{A}$ non c’è alcun scambio di messaggi tra nodi adiacenti!'
          }
        },
        {
          id: 'u13_attention',
          name: 'Scaled Dot-Product Attention (Transformer)',
          examTag: 'Note Cap. 18',
          latex: '\\mathrm{Attention}(Q, K, V) = \\mathrm{softmax}\\!\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V',
          blindLatex: '\\mathrm{softmax}\\!\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V',
          confusables: [
            '\\mathrm{softmax}\\!\\left(\\frac{Q K^T}{d_k}\\right) Q',
            '\\mathrm{softmax}\\!\\left(Q V^T\\right) K',
            '\\mathrm{sigmoid}\\!\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V'
          ],
          meaning: 'Collega direttamente posizioni arbitrarie nella sequenza senza ricorrenza sequenziale, superando il collo di bottiglia BPTT sulle dipendenze lunghe.',
          notationHint: 'Dividere per $\\sqrt{d_k}$ impedisce ai prodotti scalari di crescere troppo saturando la softmax.',
          tokens: ['\\mathrm{softmax}\\Big(', '\\frac{Q K^T}{\\sqrt{d_k}}', '\\Big)', 'V'],
          distractors: ['Q V^T', 'd_k'],
          cloze: {
            before: '\\mathrm{softmax}\\!\\left(\\frac{Q K^T}{',
            after: '}\\right) V',
            answer: '\\sqrt{d_k}',
            options: ['\\sqrt{d_k}', 'd_k^2', 'N', '\\sigma']
          },
          bug: {
            wrongLatex: '\\mathrm{softmax}\\!\\left(\\frac{Q V^T}{\\sqrt{d_k}}\\right) K',
            prompt: 'Quali matrici sono scambiate in questa formula di Attention?',
            options: ['Query $Q$ si confronta con le Key $K^T$ e poi pesa i Value $V$ (non $Q V^T$ su $K$!)', '\\sqrt{d_k}', '\\mathrm{softmax}', 'Nulla'],
            correctIndex: 0,
            explanation: 'I pesi di attenzione nascono dalla similarità Query–Key ($Q K^T$) e vengono applicati ai Value ($V$).'
          }
        }
      ],
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 18',
          prompt: 'Perché una rete feedforward a finestra fissa (IDNN / Time-Delay NN) non può sostituire una Simple RNN in generale?',
          options: [
            'Ha memoria finita limitata all’ampiezza fissa della finestra temporale: non può contare eventi o gestire dipendenze di lunghezza arbitraria come lo stato ricorrente $\\mathbf{x}(t)$.',
            'Non può usare funzioni di attivazione non lineari.',
            'Non può essere addestrata con backpropagation.',
            'Richiede che la sequenza sia un grafo non orientato.'
          ],
          correctIndex: 0,
          explanation: 'Una IDNN guarda solo gli ultimi $k$ passi fissi; la Simple RNN usa lo stato ricorrente $\\mathbf{x}(t)$ come memoria adattiva di lunghezza arbitraria.'
        }
      ]
    }
  };

  // Merge enrichments into window.DUO_UNITS
  (window.DUO_UNITS || []).forEach(u => {
    const extra = ENRICHMENTS[u.id];
    if (!extra) return;
    if (extra.formulas) u.formulas = (u.formulas || []).concat(extra.formulas);
    if (extra.traps) u.traps = (u.traps || []).concat(extra.traps);
    if (extra.derivations) u.derivations = extra.derivations;
    if (extra.plotIds) u.plotIds = extra.plotIds;
  });
})();
