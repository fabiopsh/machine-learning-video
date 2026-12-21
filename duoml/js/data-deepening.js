// DuoML — Verified Deepening formulas, conceptual traps & derivations
// 100% grounded verbatim in note_migliorate/capitoli/*.tex and note_esame/capitoli/*.tex (zero external/invented content).
(function () {
  const ENRICHMENTS = {
    // UNIT 1 — Fondamenti, Bias induttivo, Loss e Metriche (note_esame 01 + note_migliorate 02, 03, 09)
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
          meaning: 'Frazione totale di esempi classificati correttamente sull’insieme di valutazione.',
          notationHint: 'Può ingannare su dataset sbilanciati o con costi asimmetrici tra FP e FN.',
          tokens: ['(TP + TN)', '\\div', '(', 'TP + TN', '+', 'FP + FN', ')'],
          distractors: ['TP + FP', 'FP + FN'],
          cloze: {
            before: '\\frac{',
            after: '}{TP + TN + FP + FN}',
            answer: 'TP + TN',
            options: ['TP + TN', 'FP + FN', 'TP + FP', 'TP']
          },
          bug: {
            wrongLatex: '\\frac{FP + FN}{TP + TN + FP + FN}',
            prompt: 'Questa frazione viene presentata come Accuracy, ma calcola l’errore. Qual è il numeratore sbagliato?',
            options: ['FP + FN (questo è l’errore! Serve TP + TN)', 'TP + TN + FP + FN', '\\text{Serve solo } TP', 'Nulla'],
            correctIndex: 0,
            explanation: '$(FP+FN)/Tot$ è il tasso d’errore; l’Accuracy somma i casi corretti $TP + TN$.'
          }
        },
        {
          id: 'u1_specificity',
          name: 'Specificità (True Negative Rate)',
          examTag: 'T08 Q1',
          latex: '\\mathrm{Specificit\\grave{a}\\;(TNR)} = \\frac{TN}{FP + TN} = 1 - \\mathrm{FPR}',
          blindLatex: '\\frac{TN}{FP + TN}',
          confusables: [
            '\\frac{FP}{FP + TN}',
            '\\frac{TP}{TP + FN}',
            '\\frac{TN}{FN + TN}'
          ],
          meaning: 'Frazione di negativi reali correttamente riconosciuti dal classificatore.',
          notationHint: 'Complementare al False Positive Rate: $\\mathrm{FPR} = 1 - \\mathrm{Specificit\\grave{a}}$.',
          tokens: ['TN', '\\div', '(', 'FP', '+', 'TN', ')'],
          distractors: ['FN', 'TP'],
          cloze: {
            before: '\\frac{TN}{',
            after: '}',
            answer: 'FP + TN',
            options: ['FP + TN', 'FN + TN', 'TP + FP', 'TP + FN']
          },
          bug: {
            wrongLatex: '\\frac{TN}{FN + TN}',
            prompt: 'Individua il denominatore errato in questa formula della Specificità (TNR):',
            options: ['FN + TN (i negativi reali sono FP + TN!)', 'TN', '\\text{Serve } FP \\text{ al numeratore}', 'Nulla'],
            correctIndex: 0,
            explanation: 'I negativi reali nella matrice di confusione sono $FP + TN$: quindi $\\mathrm{Specificit\\grave{a}} = \\frac{TN}{FP+TN}$.'
          }
        },
        {
          id: 'u1_rms',
          name: 'Root-Mean-Square Error (E_RMS)',
          examTag: 'T04 Q2',
          latex: 'E_{\\mathrm{RMS}} = \\sqrt{\\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)\\big)^2}',
          blindLatex: '\\sqrt{\\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)\\big)^2}',
          confusables: [
            '\\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)\\big)^2',
            '\\frac{1}{l}\\sum_{p=1}^{l}\\big|d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)\\big|',
            '\\sqrt{\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)\\big)^2}'
          ],
          meaning: 'Radice quadrata dell’MSE: ha la stessa unità di misura del target e permette di confrontare dataset di taglia $l$ diversa.',
          notationHint: 'Usata negli appunti nel caso di studio del fitting polinomiale su $l$ punti.',
          tokens: ['E_{\\mathrm{RMS}}', '=', '\\big(', '\\frac{1}{l}\\sum_{p=1}^{l}', '(d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p))^2', '\\big)^{1/2}'],
          distractors: ['|d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)|', '\\frac{1}{2}'],
          cloze: {
            before: 'E_{\\mathrm{RMS}} = \\sqrt{',
            after: '\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)\\big)^2}',
            answer: '\\frac{1}{l}',
            options: ['\\frac{1}{l}', '\\frac{1}{2}', '\\frac{1}{n}', 'l']
          },
          bug: {
            wrongLatex: 'E_{\\mathrm{RMS}} = \\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - h_{\\mathbf{w}^*}(\\mathbf{x}_p)\\big)^2',
            prompt: 'Cosa manca affinché questa sia $E_{\\mathrm{RMS}}$ e non MSE?',
            options: ['Manca la radice quadrata $\\sqrt{\\cdot}$ sull’intera media!', 'Manca il valore assoluto', 'Manca $\\lambda$', 'Nulla'],
            correctIndex: 0,
            explanation: '$E_{\\mathrm{RMS}}$ (Root-Mean-Square) è la radice quadrata dell’MSE: $\\sqrt{\\mathrm{MSE}}$.'
          }
        },
        {
          id: 'u1_mae',
          name: 'Errore Assoluto Medio (MAE)',
          examTag: 'Note Cap. 9',
          latex: '\\mathrm{MAE} = \\frac{1}{l}\\sum_{p=1}^{l}\\big|d_p - o_p\\big|',
          blindLatex: '\\frac{1}{l}\\sum_{p=1}^{l}\\big|d_p - o_p\\big|',
          confusables: [
            '\\frac{1}{l}\\sum_{p=1}^{l}\\big(d_p - o_p\\big)^2',
            '\\max_{p=1,\\dots,l}\\big|d_p - o_p\\big|',
            '\\frac{1}{l}\\sum_{p=1}^{l}(d_p - o_p)'
          ],
          meaning: 'Media dei valori assoluti degli errori $e_p = d_p - o_p$ in regressione.',
          notationHint: 'Negli appunti (Cap. 9) affiancata a MSE, RMS ed errore assoluto massimo $\\max_i |e_i|$.',
          tokens: ['\\frac{1}{l}', '\\sum_{p=1}^{l}', '|d_p - o_p|'],
          distractors: ['(d_p - o_p)^2', '\\max_p'],
          cloze: {
            before: '\\mathrm{MAE} = \\frac{1}{l}\\sum_{p=1}^{l} ',
            after: '',
            answer: '|d_p - o_p|',
            options: ['|d_p - o_p|', '(d_p - o_p)^2', 'd_p - o_p', '\\max |d_p - o_p|']
          },
          bug: {
            wrongLatex: '\\mathrm{MAE} = \\max_{p=1,\\dots,l} |d_p - o_p|',
            prompt: 'Questa formula viene presentata come MAE (Errore Assoluto Medio): cosa calcola invece?',
            options: ['L’errore assoluto MASSIMO: per il MAE serve la media $\\frac{1}{l}\\sum_p |d_p - o_p|$!', 'L’MSE', 'L’Accuracy', 'Nulla'],
            correctIndex: 0,
            explanation: 'MAE = $\\mathrm{mean}_p[|e_p|] = \\frac{1}{l}\\sum_p |d_p - o_p|$; $\\max_p |e_p|$ è l’errore assoluto massimo.'
          }
        },
        {
          id: 'u1_conjunctive',
          name: 'Spazio delle ipotesi: Regole congiuntive',
          examTag: 'Note Cap. 3',
          latex: '|H| = 3^n + 1 \\ll 2^{2^n}',
          blindLatex: '3^n + 1 \\ll 2^{2^n}',
          confusables: [
            '2^n + 1 \\ll 2^{2^n}',
            '3^{2^n} \\ll 2^{2^n}',
            'n^3 + 1 \\ll 2^{2^n}'
          ],
          meaning: 'Esempio di language bias su $n$ attributi binari (Cap. 3): da $2^{2^n}$ funzioni booleane a $3^n + 1$ regole congiuntive distinte.',
          notationHint: 'Ogni variabile ha 3 scelte (positiva, negata o indifferente) più l’ipotesi vuota.',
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
            prompt: 'Perché su $n$ variabili binarie le regole congiuntive semanticamente distinte non sono $2^n+1$?',
            options: ['Ogni variabile ha 3 stati (positiva, negata, indifferente): serve $3^n + 1$', 'Serve $n!$', 'Serve $2^{2^n}$', 'Nulla'],
            correctIndex: 0,
            explanation: 'Tre scelte per ciascuna delle $n$ variabili più la regola sempre falsa: $3^n + 1$ (molto minore di $2^{2^n}$).'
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

    // UNIT 2 — Modelli lineari & Regolarizzazione (note_migliorate 04, 05)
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
          explanation: 'Questo dimostra formalmente il beneficio numerico della Ridge Regression contro collinearità e $l \\lt n+1$.'
        }
      ],
      plotIds: ['l1_l2']
    },

    // UNIT 3 — K-NN (note_migliorate 06)
    3: {
      formulas: [
        {
          id: 'u3_bayes_opt',
          name: 'Classificatore Ottimo di Bayes',
          examTag: 'Note Cap. 6',
          latex: 'h(\\mathbf{x}) = \\arg\\max_{v} P(v \\mid \\mathbf{x})',
          blindLatex: '\\arg\\max_{v} P(v \\mid \\mathbf{x})',
          confusables: [
            '\\arg\\min_{v} P(v \\mid \\mathbf{x})',
            '\\arg\\max_{v} P(\\mathbf{x} \\mid v)',
            '\\arg\\max_{v} P(v)'
          ],
          meaning: 'Nota $P(\\mathbf{x}, d)$, assegna la classe più probabile dato $\\mathbf{x}$: raggiunge il minimo errore teorico possibile (Bayes rate).',
          notationHint: 'Il K-NN approssima $P(v \\mid \\mathbf{x})$ con le proporzioni di classe in un intorno locale di $\\mathbf{x}$.',
          tokens: ['h(\\mathbf{x})', '=', '\\arg\\max_v', 'P(v \\mid \\mathbf{x})'],
          distractors: ['\\arg\\min_v', 'P(\\mathbf{x} \\mid v)'],
          cloze: {
            before: 'h(\\mathbf{x}) = \\arg\\max_v ',
            after: '',
            answer: 'P(v \\mid \\mathbf{x})',
            options: ['P(v \\mid \\mathbf{x})', 'P(\\mathbf{x} \\mid v)', 'P(v)', '1 - P(v \\mid \\mathbf{x})']
          },
          bug: {
            wrongLatex: 'h(\\mathbf{x}) = \\arg\\max_v P(\\mathbf{x} \\mid v)',
            prompt: 'Quale probabilità è sbagliata nella definizione del classificatore ottimo di Bayes?',
            options: ['P(\\mathbf{x} \\mid v) (serve la probabilità condizionata della classe dato l’input: P(v \\mid \\mathbf{x})!)', '\\arg\\max_v', 'h(\\mathbf{x})', 'Nulla'],
            correctIndex: 0,
            explanation: 'La scelta ottima di Bayes massimizza la probabilità a posteriori della classe $v$ dato $\\mathbf{x}$: $P(v \\mid \\mathbf{x})$.'
          }
        }
      ],
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 6',
          prompt: 'Nel K-NN, quale effetto ha riscalare una variabile di input (es. a media zero e varianza unitaria)?',
          options: [
            'Equivale a cambiare la metrica di distanza e può cambiare del tutto quale esempio risulta il vicino più prossimo.',
            'Non cambia mai le predizioni del K-NN perché la distanza euclidea è invariante a riscalamenti diversi sugli assi.',
            'Trasforma il K-NN in un algoritmo eager.',
            'Elimina completamente la maledizione della dimensionalità.'
          ],
          correctIndex: 0,
          explanation: 'Come evidenziato in Cap. 6, riscalare diversamente le feature cambia la metrica e i vicinati: il K-NN è sensibile alla scala delle variabili.'
        }
      ],
      plotIds: ['voronoi']
    },

    // UNIT 4 — SLT (note_migliorate 07)
    4: {
      plotIds: ['srm']
    },

    // UNIT 5 — Bias–Varianza ed Ensemble (note_migliorate 08)
    5: {
      formulas: [
        {
          id: 'u5_jensen_ens',
          name: 'Disuguaglianza di Jensen per il comitato (Ensemble)',
          examTag: 'Note Cap. 8',
          latex: '\\mathrm{loss}\\big(\\mathbb{E}_i[h_i]\\big) \\le \\mathbb{E}_i\\big[\\mathrm{loss}(h_i)\\big]',
          blindLatex: '\\mathrm{loss}\\big(\\mathbb{E}_i[h_i]\\big) \\le \\mathbb{E}_i\\big[\\mathrm{loss}(h_i)\\big]',
          confusables: [
            '\\mathrm{loss}\\big(\\mathbb{E}_i[h_i]\\big) \\ge \\mathbb{E}_i\\big[\\mathrm{loss}(h_i)\\big]',
            '\\mathrm{loss}\\big(\\mathbb{E}_i[h_i]\\big) = \\min_i \\mathrm{loss}(h_i)',
            '\\mathbb{E}_i\\big[\\mathrm{loss}(h_i)\\big] = 0'
          ],
          meaning: 'Per loss convessa (es. quadratica), la loss della predizione media del comitato non supera mai la media delle loss dei singoli modelli.',
          notationHint: 'Esempio degli appunti (target $d=5$, modelli $2$ e $4$): media errori $= 5$, errore comitato $(5-3)^2 = 4$.',
          tokens: ['\\mathrm{loss}(\\mathbb{E}_i[h_i])', '\\le', '\\mathbb{E}_i[\\mathrm{loss}(h_i)]'],
          distractors: ['\\ge', '\\max_i'],
          cloze: {
            before: '\\mathrm{loss}\\big(\\mathbb{E}_i[h_i]\\big) ',
            after: ' \\mathbb{E}_i\\big[\\mathrm{loss}(h_i)\\big]',
            answer: '\\le',
            options: ['\\le', '\\ge', '>', '=']
          },
          bug: {
            wrongLatex: '\\mathrm{loss}\\big(\\mathbb{E}_i[h_i]\\big) \\ge \\mathbb{E}_i\\big[\\mathrm{loss}(h_i)\\big]',
            prompt: 'Quale segno capovolge la disuguaglianza di Jensen per gli ensemble?',
            options: ['\\ge (la loss della media è MINORE O UGUALE alla media delle loss: \\le!)', '\\mathbb{E}_i[h_i]', '\\mathrm{loss}', 'Nulla'],
            correctIndex: 0,
            explanation: 'Per convessità della loss quadratica vale $\\mathrm{loss}(\\mathbb{E}_i[h_i]) \\le \\mathbb{E}_i[\\mathrm{loss}(h_i)]$.'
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

    // UNIT 6 — Validazione (note_migliorate 09)
    6: {
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 9',
          prompt: 'Perché la Random Search funziona meglio della Grid Search quando solo uno di due iperparametri conta davvero?',
          options: [
            'Una griglia $10\\times 10$ prova solo 10 valori distinti per l’iperparametro influente, mentre 100 prove casuali ne esplorano 100 valori distinti.',
            'Perché la Random Search valuta direttamente sul Test Set.',
            'Perché la Random Search non richiede la cross-validation.',
            'Perché la Grid Search può variare un solo iperparametro alla volta.'
          ],
          correctIndex: 0,
          explanation: 'Negli appunti (Cap. 9): la griglia ripete gli stessi valori lungo gli assi irrilevanti; la random search massimizza i valori distinti testati.'
        },
        {
          type: 'mcq',
          examTag: 'Note Cap. 9',
          prompt: 'Cos’è la Leave-One-Out Cross-Validation e qual è il suo principale svantaggio pratico?',
          options: [
            'È la K-Fold CV con $K = l$ (1 solo esempio per fold): non spreca dati di training ma è computazionalmente costosa ($l$ addestramenti) e può avere comportamenti anomali.',
            'È un Hold-out con 1 solo esempio nel training set.',
            'È equivalente a valutare il modello sullo stesso training set.',
            'Elimina definitivamente il rischio di selection bias.'
          ],
          correctIndex: 0,
          explanation: 'In Cap. 9: Leave-one-out corrisponde al caso estremo $K = l$ (utile solo con dataset piccolissimi).'
        }
      ]
    },

    // UNIT 7 — Neurone, Perceptron, Sigmoidi (note_migliorate 10)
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
          meaning: 'Numero massimo finito di errori $q$ del Perceptron su dati linearmente separabili con margine $\\alpha$ e norma max $\\beta = \\max_i\\|\\mathbf{x}\'_i\\|^2$.',
          notationHint: 'Margine $\\alpha$ più grande $\\implies$ convergenza molto più rapida.',
          tokens: ['q', '\\le', '\\beta\\,\\|\\mathbf{w}^*\\|^2', '\\div', '\\alpha^2'],
          distractors: ['\\ge', '\\alpha'],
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

    // UNIT 8 — MLP & Backprop (note_migliorate 11, 12)
    8: {
      formulas: [
        {
          id: 'u8_softmax',
          name: 'Funzione Softmax (Uscita multi-classe)',
          examTag: 'Note Cap. 12',
          latex: 'o_k(\\mathbf{x}) = \\frac{e^{\\mathrm{net}_k}}{\\sum_{j=1}^{K} e^{\\mathrm{net}_j}}',
          blindLatex: '\\frac{e^{\\mathrm{net}_k}}{\\sum_{j=1}^{K} e^{\\mathrm{net}_j}}',
          confusables: [
            '\\frac{1}{1 + e^{-\\mathrm{net}_k}}',
            '\\frac{e^{-\\mathrm{net}_k}}{\\sum_{j=1}^{K} e^{\\mathrm{net}_j}}',
            '\\frac{\\mathrm{net}_k}{\\sum_{j=1}^{K} \\mathrm{net}_j}'
          ],
          meaning: 'Per target 0/1 multi-classe (Cap. 12): le uscite sommano a $1$ e si interpretano come probabilità $p(\\text{classe}=k\\mid\\mathbf{x})$.',
          notationHint: 'Spesso abbinata alla cross-entropy loss.',
          tokens: ['o_k(\\mathbf{x})', '=', 'e^{\\mathrm{net}_k}', '\\div', '\\sum_{j=1}^{K} e^{\\mathrm{net}_j}'],
          distractors: ['1 + e^{-\\mathrm{net}_k}', '\\mathrm{net}_k'],
          cloze: {
            before: 'o_k(\\mathbf{x}) = \\frac{e^{\\mathrm{net}_k}}{',
            after: '}',
            answer: '\\sum_{j=1}^{K} e^{\\mathrm{net}_j}',
            options: ['\\sum_{j=1}^{K} e^{\\mathrm{net}_j}', '1 + e^{-\\mathrm{net}_k}', 'K', '\\sum_{j=1}^K \\mathrm{net}_j']
          },
          bug: {
            wrongLatex: 'o_k(\\mathbf{x}) = \\frac{\\mathrm{net}_k}{\\sum_{j=1}^{K} \\mathrm{net}_j}',
            prompt: 'Perché questa normalizzazione lineare non è una Softmax valida?',
            options: ['Mancano gli esponenziali $e^{\\mathrm{net}}$ (punteggi negativi rompono le probabilità!)', 'Manca $1/K$', 'Serve il quadrato', 'Nulla'],
            correctIndex: 0,
            explanation: 'Gli esponenziali garantiscono uscite strettamente positive che sommano esattamente a $1$.'
          }
        },
        {
          id: 'u8_cross_entropy',
          name: 'Cross-Entropy Loss (Stima di massima verosimiglianza)',
          examTag: 'Note Cap. 12',
          latex: '-\\sum_{p=1}^{l} \\Big\\{ d_p \\log\\big(\\mathrm{out}(\\mathbf{x}_p)\\big) + (1 - d_p) \\log\\big(1 - \\mathrm{out}(\\mathbf{x}_p)\\big) \\Big\\}',
          blindLatex: '-\\sum_{p=1}^{l} \\Big\\{ d_p \\log\\big(\\mathrm{out}(\\mathbf{x}_p)\\big) + (1 - d_p) \\log\\big(1 - \\mathrm{out}(\\mathbf{x}_p)\\big) \\Big\\}',
          confusables: [
            '+\\sum_{p=1}^{l} \\Big\\{ d_p \\log\\big(\\mathrm{out}(\\mathbf{x}_p)\\big) + (1 - d_p) \\log\\big(1 - \\mathrm{out}(\\mathbf{x}_p)\\big) \\Big\\}',
            '-\\sum_{p=1}^{l} \\Big\\{ \\mathrm{out}(\\mathbf{x}_p) \\log(d_p) + (1 - \\mathrm{out}(\\mathbf{x}_p)) \\log(1 - d_p) \\Big\\}',
            '\\frac{1}{2}\\sum_{p=1}^{l} \\big(d_p - \\mathrm{out}(\\mathbf{x}_p)\\big)^2'
          ],
          meaning: 'Loss alternativa all’MSE per classificazione binaria (Cap. 12), derivata dalla stima di massima verosimiglianza.',
          notationHint: 'Notazione esatta di `note_migliorate` Cap. 12.',
          tokens: ['-\\sum_{p=1}^l', '\\big\\{ d_p \\log(\\mathrm{out}(\\mathbf{x}_p))', '+ (1-d_p)\\log(1-\\mathrm{out}(\\mathbf{x}_p)) \\big\\}'],
          distractors: ['+\\sum_{p=1}^l', '(d_p - o_p)^2'],
          cloze: {
            before: '-\\sum_{p=1}^{l} \\Big\\{ d_p \\log\\big(\\mathrm{out}(\\mathbf{x}_p)\\big) + ',
            after: '\\Big\\}',
            answer: '(1 - d_p)\\log(1 - \\mathrm{out}(\\mathbf{x}_p))',
            options: ['(1 - d_p)\\log(1 - \\mathrm{out}(\\mathbf{x}_p))', '(1 - \\mathrm{out}(\\mathbf{x}_p))\\log(1 - d_p)', 'd_p\\log(1 - \\mathrm{out}(\\mathbf{x}_p))', '(1 + d_p)\\log(\\mathrm{out}(\\mathbf{x}_p))']
          },
          bug: {
            wrongLatex: '+\\sum_{p=1}^{l} \\{d_p \\log(\\mathrm{out}(\\mathbf{x}_p)) + (1 - d_p)\\log(1 - \\mathrm{out}(\\mathbf{x}_p))\\}',
            prompt: 'Quale segno è sbagliato in questa Cross-Entropy?',
            options: ['Segno $+$ davanti alla somma (poiché $\\log(\\mathrm{out}) \\le 0$, serve il segno $-$ per avere loss $\\ge 0$!)', 'd_p \\log(\\mathrm{out})', '(1 - d_p)', 'Nulla'],
            correctIndex: 0,
            explanation: 'Con $\\mathrm{out} \\in (0,1)$ i logaritmi sono negativi: serve il segno MENO davanti affinché la loss sia positiva!'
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

    // UNIT 9 — Addestramento pratico NN (note_migliorate 12)
    9: {
      formulas: [
        {
          id: 'u9_mom_wd',
          name: 'Momentum e Weight Decay insieme (Cap. 12)',
          examTag: 'Note Cap. 12',
          latex: '\\Delta w_{tu} = \\eta\\,\\delta_t\\, o_u - \\lambda\\, w_{tu} + \\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}',
          blindLatex: '\\eta\\,\\delta_t\\, o_u - \\lambda\\, w_{tu} + \\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}',
          confusables: [
            '\\eta\\,\\delta_t\\, o_u + \\lambda\\, w_{tu} + \\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}',
            '\\eta\\,\\delta_t\\, o_u - \\lambda\\, w_{tu} + \\alpha\\, w_{tu}^{\\mathrm{old}}',
            '\\eta\\,\\delta_t\\, o_u - \\lambda\\, \\Delta w_{tu}^{\\mathrm{old}} + \\alpha\\, w_{tu}'
          ],
          meaning: 'Regola combinata di Cap. 12: $\\eta$ moltiplica solo il termine d’errore così cambiare $\\eta$ non altera il peso della regolarizzazione $\\lambda$.',
          notationHint: 'Poi $w_{tu}^{\\mathrm{new}} = w_{tu} + \\Delta w_{tu}$.',
          tokens: ['\\Delta w_{tu}', '=', '\\eta\\,\\delta_t o_u', '- \\lambda\\, w_{tu}', '+ \\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}'],
          distractors: ['+ \\lambda\\, w_{tu}', '+ \\alpha\\, w_{tu}^{\\mathrm{old}}'],
          cloze: {
            before: '\\Delta w_{tu} = \\eta\\,\\delta_t\\, o_u - \\lambda\\, w_{tu} + ',
            after: '',
            answer: '\\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}',
            options: ['\\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}', '\\alpha\\, w_{tu}^{\\mathrm{old}}', '-\\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}', '\\eta\\,\\lambda\\, w_{tu}']
          },
          bug: {
            wrongLatex: '\\Delta w_{tu} = \\eta\\,\\delta_t\\, o_u + \\lambda\\, w_{tu} + \\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}',
            prompt: 'Trova il segno errato nella regola combinata Momentum + Weight Decay:',
            options: ['+ \\lambda\\, w_{tu} (il weight decay deve SOTTRARRE -\\lambda w_{tu}!)', '+ \\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}', '\\eta\\,\\delta_t o_u', 'Nulla'],
            correctIndex: 0,
            explanation: 'Il termine di weight decay riduce la norma del peso verso zero, quindi va SOTTRATTO ($-\\lambda w_{tu}$).'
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

    // UNIT 10 — SVM, Kernel, SVR (note_migliorate 13)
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
          tokens: ['\\rho', '=', '2', '\\div', '\\|\\mathbf{w}\\|'],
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
          id: 'u10_kernel_poly',
          name: 'Kernel Polinomiale',
          examTag: 'T08 Q3',
          latex: 'k(\\mathbf{x}, \\mathbf{x}\') = (\\mathbf{x}^T \\mathbf{x}\' + c)^p',
          blindLatex: '(\\mathbf{x}^T \\mathbf{x}\' + c)^p',
          confusables: [
            '(\\mathbf{x} - \\mathbf{x}\')^p + c',
            '\\exp\\!\\left(-\\frac{\\|\\mathbf{x} - \\mathbf{x}\'\\|^2}{2\\sigma^2}\\right)',
            '(\\|\\mathbf{x} - \\mathbf{x}\'\\|^2 + c)^p'
          ],
          meaning: 'Calcola il prodotto scalare nello spazio dei monomi fino al grado $p$ (con $c \\ge 0$) direttamente in spazio input.',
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

    // UNIT 11 — CNN, Deep, Randomizzate (note_migliorate 14, 15, 16)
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
            explanation: 'Il padding $p$ viene aggiunto sia a sinistra sia a destra, quindi allarga l’ingresso di $2p$!'
          }
        }
      ],
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 15',
          prompt: 'Come spiegano gli appunti il funzionamento del Dropout nelle reti profonde?',
          options: [
            'Seleziona casualmente una sotto-rete a ogni passo: agisce come bagging implicito ed economico di un numero esponenziale di sotto-reti, evitando co-adattamenti e lasciando 1 sola rete a test time.',
            'Elimina definitivamente i neuroni con peso negativo dopo la prima epoca.',
            'Normalizza le attivazioni di ogni mini-batch a media zero e varianza unitaria.',
            'Sostituisce la ReLU con la sigmoide logistica.'
          ],
          correctIndex: 0,
          explanation: 'Cap. 15: il Dropout combina due idee note — ensemble (bagging implicito di sotto-reti) e regolarizzazione (evita co-adattamenti).'
        },
        {
          type: 'mcq',
          examTag: 'Note Cap. 15',
          prompt: 'Cosa fa la Batch Normalization in una rete profonda e quali sono i suoi due effetti principali?',
          options: [
            'Normalizza in ogni strato le attivazioni del mini-batch a media zero e varianza unitaria (inclusa nella backprop): produce regolarizzazione e apprendimento più rapido.',
            'Riduce la risoluzione spaziale prendendo il massimo su finestre $2\\times 2$.',
            'Azzera casualmente metà dei neuroni durante l’addestramento.',
            'Sostituisce la backpropagation con l’inversione matriciale Ridge.'
          ],
          correctIndex: 0,
          explanation: 'Cap. 15: mantenere normalizzati i dati che fluiscono negli strati intermedi previene la saturazione, accelera il training e regolarizza.'
        }
      ],
      plotIds: ['activations']
    },

    // UNIT 12 — Non supervisionato (note_migliorate 17)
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

    // UNIT 13 — RNN, Transformer & Grafi (note_migliorate 18, 19)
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
          notationHint: 'Gli auto-archi in $\\hat{A}$ servono a includere anche lo stato precedente del nodo stesso.',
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
        }
      ],
      traps: [
        {
          type: 'mcq',
          examTag: 'Note Cap. 18',
          prompt: 'Perché una rete feedforward a finestra fissa (IDNN / Time-Delay NN) non può sostituire una Simple RNN in generale?',
          options: [
            'Ha memoria finita limitata all’ampiezza della finestra nota in anticipo (e i pesi dipendono da essa): non gestisce dipendenze di lunghezza arbitraria come lo stato ricorrente $\\mathbf{x}(t)$.',
            'Non può usare funzioni di attivazione non lineari.',
            'Non può essere addestrata con backpropagation.',
            'Richiede che la sequenza sia un grafo non orientato.'
          ],
          correctIndex: 0,
          explanation: 'Cap. 18: una IDNN applica una finestra scorrevole di ampiezza fissa; la Simple RNN usa lo stato ricorrente come memoria adattiva di lunghezza arbitraria.'
        },
        {
          type: 'mcq',
          examTag: 'Note Cap. 18',
          prompt: 'Come supera il meccanismo di attenzione dei Transformer il limite delle Simple RNN sulle dipendenze a lungo termine?',
          options: [
            'Permette di accedere direttamente a qualunque punto della sequenza pesando tutti gli stati secondo una rilevanza appresa, senza degradare l’informazione passo dopo passo.',
            'Usa una matrice ricorrente casuale fissa con raggio spettrale $\\rho \\lt 1$.',
            'Limita la lunghezza della sequenza a una finestra scorrevole di 3 passi.',
            'Elimina completamente i pesi addestrabili.'
          ],
          correctIndex: 0,
          explanation: 'Cap. 18: lo strato di attenzione pesa tutti gli stati secondo una rilevanza appresa, portando informazione diretta anche da elementi molto lontani.'
        }
      ]
    }
  };

  // Adaptive thematic stages per unit (5 to 8 stages tailored to real topic density)
  // Every 'topic' stage has 2 micro-lessons of 5 questions (~60-90s): Step 1 introduces, Step 2 reshuffles harder!
  const UNIT_STAGES = {
    1: [
      { id: 'u1_s1', kind: 'topic', iconName: 'star', title: 'Bias Induttivo & Loss 0–1', stepsTotal: 2, formulaIds: ['u1_conjunctive', 'u1_loss01'], derivationIds: ['drv_unbiased'], trapIndices: [0, 1] },
      { id: 'u1_s2', kind: 'topic', iconName: 'blocks', title: 'MSE, RMS e MAE', stepsTotal: 2, formulaIds: ['u1_mse', 'u1_rms', 'u1_mae'], plotIds: ['overfitting'], trapIndices: [3] },
      { id: 'u1_s3', kind: 'topic', iconName: 'shield', title: 'Precision, Recall e Accuracy', stepsTotal: 2, formulaIds: ['u1_precision', 'u1_recall', 'u1_accuracy'], trapIndices: [2] },
      { id: 'u1_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u1_s4', kind: 'topic', iconName: 'star', title: 'Specificità, FPR e ROC', stepsTotal: 2, formulaIds: ['u1_fpr', 'u1_specificity'], plotIds: ['roc'] },
      { id: 'u1_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u1_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 1', stepsTotal: 1 }
    ],
    2: [
      { id: 'u2_s1', kind: 'topic', iconName: 'star', title: 'Equazioni Normali & LMS', stepsTotal: 2, formulaIds: ['u2_normal_eq', 'u2_lms_gd'], trapIndices: [0] },
      { id: 'u2_s2', kind: 'topic', iconName: 'blocks', title: 'Ridge Regression (L2)', stepsTotal: 2, formulaIds: ['u2_ridge_loss', 'u2_ridge_closed'], derivationIds: ['drv_ridge_pd'] },
      { id: 'u2_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u2_s3', kind: 'topic', iconName: 'shield', title: 'Lasso (L1) & Sparsità', stepsTotal: 2, formulaIds: ['u2_lasso', 'u2_ridge_loss'], plotIds: ['l1_l2'], trapIndices: [1] },
      { id: 'u2_s4', kind: 'topic', iconName: 'star', title: 'Iperpiani, Basi & XOR', stepsTotal: 2, formulaIds: ['u2_dist_hyperplane', 'u2_basis_exp'], derivationIds: ['drv_hyperplane_dist'], trapIndices: [2] },
      { id: 'u2_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u2_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 2', stepsTotal: 1 }
    ],
    3: [
      { id: 'u3_s1', kind: 'topic', iconName: 'star', title: 'Regole K-NN, Bayes & Voronoi', stepsTotal: 2, formulaIds: ['u3_knn_class', 'u3_knn_reg', 'u3_bayes_opt'], plotIds: ['voronoi'], trapIndices: [0] },
      { id: 'u3_s2', kind: 'topic', iconName: 'blocks', title: 'K-NN Pesato & Curse of Dim.', stepsTotal: 2, formulaIds: ['u3_knn_weighted', 'u3_curse_side'], trapIndices: [1, 2] },
      { id: 'u3_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u3_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u3_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 3', stepsTotal: 1 }
    ],
    4: [
      { id: 'u4_s1', kind: 'topic', iconName: 'star', title: 'Rischio Atteso vs Empirico', stepsTotal: 2, formulaIds: ['u4_expected_risk', 'u4_emp_risk'] },
      { id: 'u4_s2', kind: 'topic', iconName: 'shield', title: 'VC-Dim, Vapnik & SRM', stepsTotal: 2, formulaIds: ['u4_vc_hyperplanes', 'u4_vc_bound', 'u4_sin_counterexample'], plotIds: ['srm'], trapIndices: [0, 1] },
      { id: 'u4_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u4_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u4_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 4', stepsTotal: 1 }
    ],
    5: [
      { id: 'u5_s1', kind: 'topic', iconName: 'star', title: 'Decomposizione Bias² & Var', stepsTotal: 2, formulaIds: ['u5_bv_decomp', 'u5_mean_pred'], derivationIds: ['drv_bv_decomp'] },
      { id: 'u5_s2', kind: 'topic', iconName: 'blocks', title: 'Trade-off, λ e K', stepsTotal: 2, formulaIds: ['u5_var_term', 'u5_bias_term'], plotIds: ['bias_var'], trapIndices: [0] },
      { id: 'u5_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u5_s3', kind: 'topic', iconName: 'shield', title: 'Ensemble: Jensen, Bagging, Boosting', stepsTotal: 2, formulaIds: ['u5_jensen_ens', 'u5_bv_decomp'], trapIndices: [1] },
      { id: 'u5_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u5_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 5', stepsTotal: 1 }
    ],
    6: [
      { id: 'u6_s1', kind: 'topic', iconName: 'star', title: 'Hold-out: Selection vs Assessment', stepsTotal: 2, formulaIds: ['u6_selection', 'u6_holdout_split'], trapIndices: [2] },
      { id: 'u6_s2', kind: 'topic', iconName: 'shield', title: 'K-Fold, LOO & Double CV', stepsTotal: 2, formulaIds: ['u6_double_cv', 'u6_selection'], trapIndices: [0, 1, 3] },
      { id: 'u6_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u6_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u6_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 6', stepsTotal: 1 }
    ],
    7: [
      { id: 'u7_s1', kind: 'topic', iconName: 'star', title: 'Neurone & Regola Perceptron', stepsTotal: 2, formulaIds: ['u7_neuron_net', 'u7_perceptron'], trapIndices: [0] },
      { id: 'u7_s2', kind: 'topic', iconName: 'blocks', title: 'Convergenza del Perceptron', stepsTotal: 2, formulaIds: ['u7_perc_bound', 'u7_perceptron'], derivationIds: ['drv_perceptron_conv'] },
      { id: 'u7_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u7_s3', kind: 'topic', iconName: 'shield', title: 'Logistica, Tanh & Delta Rule', stepsTotal: 2, formulaIds: ['u7_logistic', 'u7_tanh', 'u7_delta_tanh'], plotIds: ['activations'], derivationIds: ['drv_delta_tanh'], trapIndices: [1] },
      { id: 'u7_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u7_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 7', stepsTotal: 1 }
    ],
    8: [
      { id: 'u8_s1', kind: 'topic', iconName: 'star', title: 'Architettura MLP & UAT', stepsTotal: 2, formulaIds: ['u8_mlp_eq', 'u8_bp_gen'], trapIndices: [0, 1] },
      { id: 'u8_s2', kind: 'topic', iconName: 'blocks', title: 'Backpropagation: δ Uscita & Nascoste', stepsTotal: 2, formulaIds: ['u8_bp_out', 'u8_bp_hid', 'u8_bp_gen'], derivationIds: ['drv_backprop'] },
      { id: 'u8_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u8_s3', kind: 'topic', iconName: 'shield', title: 'Softmax & Cross-Entropy', stepsTotal: 2, formulaIds: ['u8_softmax', 'u8_cross_entropy'] },
      { id: 'u8_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u8_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 8', stepsTotal: 1 }
    ],
    9: [
      { id: 'u9_s1', kind: 'topic', iconName: 'star', title: 'Init Pesi, Batch & Scaling η', stepsTotal: 2, formulaIds: ['u9_lr_scale', 'u9_momentum'], trapIndices: [0] },
      { id: 'u9_s2', kind: 'topic', iconName: 'blocks', title: 'Momentum & Accelerazione', stepsTotal: 2, formulaIds: ['u9_momentum', 'u9_momentum_gain'] },
      { id: 'u9_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u9_s3', kind: 'topic', iconName: 'shield', title: 'Weight Decay & Early Stopping', stepsTotal: 2, formulaIds: ['u9_weight_decay', 'u9_mom_wd'], plotIds: ['early_stopping'], trapIndices: [1, 2] },
      { id: 'u9_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u9_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 9', stepsTotal: 1 }
    ],
    10: [
      { id: 'u10_s1', kind: 'topic', iconName: 'star', title: 'Hard-Margin: Primale & Margine ρ', stepsTotal: 2, formulaIds: ['u10_margin_rho', 'u10_svm_primal'] },
      { id: 'u10_s2', kind: 'topic', iconName: 'blocks', title: 'Duale SVM & Bound di Vapnik', stepsTotal: 2, formulaIds: ['u10_svm_dual', 'u10_vapnik_margin'], derivationIds: ['drv_svm_dual'], trapIndices: [1] },
      { id: 'u10_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u10_s3', kind: 'topic', iconName: 'shield', title: 'Soft-Margin (Slack ξ e C)', stepsTotal: 2, formulaIds: ['u10_svm_soft', 'u10_svm_primal'], trapIndices: [0] },
      { id: 'u10_s4', kind: 'topic', iconName: 'star', title: 'Kernel Trick: RBF & Polinomiale', stepsTotal: 2, formulaIds: ['u10_kernel_rbf', 'u10_kernel_poly'] },
      { id: 'u10_s5', kind: 'topic', iconName: 'blocks', title: 'Support Vector Regression (SVR)', stepsTotal: 2, formulaIds: ['u10_svr', 'u10_svm_soft'], plotIds: ['svr_eps'] },
      { id: 'u10_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u10_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 10', stepsTotal: 1 }
    ],
    11: [
      { id: 'u11_s1', kind: 'topic', iconName: 'star', title: 'CNN: Convoluzione & Dimensioni', stepsTotal: 2, formulaIds: ['u11_conv1d', 'u11_conv_size'] },
      { id: 'u11_s2', kind: 'topic', iconName: 'blocks', title: 'Vanishing Gradient, ReLU & Deep', stepsTotal: 2, formulaIds: ['u11_vanishing', 'u11_relu'], plotIds: ['activations'], trapIndices: [2, 3] },
      { id: 'u11_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u11_s3', kind: 'topic', iconName: 'shield', title: 'Deep vs Shallow & RVFL/ELM', stepsTotal: 2, formulaIds: ['u11_rvfl', 'u11_vanishing'], trapIndices: [0, 1] },
      { id: 'u11_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u11_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 11', stepsTotal: 1 }
    ],
    12: [
      { id: 'u12_s1', kind: 'topic', iconName: 'star', title: 'VQ & K-Means (WTA e Lloyd)', stepsTotal: 2, formulaIds: ['u12_vq_error', 'u12_kmeans_online', 'u12_kmeans_batch'] },
      { id: 'u12_s2', kind: 'topic', iconName: 'blocks', title: 'SOM: BMU & Fase Cooperativa', stepsTotal: 2, formulaIds: ['u12_som_bmu', 'u12_som_coop'] },
      { id: 'u12_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u12_s3', kind: 'topic', iconName: 'shield', title: 'Vicinato Topologico & U-Matrix', stepsTotal: 2, formulaIds: ['u12_som_neigh', 'u12_som_coop'], trapIndices: [0] },
      { id: 'u12_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u12_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 12', stepsTotal: 1 }
    ],
    13: [
      { id: 'u13_s1', kind: 'topic', iconName: 'star', title: 'Simple RNN, IDNN & Attenzione', stepsTotal: 2, formulaIds: ['u13_rnn_state'], trapIndices: [2, 3] },
      { id: 'u13_s2', kind: 'topic', iconName: 'blocks', title: 'Echo State Networks (ESN)', stepsTotal: 2, formulaIds: ['u13_esn_esp', 'u13_rnn_state'] },
      { id: 'u13_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u13_s3', kind: 'topic', iconName: 'shield', title: 'DGN: Message Passing & GCN', stepsTotal: 2, formulaIds: ['u13_dgn_mp', 'u13_gcn_matrix'], trapIndices: [0, 1] },
      { id: 'u13_s4', kind: 'topic', iconName: 'star', title: 'Over-smoothing & Over-squashing', stepsTotal: 2, formulaIds: ['u13_oversquashing', 'u13_dgn_mp'] },
      { id: 'u13_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u13_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 13', stepsTotal: 1 }
    ]
  };

  // Merge enrichments and adaptive stages into window.DUO_UNITS
  (window.DUO_UNITS || []).forEach(u => {
    const extra = ENRICHMENTS[u.id];
    if (extra) {
      if (extra.formulas) u.formulas = (u.formulas || []).concat(extra.formulas);
      if (extra.traps) u.traps = (u.traps || []).concat(extra.traps);
      if (extra.derivations) u.derivations = extra.derivations;
      if (extra.plotIds) u.plotIds = extra.plotIds;
    }
    if (UNIT_STAGES[u.id]) {
      u.stages = UNIT_STAGES[u.id];
    }
  });
})();
