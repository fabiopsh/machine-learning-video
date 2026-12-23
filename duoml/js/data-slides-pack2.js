// DuoML — Slide-Complete Expansion Pack 2 (Units 7–13)
// 100% grounded in Prof. Micheli's ML-24 slides (NN-part1, NN-part2, Backprop notes, SVM, CNN, Deep, Rand, SOM, RNN, SDL).
(function () {
  const PACK2 = {
    // =========================================================================
    // UNIT 7 — Perceptron e Sigmoidi (ML-24-NN-part1)
    // =========================================================================
    7: {
      extraSummaryPoints: [
        'McCulloch & Pitts (1943): 1 neurone LTU realizza AND/OR/NOT; Minsky & Papert (1969): lo XOR richiede 2 strati ($h_1=\\text{AND}, h_2=\\text{OR}$).',
        'Su dati linearmente separabili l’LMS può comunque sbagliare classificazione; il Perceptron garantisce 0 errori in passi finiti.',
        'Sigmoide parametrica $f_\\sigma(x)=(1+e^{-ax})^{-1}$: $a\\to 0$ lineare, $a\\to\\infty$ LTU; $2f_\\sigma(x)-1 = \\tanh(ax/2)$.'
      ],
      formulas: [
        {
          id: 'u7_logistic_param',
          name: 'Sigmoide Parametrica e Legame con tanh',
          examTag: 'Slide NN-p1',
          family: 'activations',
          scenario: 'Vuoi esprimere la sigmoide logistica con parametro di pendenza $a$ e la trasformazione lineare che la mappa in $[-1, +1]$ come $\\tanh$:',
          latex: 'f_\\sigma(x) = \\frac{1}{1 + e^{-ax}}, \\qquad f_{\\mathrm{symm}}(x) = 2f_\\sigma(x) - 1 = \\tanh\\!\\left(\\frac{ax}{2}\\right)',
          blindLatex: '\\frac{1}{1 + e^{-ax}}, \\qquad 2f_\\sigma(x) - 1 = \\tanh\\!\\left(\\frac{ax}{2}\\right)',
          confusables: [
            '\\frac{1}{1 + e^{ax}}, \\qquad 2f_\\sigma(x) + 1 = \\tanh(ax)',
            '\\frac{1}{1 - e^{-ax}}, \\qquad f_\\sigma(x) - 1 = \\tanh(ax)',
            '\\frac{1}{1 + e^{-ax}}, \\qquad f_\\sigma(2x) - 1 = \\tanh(2ax)'
          ],
          meaning: 'Il parametro $a$ regola la ripidità della transizione ($a\\to 0$ regione lineare, $a\\to\\infty$ funzione a gradino LTU); $2f_\\sigma(x)-1$ centra la sigmoide intorno a $0$.',
          notationHint: 'Derivata parametrica: $f\'_\\sigma(x) = a\\,f_\\sigma(x)(1 - f_\\sigma(x))$.',
          tokens: ['f_{\\mathrm{symm}}(x)', '=', '2f_\\sigma(x) - 1', '=', '\\tanh\\!\\left(\\frac{ax}{2}\\right)'],
          distractors: ['2f_\\sigma(x) + 1', '\\tanh(2ax)'],
          cloze: {
            before: 'f_{\\mathrm{symm}}(x) = ',
            after: ' = \\tanh\\!\\left(\\frac{ax}{2}\\right)',
            answer: '2f_\\sigma(x) - 1',
            options: ['2f_\\sigma(x) - 1', '2f_\\sigma(x) + 1', 'f_\\sigma(x) - 1', '1 - f_\\sigma(x)']
          },
          bug: {
            wrongLatex: 'f_\\sigma(x) = \\frac{1}{1 + e^{+ax}}',
            prompt: 'Con questo segno all’esponente la sigmoide diventa decrescente (da 1 a 0) anziché crescente. Cosa va corretto?',
            options: ['+ax \\to -ax', '1 + \\to 1 -', 'e \\to \\ln', 'f_\\sigma \\to \\tanh'],
            correctIndex: 0,
            explanation: 'Per una sigmoide crescente da $0$ a $1$ ($a>0$) serve l’esponente negativo: $1/(1+e^{-ax})$.'
          },
          anatomy: {
            symbols: [
              { sym: '$a > 0$', desc: 'Parametro di pendenza (slope): più è grande, più la curva si avvicina al gradino' },
              { sym: '$2f_\\sigma(x)-1$', desc: 'Mappa $[0,1] \\to [-1, +1]$ ottenendo una funzione dispari centrata in $0$' }
            ],
            validity: 'Con $a$ grande la sigmoide satura rapidamente ($f\'\\approx 0$), comportandosi quasi come una soglia discontinua.',
            sourceRef: 'Slide ML-24 NN-part1 (44–45, 49)',
            examIds: []
          }
        },
        {
          id: 'u7_batch_sig_grad',
          name: 'Gradiente Batch LMS per Unità Logistica',
          examTag: 'Slide NN-p1',
          family: 'gd_updates',
          scenario: 'Vuoi calcolare il gradiente batch della SSE rispetto al peso $w_j$ per un singolo neurone con attivazione non lineare $f_\\sigma$:',
          latex: '\\frac{\\partial E(\\mathbf{w})}{\\partial w_j} = -2\\sum_{p=1}^{l}\\big(d_p - o(\\mathbf{x}_p)\\big)\\,f\'_\\sigma\\big(\\mathrm{net}(\\mathbf{x}_p)\\big)\\,x_{p,j}',
          blindLatex: '-2\\sum_{p=1}^{l}\\big(d_p - o(\\mathbf{x}_p)\\big)\\,f\'_\\sigma\\big(\\mathrm{net}(\\mathbf{x}_p)\\big)\\,x_{p,j}',
          confusables: [
            '-2\\sum_{p=1}^{l}\\big(d_p - o(\\mathbf{x}_p)\\big)\\,x_{p,j}',
            '+2\\sum_{p=1}^{l}\\big(d_p - o(\\mathbf{x}_p)\\big)\\,f_\\sigma\\big(\\mathrm{net}(\\mathbf{x}_p)\\big)\\,x_{p,j}',
            '-2\\sum_{p=1}^{l}\\big(d_p - o(\\mathbf{x}_p)\\big)\\,f\'_\\sigma\\big(\\mathrm{net}(\\mathbf{x}_p)\\big)\\,w_j'
          ],
          meaning: 'Estende il gradiente LMS lineare inserendo la derivata $f\'_\\sigma(\\mathrm{net})$ per la chain rule: definisce il segnale $\\delta_p = (d_p - o_p)f\'_\\sigma(\\mathrm{net}_p)$.',
          notationHint: 'Con attivazione non lineare $E(\\mathbf{w})$ non è più quadratica/convessa: compaiono possibili minimi locali.',
          tokens: ['-2\\sum_{p=1}^{l}', '(d_p - o(\\mathbf{x}_p))', 'f\'_\\sigma(\\mathrm{net}(\\mathbf{x}_p))', 'x_{p,j}'],
          distractors: ['f_\\sigma(\\mathrm{net}(\\mathbf{x}_p))', 'w_j'],
          cloze: {
            before: '\\frac{\\partial E(\\mathbf{w})}{\\partial w_j} = -2\\sum_{p=1}^{l}(d_p - o(\\mathbf{x}_p))\\,',
            after: '\\,x_{p,j}',
            answer: 'f\'_\\sigma(\\mathrm{net}(\\mathbf{x}_p))',
            options: ['f\'_\\sigma(\\mathrm{net}(\\mathbf{x}_p))', 'f_\\sigma(\\mathrm{net}(\\mathbf{x}_p))', '\\mathrm{net}(\\mathbf{x}_p)', 'w_j']
          },
          bug: {
            wrongLatex: '\\frac{\\partial E(\\mathbf{w})}{\\partial w_j} = -2\\sum_{p=1}^{l}(d_p - o(\\mathbf{x}_p))\\,f_\\sigma(\\mathrm{net}(\\mathbf{x}_p))\\,x_{p,j}',
            prompt: 'Quale fattore della chain rule è sbagliato in questa derivata della loss per unità sigmoidale?',
            options: ['f_\\sigma \\to f\'_\\sigma', '-2 \\to +2', 'x_{p,j} \\to x_{p,j}^2', 'd_p - o(\\mathbf{x}_p) \\to d_p + o(\\mathbf{x}_p)'],
            correctIndex: 0,
            explanation: 'Per la regola della catena $\\frac{\\partial o_p}{\\partial \\mathrm{net}_p} = f\'_\\sigma(\\mathrm{net}_p) = o_p(1 - o_p)$, non $f_\\sigma(\\mathrm{net}_p)$.'
          },
          anatomy: {
            symbols: [
              { sym: '$f\'_\\sigma(\\mathrm{net}_p)$', desc: 'Derivata della sigmoide: $o_p(1 - o_p)$ (si annulla in saturazione!)' },
              { sym: '$\\delta_p$', desc: 'Segnale di errore $(d_p - o_p)f\'_\\sigma(\\mathrm{net}_p)$ che porta a $\\mathbf{w}_{\\mathrm{new}} = \\mathbf{w} + \\eta\\delta_p\\mathbf{x}_p$' }
            ],
            validity: 'Base della Delta Rule non lineare e caso particolare a 1 strato della Backpropagation.',
            sourceRef: 'Slide ML-24 NN-part1 (52–53)',
            examIds: ['T01']
          }
        },
        {
          id: 'u7_rbf_softplus',
          name: 'Attivazioni Gaussiana (RBF) e Softplus',
          examTag: 'Slide NN-p1',
          family: 'activations',
          scenario: 'Oltre a sigmoide e tanh, quali due ulteriori funzioni di attivazione compaiono nelle slide di NN-part1 (una a risposta locale radiale e un’approssimazione liscia della ReLU)?',
          latex: 'f_{\\mathrm{RBF}}(x) = e^{-ax^2}, \\qquad f_{\\mathrm{Softplus}}(x) = \\ln(1 + e^x)',
          blindLatex: 'e^{-ax^2}, \\qquad \\ln(1 + e^x)',
          confusables: [
            'e^{+ax^2}, \\qquad \\ln(1 - e^x)',
            '\\frac{1}{1+e^{-ax}}, \\qquad \\max(0, x)',
            'e^{-a|x|}, \\qquad \\frac{e^x - e^{-x}}{e^x + e^{-x}}'
          ],
          meaning: 'La Gaussiana RBF risponde localmente alla distanza $\\|\\mathbf{w}-\\mathbf{x}\\|$ (base radiale); la Softplus $\\ln(1+e^x)$ è la versione liscia e ovunque differenziabile della ReLU.',
          notationHint: 'La derivata della Softplus è esattamente la sigmoide logistica: $\\frac{d}{dx}\\ln(1+e^x) = \\frac{1}{1+e^{-x}}$.',
          tokens: ['f_{\\mathrm{RBF}}(x) = e^{-ax^2}', ',', 'f_{\\mathrm{Softplus}}(x) = \\ln(1 + e^x)'],
          distractors: ['e^{+ax^2}', '\\ln(1 - e^x)'],
          cloze: {
            before: 'f_{\\mathrm{Softplus}}(x) = ',
            after: '\\quad (\\text{versione liscia della ReLU})',
            answer: '\\ln(1 + e^x)',
            options: ['\\ln(1 + e^x)', '\\ln(1 - e^x)', 'e^{-ax^2}', '\\frac{1}{1 + e^{-x}}']
          },
          bug: {
            wrongLatex: 'f_{\\mathrm{RBF}}(x) = e^{+ax^2}',
            prompt: 'Con $+ax^2$ questa attivazione esplode lontano dal centro invece di decadere localmente a 0. Cosa va corretto?',
            options: ['+ax^2 \\to -ax^2', 'x^2 \\to x', 'e \\to \\ln', 'a \\to 0'],
            correctIndex: 0,
            explanation: 'Una Radial Basis Function Gaussiana decade a zero lontano dal centro $\\mathbf{w}$: $e^{-a\\|\\mathbf{x}-\\mathbf{w}\\|^2}$ con esponente negativo.'
          },
          anatomy: {
            symbols: [
              { sym: '$e^{-ax^2}$', desc: 'Attivazione radiale locale applicata alla distanza $\\|\\mathbf{w}-\\mathbf{x}\\|$' },
              { sym: '$\\ln(1+e^x)$', desc: 'Softplus: approssimazione liscia di $\\max(0,x)$ con derivata pari alla sigmoide' }
            ],
            validity: 'Le RBF realizzano partizioni locali (simili a K-NN), mentre le sigmoidi/ReLU partizionano lo spazio con iperpiani globali.',
            sourceRef: 'Slide ML-24 NN-part1 (47–48)',
            examIds: []
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_xor_mlp_2layer',
          examTag: 'Slide NN-p1',
          prompts: [
            'Come risolve lo XOR un MLP a 2 strati secondo McCulloch–Pitts / Minsky–Papert, e qual è il meccanismo chiave dello strato nascosto?',
            'Quali due funzioni logiche calcolano le unità nascoste $h_1, h_2$ nella soluzione classica dello XOR nelle slide NN-part1?',
            'Perché lo strato nascosto di un MLP rende linearmente separabile il problema dello XOR?'
          ],
          correctVariants: [
            'Le unità nascoste ($h_1=\\text{AND}, h_2=\\text{OR}$) mappano $(1,0)$ e $(0,1)$ nello stesso punto $(0,1)$, rendendo le classi linearmente separabili.',
            '1 LTU fa AND/OR/NOT ma non XOR (Minsky & Papert 1969); 2 unità nascoste ($h_1=\\text{AND}, h_2=\\text{OR}$) ri-rappresentano lo spazio separandolo.',
            'Lo strato nascosto ri-rappresenta lo spazio collassando $(1,0)$ e $(0,1)$ in un punto, così l’uscita separa con una sola retta.'
          ],
          plausibleDistractors: [
            'Basta aumentare il learning rate $\\eta$ di un singolo Perceptron senza strato nascosto per separare esattamente lo XOR.',
            'Lo XOR richiede almeno 4 strati nascosti e non può mai essere risolto con 2 unità nascoste a soglia.',
            'Le unità nascoste calcolano entrambe la funzione identità lasciando invariate le coordinate originali $(x_1, x_2)$.',
            'Minsky & Papert (1969) dimostrarono che nemmeno un MLP multistrato è in grado di rappresentare funzioni booleane come lo XOR.',
            'La soluzione dello XOR in un MLP usa la media locale dei $K=2$ vicini più prossimi senza pesi di collegamento.'
          ],
          explanation: 'Slide NN-part1 (18–24): McCulloch–Pitts (1943) + Minsky–Papert (1969): lo XOR si risolve con 2 livelli grazie alla ri-rappresentazione interna ($h_1=\\text{AND}, h_2=\\text{OR}$).'
        },
        {
          type: 'polar_tf',
          id: 'ptf_perc_lms_sep',
          examTag: 'Slide NN-p1',
          trueVersion: {
            isTrue: true,
            statement: 'Su un dataset linearmente separabile, il Perceptron garantisce 0 errori di classificazione, mentre un classificatore lineare LMS può comunque sbagliare alcuni pattern.',
            reasons: [
              'Perceptron aggiorna solo sugli errori fino a 0; LMS penalizza anche punti già corretti ma lontani, potendo spostare il confine.',
              'Perché l’LMS non ammette alcuna soluzione quando i dati sono linearmente separabili.',
              'Perché il Perceptron usa una funzione di attivazione non lineare a 2 strati nascosti.'
            ],
            correctReason: 0,
            explanation: 'VERO (NN-part1 slide 42–43): caso complementare a quello non separabile! Su dati separabili il Perceptron fa 0 errori, mentre l’LMS può essere tirato da outlier corretti.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Se un dataset binario è linearmente separabile, minimizzare la loss quadratica LMS garantisce sempre 0 errori di classificazione esattamente come il Perceptron.',
            reasons: [
              'LMS penalizza $(d_p - \\mathbf{w}^T\\mathbf{x}_p)^2$ anche su punti già corretti e lontani, inclinando l’iperpiano fino a sbagliare.',
              'Perché l’LMS ha errore di classificazione sempre uguale al 50% sui dati separabili.',
              'Perché solo i dati non separabili consentono al Perceptron di convergere in passi finiti.'
            ],
            correctReason: 0,
            explanation: 'FALSO (NN-part1 slide 42–43): solo il Perceptron garantisce 0 errori sui separabili; l’LMS minimizza la SSE globale e può classificare male alcuni punti.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_hebb_rejection',
          examTag: 'Slide NN-p1',
          prompts: [
            'Cosa afferma il principio di apprendimento Hebbiano (1949) e cos’è la "rejection zone" attorno alla soglia di una sigmoide?',
            'In che modo la sigmoide continua permette una "rejection zone" impossibile per una soglia rigida (LTU)?',
            'Qual è il legame storico di Hebb (1949) con le reti neurali e come si usa l’uscita continua della sigmoide per gestire l’incertezza?'
          ],
          correctVariants: [
            'Hebb (1949): co-attivazione rafforza il peso; la sigmoide continua permette una rejection zone (es. $o\\in[0.4,0.6]$) per casi incerti.',
            'Hebb lega $\\Delta w$ alla co-attivazione pre/post-sinaptica; l’uscita continua della sigmoide consente una fascia di rifiuto attorno a $0.5$.',
            'Hebb ispira regole peso-correlazione; la continuità della sigmoide offre confidenza per rifiutare predizioni incerte vicino alla soglia.'
          ],
          plausibleDistractors: [
            'La rejection zone è la zona di saturazione della sigmoide dove $o \\approx 0$ oppure $o \\approx 1$ e il modello è più sicuro.',
            'La regola di Hebb calcola la matrice inversa di Hessiano per fuggire dai punti di sella in reti profonde.',
            'Una LTU a gradino produce una rejection zone continua molto più precisa di una sigmoide logistica.',
            'La rejection zone serve a eliminare permanentemente le feature con peso $w_j = 0$ nella regolarizzazione $L_1$.',
            'Hebb (1949) dimostrò l’impossibilità per un singolo neurone di calcolare la funzione booleana AND.'
          ],
          explanation: 'Slide NN-part1 (9, 46): Hebb (1949) "cells that fire together wire together"; la sigmoide offre una <em>rejection zone</em> attorno alla soglia centrale per gestire l’incertezza.'
        },
        {
          type: 'concept_card',
          id: 'cc_sig_sat_perc',
          examTag: 'Slide NN-p1',
          prompts: [
            'Qual è il ponte matematico tra una singola unità sigmoidale addestrata con Delta Rule e il Perceptron quando la pendenza $a \\to \\infty$?',
            'Cosa accade al comportamento di un neurone sigmoidale al tendere della pendenza $a$ a $0$ e a $+\\infty$?',
            'Perché la Delta Rule su sigmoide in forte saturazione può bloccare l’apprendimento anche su un pattern completamente sbagliato?'
          ],
          correctVariants: [
            '$a\\to 0$ rende la sigmoide lineare, $a\\to\\infty$ una LTU; in saturazione però $f\'(\\mathrm{net})=o(1-o)\\to 0$ blocca la Delta Rule.',
            'Per $a$ grande tende al gradino LTU, ma in regime saturo ($o\\approx 0$ o $1$) $f\'(\\mathrm{net})\\approx 0$ azzera $\\delta_p$ anche con errore alto.',
            'Con $a\\to 0$ è quasi lineare, con $a\\to\\infty$ imita il gradino — ma $f\'(\\mathrm{net})$ nella Delta Rule blocca il gradiente saturo.'
          ],
          plausibleDistractors: [
            'Per $a\\to\\infty$ la derivata $f\'(\\mathrm{net})$ diventa ovunque uguale a $1$ accelerando al massimo la discesa del gradiente.',
            'Per $a\\to 0$ la sigmoide diventa una funzione a gradino discontinua identica alla LTU.',
            'In saturazione il termine $o(1-o)$ raggiunge il suo valore massimo pari a $1$, facendo esplodere i pesi.',
            'La sigmoide non ha alcun legame con la LTU perché i suoi codomini non possono mai essere riscalati in $[-1, +1]$.',
            'Aumentare $a$ trasforma automaticamente la sigmoide nella funzione Softmax multi-classe.'
          ],
          explanation: 'Slide NN-part1 (44–45, 54): $a\\to 0$ lineare, $a\\to\\infty$ gradino LTU; in saturazione $f\'(\\mathrm{net})\\approx 0$ blocca il gradiente nella Delta Rule.'
        }
      ]
    },

    // =========================================================================
    // UNIT 8 — MLP e Backpropagation (ML-24-NN-part1 & Backprop notes)
    // =========================================================================
    8: {
      extraSummaryPoints: [
        'Un MLP è un’espansione in funzioni di base ADATTIVE: $h(\\mathbf{x}) = f_k(\\sum_j w_{kj}\\,\\phi_j(\\mathbf{x}, \\mathbf{w}))$ (a differenza di LBE e SVM).',
        'Backpropagation sfrutta la "magic factorization" ($O(\\#W)$ invece di $O(\\#W^2)$) con computazione puramente locale a ogni unità.',
        'Inductive bias delle NN con BP: smoothness; il Loading Problem (Judd 1990) è NP-completo.'
      ],
      formulas: [
        {
          id: 'u8_adaptive_lbe',
          name: 'MLP come Adaptive Linear Basis Expansion',
          examTag: 'Slide NN-p1',
          family: 'activations',
          scenario: 'Vuoi scrivere l’MLP evidenziando che le funzioni di base $\\phi_j$ NON sono fisse ma dipendono dai pesi addestrabili $\\mathbf{w}$:',
          latex: 'h(\\mathbf{x}) = f_k\\!\\left(\\sum_j w_{kj}\\,\\phi_j(\\mathbf{x}, \\mathbf{w})\\right), \\qquad \\phi_j(\\mathbf{x}, \\mathbf{w}) = f_j\\!\\left(\\sum_i w_{ji} x_i\\right)',
          blindLatex: 'f_k\\!\\left(\\sum_j w_{kj}\\,\\phi_j(\\mathbf{x}, \\mathbf{w})\\right), \\quad \\phi_j(\\mathbf{x}, \\mathbf{w}) = f_j\\!\\left(\\sum_i w_{ji} x_i\\right)',
          confusables: [
            '\\sum_j w_{kj}\\,\\phi_j(\\mathbf{x}) \\quad (\\phi_j \\text{ fisse indipendenti da } \\mathbf{w})',
            'f_k\\!\\left(\\sum_j \\phi_j(\\mathbf{x}, \\mathbf{w})\\right), \\quad \\phi_j(\\mathbf{x}, \\mathbf{w}) = \\sum_i x_i',
            '\\sum_i \\alpha_i d_i k(\\mathbf{x}, \\mathbf{x}_i) + b'
          ],
          meaning: 'Ogni neurone nascosto definisce una funzione di base $\\phi_j(\\mathbf{x}, \\mathbf{w})$ appresa dai dati (Adaptive LBE), superando il limite del dizionario fisso di LBE.',
          notationHint: 'Confronto ricorrente in NN-p1 (68–70) e SVM (48): MLP = basi adattive; LBE/SVM = basi fisse.',
          tokens: ['h(\\mathbf{x}) = f_k\\!\\left(\\sum_j w_{kj}\\,\\phi_j(\\mathbf{x}, \\mathbf{w})\\right)', ',', '\\phi_j(\\mathbf{x}, \\mathbf{w}) = f_j\\!\\left(\\sum_i w_{ji} x_i\\right)'],
          distractors: ['\\phi_j(\\mathbf{x})', 'k(\\mathbf{x}, \\mathbf{x}_i)'],
          cloze: {
            before: 'h(\\mathbf{x}) = f_k\\!\\left(\\sum_j w_{kj}\\,',
            after: '\\right) \\quad (\\text{basi adattive dell’MLP})',
            answer: '\\phi_j(\\mathbf{x}, \\mathbf{w})',
            options: ['\\phi_j(\\mathbf{x}, \\mathbf{w})', '\\phi_j(\\mathbf{x})', 'k(\\mathbf{x}, \\mathbf{x}_j)', 'x_j']
          },
          bug: {
            wrongLatex: 'h(\\mathbf{x}) = f_k\\!\\left(\\sum_j w_{kj}\\,\\phi_j(\\mathbf{x})\\right) \\text{ con } \\phi_j \\text{ fissate a priori}',
            prompt: 'Questa formula descrive una LBE a basi fisse, perdendo la caratteristica chiave dell’MLP. Cosa manca in $\\phi_j$?',
            options: ['La dipendenza dai pesi addestrabili $\\phi_j(\\mathbf{x}, \\mathbf{w})$', 'La norma $\\|\\mathbf{w}\\|_2^2$', 'Il fattore $1/l$', 'La funzione $\\arg\\max$'],
            correctIndex: 0,
            explanation: 'Nell’MLP le funzioni di base nascoste $\\phi_j(\\mathbf{x}, \\mathbf{w}) = f_j(\\sum_i w_{ji}x_i)$ sono adattate durante il training tramite i pesi $w_{ji}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\phi_j(\\mathbf{x}, \\mathbf{w})$', desc: 'Funzione di base adattiva realizzata dal $j$-esimo neurone nascosto' },
              { sym: '$w_{ji}, w_{kj}$', desc: 'Pesi ingresso→nascosto (modellano le basi) e nascosto→uscita (combinano le basi)' }
            ],
            validity: 'Rende il modello non lineare nei parametri (perdendo la convessità della loss), ma elimina la scelta manuale del dizionario di basi.',
            sourceRef: 'Slide ML-24 NN-part1 (68–70) · SVM (48)',
            examIds: ['T03', 'T09']
          }
        },
        {
          id: 'u8_uat_eps',
          name: 'Teorema di Approssimazione Universale (Forma ε)',
          examTag: 'Slide NN-p1',
          family: 'risk_vc',
          scenario: 'Vuoi scrivere l’enunciato $\\varepsilon$ del Teorema di Approssimazione Universale (Cybenko/Hornik) per un MLP a 1 strato nascosto su un ipercubo:',
          latex: '\\forall \\varepsilon > 0,\\; \\exists\\, h(\\mathbf{x}) \\text{ t.c. } |f(\\mathbf{x}) - h(\\mathbf{x})| < \\varepsilon \\quad \\forall \\mathbf{x} \\in [0,1]^n',
          blindLatex: '\\forall \\varepsilon > 0,\\; \\exists\\, h(\\mathbf{x}) :\\; |f(\\mathbf{x}) - h(\\mathbf{x})| < \\varepsilon',
          confusables: [
            '\\forall \\varepsilon > 0,\\; \\exists\\, h(\\mathbf{x}) :\\; |f(\\mathbf{x}) - h(\\mathbf{x})| = 0',
            '\\exists \\varepsilon > 0,\\; \\forall h(\\mathbf{x}) :\\; |f(\\mathbf{x}) - h(\\mathbf{x})| < \\varepsilon',
            '\\forall \\varepsilon > 0,\\; \\exists\\, h(\\mathbf{x}) :\\; \\|\\mathbf{w}\\| < \\varepsilon'
          ],
          meaning: 'Un MLP con 1 strato nascosto sigmoidale (e uscita lineare $f_k$) sufficientemente largo può approssimare uniformemente qualsiasi funzione continua su un compatto.',
          notationHint: 'Teorema di ESISTENZA: non dice quante unità nascoste servano né come trovare i pesi (né garantisce generalizzazione!).',
          tokens: ['\\forall \\varepsilon > 0', ',', '\\exists\\, h(\\mathbf{x})', ':', '|f(\\mathbf{x}) - h(\\mathbf{x})| < \\varepsilon'],
          distractors: ['= 0', '\\forall h(\\mathbf{x})'],
          cloze: {
            before: '\\forall \\varepsilon > 0,\\; \\exists\\, h(\\mathbf{x}) \\text{ t.c. } ',
            after: ' \\quad \\forall \\mathbf{x} \\in \\text{ipercubo}',
            answer: '|f(\\mathbf{x}) - h(\\mathbf{x})| < \\varepsilon',
            options: ['|f(\\mathbf{x}) - h(\\mathbf{x})| < \\varepsilon', '|f(\\mathbf{x}) - h(\\mathbf{x})| > \\varepsilon', '|f(\\mathbf{x}) - h(\\mathbf{x})| = 0', 'E_{\\mathrm{emp}} < \\varepsilon']
          },
          bug: {
            wrongLatex: '\\exists \\varepsilon > 0,\\; \\forall h(\\mathbf{x}) :\\; |f(\\mathbf{x}) - h(\\mathbf{x})| < \\varepsilon',
            prompt: 'I quantificatori sono scambiati: così sembrerebbe che OGNI MLP approssimi $f$! Qual è la sequenza corretta?',
            options: ['\\forall \\varepsilon > 0,\\; \\exists\\, h(\\mathbf{x})', '\\forall \\varepsilon > 0,\\; \\forall h(\\mathbf{x})', '\\exists \\varepsilon > 0,\\; \\exists\\, h(\\mathbf{x})', '\\forall \\mathbf{x},\\; h(\\mathbf{x}) = 0'],
            correctIndex: 0,
            explanation: 'Per ogni precisione $\\varepsilon > 0$ arbitrariamente piccola, ESISTE almeno un MLP $h(\\mathbf{x})$ (con abbastanza unità nascoste) che approssima $f$ entro $\\varepsilon$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\varepsilon > 0$', desc: 'Tolleranza arbitraria di approssimazione uniforme sul compatto' },
              { sym: '$f_k$ lineare, $f_j$ sigmoide', desc: 'Ipotesi classica di Cybenko/Hornik (1 strato nascosto)' }
            ],
            validity: 'È un teorema di sola esistenza: non garantisce efficienza (può richiedere numero esponenziale di unità — no-flattening!) né che Backprop trovi i pesi ottimi.',
            sourceRef: 'Slide ML-24 NN-part1 (74)',
            examIds: ['T03']
          }
        },
        {
          id: 'u8_bp_batch_tot',
          name: 'Errore Totale e Aggiornamento Batch Backprop',
          examTag: 'Backprop Notes',
          family: 'backprop_deltas',
          scenario: 'Nelle note LaTeX di Backpropagation, come si collegano l’errore sul singolo pattern $E_p$, l’errore totale $E_{\\mathrm{tot}}$ e la somma dei gradienti batch?',
          latex: 'E_{\\mathrm{tot}} = \\sum_{p} E_p, \\quad E_p = \\frac{1}{2}\\sum_{k=1}^{K}(d_k - o_k)^2, \\quad \\Delta w = \\sum_p \\Delta_p w',
          blindLatex: 'E_p = \\frac{1}{2}\\sum_{k=1}^{K}(d_k - o_k)^2, \\quad \\Delta w = \\sum_p \\Delta_p w',
          confusables: [
            'E_p = \\sum_{k=1}^{K}(d_k - o_k), \\quad \\Delta w = \\prod_p \\Delta_p w',
            'E_p = \\frac{1}{2}\\sum_{k=1}^{K}(d_k - o_k)^2, \\quad \\Delta w = \\max_p \\Delta_p w',
            'E_p = \\frac{1}{K}\\sum_{k=1}^{K}|d_k - o_k|, \\quad \\Delta w = \\sum_p \\Delta_p w'
          ],
          meaning: 'Per linearità della derivata, il gradiente batch totale è la somma dei contributi $\\Delta_p w_{tu} = \\delta_t o_u$ su tutti i pattern (con $w_{tu}^{\\mathrm{new}} = w_{tu} + \\eta\\Delta w_{tu}$, inclusi i bias $w_{t0}$ con $o_0 = 1$).',
          notationHint: 'Il fattore $1/2$ in $E_p$ semplifica il $2$ che scende dalla derivata del quadrato.',
          tokens: ['E_p = \\frac{1}{2}\\sum_{k=1}^{K}(d_k - o_k)^2', ',', '\\Delta w = \\sum_p \\Delta_p w'],
          distractors: ['\\prod_p \\Delta_p w', '(d_k - o_k)'],
          cloze: {
            before: 'E_{\\mathrm{tot}} = \\sum_p E_p \\implies \\Delta w = -\\frac{\\partial E_{\\mathrm{tot}}}{\\partial w} = ',
            after: '',
            answer: '\\sum_p \\Delta_p w',
            options: ['\\sum_p \\Delta_p w', '\\prod_p \\Delta_p w', '\\max_p \\Delta_p w', '\\Delta_1 w']
          },
          bug: {
            wrongLatex: 'E_{\\mathrm{tot}} = \\sum_p E_p \\implies \\Delta w = \\prod_p \\Delta_p w',
            prompt: 'La derivata di una somma NON è il prodotto delle derivate! Correggi la composizione batch:',
            options: ['\\prod_p \\to \\sum_p', '\\Delta_p w \\to E_p', 'E_{\\mathrm{tot}} \\to E_p', 'w \\to \\delta'],
            correctIndex: 0,
            explanation: 'Per linearità della derivata, $-\\frac{\\partial}{\\partial w}(\\sum_p E_p) = \\sum_p (-\\frac{\\partial E_p}{\\partial w}) = \\sum_p \\Delta_p w$.'
          },
          anatomy: {
            symbols: [
              { sym: '$E_p$', desc: 'Errore quadratico (con $1/2$) sulle $K$ unità di uscita per il pattern $p$' },
              { sym: '$\\Delta_p w_{tu} = \\delta_t o_u$', desc: 'Contributo locale del pattern $p$; per il bias $w_{t0}$ vale $o_0 = 1 \\implies \\Delta_p w_{t0} = \\delta_t$' }
            ],
            validity: 'Vale esattamente per l’aggiornamento batch; nella versione on-line si aggiorna subito dopo ciascun $\\Delta_p w$.',
            sourceRef: 'ML_24_Backpropagation_notes_latex (p. 2–3, 5)',
            examIds: ['T03', 'T09']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_bp_magic_fact',
          examTag: 'Slide NN-p1 & BP Notes',
          prompts: [
            'Cos’è la "magic factorization" della Backpropagation e come riduce la complessità computazionale rispetto al calcolo ingenuo delle derivate?',
            'Quali due proprietà algoritmiche rendono praticabile la Backpropagation su reti con milioni/miliardi di pesi?',
            'In che senso la Backpropagation è un algoritmo distinto sia dal modello (MLP) sia dalla regola di aggiornamento dei pesi?'
          ],
          correctVariants: [
            'Riutilizza i $\\delta$ all’indietro ("magic factorization"), tagliando il costo da $O(\\#W^2)$ a $O(\\#W)$ con calcolo locale; BP dà solo il gradiente.',
            'Evita ricalcoli riducendo il costo da $O(\\#W^2)$ a $O(\\#W)$ via aggiornamenti locali; BP è il calcolo del gradiente, separato da MLP e GD.',
            'Grazie alla fattorizzazione dei $\\delta$ il costo passa da $O(\\#W^2)$ a $O(\\#W)$ (es. $10^{18} \\to 10^9$) usando solo informazioni locali ai nodi adiacenti.'
          ],
          plausibleDistractors: [
            'La magic factorization inverte la matrice Hessiana $\\#W \\times \\#W$ in tempo $O(\\#W^3)$ per trovare subito il minimo globale.',
            'Backpropagation è il nome dell’architettura della rete neurale, mentre MLP è l’algoritmo che calcola le derivate parziali.',
            'Backpropagation calcola ogni derivata indipendentemente con costo $O(\\#W^2)$ richiedendo la conoscenza globale di tutti i pesi in ogni nodo.',
            'La magic factorization elimina il bisogno di calcolare le derivate delle funzioni di attivazione $f\'(\\mathrm{net})$.',
            'Backpropagation funziona solo con aggiornamento on-line e non può sommare i gradienti in modalità batch.'
          ],
          explanation: 'Slide NN-part1 (87) & Backprop Notes (p. 3, 6): magic factorization $O(\\#W^2) \\to O(\\#W)$, computazione locale con effetto globale, e separazione netta tra modello (NN), gradiente (BP) e update rule.'
        },
        {
          type: 'concept_card',
          id: 'cc_mlp_vs_lbe_svm',
          examTag: 'Slide NN-p1 & SVM',
          prompts: [
            'Qual è la differenza strutturale fondamentale tra un MLP e modelli come Linear Basis Expansion (LBE) o SVM in termini di funzioni di base?',
            'Perché le slide contrappongono l’MLP ai "dictionary approaches" come LBE e SVM?',
            'Come cambiano le funzioni di base e la convessità della loss passando da LBE/SVM a un MLP?'
          ],
          correctVariants: [
            'LBE e SVM usano basi fisse (problema convesso); l’MLP apprende basi adattive $\\phi_j(\\mathbf{x},\\mathbf{w})$ ma ha loss non convessa.',
            'MLP adatta le basi ai dati (representation learning, non convesso); LBE/SVM fissano basi o kernel mantenendo ottimizzazione convessa.',
            'Basi adattive apprese (MLP, non convesso) contro basi fisse a priori (LBE/SVM, convesso).'
          ],
          plausibleDistractors: [
            'L’MLP usa sempre funzioni di base fisse definite da un kernel RBF, mentre le SVM apprendono le basi tramite backpropagation.',
            'Sia l’MLP sia la LBE hanno una funzione di loss strettamente convessa con un unico minimo globale.',
            'Le SVM hanno sempre più strati nascosti adattivi di un MLP grazie al kernel trick.',
            'L’MLP non può usare funzioni di base non lineari nello strato nascosto, a differenza della LBE.',
            'LBE e SVM apprendono automaticamente nuove rappresentazioni intermedie su più livelli gerarchici.'
          ],
          explanation: 'Slide NN-part1 (68–70) & SVM (48): MLP = basi adattive (non convesso); LBE/SVM = basi/kernel fissi (convesso).'
        },
        {
          type: 'concept_card',
          id: 'cc_nn_smoothness_loading',
          examTag: 'Slide NN-p1',
          prompts: [
            'Qual è l’inductive bias delle reti neurali con Backpropagation secondo le slide, e cosa afferma il Loading Problem di Judd (1990)?',
            'Che tipo di funzioni privilegia un MLP con pesi piccoli iniziali e qual è la complessità teorica del Loading Problem?',
            'Cosa dimostra il risultato di Judd (1990) sul training di una rete neurale fissata e quale bias guida la Backpropagation?'
          ],
          correctVariants: [
            'Inductive bias = smoothness (pesi piccoli + attivazioni lisce); il Loading Problem (esistenza pesi su rete fissa) è NP-completo (Judd 1990).',
            'Le NN con BP prediligono funzioni lisce (smoothness bias); trovare pesi per un TR su architettura fissata (Loading Problem) è NP-completo.',
            'Smoothness come preferenza di ricerca (da pesi piccoli verso complessità crescente) e NP-completezza del Loading Problem (Judd 1990).'
          ],
          plausibleDistractors: [
            'Il Loading Problem di Judd (1990) dimostra che la Backpropagation trova sempre il minimo globale in tempo polinomiale.',
            'L’inductive bias delle reti neurali è l’approssimazione a gradini discontinui identica a 1-NN.',
            'Il Loading Problem riguarda il caricamento da disco dei mini-batch nella memoria della GPU.',
            'Le reti neurali con Backpropagation sono prive di qualsiasi inductive bias perché sono approssimatori universali.',
            'Judd (1990) provò che una rete con 1 strato nascosto non può mai fittare un dataset linearmente separabile.'
          ],
          explanation: 'Slide NN-part1 (78, 84): inductive bias = smoothness; Judd (1990) dimostra che il Loading Problem è NP-completo.'
        },
        {
          type: 'concept_card',
          id: 'cc_nn_var_vcdim',
          examTag: 'Slide NN-p1/2',
          prompts: [
            'Perché le slide definiscono una Rete Neurale addestrata con gradiente uno "spazio di ipotesi a dimensione variabile"?',
            'Come evolve la capacità effettiva (VC-dim) di un MLP partito da pesi piccoli al crescere delle epoche di addestramento?',
            'Quale legame collega i pesi iniziali piccoli di un MLP alla Structural Risk Minimization (SRM)?'
          ],
          correctVariants: [
            'Da pesi piccoli le sigmoidi sono lineari (bassa capacità); crescendo con le epoche aumenta la VC effettiva (SRM implicita).',
            'Ad architettura fissa i pesi crescono con le epoche passando da regime lineare a non lineare: l’Early Stopping seleziona la capacità.',
            'La rete parte quasi lineare e aumenta la propria capacità effettiva con le epoche, realizzando una catena annidata in stile SRM.'
          ],
          plausibleDistractors: [
            'Perché durante la Backpropagation la rete aggiunge automaticamente nuovi strati nascosti a ogni epoca.',
            'Perché la dimensione dello spazio di input $n$ varia casualmente da un’epoca alla successiva.',
            'Perché la VC-dimension effettiva di una rete neurale diminuisce monotonicamente fino a zero al crescere delle epoche.',
            'Perché i pesi grandi all’inizio mantengono la rete lineare e diventano più piccoli alla fine del training.',
            'Perché l’architettura di un MLP non ha alcuna relazione con la capacità effettiva controllata dall’Early Stopping.'
          ],
          explanation: 'Slide NN-part1 (76) & NN-part2 (15, 50): pesi piccoli $\\implies$ zona lineare (bassa capacità) $\\to$ crescita epoche/pesi $\\implies$ capacità crescente (SRM implicita via Early Stopping).'
        }
      ]
    },

    // =========================================================================
    // UNIT 9 — Addestramento Reti Neurali (ML-24-NN-part2)
    // =========================================================================
    9: {
      extraSummaryPoints: [
        'Inizializzazione fan-in / Glorot–Bengio: $w \\sim \\mathcal{U}[-1/\\sqrt{\\text{fan-in}}, +1/\\sqrt{\\text{fan-in}}]$ con $b=0$ per evitare saturazione.',
        'Ottimizzatori: Batch vs SGD vs Mini-batch (shuffling!), Nesterov Momentum (valuta gradiente in $\\mathbf{w}+\\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$), Linear LR decay, AdaGrad/RMSProp/Adam, R-prop (solo segno).',
        'In alta dimensione i punti di sella dominano: Newton vi resta attratto, GD sfugge. Cascade Correlation cresce in modo costruttivo massimizzando la covarianza $S$.'
      ],
      formulas: [
        {
          id: 'u9_glorot_init',
          name: 'Inizializzazione Fan-in (Glorot–Bengio)',
          examTag: 'Slide NN-p2',
          family: 'gd_updates',
          scenario: 'Vuoi inizializzare casualmente i pesi di uno strato nascosto evitando che $\\mathrm{net}$ saturi al crescere del numero di ingressi (fan-in):',
          latex: 'w \\sim \\mathcal{U}\\!\\left[-\\frac{1}{\\sqrt{\\text{fan-in}}},\\, +\\frac{1}{\\sqrt{\\text{fan-in}}}\\right], \\qquad b = 0',
          blindLatex: 'w \\sim \\mathcal{U}\\!\\left[-\\frac{1}{\\sqrt{\\text{fan-in}}},\\, +\\frac{1}{\\sqrt{\\text{fan-in}}}\\right], \\quad b = 0',
          confusables: [
            'w \\sim \\mathcal{U}[-\\text{fan-in},\\, +\\text{fan-in}], \\quad b = 1',
            'w = 0 \\;\\forall w, \\quad b = \\frac{1}{\\text{fan-in}}',
            'w \\sim \\mathcal{U}\\!\\left[-\\frac{1}{\\text{fan-in}^2},\\, +\\frac{1}{\\text{fan-in}^2}\\right], \\quad b = 0'
          ],
          meaning: 'Scalare il range iniziale inversamente al fan-in (es. $\\text{range}\\cdot\\frac{2}{\\text{fan-in}}$ o Glorot–Bengio $\\pm 1/\\sqrt{\\text{fan-in}}$) mantiene $\\mathrm{net}$ nella zona lineare attiva della sigmoide e rompe la simmetria.',
          notationHint: 'Mai inizializzare tutti i pesi uguali (es. tutti 0): i neuroni nascosti resterebbero identici per simmetria!',
          tokens: ['w \\sim \\mathcal{U}', '[-\\frac{1}{\\sqrt{\\text{fan-in}}},', '+\\frac{1}{\\sqrt{\\text{fan-in}}}]', ',', 'b = 0'],
          distractors: ['\\sqrt{\\text{fan-in}}', 'w = 0'],
          cloze: {
            before: 'w \\sim \\mathcal{U}\\!\\left[-\\frac{1}{',
            after: '},\\, +\\frac{1}{\\sqrt{\\text{fan-in}}}\\right], \\quad b = 0',
            answer: '\\sqrt{\\text{fan-in}}',
            options: ['\\sqrt{\\text{fan-in}}', '\\text{fan-in}^2', 'l', '\\eta']
          },
          bug: {
            wrongLatex: 'w \\sim \\mathcal{U}[-\\sqrt{\\text{fan-in}},\\, +\\sqrt{\\text{fan-in}}], \\quad b = 0',
            prompt: 'Con questo range i pesi CRESCONO al crescere degli ingressi, mandando subito in saturazione la sigmoide! Correggi:',
            options: ['\\sqrt{\\text{fan-in}} \\to \\frac{1}{\\sqrt{\\text{fan-in}}}', 'b = 0 \\to b = 10', '\\mathcal{U} \\to \\delta', 'w \\to \\Delta w'],
            correctIndex: 0,
            explanation: 'Più ingressi (fan-in) si sommano in $\\mathrm{net}$, più piccoli devono essere i singoli pesi: $\\pm 1/\\sqrt{\\text{fan-in}}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\text{fan-in}$', desc: 'Numero di connessioni in ingresso al neurone' },
              { sym: '$b = 0$', desc: 'Bias inizializzati a zero (non c’è problema di simmetria sui bias una volta rotta sui pesi)' }
            ],
            validity: 'Evita sia la simmetria dei neuroni ($w=0$) sia la saturazione iniziale delle attivazioni sigmoidali.',
            sourceRef: 'Slide ML-24 NN-part2 (12)',
            examIds: ['T03']
          }
        },
        {
          id: 'u9_nesterov',
          name: 'Nesterov Accelerated Momentum',
          examTag: 'Slide NN-p2',
          family: 'gd_updates',
          scenario: 'Vuoi correggere l’overshooting del Momentum classico valutando il gradiente nel punto "look-ahead" già spostato dal momentum:',
          latex: '\\Delta\\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E\\big(\\mathbf{w} + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}\\big) + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
          blindLatex: '-\\eta\\,\\nabla E\\big(\\mathbf{w} + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}\\big) + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
          confusables: [
            '-\\eta\\,\\nabla E(\\mathbf{w}) + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
            '-\\eta\\,\\nabla E\\big(\\mathbf{w} - \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}\\big) + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
            '-\\eta\\,\\nabla E\\big(\\mathbf{w} + \\eta\\,\\Delta\\mathbf{w}_{\\mathrm{old}}\\big) - \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}'
          ],
          meaning: 'Applica prima il salto del momentum $\\tilde{\\mathbf{w}} = \\mathbf{w} + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$ e calcola lì il gradiente per correggere la traiettoria in anticipo.',
          notationHint: 'Nota delle slide (NN-p2 37): migliora il tasso di convergenza nel caso BATCH convesso, ma non nel caso puramente stocastico.',
          tokens: ['\\Delta\\mathbf{w}_{\\mathrm{new}}', '=', '-\\eta\\,\\nabla E(\\mathbf{w} + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}})', '+', '\\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}'],
          distractors: ['\\nabla E(\\mathbf{w})', '-\\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}'],
          cloze: {
            before: '\\Delta\\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E\\big(',
            after: '\\big) + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
            answer: '\\mathbf{w} + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
            options: ['\\mathbf{w} + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}', '\\mathbf{w}', '\\mathbf{w} - \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}', '\\mathbf{w} - \\lambda\\mathbf{w}']
          },
          bug: {
            wrongLatex: '\\Delta\\mathbf{w}_{\\mathrm{new}} = -\\eta\\,\\nabla E(\\mathbf{w}) + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}',
            prompt: 'Questa è la formula del Momentum classico, non di Nesterov! Dove va valutato $\\nabla E$ in Nesterov?',
            options: ['Nel punto intermedio $\\mathbf{w} + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}$', 'In $\\mathbf{w} = \\mathbf{0}$', 'In $\\mathbf{w} - 2\\lambda\\mathbf{w}$', 'Solo sull’ultimo strato'],
            correctIndex: 0,
            explanation: 'Nesterov fa prima lo step di inerzia $\\tilde{\\mathbf{w}} = \\mathbf{w} + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$ e poi calcola il gradiente correttivo $\\nabla E(\\tilde{\\mathbf{w}})$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\tilde{\\mathbf{w}} = \\mathbf{w} + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$', desc: 'Punto look-ahead in cui si valuta il gradiente correttivo' },
              { sym: '$\\alpha \\in [0,1)$', desc: 'Coefficiente di momentum' }
            ],
            validity: 'Accelera la convergenza in regime batch riducendo le oscillazioni; nel regime stocastico il vantaggio teorico non è garantito.',
            sourceRef: 'Slide ML-24 NN-part2 (37)',
            examIds: []
          }
        },
        {
          id: 'u9_lr_decay',
          name: 'Decadimento Lineare del Learning Rate',
          examTag: 'Slide NN-p2',
          family: 'gd_updates',
          scenario: 'In addestramento mini-batch vuoi far decadere linearmente il learning rate da $\\eta_0$ fino a $\\eta_\\tau \\approx 0.01\\eta_0$ in $\\tau$ passi:',
          latex: '\\eta_s = (1 - \\gamma)\\eta_0 + \\gamma\\,\\eta_\\tau, \\qquad \\gamma = \\frac{s}{\\tau} \\quad (s \\le \\tau)',
          blindLatex: '(1 - \\gamma)\\eta_0 + \\gamma\\,\\eta_\\tau, \\qquad \\gamma = \\frac{s}{\\tau}',
          confusables: [
            '\\gamma\\,\\eta_0 + (1 - \\gamma)\\eta_\\tau, \\qquad \\gamma = \\frac{s}{\\tau}',
            '\\eta_0 \\cdot \\gamma^s, \\qquad \\gamma = \\frac{\\tau}{s}',
            '(1 + \\gamma)\\eta_0 - \\gamma\\,\\eta_\\tau, \\qquad \\gamma = \\frac{s}{\\tau}'
          ],
          meaning: 'Interpolazione lineare tra $\\eta_0$ (a $s=0$) e $\\eta_\\tau$ (a $s=\\tau$); per $s > \\tau$ si mantiene costante $\\eta_s = \\eta_\\tau$ per rifinire la convergenza senza oscillazioni.',
          notationHint: 'Quando $s=0 \\implies \\gamma=0 \\implies \\eta_0$; quando $s=\\tau \\implies \\gamma=1 \\implies \\eta_\\tau$.',
          tokens: ['\\eta_s', '=', '(1 - \\gamma)\\eta_0', '+', '\\gamma\\,\\eta_\\tau', ',', '\\gamma = \\frac{s}{\\tau}'],
          distractors: ['\\gamma = \\frac{\\tau}{s}', '(1 + \\gamma)\\eta_0'],
          cloze: {
            before: '\\eta_s = (1 - \\gamma)\\eta_0 + \\gamma\\,\\eta_\\tau, \\qquad \\gamma = ',
            after: ' \\quad (s \\le \\tau)',
            answer: '\\frac{s}{\\tau}',
            options: ['\\frac{s}{\\tau}', '\\frac{\\tau}{s}', 's \\cdot \\tau', '\\frac{1}{s}']
          },
          bug: {
            wrongLatex: '\\eta_s = \\gamma\\,\\eta_0 + (1 - \\gamma)\\eta_\\tau, \\qquad \\gamma = \\frac{s}{\\tau}',
            prompt: 'Con questi pesi il learning rate CRESCE da $\\eta_\\tau$ a $\\eta_0$ invece di decadere! Cosa è scambiato?',
            options: ['I pesi di $\\eta_0$ e $\\eta_\\tau$ (serve $(1-\\gamma)\\eta_0 + \\gamma\\eta_\\tau$)', 'Il segno $+$ centrale', 'Il rapporto $s/\\tau$', 'La condizione $s \\le \\tau$'],
            correctIndex: 0,
            explanation: 'A $s=0$ ($\\gamma=0$) deve valere $\\eta_0$ e a $s=\\tau$ ($\\gamma=1$) deve valere $\\eta_\\tau$: quindi $(1-\\gamma)\\eta_0 + \\gamma\\eta_\\tau$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\eta_0, \\eta_\\tau$', desc: 'Learning rate iniziale e finale (tipicamente $\\eta_\\tau \\approx 0.01\\,\\eta_0$)' },
              { sym: '$s, \\tau$', desc: 'Passo corrente e numero di passi del decadimento lineare ($\\gamma = s/\\tau$)' }
            ],
            validity: 'Indispensabile in SGD/mini-batch: un $\\eta$ alto all’inizio accelera, un $\\eta$ piccolo alla fine smorza il rumore stocastico intorno al minimo.',
            sourceRef: 'Slide ML-24 NN-part2 (38)',
            examIds: []
          }
        },
        {
          id: 'u9_decoupled_wd',
          name: 'Regola Disaccoppiata (η, α, λ) e Scaling λ Mini-Batch',
          examTag: 'Slide NN-p2',
          family: 'regularization',
          scenario: 'Vuoi separare il Weight Decay $\\lambda$ dalla memoria del Momentum $\\alpha$ e scalare correttamente $\\lambda$ quando passi da Batch a Mini-Batch di taglia $mb$:',
          latex: '\\Delta w_{tu} = \\eta\\,\\delta_t o_u + \\alpha\\,\\Delta w_{tu}^{\\mathrm{old}}, \\quad w_{tu}^{\\mathrm{new}} = w_{tu} + \\Delta w_{tu} - \\lambda w_{tu}, \\quad \\lambda_{\\mathrm{mb}} = \\lambda\\frac{mb}{l}',
          blindLatex: 'w_{tu}^{\\mathrm{new}} = w_{tu} + (\\eta\\delta_t o_u + \\alpha\\Delta w_{tu}^{\\mathrm{old}}) - \\lambda w_{tu}, \\quad \\lambda_{\\mathrm{mb}} = \\lambda\\frac{mb}{l}',
          confusables: [
            'w_{tu}^{\\mathrm{new}} = w_{tu} + (\\eta\\delta_t o_u + \\alpha\\Delta w_{tu}^{\\mathrm{old}}) + \\lambda w_{tu}, \\quad \\lambda_{\\mathrm{mb}} = \\lambda\\frac{l}{mb}',
            '\\Delta w_{tu} = \\eta\\delta_t o_u - \\lambda w_{tu} + \\alpha\\Delta w_{tu}^{\\mathrm{old}}, \\quad \\lambda_{\\mathrm{mb}} = \\lambda\\cdot l',
            'w_{tu}^{\\mathrm{new}} = w_{tu} + \\Delta w_{tu} - \\lambda w_{tu}, \\quad \\lambda_{\\mathrm{mb}} = \\lambda\\frac{l}{mb}'
          ],
          meaning: 'Disaccoppiare $-\\lambda w_{tu}$ da $\\Delta w_{tu}$ evita che il momentum accumuli anche il decadimento; in mini-batch si scala $\\lambda_{\\mathrm{mb}} = \\lambda\\cdot mb/l$ per mantenere lo stesso decadimento per epoca.',
          notationHint: 'NN-p2 slide 60–63: nota la differenza rispetto alla forma accoppiata in cui $-\\lambda w_{tu}$ entra nella memoria $\\Delta w^{\\mathrm{old}}$.',
          tokens: ['w_{tu}^{\\mathrm{new}} = w_{tu} + \\Delta w_{tu} - \\lambda w_{tu}', ',', '\\lambda_{\\mathrm{mb}} = \\lambda\\frac{mb}{l}'],
          distractors: ['\\lambda\\frac{l}{mb}', '+\\lambda w_{tu}'],
          cloze: {
            before: '\\text{Passando da Batch a Mini-Batch di taglia } mb:\\quad \\lambda_{\\mathrm{mb}} = ',
            after: '',
            answer: '\\lambda\\frac{mb}{l}',
            options: ['\\lambda\\frac{mb}{l}', '\\lambda\\frac{l}{mb}', '\\lambda \\cdot mb', '\\frac{\\lambda}{mb}']
          },
          bug: {
            wrongLatex: '\\lambda_{\\mathrm{mb}} = \\lambda\\frac{l}{mb}',
            prompt: 'In un’epoca ci sono $l/mb$ aggiornamenti: moltiplicare $\\lambda$ per $l/mb$ amplificherebbe il weight decay di $(l/mb)^2$! Qual è lo scaling corretto?',
            options: ['\\lambda\\frac{mb}{l}', '\\lambda \\cdot l', '\\frac{\\lambda}{l \\cdot mb}', '\\lambda^2'],
            correctIndex: 0,
            explanation: 'Poiché in un’epoca fai $l/mb$ update, ciascun update deve applicare una frazione $mb/l$ del decadimento batch: $\\lambda_{\\mathrm{mb}} = \\lambda\\cdot mb/l$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\Delta w_{tu}$', desc: 'Aggiornamento di data-term + momentum (senza $\\lambda$ nella memoria)' },
              { sym: '$\\lambda_{\\mathrm{mb}} = \\lambda\\frac{mb}{l}$', desc: 'Fattore di scaling per preservare la regolarizzazione per epoca tra batch e mini-batch' }
            ],
            validity: 'Evita che il momentum amplifichi indesideratamente il weight decay di $1/(1-\\alpha)$ e mantiene coerente la grid search di $\\lambda$ al variare di $mb$.',
            sourceRef: 'Slide ML-24 NN-part2 (60–63)',
            examIds: ['T05']
          }
        },
        {
          id: 'u9_cc_cov',
          name: 'Cascade Correlation: Covarianza S e Gradiente',
          examTag: 'Slide NN-p2',
          family: 'backprop_deltas',
          scenario: 'In Cascade Correlation vuoi addestrare un’unità candidata massimizzando la correlazione $S$ tra la sua uscita $o_p$ e l’errore residuo $E_{p,k}$ della rete:',
          latex: 'S = \\sum_k \\left|\\sum_p (o_p - \\bar{o})(E_{p,k} - \\bar{E}_k)\\right|, \\qquad \\frac{\\partial S}{\\partial w_j} = \\sum_k \\mathrm{sgn}(S_k)\\sum_p (E_{p,k} - \\bar{E}_k)f\'(\\mathrm{net}_{p,h})I_{p,j}',
          blindLatex: '\\sum_k \\left|\\sum_p (o_p - \\bar{o})(E_{p,k} - \\bar{E}_k)\\right|',
          confusables: [
            '\\frac{1}{2}\\sum_p \\sum_k (d_{p,k} - o_{p,k})^2',
            '\\sum_k \\sum_p (o_p - \\bar{o})^2 + \\lambda\\|\\mathbf{w}\\|^2',
            '\\sum_k \\left|\\sum_p o_p \\cdot d_{p,k}\\right|'
          ],
          meaning: 'La candidata massimizza (in gradient ASCENT $+\\partial S/\\partial w_j$) la covarianza tra la propria uscita e l’errore residuo delle uscite correnti, senza backprop attraverso gli strati nascosti congelati.',
          notationHint: 'Notazione slide 71: $E_{p,k} = o_{p,k} - d_{p,k}$; si usa **gradient ascent** ($+\\eta\\,\\partial S/\\partial w_j$) perché vogliamo MASSIMIZZARE $S$!',
          tokens: ['S', '=', '\\sum_k', '\\left|\\sum_p (o_p - \\bar{o})(E_{p,k} - \\bar{E}_k)\\right|'],
          distractors: ['(d_{p,k} - o_{p,k})^2', '-\\frac{\\partial S}{\\partial w_j}'],
          cloze: {
            before: 'S = \\sum_k \\left|\\sum_p (o_p - \\bar{o})',
            after: '\\right|',
            answer: '(E_{p,k} - \\bar{E}_k)',
            options: ['(E_{p,k} - \\bar{E}_k)', '(o_p - \\bar{o})', 'I_{p,j}', 'f\'(\\mathrm{net}_{p,h})']
          },
          bug: {
            wrongLatex: 'w_j^{\\mathrm{new}} = w_j - \\eta\\,\\frac{\\partial S}{\\partial w_j}',
            prompt: 'In Cascade Correlation vogliamo MASSIMIZZARE la covarianza $S$ con l’errore residuo: cosa è sbagliato in questa regola?',
            options: ['Il segno meno $-$ (serve gradient ASCENT $+\\eta\\,\\partial S/\\partial w_j$)', 'Il fattore $\\eta$', 'La derivata rispetto a $w_j$', 'L’obiettivo $S$'],
            correctIndex: 0,
            explanation: 'Poiché $S$ va MASSIMIZZATA, l’unità candidata si addestra con **gradient ascent**: $w_j^{\\mathrm{new}} = w_j + \\eta\\,\\partial S/\\partial w_j$.'
          },
          anatomy: {
            symbols: [
              { sym: '$o_p, \\bar{o}$', desc: 'Uscita dell’unità candidata sul pattern $p$ e sua media su $TR$' },
              { sym: '$E_{p,k}, \\bar{E}_k$', desc: 'Errore residuo $o_{p,k}-d_{p,k}$ sull’uscita $k$ e sua media' },
              { sym: '$\\mathrm{sgn}(S_k)$', desc: 'Segno della correlazione sull’uscita $k$ (derivata del valore assoluto)' }
            ],
            validity: 'Addestra un solo strato alla volta (veloce, nessun vanishing gradient), ma l’approccio greedy può generare reti profonde che overfittano.',
            sourceRef: 'Slide ML-24 NN-part2 (65–72)',
            examIds: []
          }
        },
        {
          id: 'u9_preproc_ema',
          name: 'Preprocessing Input e Momentum EMA',
          examTag: 'Slide NN-p2',
          family: 'gd_updates',
          scenario: 'Come si standardizzano / riscalano gli input in $[0,1]$ prima di una NN, e come si scrive il Momentum come media mobile esponenziale in mini-batch?',
          latex: 'v_{\\mathrm{std}} = \\frac{v - \\mathrm{mean}}{\\mathrm{std}}, \\quad v_{[0,1]} = \\frac{v - \\min}{\\max - \\min}, \\quad \\mathrm{grad} = \\alpha\\,\\mathrm{grad} + (1-\\alpha)\\,\\mathrm{grad}_{\\mathrm{now}}',
          blindLatex: '\\frac{v - \\mathrm{mean}}{\\mathrm{std}}, \\quad \\frac{v - \\min}{\\max - \\min}, \\quad \\alpha\\,\\mathrm{grad} + (1-\\alpha)\\,\\mathrm{grad}_{\\mathrm{now}}',
          confusables: [
            '\\frac{v - \\min}{\\mathrm{std}}, \\quad \\frac{v}{\\max}, \\quad \\alpha\\,\\mathrm{grad} + \\alpha\\,\\mathrm{grad}_{\\mathrm{now}}',
            '\\frac{v + \\mathrm{mean}}{\\mathrm{std}}, \\quad \\frac{v - \\max}{\\min}, \\quad (1-\\alpha)\\,\\mathrm{grad} - \\alpha\\,\\mathrm{grad}_{\\mathrm{now}}',
            '\\frac{v - \\mathrm{mean}}{\\max - \\min}, \\quad \\frac{v - \\mathrm{mean}}{\\mathrm{std}^2}, \\quad \\mathrm{grad} + \\mathrm{grad}_{\\mathrm{now}}'
          ],
          meaning: 'Standardizzazione e rescaling portano le feature su scale confrontabili (calcolando mean/std/min/max SOLO sul $TR$!); la forma EMA smorza le fluttuazioni stocastiche del gradiente.',
          notationHint: 'Attenzione al leakage: i parametri $\\mathrm{mean}, \\mathrm{std}, \\min, \\max$ si stimano solo su $TR$ e si riapplicano identici a $VL$ e $TS$.',
          tokens: ['v_{\\mathrm{std}} = \\frac{v - \\mathrm{mean}}{\\mathrm{std}}', ',', '\\mathrm{grad} = \\alpha\\,\\mathrm{grad} + (1-\\alpha)\\,\\mathrm{grad}_{\\mathrm{now}}'],
          distractors: ['\\frac{v + \\mathrm{mean}}{\\mathrm{std}}', '\\alpha\\,\\mathrm{grad}_{\\mathrm{now}}'],
          cloze: {
            before: '\\mathrm{grad}_{\\mathrm{EMA}} = \\alpha\\,\\mathrm{grad} + ',
            after: '\\,\\mathrm{grad}_{\\mathrm{now}}',
            answer: '(1 - \\alpha)',
            options: ['(1 - \\alpha)', '\\alpha', '(1 + \\alpha)', '\\frac{1}{\\alpha}']
          },
          bug: {
            wrongLatex: 'v_{[0,1]} = \\frac{v - \\max}{\\max - \\min}',
            prompt: 'Questa trasformazione mappa $[\\min, \\max]$ in $[-1, 0]$ invece di $[0, 1]$! Quale termine al numeratore va corretto?',
            options: ['v - \\max \\to v - \\min', '\\max - \\min \\to \\max + \\min', 'v \\to \\mathrm{mean}', 'v_{[0,1]} \\to v_{\\mathrm{std}}'],
            correctIndex: 0,
            explanation: 'Per mappare $v=\\min \\mapsto 0$ e $v=\\max \\mapsto 1$ si sottrae il minimo al numeratore: $(v - \\min)/(\\max - \\min)$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathrm{mean}, \\mathrm{std}$', desc: 'Media e deviazione standard calcolate sul SOLO training set' },
              { sym: '$\\alpha, 1-\\alpha$', desc: 'Pesi della media mobile esponenziale (somma $=1$)' }
            ],
            validity: 'Input su scale molto diverse producono superfici di errore ellittiche allungate che rallentano drasticamente la discesa del gradiente.',
            sourceRef: 'Slide ML-24 NN-part2 (36, 74)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_wd_batch_vs_mb',
          examTag: 'Slide NN-p2',
          prompt: 'Ordina i 4 passaggi per passare in modo coerente da aggiornamento Batch a Mini-Batch (scaling di $\\eta$ e $\\lambda$):',
          steps: [
            'In Batch LMS si sommano $l$ gradienti in 1 solo update per epoca: per svincolare $\\eta$ da $l$ si usa $\\eta\' = \\eta / l$.',
            'In Mini-Batch di taglia $mb$, un’epoca esegue $l / mb$ aggiornamenti distinti (dopo aver fatto shuffling del $TR$).',
            'Poiché il weight decay $-\\lambda w$ si applica a ogni update, in un’epoca verrebbe applicato $l/mb$ volte in più.',
            'Per mantenere la stessa regolarizzazione per epoca si scala $\\lambda_{\\mathrm{mb}} = \\lambda \\cdot \\frac{mb}{l}$ (e si disaccoppia $-\\lambda w$ dal momentum).'
          ],
          explanation: 'Slide NN-part2 (17–24, 60–63): shuffling + scaling $\\eta/l$ e $\\lambda_{\\mathrm{mb}} = \\lambda\\cdot mb/l$ garantiscono comportamento coerente tra batch e mini-batch.'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_batch_sgd_mb',
          examTag: 'Slide NN-p2',
          prompts: [
            'Confrontando Batch, On-line (SGD) e Mini-Batch nelle slide NN-part2, qual è il vantaggio di scalabilità di SGD/MB e perché serve lo shuffling?',
            'Perché SGD/Mini-Batch possono addestrare su milioni di dati con costo quasi indipendente da $l$, e quale rischio nasce senza shuffling?',
            'Quali compromessi governano la scelta tra Batch, On-line e Mini-Batch nell’addestramento delle reti neurali?'
          ],
          correctVariants: [
            'Batch segue il gradiente esatto ma scala male; SGD/Mini-Batch fanno molti passi per epoca (scalabili) ma richiedono shuffling.',
            'Mini-Batch bilancia efficienza parallela (GPU) e rumore utile per uscire da minimi poco profondi; lo shuffling rompe eventuali ordinamenti dei dati che farebbero oscillare i pesi.',
            'In SGD/Mini-Batch il costo per update non dipende dalla taglia totale $l$ del dataset, ma l’ordine dei pattern va mescolato (shuffling) per evitare drift.'
          ],
          plausibleDistractors: [
            'L’aggiornamento Batch è sempre più veloce su dataset da milioni di esempi perché non richiede il calcolo delle derivate.',
            'Lo shuffling serve soltanto nell’aggiornamento Batch completo, perché la somma dei gradienti dipende dall’ordine dei pattern.',
            'In modalità On-line (SGD) è impossibile convergere verso una buona soluzione anche usando un learning rate decrescente.',
            'Mini-Batch elimina completamente la necessità di scegliere il learning rate $\\eta$ e il weight decay $\\lambda$.',
            'Nell’aggiornamento On-line il gradiente sul singolo pattern coincide sempre col gradiente esatto sull’intero dataset.'
          ],
          explanation: 'Slide NN-part2 (17–24, 32): SGD/MB scalano indipendentemente da $l$ e beneficiano del rumore stocastico, ma richiedono shuffling contro il drift.'
        },
        {
          type: 'concept_card',
          id: 'cc_adaptive_opt',
          examTag: 'Slide NN-p2',
          prompts: [
            'Quale caratteristica distingue gli ottimizzatori adattivi (AdaGrad, RMSProp, Adam) e R-prop rispetto al GD classico con $\\eta$ scalare unico?',
            'Come opera R-prop rispetto al Momentum classico, e quale famiglia include AdaGrad, RMSProp e Adam nelle slide NN-part2?',
            'Qual è l’idea di fondo dei metodi Adaptive Learning Rate (AdaGrad, RMSProp, Adam) e di R-prop?'
          ],
          correctVariants: [
            'Adattano il passo per singolo peso (AdaGrad/RMSProp/Adam sui gradienti quadrati); R-prop usa solo il SEGNO del gradiente.',
            'Learning rate separato per peso (AdaGrad somma gradienti², RMSProp media mobile, Adam + momentum); R-prop usa solo il segno.',
            'Superano il singolo $\\eta$ adattando il passo per peso (AdaGrad/RMSProp/Adam); R-prop guarda solo il segno del gradiente.'
          ],
          plausibleDistractors: [
            'Adam e RMSProp calcolano esattamente la matrice Hessiana inversa a ogni mini-batch con costo $O(\\#W^3)$.',
            'R-prop moltiplica il gradiente per la norma $\\|\\mathbf{w}\\|_1$ per indurre sparsità automatica come Lasso.',
            'AdaGrad e Adam fissano lo stesso identico learning rate costante su tutti i pesi disattivando qualsiasi adattamento.',
            'Nesterov Momentum e R-prop funzionano esclusivamente per addestrare Support Vector Machines nel duale.',
            'RMSProp usa solo il segno del gradiente, mentre R-prop è un metodo del secondo ordine basato su Newton.'
          ],
          explanation: 'Slide NN-part2 (37–41): Adaptive LR per peso (AdaGrad, RMSProp, Adam) + Quick-prop e R-prop (solo segno del gradiente).'
        },
        {
          type: 'polar_tf',
          id: 'ptf_saddle_newton',
          examTag: 'Slide NN-p2',
          trueVersion: {
            isTrue: true,
            statement: 'Nelle reti neurali ad alta dimensione i punti di sella crescono esponenzialmente e il metodo di Newton puro rischia di esserne attratto, mentre la discesa del gradiente empiricamente ne sfugge.',
            reasons: [
              'Newton cerca ogni punto con $\\nabla E = \\mathbf{0}$ (incluse le selle ad autovalori misti), mentre GD/SGD scivola lungo curvature negative.',
              'Perché in alta dimensione la discesa del gradiente calcola l’inversa esatta dell’Hessiana a ogni passo.',
              'Perché i punti di sella esistono solo nelle funzioni quadratiche strettamente convesse a 1 variabile.'
            ],
            correctReason: 0,
            explanation: 'VERO (NN-part2 slide 42–44): in alta dimensione le selle dominano sui minimi locali; Newton (2° ordine) punta a $\\nabla E=0$ (attratto dalle selle), GD/SGD sfugge lungo le direzioni negative.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Nelle reti neurali ad alta dimensione il metodo di Newton puro evita automaticamente i punti di sella perché punta sempre verso il minimo globale.',
            reasons: [
              'Newton cerca $\\nabla E=\\mathbf{0}$ senza distinguere minimi da selle (attraendolo verso le selle, oltre al costo dell’Hessiana).',
              'Perché nelle reti neurali ad alta dimensione non esistono né punti di sella né minimi locali.',
              'Perché il metodo di Newton non utilizza mai derivate del secondo ordine.'
            ],
            correctReason: 0,
            explanation: 'FALSO (NN-part2 slide 42–44): Newton è attratto dalle selle e costa troppo ($O(\\#W^3)$); in pratica si usano GD/SGD o metodi approssimati (LM, CG, BFGS).'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_cascade_corr',
          examTag: 'Slide NN-p2',
          prompts: [
            'Come costruisce la rete l’algoritmo Cascade Correlation (approccio costruttivo) e quali pro/contro ha rispetto a un MLP fisso?',
            'Qual è il ruolo del "freezing" dei pesi nascosti e del pool di candidati nella Cascade Correlation?',
            'Perché Cascade Correlation evita la Backpropagation profonda ma rischia comunque overfitting?'
          ],
          correctVariants: [
            'Aggiunge 1 unità alla volta in cascata (massimizzando covarianza $S$ con l’errore) congelando i pesi precedenti: veloce ma greedy.',
            'Costruttivo (opposto al pruning): congela le unità esistenti e allena 1 strato per volta (veloce), ma crea reti profonde e greedy.',
            'Costruisce l’architettura dinamicamente: ogni nuova unità riceve tutti gli input e tutte le unità precedenti, viene scelta da un pool massimizzando $S$ e poi congelata.'
          ],
          plausibleDistractors: [
            'Cascade Correlation parte da una rete sovradimensionata e rimuove iterativamente i pesi vicini a zero (pruning).',
            'Cascade Correlation riaddestra end-to-end tutti gli strati nascosti con Backpropagation dopo ogni unità aggiunta.',
            'Cascade Correlation sceglie i pesi delle nuove unità in modo puramente casuale senza mai ottimizzarli (come RVFL).',
            'Cascade Correlation è un algoritmo non supervisionato che costruisce una griglia 2D di prototipi topologici.',
            'Cascade Correlation garantisce matematicamente l’assenza di overfitting fermandosi sempre a 1 unità nascosta.'
          ],
          explanation: 'Slide NN-part2 (65–72): costruttivo (vs pruning), pool di candidati che massimizza $S$, freezing dei pesi nascosti $\\implies$ veloce ma greedy (rischio overfitting).'
        },
        {
          type: 'polar_tf',
          id: 'ptf_reg_convergence',
          examTag: 'Slide NN-p2',
          trueVersion: {
            isTrue: true,
            statement: 'La regolarizzazione (es. Weight Decay $\\lambda$) serve a controllare la capacità/VC-dimension del modello per generalizzare meglio, e NON a rendere più liscia o veloce la curva di convergenza del training.',
            reasons: [
              '$\\lambda$ limita $\\|\\mathbf{w}\\|^2$ (bias–varianza/SRM, escluso $w_0$), mentre la convergenza dipende da $\\eta$, momentum e preprocessing.',
              'Perché la regolarizzazione modifica solo il Validation Set senza toccare mai la Loss di training.',
              'Perché $\\lambda$ deve sempre essere scelto negativo per accelerare la convergenza.'
            ],
            correctReason: 0,
            explanation: 'VERO (NN-part2 slide 58–60): la regolarizzazione controlla capacità/overfitting, non la velocità/stabilità di convergenza (e il bias $w_0$ si esclude).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Lo scopo principale del Weight Decay ($\\lambda$) nell’addestramento di un MLP è stabilizzare le oscillazioni della curva di convergenza sostituendo la scelta del learning rate $\\eta$.',
            reasons: [
              'Malinteso segnalato nelle slide: $\\lambda$ controlla la capacità (generalizzazione/SRM), non la convergenza (gestita da $\\eta$ e momentum).',
              'Perché il Weight Decay serve esclusivamente ad aumentare la norma $\\|\\mathbf{w}\\|^2$ durante il training.',
              'Perché il Weight Decay si applica solo al termine di bias $w_0$ lasciando invariati gli altri pesi.'
            ],
            correctReason: 0,
            explanation: 'FALSO (NN-part2 slide 58–60): mai confondere il ruolo di $\\lambda$ (capacità/generalizzazione) con quello di $\\eta$/momentum (convergenza).'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_es_patience_targets',
          examTag: 'Slide NN-p2',
          prompts: [
            'Come si gestisce l’Early Stopping quando la curva di Validation oscilla (Patience & Backtracking), e perché in classificazione con sigmoide si usano spesso target $0.9/0.1$ anziché $1/0$?',
            'A cosa servono Patience e Backtracking nell’Early Stopping e quale problema causano target esattamente $0$ e $1$ su una sigmoide?',
            'Quali due accorgimenti pratici consiglia NN-part2 per Early Stopping e codifica dei target sigmoidali?'
          ],
          correctVariants: [
            'Patience attende più epoche e Backtracking ripristina il minimo VL; target $0.9/0.1$ evitano pesi infiniti verso gli asintoti sigmoidali.',
            'Patience evita stop prematuri sul rumore di VL (ripristinando il best via Backtracking); target $0.9/0.1$ prevengono saturazione/pesi enormi.',
            'Early Stopping salva il miglior checkpoint con Patience + Backtracking; target $0.9/0.1$ evitano di spingere $\\|\\mathbf{w}\\|\\to\\infty$.'
          ],
          plausibleDistractors: [
            'Patience significa fissare un numero rigido di 10 epoche per tutti i modelli senza salvare i pesi precedenti.',
            'I target $0.9/0.1$ servono solo quando si usa la funzione ReLU in regressione continua.',
            'Usare target esattamente $0$ e $1$ con la sigmoide impedisce ai pesi di crescere oltre $0.5$.',
            'Il Backtracking consiste nel ricalcolare la matrice inversa di Hessiano sul Test Set finale.',
            'Nell’Early Stopping si tengono sempre i pesi dell’ultima epoca anche se il Validation Error è salito.'
          ],
          explanation: 'Slide NN-part2 (47, 52, 75): Patience + Backtracking sul miglior VL; target $0.9/0.1$ (o $\\pm 0.9$ per tanh) evitano saturazione asintotica e crescita illimitata dei pesi.'
        },
        {
          type: 'concept_card',
          id: 'cc_multi_minima_xai',
          examTag: 'Slide NN-p2',
          prompts: [
            'Perché nell’addestramento di un MLP NON è necessario raggiungere il minimo globale di $R_{\\mathrm{emp}}$, e cos’è il problema Black-Box / XAI?',
            'Come si affrontano i minimi locali multipli in una NN e quali tecniche di Explainable AI (XAI) citano le slide NN-part2?',
            'Che legame esiste tra minimi locali, multi-trial e spiegabilità (XAI) nelle slide di NN-part2?'
          ],
          correctVariants: [
            'Il minimo globale di $R_{\\mathrm{emp}}$ spesso è overfitting (stop a $\\nabla\\neq 0$, 5–10 multi-trial); la Black-Box si affronta con XAI (sensitivity, LRP).',
            'Conta generalizzare, non azzerare $R_{\\mathrm{emp}}$ (multi-trial per media/varianza); la natura Black-Box motiva tecniche XAI (sensitivity, LRP).',
            'Non serve il minimo globale di training (overfitting); multi-trial gestisce la non-convessità, mentre la Black-Box richiede XAI (sensitivity, LRP).'
          ],
          plausibleDistractors: [
            'È sempre indispensabile raggiungere il minimo globale esatto di $R_{\\mathrm{emp}}$ altrimenti un MLP non può generalizzare.',
            'Le reti neurali sono modelli completamente trasparenti e più interpretabili di una regressione lineare su 2 variabili.',
            'LRP (Layer-wise Relevance Propagation) è un algoritmo di ottimizzazione che sostituisce Adam e Momentum.',
            'Il problema Black-Box si risolve automaticamente aumentando il numero di strati nascosti oltre 100.',
            'Un MLP con attivazioni sigmoidali ha sempre un unico minimo globale quindi il multi-trial è inutile.'
          ],
          explanation: 'Slide NN-part2 (14–15, 49, 84–87): il minimo globale di $R_{\\mathrm{emp}}$ spesso overfitta (ci si ferma a $\\nabla E \\neq 0$); limite Black-Box $\\to$ XAI (sensitivity analysis, LRP).'
        }
      ]
    },

    // =========================================================================
    // UNIT 10 — SVM, Kernel e SVR (ML-24-SVM & SVM-other info)
    // =========================================================================
    10: {
      extraSummaryPoints: [
        'Condizioni KKT (Soft-Margin): $\\alpha_i(d_i(\\mathbf{w}^T\\mathbf{x}_i+b)+\\xi_i-1)=0$, $\\mu_i\\xi_i=0$ $\\implies$ $0 < \\alpha_i < C$ sul margine ($\\xi_i=0$), $\\alpha_i=C$ dentro/oltre il margine ($\\xi_i\\ge 0$).',
        'Predizione kernelizzata SVM: $h(\\mathbf{x})=\\mathrm{sign}(\\sum_i \\alpha_{o,i} d_i k(\\mathbf{x},\\mathbf{x}_i) + b_o)$; SVR: $h(\\mathbf{x})=\\sum_i (\\alpha_i-\\alpha\'_i)k(\\mathbf{x}_i,\\mathbf{x})$.',
        'Folklore SVM: (1) SVM NON risolve la curse of dimensionality nello spazio di input; (2) gli SV non sono garantiti sparsi (42–45% negli esempi); (3) $(C,\\gamma)$ vanno cercati congiuntamente.'
      ],
      formulas: [
        {
          id: 'u10_kkt_svm',
          name: 'Condizioni di Kuhn–Tucker (KKT) e Classificazione SV',
          examTag: 'Slide SVM',
          family: 'svm_objectives',
          scenario: 'Vuoi scrivere le condizioni di complementarità KKT per SVM Soft-Margin e distinguere gli Support Vector sul bordo da quelli dentro/oltre il margine:',
          latex: '\\alpha_i\\big(d_i(\\mathbf{w}^T\\mathbf{x}_i + b) + \\xi_i - 1\\big) = 0, \\quad \\mu_i\\xi_i = 0, \\quad 0 < \\alpha_i < C \\Rightarrow \\xi_i = 0',
          blindLatex: '\\alpha_i\\big(d_i(\\mathbf{w}^T\\mathbf{x}_i + b) + \\xi_i - 1\\big) = 0, \\quad \\mu_i\\xi_i = 0',
          confusables: [
            '\\alpha_i\\big(d_i(\\mathbf{w}^T\\mathbf{x}_i + b) - \\xi_i - 1\\big) = 1, \\quad \\mu_i\\xi_i = C',
            '\\alpha_i\\big(d_i(\\mathbf{w}^T\\mathbf{x}_i + b) + \\xi_i\\big) = 0, \\quad \\alpha_i + \\mu_i = 0',
            '\\sum_i \\alpha_i d_i = 1, \\quad 0 < \\alpha_i < C \\Rightarrow \\xi_i > 1'
          ],
          meaning: 'Se $\\alpha_i=0$ il punto è ben classificato fuori dal margine (non è SV); se $0 < \\alpha_i < C$ allora $\\xi_i=0$ (SV esattamente sul bordo del margine, usato per calcolare $b_o$); se $\\alpha_i=C$ allora $\\xi_i\\ge 0$ (dentro/oltre il margine).',
          notationHint: 'Nel caso Hard-Margin ($\\xi_i=0$): $\\alpha_i(d_i(\\mathbf{w}^T\\mathbf{x}_i+b) - 1) = 0$. Ricorda inoltre $\\alpha_i + \\mu_i = C$.',
          tokens: ['\\alpha_i\\big(d_i(\\mathbf{w}^T\\mathbf{x}_i + b) + \\xi_i - 1\\big) = 0', ',', '\\mu_i\\xi_i = 0'],
          distractors: ['= 1', '-\\xi_i'],
          cloze: {
            before: '\\alpha_i\\big(d_i(\\mathbf{w}^T\\mathbf{x}_i + b) + \\xi_i - 1\\big) = 0 \\implies 0 < \\alpha_i < C \\Rightarrow ',
            after: '',
            answer: '\\xi_i = 0',
            options: ['\\xi_i = 0', '\\xi_i > 1', '\\alpha_i = 0', 'b = 0']
          },
          bug: {
            wrongLatex: '0 < \\alpha_i < C \\implies \\xi_i > 0 \\text{ (punto misclassificato)}',
            prompt: 'Per KKT ($\\alpha_i + \\mu_i = C$ e $\\mu_i\\xi_i = 0$), cosa vale davvero per $\\xi_i$ quando $0 < \\alpha_i < C$?',
            options: ['\\xi_i = 0', '\\xi_i = C', '\\xi_i = 1', '\\mu_i = 0'],
            correctIndex: 0,
            explanation: 'Se $\\alpha_i < C$, allora $\\mu_i = C - \\alpha_i > 0$; per $\\mu_i\\xi_i = 0$ segue obbligatoriamente $\\xi_i = 0$ (SV sul bordo, ideale per ricavare $b_o$).'
          },
          anatomy: {
            symbols: [
              { sym: '$\\alpha_i = 0$', desc: 'Punto fuori dal margine (non Support Vector, non influenza $\\mathbf{w}_o$)' },
              { sym: '$0 < \\alpha_i < C$', desc: 'SV libero sul margine ($\\xi_i=0$, $d_i(\\mathbf{w}^T\\mathbf{x}_i+b)=1$)' },
              { sym: '$\\alpha_i = C$', desc: 'SV vincolato: dentro la fascia del margine ($0<\\xi_i\\le 1$) o misclassificato ($\\xi_i>1$)' }
            ],
            validity: 'Condizioni necessarie e sufficienti di ottimalità per il problema QP convesso della SVM.',
            sourceRef: 'Slide ML-24 SVM (20, 31)',
            examIds: ['T02', 'T09']
          }
        },
        {
          id: 'u10_svm_pred',
          name: 'Ricostruzione w_o, Bias b_o e Predizione Kernel SVM',
          examTag: 'Slide SVM',
          family: 'svm_objectives',
          scenario: 'Una volta trovati i moltiplicatori ottimi $\\alpha_{o,i}$ nel duale, come esprimi $\\mathbf{w}_o$, il bias $b_o$ e la funzione di classificazione kernelizzata $h(\\mathbf{x})$?',
          latex: '\\mathbf{w}_o = \\sum_{i=1}^{N} \\alpha_{o,i} d_i \\mathbf{x}_i, \\quad b_o = d_j - \\sum_{i=1}^{N}\\alpha_{o,i} d_i k(\\mathbf{x}_i, \\mathbf{x}_j), \\quad h(\\mathbf{x}) = \\mathrm{sign}\\!\\left(\\sum_{i=1}^{N}\\alpha_{o,i} d_i k(\\mathbf{x}, \\mathbf{x}_i) + b_o\\right)',
          blindLatex: '\\mathrm{sign}\\!\\left(\\sum_{i=1}^{N} \\alpha_{o,i}\\, d_i\\, k(\\mathbf{x}, \\mathbf{x}_i) + b_o\\right)',
          confusables: [
            '\\mathrm{sign}\\!\\left(\\sum_{i=1}^{N} \\alpha_{o,i}\\, k(\\mathbf{x}, \\mathbf{x}_i) + b_o\\right)',
            '\\mathrm{sign}\\!\\left(\\sum_{i=1}^{N} d_i\\, k(\\mathbf{x}, \\mathbf{x}_i) - b_o\\right)',
            '\\sum_{i=1}^{N} \\alpha_{o,i}^2\\, d_i\\, k(\\mathbf{x}, \\mathbf{x}_i) + b_o'
          ],
          meaning: 'Solo i Support Vector ($\\alpha_{o,i} > 0$) contribuiscono alla somma; il bias $b_o$ si ricava da un qualunque SV libero ($0 < \\alpha_j < C$) dove $d_j(\\mathbf{w}_o^T\\Phi(\\mathbf{x}_j)+b_o)=1$.',
          notationHint: 'Nota: la predizione dipende SOLO dal kernel $k(\\mathbf{x}, \\mathbf{x}_i)$, mai dalla mappa esplicita $\\Phi(\\mathbf{x})$!',
          tokens: ['h(\\mathbf{x})', '=', '\\mathrm{sign}\\!\\Big(', '\\sum_{i=1}^{N}', '\\alpha_{o,i} d_i k(\\mathbf{x}, \\mathbf{x}_i)', '+ b_o', '\\Big)'],
          distractors: ['\\alpha_{o,i}^2', '\\Phi(\\mathbf{x})'],
          cloze: {
            before: 'h(\\mathbf{x}) = \\mathrm{sign}\\!\\left(\\sum_{i=1}^{N} ',
            after: '\\,k(\\mathbf{x}, \\mathbf{x}_i) + b_o\\right)',
            answer: '\\alpha_{o,i} d_i',
            options: ['\\alpha_{o,i} d_i', '\\alpha_{o,i}', 'd_i', '\\xi_i d_i']
          },
          bug: {
            wrongLatex: 'h(\\mathbf{x}) = \\mathrm{sign}\\!\\left(\\sum_{i=1}^{N} \\alpha_{o,i}\\, k(\\mathbf{x}, \\mathbf{x}_i) + b_o\\right)',
            prompt: 'Manca un fattore fondamentale dentro la sommatoria (senza il quale tutti gli SV spingono nello stesso verso positivo!). Qual è?',
            options: ['L’etichetta $d_i \\in \\{-1, +1\\}$', 'Il fattore $1/N$', 'La variabile slack $\\xi_i$', 'Il parametro $C$'],
            correctIndex: 0,
            explanation: 'Poiché $\\alpha_{o,i} \\ge 0$, è l’etichetta $d_i \\in \\{-1, +1\\}$ a dare il segno di ciascun Support Vector: $\\sum_i \\alpha_{o,i} d_i k(\\mathbf{x}, \\mathbf{x}_i) + b_o$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\alpha_{o,i} > 0$', desc: 'Moltiplicatori ottimi non nulli (solo gli Support Vector entrano nella somma)' },
              { sym: '$b_o$', desc: 'Bias calcolato da uno SV libero $0 < \\alpha_j < C$ (spesso mediato sugli SV liberi)' },
              { sym: '$k(\\mathbf{x}, \\mathbf{x}_i)$', desc: 'Kernel valutato tra la query $\\mathbf{x}$ e lo Support Vector $\\mathbf{x}_i$' }
            ],
            validity: 'Il costo di inferenza è proporzionale al numero di Support Vector $N_{SV}$, non alla dimensione (anche infinita) dello spazio delle feature.',
            sourceRef: 'Slide ML-24 SVM (18, 22–23, 32, 46–47)',
            examIds: ['T02', 'T09']
          }
        },
        {
          id: 'u10_svm_dual_soft',
          name: 'Problema Duale SVM Soft-Margin / Kernel',
          examTag: 'Slide SVM',
          family: 'svm_objectives',
          scenario: 'Come cambia il problema duale SVM passando dal caso Hard-Margin lineare al caso Soft-Margin con Kernel $k(\\mathbf{x}_i, \\mathbf{x}_j)$?',
          latex: '\\max_{\\boldsymbol{\\alpha}} \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i,j=1}^{N}\\alpha_i\\alpha_j d_i d_j k(\\mathbf{x}_i,\\mathbf{x}_j) \\quad \\text{s.t. } \\sum_{i=1}^{N}\\alpha_i d_i = 0,\\; 0 \\le \\alpha_i \\le C',
          blindLatex: '\\max_{\\boldsymbol{\\alpha}} \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j k(\\mathbf{x}_i,\\mathbf{x}_j), \\quad 0 \\le \\alpha_i \\le C',
          confusables: [
            '\\max_{\\boldsymbol{\\alpha}} \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j k(\\mathbf{x}_i,\\mathbf{x}_j) + C\\sum_i\\xi_i, \\quad \\alpha_i \\ge 0',
            '\\min_{\\boldsymbol{\\alpha}} \\sum_{i=1}^{N}\\alpha_i + \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j k(\\mathbf{x}_i,\\mathbf{x}_j), \\quad 0 \\le \\alpha_i \\le C',
            '\\max_{\\boldsymbol{\\alpha}} \\sum_{i=1}^{N}\\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j k(\\mathbf{x}_i,\\mathbf{x}_j), \\quad \\alpha_i \\ge C'
          ],
          meaning: 'Le variabili slack $\\xi_i$ scompaiono dalla funzione obiettivo del duale! L’unica traccia di Soft-Margin è il tetto superiore $\\alpha_i \\le C$ (box constraint), mentre $\\mathbf{x}_i^T\\mathbf{x}_j$ diventa $k(\\mathbf{x}_i, \\mathbf{x}_j)$.',
          notationHint: 'Meraviglia del duale Soft-Margin: $Q(\\boldsymbol{\\alpha})$ ha forma identica all’Hard-Margin, cambia solo $0 \\le \\alpha_i \\le C$!',
          tokens: ['\\max_{\\boldsymbol{\\alpha}}', '\\sum_i\\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j k(\\mathbf{x}_i,\\mathbf{x}_j)', ',', '0 \\le \\alpha_i \\le C'],
          distractors: ['+ C\\sum_i\\xi_i', '\\alpha_i \\ge C'],
          cloze: {
            before: '\\text{Vincolo su } \\alpha_i \\text{ nel duale SVM Soft-Margin: } \\sum_i \\alpha_i d_i = 0, \\quad ',
            after: '',
            answer: '0 \\le \\alpha_i \\le C',
            options: ['0 \\le \\alpha_i \\le C', '\\alpha_i \\ge 0', '\\alpha_i \\ge C', '-C \\le \\alpha_i \\le C']
          },
          bug: {
            wrongLatex: '\\max_{\\boldsymbol{\\alpha}} \\sum_i \\alpha_i - \\frac{1}{2}\\sum_{i,j}\\alpha_i\\alpha_j d_i d_j k(\\mathbf{x}_i,\\mathbf{x}_j) + C\\sum_i\\xi_i \\quad (\\alpha_i \\ge 0)',
            prompt: 'Nel duale Soft-Margin le slack $\\xi_i$ NON compaiono nella funzione obiettivo: come entra invece $C$?',
            options: ['Come limite superiore nei vincoli: $0 \\le \\alpha_i \\le C$', 'Come moltiplicatore davanti al kernel $C\\cdot k(\\mathbf{x}_i,\\mathbf{x}_j)$', 'Nel vincolo di uguaglianza $\\sum_i \\alpha_i d_i = C$', 'Sostituendo $\\max$ con $\\min$'],
            correctIndex: 0,
            explanation: 'Derivando la Lagrangiana rispetto a $\\xi_i$ si ottiene $C - \\alpha_i - \\mu_i = 0$, che elimina $\\xi_i$ da $Q(\\boldsymbol{\\alpha})$ imponendo $0 \\le \\alpha_i \\le C$.'
          },
          anatomy: {
            symbols: [
              { sym: '$0 \\le \\alpha_i \\le C$', desc: 'Box constraint: limita l’influenza massima di ogni singolo pattern (inclusi gli outlier)' },
              { sym: '$k(\\mathbf{x}_i, \\mathbf{x}_j)$', desc: 'Matrice di Gram $N\\times N$ (semidefinita positiva per il teorema di Mercer)' }
            ],
            validity: 'Problema di programmazione quadratica convesso di dimensione $N$: ottimo globale unico, scalabilità limitata da $N\\times N$.',
            sourceRef: 'Slide ML-24 SVM (30, 45)',
            examIds: ['T02', 'T09']
          }
        },
        {
          id: 'u10_svr_constraints',
          name: 'Vincoli Primali e Predizione Kernelizzata SVR',
          examTag: 'Slide SVM',
          family: 'svm_objectives',
          scenario: 'In Support Vector Regression ($\\varepsilon$-insensitive), quali sono i due vincoli del tubo $\\pm\\varepsilon$ con slack $\\xi_i, \\xi\'_i$ e la formula di predizione finale?',
          latex: 'd_i - \\mathbf{w}^T\\Phi(\\mathbf{x}_i) \\le \\varepsilon + \\xi_i, \\quad \\mathbf{w}^T\\Phi(\\mathbf{x}_i) - d_i \\le \\varepsilon + \\xi\'_i, \\quad h(\\mathbf{x}) = \\sum_{i=1}^{N}(\\alpha_i - \\alpha\'_i)\\,k(\\mathbf{x}_i,\\mathbf{x})',
          blindLatex: '|d_i - \\mathbf{w}^T\\Phi(\\mathbf{x}_i)| \\le \\varepsilon + \\xi_i^{(*)}, \\qquad h(\\mathbf{x}) = \\sum_{i=1}^{N}(\\alpha_i - \\alpha\'_i)\\,k(\\mathbf{x}_i,\\mathbf{x})',
          confusables: [
            'd_i(\\mathbf{w}^T\\Phi(\\mathbf{x}_i) + b) \\ge 1 - \\xi_i, \\qquad h(\\mathbf{x}) = \\mathrm{sign}\\!\\left(\\sum_i \\alpha_i d_i k(\\mathbf{x}_i,\\mathbf{x})\\right)',
            'd_i - \\mathbf{w}^T\\Phi(\\mathbf{x}_i) \\ge \\varepsilon - \\xi_i, \\qquad h(\\mathbf{x}) = \\sum_i (\\alpha_i + \\alpha\'_i)\\,k(\\mathbf{x}_i,\\mathbf{x})',
            'd_i - \\mathbf{w}^T\\Phi(\\mathbf{x}_i) \\le \\varepsilon - \\xi_i, \\qquad h(\\mathbf{x}) = \\sum_i \\alpha_i \\alpha\'_i\\,k(\\mathbf{x}_i,\\mathbf{x})'
          ],
          meaning: 'Le due slack non negative $\\xi_i, \\xi\'_i$ misurano gli scarti sopra e sotto il tubo $\\varepsilon$-insensitive; la predizione usa i coefficienti firmati $\\gamma_i = \\alpha_i - \\alpha\'_i$ solo sugli SV esterni al tubo.',
          notationHint: 'I punti dentro il tubo ($|d_i - y_i| < \\varepsilon$) hanno $\\alpha_i = \\alpha\'_i = 0$ (non sono Support Vector $\\implies$ sparsità!).',
          tokens: ['h(\\mathbf{x})', '=', '\\sum_{i=1}^{N}', '(\\alpha_i - \\alpha\'_i)', 'k(\\mathbf{x}_i, \\mathbf{x})'],
          distractors: ['(\\alpha_i + \\alpha\'_i)', '\\mathrm{sign}'],
          cloze: {
            before: '\\text{Predizione SVR kernelizzata: } h(\\mathbf{x}) = \\sum_{i=1}^{N} ',
            after: '\\,k(\\mathbf{x}_i, \\mathbf{x})',
            answer: '(\\alpha_i - \\alpha\'_i)',
            options: ['(\\alpha_i - \\alpha\'_i)', '(\\alpha_i + \\alpha\'_i)', '\\alpha_i d_i', '(\\xi_i + \\xi\'_i)']
          },
          bug: {
            wrongLatex: 'h(\\mathbf{x}) = \\sum_{i=1}^{N}(\\alpha_i + \\alpha\'_i)\\,k(\\mathbf{x}_i, \\mathbf{x})',
            prompt: 'Poiché $\\alpha_i, \\alpha\'_i \\ge 0$, questa somma potrebbe solo aggiungere contributi positivi! Quale segno va tra $\\alpha_i$ e $\\alpha\'_i$?',
            options: ['\\alpha_i - \\alpha\'_i', '\\alpha_i \\cdot \\alpha\'_i', '\\alpha_i / \\alpha\'_i', '\\mathrm{sign}(\\alpha_i + \\alpha\'_i)'],
            correctIndex: 0,
            explanation: 'I due vincoli sopra/sotto il tubo $\\varepsilon$ entrano con segni opposti nella Lagrangiana, dando $\\gamma_i = \\alpha_i - \\alpha\'_i$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\xi_i, \\xi\'_i \\ge 0$', desc: 'Slack rispettivamente sopra ($d_i > y_i + \\varepsilon$) e sotto ($y_i > d_i + \\varepsilon$) il tubo' },
              { sym: '$\\gamma_i = \\alpha_i - \\alpha\'_i$', desc: 'Peso duale dello SV in regressione ($0 \\le \\alpha_i, \\alpha\'_i \\le C$, mai entrambi $>0$)' }
            ],
            validity: 'Aumentare $\\varepsilon$ allarga il tubo riducendo il numero di Support Vector (modello più liscio e sparso).',
            sourceRef: 'Slide ML-24 SVM (56–60)',
            examIds: ['T07']
          }
        },
        {
          id: 'u10_kernel_dist',
          name: 'Distanza Indotta da un Kernel nel Feature Space',
          examTag: 'Slide SVM-other',
          family: 'kernels',
          scenario: 'Vuoi calcolare la distanza Euclidea $\\|\\Phi(s) - \\Phi(t)\\|$ nello spazio delle feature usando esclusivamente il kernel $k$ (Kernelization di distanze/K-NN/K-Means):',
          latex: 'd_k(s, t) = \\sqrt{k(s, s) - 2k(s, t) + k(t, t)}',
          blindLatex: '\\sqrt{k(s, s) - 2k(s, t) + k(t, t)}',
          confusables: [
            '\\sqrt{k(s, s) + 2k(s, t) + k(t, t)}',
            'k(s, s) - 2k(s, t) + k(t, t)',
            '\\sqrt{k(s, t) - k(s, s) - k(t, t)}'
          ],
          meaning: 'Espandendo $\\|\\Phi(s)-\\Phi(t)\\|^2 = \\langle\\Phi(s),\\Phi(s)\\rangle - 2\\langle\\Phi(s),\\Phi(t)\\rangle + \\langle\\Phi(t),\\Phi(t)\\rangle$ si calcolano distanze su stringhe, alberi e grafi senza mai costruire $\\Phi$.',
          notationHint: 'Base della "Kernelization" (SVM-other info 15, 18): permette di usare i kernel anche in K-NN, K-Means e SOM!',
          tokens: ['d_k(s, t)', '=', '\\big(', 'k(s, s)', '- 2k(s, t)', '+ k(t, t)', '\\big)^{1/2}'],
          distractors: ['+ 2k(s, t)', '- k(t, t)'],
          cloze: {
            before: 'd_k(s, t) = \\sqrt{k(s, s) ',
            after: ' + k(t, t)}',
            answer: '- 2k(s, t)',
            options: ['- 2k(s, t)', '+ 2k(s, t)', '- k(s, t)', '- 2k(s, s)']
          },
          bug: {
            wrongLatex: 'd_k(s, t) = \\sqrt{k(s, s) + 2k(s, t) + k(t, t)}',
            prompt: 'Con questo segno $d_k(s, s)$ varrebbe $\\sqrt{4k(s,s)} \\neq 0$ invece di $0$! Quale segno è sbagliato?',
            options: ['+ 2k(s, t) \\to - 2k(s, t)', '+ k(t, t) \\to - k(t, t)', 'k(s,s) \\to 0', '\\sqrt{\\cdot} \\to (\\cdot)^2'],
            correctIndex: 0,
            explanation: 'Sviluppando $(\\Phi(s) - \\Phi(t))^2$ il doppio prodotto ha segno negativo: $k(s,s) - 2k(s,t) + k(t,t)$, così $d_k(s,s) = 0$.'
          },
          anatomy: {
            symbols: [
              { sym: '$s, t$', desc: 'Due oggetti qualsiasi (vettori, stringhe, alberi, grafi)' },
              { sym: '$k(s, t) = \\langle\\Phi(s), \\Phi(t)\\rangle$', desc: 'Prodotto scalare implicito nello spazio delle feature' }
            ],
            validity: 'Richiede un kernel valido (semidefinito positivo di Mercer) affinché l’argomento della radice sia $\\ge 0$ e valga la disuguaglianza triangolare.',
            sourceRef: 'Slide ML-24 SVM-other info (15, 18)',
            examIds: []
          }
        },
        {
          id: 'u10_kernel_closure',
          name: 'Chiusura dei Kernel e Kernel Sigmoide',
          examTag: 'Slide SVM',
          family: 'kernels',
          scenario: 'Quali operazioni algebriche preservano la validità di Mercer di due kernel $k_1, k_2$ e come si scrive il Kernel Sigmoide (Two-Layer Perceptron)?',
          latex: 'k_1 + k_2,\\; \\alpha k_1\\;(\\alpha>0),\\; k_1\\cdot k_2 \\text{ validi}; \\qquad k_{\\mathrm{sig}}(\\mathbf{x}, \\mathbf{x}_i) = \\tanh(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i + \\beta_1)',
          blindLatex: 'k_1 + k_2,\\; \\alpha k_1\\;(\\alpha>0),\\; k_1 k_2; \\qquad \\tanh(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i + \\beta_1)',
          confusables: [
            'k_1 - k_2,\\; -\\alpha k_1,\\; k_1 / k_2; \\qquad \\tanh(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i + \\beta_1)',
            'k_1 + k_2,\\; \\alpha k_1\\;(\\alpha \\in \\mathbb{R}),\\; k_1 k_2; \\qquad \\exp(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i)',
            'k_1 + k_2,\\; k_1 k_2; \\qquad \\mathrm{ReLU}(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i + \\beta_1)'
          ],
          meaning: 'Somma, prodotto per scalare positivo $\\alpha>0$ e prodotto puntuale di kernel di Mercer restano kernel validi; il kernel sigmoide $\\tanh(\\beta_0\\mathbf{x}^T\\mathbf{x}_i+\\beta_1)$ soddisfa Mercer SOLO per alcune scelte di $\\beta_0>0, \\beta_1<0$.',
          notationHint: 'Trappola classica: $k_1 - k_2$ o $\\alpha k_1$ con $\\alpha < 0$ NON preservano la semidefinitezza positiva!',
          tokens: ['k_1 + k_2', ',', '\\alpha k_1\\;(\\alpha>0)', ',', 'k_1 k_2', ',', '\\tanh(\\beta_0\\mathbf{x}^T\\mathbf{x}_i + \\beta_1)'],
          distractors: ['k_1 - k_2', '\\alpha < 0'],
          cloze: {
            before: '\\text{Chiusura kernel di Mercer: } k_1 + k_2,\\; k_1 k_2,\\; \\alpha k_1 \\text{ con } ',
            after: '',
            answer: '\\alpha > 0',
            options: ['\\alpha > 0', '\\alpha < 0', '\\alpha \\in \\mathbb{R}', '\\alpha = 0']
          },
          bug: {
            wrongLatex: '\\text{Il kernel sigmoide } \\tanh(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i + \\beta_1) \\text{ soddisfa Mercer } \\forall \\beta_0, \\beta_1 \\in \\mathbb{R}',
            prompt: 'Quale affermazione sul Kernel Sigmoide contraddice la condizione di Mercer nelle slide SVM?',
            options: ['Soddisfa Mercer SOLO per particolari scelte di $\\beta_0 > 0, \\beta_1 < 0$', 'Non dipende mai dal prodotto scalare $\\mathbf{x}^T\\mathbf{x}_i$', 'È sempre identico al kernel RBF', 'Non può essere usato nelle SVM'],
            correctIndex: 0,
            explanation: 'Slide SVM (43, 49): $\\tanh(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i + \\beta_1)$ soddisfa il teorema di Mercer soltanto per alcune combinazioni di $\\beta_0 > 0$ e $\\beta_1 < 0$.'
          },
          anatomy: {
            symbols: [
              { sym: '$k_1+k_2, \\alpha k_1, k_1 k_2$', desc: 'Proprietà di chiusura per costruire nuovi kernel complessi da kernel semplici' },
              { sym: '$\\beta_0 > 0, \\beta_1 < 0$', desc: 'Parametri del kernel sigmoide (valido secondo Mercer solo in regioni ristrette)' }
            ],
            validity: 'La chiusura permette di progettare kernel modulari su domini compositi garantendo a priori la convessità del duale SVM.',
            sourceRef: 'Slide ML-24 SVM (43, 49)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_kkt_sv_types',
          examTag: 'Slide SVM',
          prompt: 'Ordina i 4 passaggi per classificare i punti di training di una SVM Soft-Margin tramite le condizioni KKT:',
          steps: [
            'Scrivere le complementarità KKT: $\\alpha_i(d_i(\\mathbf{w}^T\\mathbf{x}_i+b)+\\xi_i-1)=0$, $\\mu_i\\xi_i=0$ e il vincolo $\\alpha_i + \\mu_i = C$.',
            'Caso $\\alpha_i = 0$: il punto non è uno Support Vector (giace fuori dal margine con $\\xi_i = 0$ e non entra in $\\mathbf{w}_o$).',
            'Caso $0 < \\alpha_i < C$: segue $\\mu_i = C - \\alpha_i > 0 \\implies \\xi_i = 0$, quindi è uno SV libero esattamente sul bordo $d_i(\\mathbf{w}^T\\mathbf{x}_i+b)=1$ (usato per calcolare $b_o$).',
            'Caso $\\alpha_i = C$: $\\mu_i = 0$ consente $\\xi_i \\ge 0$ (SV vincolato: dentro il margine se $0<\\xi_i\\le 1$, misclassificato se $\\xi_i > 1$).'
          ],
          explanation: 'Slide SVM (31–32): dalle 3 relazioni KKT si ottiene la tripartizione esatta tra non-SV, SV liberi sul bordo e SV vincolati dentro/oltre il margine.'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_cover_theorem_svm',
          examTag: 'Slide SVM',
          prompts: [
            'Cosa afferma il Teorema di Cover (evidenziato in rosso nelle slide SVM) e perché giustifica la proiezione non lineare $\\Phi(\\mathbf{x})$?',
            'Quale teorema teorico garantisce che mappare i dati non linearmente in uno spazio ad alta dimensione faciliti la separazione lineare?',
            'Come collega il Teorema di Cover lo spazio di input allo spazio delle feature delle SVM (e delle reti randomizzate)?'
          ],
          correctVariants: [
            'Proiettare non linearmente in uno spazio ad alta dimensione (non denso) aumenta la probabilità di separabilità lineare rispetto a bassa dim.',
            'Cover (1965): una mappa non lineare verso alta dimensionalità aumenta la probabilità di separabilità lineare (base di $\\Phi$ e Kernel Trick).',
            'Proiettare non linearmente in alta dimensione rende più probabile la separabilità lineare (base comune di SVM, LBE, RBF e RVFL/ELM).'
          ],
          plausibleDistractors: [
            'Il Teorema di Cover afferma che qualunque proiezione lineare di dimensione inferiore garantisce sempre margine infinito.',
            'Il Teorema di Cover dimostra che aumentare la dimensione dello spazio delle feature riduce sempre il numero di Support Vector a 2.',
            'Il Teorema di Cover stabilisce che ogni kernel continuo è automaticamente semidefinito positivo (sostituendo Mercer).',
            'Il Teorema di Cover afferma che la separabilità lineare è possibile solo quando la dimensione $m$ è strettamente minore di $n$.',
            'Il Teorema di Cover garantisce che la SVM non possa mai andare in overfitting nello spazio delle feature.'
          ],
          explanation: 'Slide SVM (36, evidenziato in rosso) & Rand (19–20): Teorema di Cover = proiezione non lineare in alta dimensione aumenta la probabilità di separabilità lineare.'
        },
        {
          type: 'concept_card',
          id: 'cc_svm_c_gamma',
          examTag: 'Slide SVM-other',
          prompts: [
            'In una SVM con kernel RBF, cosa accade quando $\\sigma \\to 0$ ($\\gamma$ molto grande) e perché $C$ e $\\gamma$ vanno selezionati congiuntamente?',
            'Perché il bound di Vapnik sul margine NON basta a impedire l’overfitting in una Soft-Margin SVM con kernel RBF?',
            'Come interagiscono $C$ e $\\gamma = 1/(2\\sigma^2)$ nella SVM RBF secondo le slide SVM-other info?'
          ],
          correctVariants: [
            'Per $\\sigma\\to 0$ ($\\gamma$ enorme) la RBF degenera in 1-NN ($\\mathrm{VC}=\\infty$); per $\\sigma$ grande è globale. $C$ ottimo dipende da $\\gamma$ (grid congiunta).',
            'Vapnik non vale con soft-margin/kernel; $\\gamma$ alto crea isole attorno ai punti (1-NN) e il $C$ ottimo cambia al variare di $\\gamma$.',
            'RBF stretto ($\\gamma$ grande) porta verso $\\mathrm{VC}=\\infty$ (overfitting), RBF largo regolarizza; $C$ e $\\gamma$ interagiscono e vanno cercati insieme.'
          ],
          plausibleDistractors: [
            'In una SVM RBF i parametri $C$ e $\\gamma$ sono completamente indipendenti, quindi si può sempre fare selezione sequenziale.',
            'Per $\\sigma \\to 0$ ($\\gamma \\to \\infty$) il confine RBF diventa perfettamente lineare riducendo la VC-dimension a $n+1$.',
            'Grazie al teorema di Vapnik, una SVM RBF con $C$ grande e $\\gamma$ grande non può mai fare overfitting sul training set.',
            'Aumentare $\\sigma$ equivale a diminuire $C$, quindi basta fissare $\\sigma = 1$ su tutti i dataset.',
            'Con il kernel RBF il numero di Support Vector diminuisce sempre fino a 1 quando $\\gamma \\to \\infty$.'
          ],
          explanation: 'Slide SVM-other info (8–10) & SVM (28): RBF con $\\sigma$ piccolo $\\to$ 1-NN ($\\mathrm{VC}=\\infty$); $(C,\\gamma)$ hanno forti cross-effects $\\implies$ grid search congiunta!'
        },
        {
          type: 'polar_tf',
          id: 'ptf_svm_curse_input',
          examTag: 'Slide SVM-other',
          trueVersion: {
            isTrue: true,
            statement: 'Sebbene la SVM gestisca efficacemente spazi delle feature ad altissima (o infinita) dimensione tramite il margine e il kernel, essa NON risolve la curse of dimensionality nello spazio di input originale.',
            reasons: [
              'Feature irrilevanti degradano $\\mathbf{x}^T\\mathbf{x}\'$ e $\\|\\mathbf{x}-\\mathbf{x}\'\\|^2$ nel kernel, peggiorando il test.',
              'Perché le SVM non possono elaborare vettori di input con più di 10 coordinate.',
              'Perché il kernel RBF non può essere calcolato quando la dimensione di input è dispari.'
            ],
            correctReason: 0,
            explanation: 'VERO (SVM-other info slide 5–6): mito da sfatare! La SVM controlla la complessità nel feature space, ma NON è immune dalla curse of dimensionality nello spazio di INPUT.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Grazie al Kernel Trick e alla massimizzazione del margine, una SVM è completamente immune dalla curse of dimensionality nello spazio di input anche aggiungendo migliaia di feature rumorose.',
            reasons: [
              'Feature rumorose inquinano $\\mathbf{x}^T\\mathbf{x}\'$ nel kernel: SVM regge alta dim. nel feature space, non nell’input!',
              'Perché la SVM non usa mai prodotti scalari tra i vettori di input originali.',
              'Perché il Kernel Trick riduce automaticamente a 1 la dimensione dello spazio di input.'
            ],
            correctReason: 0,
            explanation: 'FALSO (SVM-other info slide 5–6): la SVM gestisce bene l’alta dimensionalità del <em>feature space</em>, ma soffre eccome la curse of dimensionality nello <em>spazio di input</em>!'
          }
        },
        {
          type: 'polar_tf',
          id: 'ptf_svm_sparsity',
          examTag: 'Slide SVM-other',
          trueVersion: {
            isTrue: true,
            statement: 'Nelle SVM reali la sparsità degli Support Vector NON è garantita a priori: su problemi complessi (es. misture di Gaussiane) quasi metà dei punti di training può diventare Support Vector.',
            reasons: [
              'Negli esempi delle slide su classi sovrapposte il 42% (Polinomiale) e il 45% (RBF) dei dati di training sono Support Vector!',
              'Perché nelle SVM ogni singolo punto di training deve obbligatoriamente avere $\\alpha_i > 0$.',
              'Perché la sparsità vale solo per il kernel lineare e mai per il kernel RBF.'
            ],
            correctReason: 0,
            explanation: 'VERO (SVM-other info slide 11–12): la sparsità è una proprietà desiderabile ma NON garantita — su classi sovrapposte il 42–45% del TR diventa SV (rallentando anche l’inferenza).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Una proprietà garantita di ogni SVM Soft-Margin è che meno del 5% dei punti di training diventi Support Vector, qualunque sia la sovrapposizione tra le classi.',
            reasons: [
              'Con classi sovrapposte o margine largo molti punti cadono dentro/oltre il margine con $\\alpha_i=C$ (42–45% nelle slide!).',
              'Perché nelle SVM il numero di Support Vector è fissato a priori dall’iperparametro $K$.',
              'Perché il parametro $C$ forza sempre almeno il 95% dei moltiplicatori $\\alpha_i$ a essere negativi.'
            ],
            correctReason: 0,
            explanation: 'FALSO (SVM-other info slide 11–12): su distribuzioni complesse/sovrapposte gli SV possono raggiungere il 42–45% del dataset!'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_kernelization_struct',
          examTag: 'Slide SVM-other',
          prompts: [
            'Cosa si intende per "Kernelization" (Kernel Methods oltre le SVM) e perché è potente su dati strutturati come stringhe, alberi e grafi?',
            'Quale separazione modulare offrono i Kernel Methods quando si affrontano dati non vettoriali (sequenze, alberi, grafi)?',
            'In che modo i kernel permettono di applicare algoritmi di ML a stringhe o grafi senza trasformarli prima in vettori di lunghezza fissa?'
          ],
          correctVariants: [
            'Ogni algoritmo a prodotti scalari/distanze ($d_k$) è kernelizzabile: separa la background knowledge (kernel su strutture) dal solver.',
            'Estende K-NN, K-Means, Ridge o SVM a stringhe/alberi/grafi con una similarità a coppie senza costruire esplicitamente i vettori.',
            'Disaccoppia la rappresentazione del dominio (codificata nel kernel tra coppie di strutture) dall’algoritmo di ottimizzazione/apprendimento.'
          ],
          plausibleDistractors: [
            'La Kernelization consiste nell’aggiungere strati convoluzionali 3×3 a una rete neurale ricorrente.',
            'I kernel possono essere usati esclusivamente dentro la SVM e mai con K-NN, K-Means o Ridge Regression.',
            'Per usare un kernel su alberi o stringhe bisogna prima convertirli obbligatoriamente in un vettore one-hot di dimensione fissa.',
            'I Kernel Methods apprendono automaticamente la funzione di similarità via backpropagation end-to-end sui dati strutturati.',
            'La Kernelization elimina il costo quadratico $N \\times N$ della matrice di Gram.'
          ],
          explanation: 'Slide SVM-other info (13–20): Kernelization = separazione tra background knowledge (nel kernel a coppie su strutture) e solver (anche fuori dalle SVM).'
        },
        {
          type: 'concept_card',
          id: 'cc_svm_comp_vs_nn',
          examTag: 'Slide SVM',
          prompts: [
            'Come scala computazionalmente il duale SVM (SMO / matrice di Gram) rispetto al numero di esempi $N$, e come si confronta architetturalmente con una NN?',
            'Qual è il principale collo di bottiglia delle SVM kernelizzate su grandi dataset ($>20\\,000$ esempi) rispetto a una NN con SGD?',
            'Confrontando SVM e Rete Neurale nelle slide SVM, quali differenze emergono su scalabilità (batch vs SGD), convessità e natura delle unità nascoste?'
          ],
          correctVariants: [
            'Duale SVM è batch con Gram $N\\times N$ (SMO fatica oltre ~20K dati) ma convesso con unità = SV fissi; NN è non convessa ma usa SGD e basi adattive.',
            'Primale scala in $m$, duale in $N^2$ (Gram/SMO); SVM è convessa con unità = SV, NN è non convessa ma usa mini-batch SGD e basi adattive.',
            'SVM: QP convesso, ottimo unico, batch su matrice $N\\times N$ (SMO), unità = SV; NN: non convessa, basi adattive, scalabile a milioni di esempi con SGD/mini-batch.'
          ],
          plausibleDistractors: [
            'Il duale SVM si addestra nativamente in mini-batch online con costo $O(1)$ per pattern, molto più scalabile delle NN.',
            'SMO (Sequential Minimal Optimization) è l’algoritmo che addestra una rete neurale a 100 strati senza backpropagation.',
            'Le SVM hanno sempre molti minimi locali, mentre un MLP garantisce un unico ottimo globale convesso.',
            'Il problema primale SVM scala quadraticamente col numero di esempi $N$, mentre il duale dipende solo dalla dimensione $m$.',
            'In una SVM ogni Support Vector modifica continuamente le proprie coordinate tramite gradient descent.'
          ],
          explanation: 'Slide SVM (21, 25, 48) & SVM-other info (2, 16): Gram $N\\times N$, SMO, batch (limite classico $>20\\text{K}$), ottimo convesso, unità = SV vs NN (SGD, basi adattive).'
        }
      ]
    },

    // =========================================================================
    // UNIT 11 — CNN, Deep Learning e Reti Randomizzate (CNN + Deep + Rand)
    // =========================================================================
    11: {
      extraSummaryPoints: [
        'Vanishing ed Exploding Gradient seguono $\\|\\partial F/\\partial w_l\\| \\approx \\rho^{M-l+1}$ ($\\rho<1$ vs $\\rho>1$); i cliff di exploding si mitigano col Gradient Clipping.',
        'Autoencoder (Undercomplete $\\leftrightarrow$ PCA, Overcomplete, Denoising) + Greedy Layer-Wise Pretraining (Bengio) + Transfer / Multi-Task Learning.',
        'Teorema di Cover fonda RVFL/ELM; Dropout applica il weight-scaling a test time; Deep Double Descent mostra seconda discesa in overparametrizzazione.'
      ],
      extraPlotIds: ['double_descent'],
      formulas: [
        {
          id: 'u11_grad_exp',
          name: 'Legge Esponenziale Vanishing / Exploding Gradient',
          examTag: 'Slide Deep',
          family: 'cnn_deep',
          scenario: 'Se la norma media dello Jacobiano di ogni strato è $\\left\\|\\frac{\\partial F_i}{\\partial \\mathbf{h}_i}\\right\\| \\approx \\rho$, come scala la norma del gradiente al layer $l$ di una rete profonda $M$ strati?',
          latex: '\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\| \\approx \\rho^{M - l + 1} \\qquad (\\rho < 1:\\;\\text{vanishing},\\; \\rho > 1:\\;\\text{exploding})',
          blindLatex: '\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\| \\approx \\rho^{M - l + 1}',
          confusables: [
            '\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\| \\approx \\rho \\cdot (M - l + 1)',
            '\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\| \\approx \\frac{\\rho}{M - l + 1}',
            '\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\| \\approx \\rho^{l - M}'
          ],
          meaning: 'Unifica Vanishing ($\\rho < 1$: il segnale decade esponenzialmente verso i primi strati) ed Exploding ($\\rho > 1$: esplode esponenzialmente creando <em>cliffs</em>).',
          notationHint: 'Più lo strato $l$ è vicino all’ingresso (piccolo $l$), più grande è l’esponente $M - l + 1$!',
          tokens: ['\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\|', '\\approx', '\\rho^{M - l + 1}'],
          distractors: ['\\rho\\cdot(M-l)', '\\rho^{l}'],
          cloze: {
            before: '\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\| \\approx ',
            after: ' \\quad (\\rho < 1 \\Rightarrow \\text{vanishing},\\; \\rho > 1 \\Rightarrow \\text{exploding})',
            answer: '\\rho^{M - l + 1}',
            options: ['\\rho^{M - l + 1}', '\\rho\\cdot(M - l + 1)', '\\frac{\\rho}{M}', '\\rho + M - l']
          },
          bug: {
            wrongLatex: '\\left\\|\\frac{\\partial F}{\\partial w_l}\\right\\| \\approx \\rho\\cdot(M - l + 1)',
            prompt: 'Questa formula prevede una variazione solo lineare con la profondità, sottostimando vanishing ed exploding! Qual è la dipendenza reale?',
            options: ['Esponenziale: $\\rho^{M - l + 1}$', 'Logaritmica: $\\log(\\rho M)$', 'Costante: $\\rho$', 'Quadratica: $\\rho^2$'],
            correctIndex: 0,
            explanation: 'Moltiplicare $M - l + 1$ fattori di norma $\\approx \\rho$ lungo la chain rule produce una crescita o un decadimento ESPONENZIALE $\\rho^{M - l + 1}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\rho$', desc: 'Norma tipica dello Jacobiano per singolo strato $\\|\\partial F_i / \\partial \\mathbf{h}_i\\|$' },
              { sym: '$M - l + 1$', desc: 'Numero di strati attraversati a ritroso dall’uscita $M$ allo strato $l$' }
            ],
            validity: 'Spiega perché i primi strati di una rete profonda imparano lentissimamente ($\\rho<1$) oppure divergono su pareti ripide ($\\rho>1$).',
            sourceRef: 'Slide ML-24 NN-part3-Deep (126)',
            examIds: ['T08', 'T12']
          }
        },
        {
          id: 'u11_grad_clip',
          name: 'Gradient Clipping (Anti-Exploding)',
          examTag: 'Slide Deep',
          family: 'cnn_deep',
          scenario: 'Per impedire che un "cliff" (exploding gradient) faccia saltare i pesi lontanissimo, come limiti la norma del gradiente $\\mathbf{g}$ alla soglia $v$ preservandone la direzione?',
          latex: '\\text{If } \\|\\mathbf{g}\\| > v \\;\\text{ then }\\; \\mathbf{g} \\leftarrow v\\,\\frac{\\mathbf{g}}{\\|\\mathbf{g}\\|}',
          blindLatex: '\\text{If } \\|\\mathbf{g}\\| > v \\;\\text{ then }\\; \\mathbf{g} = v\\,\\frac{\\mathbf{g}}{\\|\\mathbf{g}\\|}',
          confusables: [
            '\\text{If } \\|\\mathbf{g}\\| > v \\;\\text{ then }\\; \\mathbf{g} = \\mathbf{0}',
            '\\text{If } \\|\\mathbf{g}\\| < v \\;\\text{ then }\\; \\mathbf{g} = v\\,\\frac{\\mathbf{g}}{\\|\\mathbf{g}\\|}',
            '\\text{If } \\|\\mathbf{g}\\| > v \\;\\text{ then }\\; \\mathbf{g} = \\frac{\\mathbf{g}}{v\\,\\|\\mathbf{g}\\|}'
          ],
          meaning: 'Riscala il vettore gradiente $\\mathbf{g}$ quando la sua norma supera $v$, mantenendo invariata la direzione $\\mathbf{g}/\\|\\mathbf{g}\\|$ ma fissandone la lunghezza esattamente a $v$.',
          notationHint: 'Rimedio standard contro l’exploding gradient (specialmente in reti profonde e RNN).',
          tokens: ['\\text{If } \\|\\mathbf{g}\\| > v', '\\text{ then }', '\\mathbf{g}', '=', 'v\\,\\frac{\\mathbf{g}}{\\|\\mathbf{g}\\|}'],
          distractors: ['\\|\\mathbf{g}\\| < v', '\\mathbf{0}'],
          cloze: {
            before: '\\text{If } \\|\\mathbf{g}\\| > v \\;\\text{ then }\\; \\mathbf{g} = ',
            after: '',
            answer: 'v\\,\\frac{\\mathbf{g}}{\\|\\mathbf{g}\\|}',
            options: ['v\\,\\frac{\\mathbf{g}}{\\|\\mathbf{g}\\|}', '\\frac{\\mathbf{g}}{v}', '\\mathbf{0}', 'v\\,\\mathbf{g}']
          },
          bug: {
            wrongLatex: '\\text{If } \\|\\mathbf{g}\\| > v \\;\\text{ then }\\; \\mathbf{g} = v\\,\\mathbf{g}',
            prompt: 'Così si moltiplica il gradiente enorme per $v$ invece di normalizzarlo a norma $v$! Cosa manca al denominatore?',
            options: ['La norma $\\|\\mathbf{g}\\|$ (serve $v\\,\\mathbf{g}/\\|\\mathbf{g}\\|$)', 'Il learning rate $\\eta$', 'La soglia $v^2$', 'Il segno meno $-$'],
            correctIndex: 0,
            explanation: 'Dividendo per $\\|\\mathbf{g}\\|$ si ottiene il versore della direzione del gradiente, che moltiplicato per $v$ ha norma esatta $v$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{g}$', desc: 'Vettore gradiente calcolato sullo step corrente' },
              { sym: '$v > 0$', desc: 'Soglia massima consentita per la norma $\\|\\mathbf{g}\\|$' },
              { sym: '$\\mathbf{g}/\\|\\mathbf{g}\\|$', desc: 'Versore che preserva la direzione di discesa senza esplodere sui cliff' }
            ],
            validity: 'Contrasta l’exploding gradient; non risolve il vanishing gradient (dove $\\|\\mathbf{g}\\| \\ll v$).',
            sourceRef: 'Slide ML-24 NN-part3-Deep (124)',
            examIds: []
          }
        },
        {
          id: 'u11_autoencoder',
          name: 'Autoencoder (Encoder f e Decoder g)',
          examTag: 'Slide Deep',
          family: 'cnn_deep',
          scenario: 'Vuoi scrivere le due mappe che compongono un Autoencoder per apprendere una rappresentazione latente $\\mathbf{h}$ ricostruendo l’input $\\mathbf{x}$:',
          latex: '\\mathbf{h} = f(\\mathbf{x}), \\qquad \\mathbf{r} = g(\\mathbf{h}) \\approx \\mathbf{x}',
          blindLatex: '\\mathbf{h} = f(\\mathbf{x}), \\qquad \\mathbf{r} = g(\\mathbf{h})',
          confusables: [
            '\\mathbf{h} = f(\\mathbf{x}, \\mathbf{d}), \\qquad \\mathbf{r} = \\arg\\max g(\\mathbf{h})',
            '\\mathbf{h} = W\\mathbf{x}, \\qquad \\mathbf{r} = \\mathrm{sign}(\\mathbf{h})',
            '\\mathbf{h} = f(\\mathbf{h}_{t-1}), \\qquad \\mathbf{r} = g(\\mathbf{d})'
          ],
          meaning: 'Un Autoencoder è addestrato in modo non supervisionato (o self-supervised) a copiare l’input $\\mathbf{x}$ nell’uscita $\\mathbf{r}=g(f(\\mathbf{x}))$ passando per il codice interno $\\mathbf{h}$.',
          notationHint: 'Undercomplete ($\\dim\\mathbf{h} < \\dim\\mathbf{x}$) con decoder lineare + LMS recupera il sottospazio della PCA!',
          tokens: ['\\mathbf{h} = f(\\mathbf{x})', ',', '\\mathbf{r} = g(\\mathbf{h})', '\\approx \\mathbf{x}'],
          distractors: ['\\approx \\mathbf{d}', '\\mathbf{h} = g(\\mathbf{r})'],
          cloze: {
            before: '\\mathbf{h} = f(\\mathbf{x}), \\qquad \\mathbf{r} = ',
            after: ' \\approx \\mathbf{x}',
            answer: 'g(\\mathbf{h})',
            options: ['g(\\mathbf{h})', 'f(\\mathbf{r})', 'g(\\mathbf{d})', 'f^{-1}(\\mathbf{d})']
          },
          bug: {
            wrongLatex: '\\text{Autoencoder overcomplete senza regolarizzazione } \\implies \\text{ apprende feature utili garantite}',
            prompt: 'Quale problema ha un Autoencoder overcomplete ($\\dim\\mathbf{h} \\ge \\dim\\mathbf{x}$) privo di vincoli di regolarizzazione?',
            options: ['Può imparare la copia banale identità $g(f(\\mathbf{x}))=\\mathbf{x}$ senza estrarre struttura', 'Non può mai ridurre l’errore di ricostruzione sotto 1', 'Coincide automaticamente con la PCA lineare', 'Richiede sempre target di classe etichettati manualmente'],
            correctIndex: 0,
            explanation: 'Senza collo di bottiglia (undercomplete) o regolarizzazione (sparsità / denoising), un Autoencoder overcomplete copia banalmente l’input.'
          },
          anatomy: {
            symbols: [
              { sym: '$f(\\mathbf{x}) = \\mathbf{h}$', desc: 'Encoder: mappa l’input nella rappresentazione latente (codice)' },
              { sym: '$g(\\mathbf{h}) = \\mathbf{r}$', desc: 'Decoder: ricostruisce l’input $\\mathbf{x}$ dal codice $\\mathbf{h}$' }
            ],
            validity: 'Base storica del Greedy Layer-Wise Unsupervised Pretraining (Bengio) e dei Denoising/Variational Autoencoders.',
            sourceRef: 'Slide ML-24 NN-part3-Deep (66–71)',
            examIds: []
          }
        },
        {
          id: 'u11_parity_gates',
          name: 'Parità N-bit: Shallow (2 Strati) vs Deep (log N Strati)',
          examTag: 'Slide Deep',
          family: 'cnn_deep',
          scenario: 'Vuoi quantificare esattamente il guadagno esponenziale di profondità (no-flattening) sulla funzione parità a $N$ bit nelle slide Deep:',
          latex: '\\text{Shallow (2 strati DNF): } 2^{N-1} + 1 \\text{ porte} \\quad \\text{vs} \\quad \\text{Deep (}\\log N\\text{ strati): } 3(N - 1) \\text{ porte}',
          blindLatex: '2^{N-1} + 1 \\;(\\text{2 strati}) \\quad \\text{vs} \\quad 3(N - 1) \\;(\\log N\\text{ strati})',
          confusables: [
            '3(N - 1) \\;(\\text{2 strati}) \\quad \\text{vs} \\quad 2^{N-1} + 1 \\;(\\log N\\text{ strati})',
            'N^2 \\;(\\text{2 strati}) \\quad \\text{vs} \\quad \\log N \\;(\\text{deep})',
            '2^{N} \\;(\\text{2 strati}) \\quad \\text{vs} \\quad 2^{N/2} \\;(\\log N\\text{ strati})'
          ],
          meaning: 'Appiattire la funzione parità a 2 strati costa un numero ESPONENZIALE di porte ($2^{N-1}+1$); un albero binario di XOR profondo $\\log N$ richiede solo $3(N-1)$ porte (lineare in $N$)!',
          notationHint: 'Dimostrazione concreta del principio "Deep = più compatto, non necessariamente più grande" (Less is better).',
          tokens: ['2^{N-1} + 1', '\\;(\\text{2 strati})', '\\text{vs}', '3(N - 1)', '\\;(\\log N\\text{ strati})'],
          distractors: ['N^2', '2^N'],
          cloze: {
            before: '\\text{Parità } N \\text{ bit: } 2^{N-1}+1 \\text{ porte in 2 strati vs } ',
            after: ' \\text{ porte in } \\log N \\text{ strati}',
            answer: '3(N - 1)',
            options: ['3(N - 1)', '2^{N/2}', 'N^2 + 1', '\\log_2 N']
          },
          bug: {
            wrongLatex: '\\text{Parità } N \\text{ bit in 2 strati: } 3(N - 1) \\text{ porte}',
            prompt: 'Questo numero di porte vale per l’albero profondo $\\log N$, NON per la rete shallow a 2 strati! Quante porte servono a 2 strati?',
            options: ['2^{N-1} + 1', 'N + 1', '3N', '\\log N'],
            correctIndex: 0,
            explanation: 'In forma normale disgiuntiva (2 strati) servono $2^{N-1}$ termini + 1 OR = $2^{N-1}+1$ porte; con profondità $\\log N$ bastano $3(N-1)$ porte.'
          },
          anatomy: {
            symbols: [
              { sym: '$2^{N-1} + 1$', desc: 'Costo esponenziale per rappresentare la parità con circuito/rete shallow a 2 strati' },
              { sym: '$3(N - 1)$', desc: 'Costo lineare usando un albero gerarchico di porte XOR profondo $\\log N$' }
            ],
            validity: 'Esempio paradigmatico del perché l’UAT (1 strato nascosto) non implica efficienza rappresentazionale.',
            sourceRef: 'Slide ML-24 NN-part3-Deep (32, 34)',
            examIds: ['T08']
          }
        },
        {
          id: 'u11_rvfl_pinv',
          name: 'Soluzione Chiusa RVFL / ELM via Pseudoinversa',
          examTag: 'Slide Rand',
          family: 'linear_closed_form',
          scenario: 'In una rete randomizzata (RVFL / ELM) con pesi nascosti $W$ fissati casualmente e matrice delle attivazioni $H = f(WX)$, come si calcola il readout LMS non regolarizzato?',
          latex: '\\mathbf{W}^{\\mathrm{out}} = \\mathbf{H}^+ \\mathbf{d}, \\qquad \\mathbf{H} = f(\\mathbf{W}\\mathbf{X})',
          blindLatex: '\\mathbf{W}^{\\mathrm{out}} = \\mathbf{H}^+ \\mathbf{d}, \\qquad \\mathbf{H} = f(\\mathbf{W}\\mathbf{X})',
          confusables: [
            '\\mathbf{W}^{\\mathrm{out}} = \\mathbf{X}^+ \\mathbf{d}, \\qquad \\mathbf{H} = \\mathbf{W}\\mathbf{X}',
            '\\mathbf{W}^{\\mathrm{out}} = \\mathbf{H}^T \\mathbf{d}, \\qquad \\mathbf{H} = f(\\mathbf{W}\\mathbf{X})',
            '\\mathbf{W} = \\mathbf{H}^+ \\mathbf{d}, \\qquad \\mathbf{H} = f(\\mathbf{W}^{\\mathrm{out}}\\mathbf{X})'
          ],
          meaning: 'Poiché i pesi nascosti $\\mathbf{W}$ sono casuali e congelati, il training si riduce a un singolo problema lineare convesso sul readout $\\mathbf{W}^{\\mathrm{out}}$ (pseudoinversa $\\mathbf{H}^+$ o Ridge).',
          notationHint: 'Zero backpropagation sui pesi nascosti: velocissimo, ideale per Edge/IoT e Big Data.',
          tokens: ['\\mathbf{W}^{\\mathrm{out}}', '=', '\\mathbf{H}^+', '\\mathbf{d}', ',', '\\mathbf{H} = f(\\mathbf{W}\\mathbf{X})'],
          distractors: ['\\mathbf{H}^T', '\\mathbf{X}^+'],
          cloze: {
            before: '\\mathbf{H} = f(\\mathbf{W}\\mathbf{X}) \\implies \\mathbf{W}^{\\mathrm{out}} = ',
            after: '\\mathbf{d}',
            answer: '\\mathbf{H}^+',
            options: ['\\mathbf{H}^+', '\\mathbf{H}^T', '\\mathbf{W}^+', '\\mathbf{X}^+']
          },
          bug: {
            wrongLatex: '\\mathbf{W}^{\\mathrm{out}} = \\mathbf{X}^+ \\mathbf{d}',
            prompt: 'Questa formula ignora completamente lo strato nascosto casuale non lineare! Su quale matrice va calcolata la pseudoinversa?',
            options: ['\\mathbf{H}^+', '\\mathbf{W}^+', '(\\mathbf{W}\\mathbf{X})^T', '\\mathbf{d}^+'],
            correctIndex: 0,
            explanation: 'Il readout lineare combina le feature casuali non lineari $\\mathbf{H} = f(\\mathbf{W}\\mathbf{X})$, quindi $\\mathbf{W}^{\\mathrm{out}} = \\mathbf{H}^+\\mathbf{d}$ (o Ridge).'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{W}$', desc: 'Matrice dei pesi nascosti estratta casualmente e mai aggiornata' },
              { sym: '$\\mathbf{H} = f(\\mathbf{W}\\mathbf{X})$', desc: 'Matrice delle rappresentazioni nascoste casuali' },
              { sym: '$\\mathbf{H}^+$', desc: 'Pseudoinversa di Moore–Penrose di $\\mathbf{H}$' }
            ],
            validity: 'Funziona grazie al Teorema di Cover; se $\\mathbf{H}$ è mal condizionata si regolarizza con Ridge $(H^TH+\\lambda I)^{-1}H^T\\mathbf{d}$.',
            sourceRef: 'Slide ML-24 NN-part3-Rand (24)',
            examIds: ['T05']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_autoencoder_pretrain',
          examTag: 'Slide Deep',
          prompts: [
            'Come funzionano gli Autoencoder (Undercomplete, Overcomplete, Denoising) e il Greedy Layer-Wise Unsupervised Pretraining (algoritmo di Bengio)?',
            'Quale legame esiste tra Autoencoder lineare undercomplete e PCA, e quali sono i passi del pretraining greedy di Bengio?',
            'Perché il pretraining non supervisionato strato per strato (AE / RBM / DBN) aiutava il training profondo e dove rimane centrale oggi?'
          ],
          correctVariants: [
            'Undercomplete lineare+LMS $\\leftrightarrow$ PCA; Overcomplete richiede sparsità/Denoising; Bengio fa pretraining greedy non supervisionato + fine-tuning (oggi BERT/GPT).',
            'Pretraining greedy (Bengio) inizializza strati da dati non etichettati riducendo varianza; Undercomplete comprime (PCA se lineare), Denoising ripulisce.',
            'AE (Undercomplete/Overcomplete/Denoising) + RBM/DBN addestrati 1 strato per volta prima del fine-tuning: oggi pilastro di NLP (BERT/GPT).'
          ],
          plausibleDistractors: [
            'Un Autoencoder undercomplete con attivazioni lineari e loss MSE è matematicamente equivalente a una SVM con kernel RBF.',
            'L’algoritmo di Bengio addestra tutti gli strati contemporaneamente fin dal primo passo usando esclusivamente dati etichettati.',
            'Un Denoising Autoencoder aggiunge rumore ai pesi finali durante il test per simulare l’effetto del Dropout.',
            'Gli Autoencoder overcomplete senza alcuna regolarizzazione garantiscono sempre l’estrazione delle componenti principali PCA.',
            'Il pretraining non supervisionato oggi è completamente scomparso anche nel Natural Language Processing (BERT e GPT).'
          ],
          explanation: 'Slide Deep (63–72): Undercomplete ($\\leftrightarrow$ PCA se lineare), Overcomplete (serve regolarizzazione), Denoising AE, Greedy Pretraining (Bengio) + RBM/DBN/VAE.'
        },
        {
          type: 'concept_card',
          id: 'cc_transfer_multitask',
          examTag: 'Slide Deep',
          prompts: [
            'Qual è la differenza tra Transfer Learning, Multi-Task Learning e Domain Adaptation nelle slide Deep (es. esempio AlexNet)?',
            'Come si applica il Transfer Learning con una rete pre-addestrata (es. AlexNet su ImageNet) a un nuovo task con pochi dati?',
            'In che modo Multi-Task Learning e Transfer Learning sfruttano la gerarchia di feature di una rete profonda?'
          ],
          correctVariants: [
            'Transfer riusa i primi layer (es. AlexNet) rifinendo gli ultimi FC su pochi dati; Multi-Task condivide feature su più target; Domain Adaptation cambia dominio.',
            'Transfer congela/riusa feature base e affina gli ultimi strati; Multi-Task allena più task sullo stesso input; Domain Adaptation adatta a nuovi domini.',
            'Transfer = riuso + fine-tuning (ultimi FC di AlexNet); Multi-Task = stesso input, più output; Domain Adaptation = dominio input diverso.'
          ],
          plausibleDistractors: [
            'Nel Transfer Learning si riutilizzano solo i pesi casuali dell’ultimo strato scartando tutti i filtri convoluzionali iniziali.',
            'Multi-Task Learning significa addestrare un modello diverso e completamente separato per ogni classe senza condividere alcun peso.',
            'Domain Adaptation e Transfer Learning richiedono sempre che il nuovo dataset sia almeno 10 volte più grande di ImageNet.',
            'Il Transfer Learning è applicabile esclusivamente al modello K-Means e non alle reti convoluzionali.',
            'Nel Multi-Task Learning i diversi task condividono solo l’etichetta finale usando input completamente disgiunti.'
          ],
          explanation: 'Slide Deep (62, 74–77): Transfer Learning (es. fine-tuning ultimi 3 FC di AlexNet), Multi-Task (stesso input, più target $\\implies$ regolarizzazione), Domain Adaptation (nuovo dominio input).'
        },
        {
          type: 'concept_card',
          id: 'cc_cover_rand_nn',
          examTag: 'Slide Rand',
          prompts: [
            'Quale teorema fonda teoricamente le Reti Randomizzate (RVFL / ELM) e qual è il compromesso pratico tra random features e learned features?',
            'Come lega il Teorema di Cover le reti RVFL/ELM a RBF, LBE e Kernel, e in quali scenari (es. Edge/IoT) brillano le reti randomizzate?',
            'Perché lasciare fissi e casuali i pesi nascosti in RVFL/ELM può comunque funzionare bene secondo le slide Rand?'
          ],
          correctVariants: [
            'Cover (1965): proiezione non lineare in alta dim. favorisce separabilità lineare; random features = training rapidissimo (Edge/IoT) ma più unità.',
            'Cover giustifica l’espansione casuale non lineare; RVFL/ELM evitano la backprop (training istantaneo) al costo di più unità nascoste.',
            'Base teorica = Teorema di Cover; compromesso = training ultraveloce e basso consumo (Edge/IoT) contro rappresentazioni meno compatte delle feature apprese via BP.'
          ],
          plausibleDistractors: [
            'Le reti RVFL/ELM usano sempre meno neuroni nascosti di un MLP addestrato con backpropagation sullo stesso task.',
            'Il Teorema di Cover dimostra che le reti randomizzate funzionano solo quando la dimensione nascosta è minore della dimensione di input.',
            'In una RVFL/ELM i pesi nascosti vengono aggiornati con Adam mentre i pesi di readout restano congelati a caso.',
            'Le reti randomizzate non hanno alcun legame concettuale con LBE, RBF o metodi kernel.',
            'Il training di una RVFL/ELM è sempre più lento di una CNN profonda perché richiede 1000 epoche di backpropagation.'
          ],
          explanation: 'Slide Rand (19–20, 25–27): Teorema di Cover unifica RVFL/ELM, RBF, LBE e Kernel; pro = velocità/Edge/IoT, contro = servono più unità rispetto a learned features.'
        },
        {
          type: 'concept_card',
          id: 'cc_cnn_pooling_lecun',
          examTag: 'Slide CNN',
          prompts: [
            'Quali ruoli svolgono il Pooling e il Weight Sharing in una CNN (es. LeCun Net-5: 5194 connessioni ma solo 1060 pesi liberi)?',
            'Come agiscono Max/Average Pooling e crescita del campo recettivo a "cono" in una CNN, e qual è l’effetto regolarizzante mostrato da LeCun Net-1..Net-5?',
            'Perché nella CNN di LeCun (Net-5 su ZIP/MNIST) il test error scende all’1.6% rispetto a reti dense con lo stesso training error $0$?'
          ],
          correctVariants: [
            'Pooling riduce risoluzione, allarga il campo recettivo e dà invarianza locale; Weight Sharing taglia i pesi (Net-5: 1060 su 5194 archi).',
            'Pooling (max/avg o stride $>1$) dona invarianza a piccoli shift; Weight Sharing riduce i gradi di libertà (Net-5: 1060 pesi) e il test error.',
            'Connessioni locali + weight sharing + pooling + gerarchia: comprimono la capacità effettiva (1060 pesi liberi in Net-5) e ampliano progressivamente il campo recettivo.'
          ],
          plausibleDistractors: [
            'Il Pooling aumenta la risoluzione spaziale dell’immagine raddoppiando il numero di parametri liberi a ogni strato.',
            'In LeCun Net-5 tutte le 5194 connessioni hanno pesi indipendenti, dimostrando che servono più parametri per generalizzare.',
            'Il Max-Pooling rende la CNN completamente invariante a rotazioni arbitrarie di $180^\\circ$ senza data augmentation.',
            'Il Weight Sharing impedisce di usare la backpropagation perché i pesi condivisi non sono derivabili.',
            'Riusare ripetutamente lo stesso test set (MNIST) rende sempre statisticamente significativi miglioramenti dello 0.1%.'
          ],
          explanation: 'Slide CNN (7, 14–25): 4 pilastri CNN (località, weight sharing, pooling, gerarchia); LeCun Net-5 (5194 connessioni / 1060 pesi $\\implies$ forte regolarizzazione); attenzione a riusare lo stesso test set!'
        },
        {
          type: 'concept_card',
          id: 'cc_dropout_scaling',
          examTag: 'Slide Deep',
          prompts: [
            'Oltre all’idea di bagging implicito su $2^n$ sotto-reti, come opera il Dropout a training time vs test time (weight scaling inference rule)?',
            'Quali probabilità tipiche di inclusione usano le slide per Dropout su input/hidden e quale regola si applica ai pesi in inferenza?',
            'Come preserva il valore atteso delle attivazioni il Dropout in fase di test, e a cosa equivale nella regressione lineare?'
          ],
          correctVariants: [
            'In training applica maschere binarie ($p=0.8$ in, $0.5$ hidden) su $2^n$ reti condivise; a test scala i pesi per $p$ (in lineare $\\equiv L_2$).',
            'A training spegne unità ($p\\approx 0.8$ input, $0.5$ hidden); a test tiene tutto attivo scalando i pesi per $p$ per preservare il valore atteso.',
            'Maschera per mini-batch + sharing tra $2^n$ reti + weight scaling per $p$ a test time (equivale a $L_2$ in regressione lineare).'
          ],
          plausibleDistractors: [
            'Anche in fase di test il Dropout spegne casualmente il 50% dei neuroni e scarta metà delle predizioni.',
            'A test time si dividono i pesi per $0$ oppure si moltiplicano per $2^n$ per compensare le sotto-reti.',
            'Il Dropout allena $2^n$ reti completamente indipendenti con pesi separati senza alcun parameter sharing.',
            'Le probabilità tipiche di inclusione nelle slide sono $0.1$ sugli input e $0.99$ sugli strati nascosti.',
            'Nella regressione lineare il Dropout è equivalente alla regolarizzazione $L_1$ (Lasso) non differenziabile.'
          ],
          explanation: 'Slide Deep (139–144, "Important topic"): maschera per mini-batch ($0.8$ input / $0.5$ hidden), parameter sharing, <em>weight scaling inference rule</em> a test time, equivalenza $L_2$ lineare.'
        },
        {
          type: 'concept_card',
          id: 'cc_relu_details',
          examTag: 'Slide Deep',
          prompts: [
            'Quali dettagli pratici della ReLU evidenziano le slide Deep ("Important topic") su $x=0$, sparsità, bias iniziale e varianti Leaky ReLU / ELU?',
            'Come si previene il problema dei "neuroni morti" (dying ReLU) all’inizio del training e quale vantaggio offrono Leaky ReLU ed ELU?',
            'Perché la ReLU produce attivazioni sparse (~50%) e come gestiscono le librerie la non differenziabilità in $x=0$?'
          ],
          correctVariants: [
            'Non differenziabile in $0$ (convenzione $0/1$), ~50% sparsità, bias iniziale positivo ($0.1$) anti-morte; Leaky ReLU/ELU salvano $x<0$.',
            'ReLU dà sparsità naturale; bias positivo ($0.1$) evita neuroni morti; Leaky ReLU/ELU mantengono pendenza non nulla per $x<0$.',
            'Convenzione $0/1$ in $x=0$, sparsità ~50%, bias iniziale $0.1$ anti-dying-ReLU, e Leaky ReLU/ELU per mantenere gradiente su $x<0$.'
          ],
          plausibleDistractors: [
            'La ReLU è infinitamente differenziabile in $x=0$ e ha derivata sempre strettamente compresa tra $0$ e $0.25$ come la sigmoide.',
            'Per prevenire i neuroni morti con ReLU bisogna inizializzare tutti i bias a valori fortemente negativi (es. $-10$).',
            'Leaky ReLU azzera completamente sia il valore sia la derivata per ogni $x > 0$.',
            'La ReLU impedisce la sparsità delle attivazioni perché mantiene il 100% dei neuroni sempre attivi e positivi.',
            'Con la ReLU il gradient clipping non serve mai perché la sua derivata impedisce qualsiasi exploding gradient.'
          ],
          explanation: 'Slide Deep (129–133): non diff. in $0$ (conv. $0$ o $1$), sparsità ~50%, bias iniziale $+0.1$ anti-dying ReLU, Leaky ReLU / ELU per $x<0$.'
        },
        {
          type: 'concept_card',
          id: 'cc_exploding_cliffs',
          examTag: 'Slide Deep',
          prompts: [
            'Oltre al Vanishing Gradient, cos’è l’Exploding Gradient ("cliffs" della superficie di errore) e come si interviene?',
            'Cosa accade sui "cliffs" (pareti ripide) di una rete profonda quando $\\rho > 1$ e quale tecnica li gestisce senza perdere la direzione di discesa?',
            'Confrontando Vanishing ($\\rho<1$) ed Exploding ($\\rho>1$) gradient, perché quest’ultimo può distruggere in 1 solo passo i progressi del training?'
          ],
          correctVariants: [
            'Per $\\rho>1$ il gradiente esplode ($\\rho^{M-l+1}$) creando "cliff" che catapultano i pesi; Gradient Clipping limita la norma preservando direzione.',
            'I cliffs sono pareti a gradiente enorme dovute a prodotti $>1$: senza controllo i pesi divergono; Gradient Clipping tronca la norma a $v$.',
            'L’exploding gradient ($\\rho>1$) genera salti catastrofici sui cliff della loss; il rimedio standard è il Gradient Clipping sulla norma $\\|\\mathbf{g}\\|$.'
          ],
          plausibleDistractors: [
            'L’exploding gradient si verifica quando $\\rho < 1$ e si risolve aumentando drasticamente il learning rate $\\eta$.',
            'Il Gradient Clipping risolve il Vanishing Gradient amplificando i gradienti quasi nulli fino a norma $v$.',
            'I "cliffs" della superficie di errore sono regioni completamente piatte a gradiente esattamente zero.',
            'L’exploding gradient può verificarsi solo con la funzione sigmoide e mai con ReLU o pesi lineari.',
            'Per gestire un cliff conviene annullare permanentemente tutti i pesi dello strato interessato.'
          ],
          explanation: 'Slide Deep (123–126): $\\rho>1 \\implies$ exploding gradient / cliffs $\\implies$ Gradient Clipping preserva la direzione bloccando la norma a $v$.'
        },
        {
          type: 'concept_card',
          id: 'cc_double_descent_emb',
          examTag: 'Slide Deep',
          prompts: [
            'Cosa mostrano Word Embeddings (vs One-Hot), Deep Double Descent e Lottery Ticket Hypothesis nelle slide Deep?',
            'Perché la codifica One-Hot ha distanza fissa $\\sqrt{2}$ tra parole, e cos’è la curva Deep Double Descent?',
            'Quali fenomeni moderni del Deep Learning (Word Embeddings, Double Descent, Pruning/Lottery Ticket, GAN) sono introdotti in NN-part3-Deep?'
          ],
          correctVariants: [
            'Embeddings apprendono semantica (vs one-hot a distanza $\\sqrt{2}$); Double Descent ha una 2ª discesa oltre il picco; Lottery Ticket trova sotto-reti sparse.',
            'Embeddings superano one-hot ($\\sqrt{2}$); Deep Double Descent scende ancora in overparametrizzazione (SGD); Lottery Ticket + Pruning mostrano ridondanza.',
            'Embeddings semantici (vs one-hot $\\sqrt{2}$), Deep Double Descent (2ª discesa oltre il picco), Lottery Ticket (sotto-reti sparse) e GAN.'
          ],
          plausibleDistractors: [
            'Nella codifica One-Hot due sinonimi hanno sempre distanza Euclidea pari a $0$, mentre nei Word Embeddings hanno distanza $\\sqrt{2}$.',
            'La curva Deep Double Descent dimostra che l’errore di test cresce sempre monotonicamente all’infinito superata la soglia di interpolazione.',
            'La Lottery Ticket Hypothesis afferma che nessuna rete profonda può mai essere potata (pruned) senza azzerarne l’accuratezza.',
            'Le GAN sono un algoritmo deterministico di clustering non supervisionato basato su celle di Voronoi.',
            'Le reti profonde garantiscono sempre maggiore interpretabilità diretta rispetto a un modello lineare su poche feature.'
          ],
          explanation: 'Slide Deep (47–54, 100, 107–114, 150–151): Word Embeddings vs one-hot ($\\sqrt{2}$), Deep Double Descent, Lottery Ticket/Pruning, GAN, scarsa interpretabilità.'
        }
      ]
    },

    // =========================================================================
    // UNIT 12 — Non Supervisionato: VQ, K-Means e SOM (ML-24-Unsupervised-SOM)
    // =========================================================================
    12: {
      extraSummaryPoints: [
        'Trovare il codebook VQ ottimo è NP-completo $\\implies$ K-Means trova minimi locali (dipende da init e $K$) e fallisce su cluster non ipersferici.',
        'Trappola valutazione clustering: $E$ cala banalmente con $K$; usare etichette di classe ("Purity") non è un criterio generale valido.',
        'U-Matrix della SOM: aree scure = grande distanza tra prototipi (confini tra cluster), aree chiare = interno di un cluster (senza assumere forma ipersferica).'
      ],
      extraPlotIds: ['voronoi'],
      formulas: [
        {
          id: 'u12_vq_continuous',
          name: 'Errore di Quantizzazione Continuo (Atteso)',
          examTag: 'Slide SOM',
          family: 'unsupervised_vq_som',
          scenario: 'Come si scrive l’errore di quantizzazione atteso su una distribuzione continua $p(\\mathbf{x})$ e perché l’integrando non è ovunque differenziabile?',
          latex: 'E = \\int \\|\\mathbf{x} - \\mathbf{w}_{i^*(\\mathbf{x})}\\|^2\\, p(\\mathbf{x})\\, d\\mathbf{x}',
          blindLatex: '\\int \\|\\mathbf{x} - \\mathbf{w}_{i^*(\\mathbf{x})}\\|^2\\, p(\\mathbf{x})\\, d\\mathbf{x}',
          confusables: [
            '\\int \\|\\mathbf{x} - \\mathbf{w}_{i^*(\\mathbf{x})}\\|\\, d\\mathbf{x}',
            '\\sum_{i=1}^{l} \\|\\mathbf{x}_i - \\mathbf{w}_{i^*}\\|^2',
            '\\int \\|\\mathbf{w}_i - \\mathbf{w}_j\\|^2\\, p(\\mathbf{x})\\, d\\mathbf{x}'
          ],
          meaning: 'Versione continua della distorsione VQ pesata per la densità $p(\\mathbf{x})$: l’integrando ha salti sui confini delle celle di Voronoi dove cambia il vincitore $i^*(\\mathbf{x})$.',
          notationHint: 'Più in generale nelle slide: $E = \\int f(d(\\mathbf{x}, \\mathbf{w}_{i^*(\\mathbf{x})}))\\,p(\\mathbf{x})\\,d\\mathbf{x}$.',
          tokens: ['E', '=', '\\int', '\\|\\mathbf{x} - \\mathbf{w}_{i^*(\\mathbf{x})}\\|^2', 'p(\\mathbf{x})\\, d\\mathbf{x}'],
          distractors: ['\\sum_{i=1}^{l}', 'd_i'],
          cloze: {
            before: 'E = \\int \\|\\mathbf{x} - ',
            after: '\\|^2\\, p(\\mathbf{x})\\, d\\mathbf{x}',
            answer: '\\mathbf{w}_{i^*(\\mathbf{x})}',
            options: ['\\mathbf{w}_{i^*(\\mathbf{x})}', '\\mathbf{r}_{i^*}', '\\bar{\\mathbf{x}}', 'd(\\mathbf{x})']
          },
          bug: {
            wrongLatex: 'E = \\int \\|\\mathbf{x} - \\mathbf{w}_{i^*(\\mathbf{x})}\\|^2\\, d\\mathbf{x} \\quad (\\text{senza } p(\\mathbf{x}))',
            prompt: 'Manca il fattore che pesa ciascuna regione dello spazio secondo la distribuzione dei dati! Quale?',
            options: ['La densità di probabilità $p(\\mathbf{x})$', 'Il target supervisionato $d(\\mathbf{x})$', 'Il learning rate $\\eta(t)$', 'Il numero di cluster $K$'],
            correctIndex: 0,
            explanation: 'L’errore di quantizzazione atteso integra la distorsione pesata dalla densità dei dati $p(\\mathbf{x})$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{w}_{i^*(\\mathbf{x})}$', desc: 'Prototipo vincitore (codebook vector) più vicino al punto $\\mathbf{x}$' },
              { sym: '$p(\\mathbf{x})$', desc: 'Densità di probabilità dei dati nello spazio di input' }
            ],
            validity: 'L’integrando presenta discontinuità di derivata sui bordi delle celle di Voronoi quando un punto cambia prototipo vincitore.',
            sourceRef: 'Slide ML-24 Unsupervised-SOM (13–14)',
            examIds: ['T10']
          }
        },
        {
          id: 'u12_voronoi_cell',
          name: 'Definizione Formale delle Celle di Voronoi (VQ)',
          examTag: 'Slide SOM',
          family: 'unsupervised_vq_som',
          scenario: 'Dato un codebook di prototipi $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_K\\}$, come si definisce formalmente il poliedro (cella) di Voronoi $V_i$?',
          latex: 'V_i = \\big\\{\\mathbf{x} \\in V \\text{ s.t. } \\|\\mathbf{x} - \\mathbf{w}_i\\| \\le \\|\\mathbf{x} - \\mathbf{w}_j\\|\\; \\forall j\\big\\}',
          blindLatex: '\\big\\{\\mathbf{x} \\in V :\\; \\|\\mathbf{x} - \\mathbf{w}_i\\| \\le \\|\\mathbf{x} - \\mathbf{w}_j\\|\\; \\forall j\\big\\}',
          confusables: [
            '\\big\\{\\mathbf{x} \\in V :\\; \\|\\mathbf{x} - \\mathbf{w}_i\\| \\ge \\|\\mathbf{x} - \\mathbf{w}_j\\|\\; \\forall j\\big\\}',
            '\\big\\{\\mathbf{x} \\in V :\\; \\|\\mathbf{r}_i - \\mathbf{r}_j\\| \\le \\sigma\\; \\forall j\\big\\}',
            '\\big\\{\\mathbf{x} \\in V :\\; \\mathbf{w}_i^T\\mathbf{x} \\ge 0\\big\\}'
          ],
          meaning: 'Ogni cella $V_i$ raccoglie tutti i punti dello spazio più vicini al prototipo $\\mathbf{w}_i$ che a qualunque altro $\\mathbf{w}_j$; i poliedri di Voronoi sono sempre regioni CONVESSE.',
          notationHint: 'La convessità dei poliedri di Voronoi spiega perché K-Means fallisce su cluster concavi / non ipersferici!',
          tokens: ['V_i', '=', '\\{\\mathbf{x} \\in V :', '\\|\\mathbf{x} - \\mathbf{w}_i\\| \\le \\|\\mathbf{x} - \\mathbf{w}_j\\|', '\\;\\forall j\\}'],
          distractors: ['\\ge', '\\|\\mathbf{r}_i - \\mathbf{r}_j\\|'],
          cloze: {
            before: 'V_i = \\{\\mathbf{x} \\in V :\\; \\|\\mathbf{x} - \\mathbf{w}_i\\| ',
            after: ' \\|\\mathbf{x} - \\mathbf{w}_j\\|\\;\\forall j\\}',
            answer: '\\le',
            options: ['\\le', '\\ge', '=', '>']
          },
          bug: {
            wrongLatex: 'V_i = \\{\\mathbf{x} \\in V :\\; \\|\\mathbf{x} - \\mathbf{w}_i\\| \\ge \\|\\mathbf{x} - \\mathbf{w}_j\\|\\;\\forall j\\}',
            prompt: 'Questa definizione raccoglie i punti più LONTANI da $\\mathbf{w}_i$ anziché i più vicini! Correggi il simbolo:',
            options: ['\\ge \\to \\le', '\\forall j \\to \\exists j', '\\mathbf{x} - \\mathbf{w}_i \\to \\mathbf{x} + \\mathbf{w}_i', 'V_i \\to K'],
            correctIndex: 0,
            explanation: 'La cella di Voronoi $V_i$ contiene i punti la cui distanza da $\\mathbf{w}_i$ è minore o uguale ($\\le$) a quella da ogni altro prototipo $\\mathbf{w}_j$.'
          },
          anatomy: {
            symbols: [
              { sym: '$V_i$', desc: '$i$-esima cella (poliedro convesso) di Voronoi associata a $\\mathbf{w}_i$' },
              { sym: '$\\|\\mathbf{x}-\\mathbf{w}_i\\|$', desc: 'Distanza nello spazio dei dati (induce confini lineari a tratti)' }
            ],
            validity: 'Con metrica Euclidea le celle $V_i$ sono poliedri convessi: adatte a cluster compatti/ipersferici, inadeguate a forme a mezzaluna o anelli concentrici.',
            sourceRef: 'Slide ML-24 Unsupervised-SOM (8, 24)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_kmeans_online_batch',
          examTag: 'Exercise Slide SOM',
          prompt: 'Ordina i 4 passaggi per derivare l’algoritmo Batch di K-Means (Lloyd) partendo dalla regola On-line (esercizio slide 45):',
          steps: [
            'Partire dalla regola on-line sul vincitore $k$: $\\Delta_i \\mathbf{w}_k = \\eta(\\mathbf{x}_i - \\mathbf{w}_k)$ per ogni pattern $\\mathbf{x}_i \\in \\mathrm{cluster}_k$.',
            'Mediare gli aggiornamenti su tutti i $|\\mathrm{cluster}_k|$ punti assegnati al prototipo $k$: $\\Delta \\mathbf{w}_k = \\frac{\\eta}{|\\mathrm{cluster}_k|}\\sum_{\\mathbf{x}_i \\in \\mathrm{cluster}_k}(\\mathbf{x}_i - \\mathbf{w}_k)$.',
            'Porre il passo $\\eta = 1$ (passo esatto al minimo della somma quadratica sul cluster fissato).',
            'Semplificare $\\mathbf{w}_k^{\\mathrm{new}} = \\mathbf{w}_k + \\frac{1}{|\\mathrm{cluster}_k|}\\sum \\mathbf{x}_i - \\mathbf{w}_k = \\frac{1}{|\\mathrm{cluster}_k|}\\sum_{\\mathbf{x}_i \\in \\mathrm{cluster}_k} \\mathbf{x}_i$ (baricentro di Lloyd!).'
          ],
          explanation: 'Esercizio esplicito delle slide SOM (17, 45): mediando la regola on-line sul cluster con $\\eta=1$ il termine $\\mathbf{w}_k$ si cancella lasciando esattamente il baricentro batch di Lloyd.'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_kmeans_limits',
          examTag: 'Slide SOM',
          prompts: [
            'Quali sono i 4 limiti strutturali fondamentali di Vector Quantization e K-Means evidenziati nelle slide Unsupervised-SOM?',
            'Perché K-Means non garantisce il codebook ottimo globale e su quali geometrie di cluster fallisce?',
            'Cosa si intende per "metric dominance" e complessità NP-completa nel clustering VQ / K-Means?'
          ],
          correctVariants: [
            'VQ ottimo è NP-completo (minimi locali/init), richiede $K$ a priori, fallisce su cluster non ipersferici (Voronoi) e dipende dalla metrica.',
            'VQ è NP-completo (sensibile a init e $K$); le celle di Voronoi sono convesse (solo cluster ipersferici) e domina la metrica scelta.',
            'Limiti: NP-completezza (solo minimi locali), scelta a priori di $K$, ipotesi di cluster compatti/ipersferici e dipendenza totale dalla metrica (metric dominance).'
          ],
          plausibleDistractors: [
            'K-Means garantisce sempre di trovare il minimo globale assoluto dell’errore di quantizzazione in tempo lineare.',
            'K-Means scopre automaticamente il numero ottimo di cluster $K$ senza alcun input dell’utente.',
            'Grazie alle celle di Voronoi, K-Means separa perfettamente due anelli concentrici o due mezzelune intrecciate.',
            'Il risultato di K-Means è completamente invariante rispetto alla metrica di distanza scelta nello spazio dei dati.',
            'K-Means è un classificatore supervisionato che minimizza la Cross-Entropy usando etichette note.'
          ],
          explanation: 'Slide Unsupervised-SOM (7, 9, 15, 24): VQ NP-completo (minimi locali, init, $K$ fissato), fallimento su cluster non ipersferici, metric dominance.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_purity_trap',
          examTag: 'Slide SOM',
          trueVersion: {
            isTrue: true,
            statement: 'Valutare un algoritmo di clustering non supervisionato confrontando i cluster con etichette di classificazione ("Purity" / entropia) NON è un criterio generale valido, e l’errore di quantizzazione $E$ decresce banalmente al crescere di $K$.',
            reasons: [
              'Se si hanno le classi si usa un modello supervisionato (i cluster possono non coincidere), e $E(K)=0$ trivialmente per $K=l$.',
              'Perché l’errore di quantizzazione $E$ aumenta sempre quando si aggiungono nuovi prototipi $K$.',
              'Perché la Purity può essere calcolata solo sulle Self-Organizing Maps e mai su K-Means.'
            ],
            correctReason: 0,
            explanation: 'VERO (Unsupervised-SOM slide 43): $E$ cala banalmente con $K$ ($E=0$ per $K=l$) e valutare clustering con etichette di classe (<em>purity</em>) è una trappola metodologica!'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Per scegliere il numero ottimo di cluster $K$ in K-Means basta minimizzare l’errore di quantizzazione $E$, oppure misurare la "Purity" rispetto a etichette di classificazione come criterio universale.',
            reasons: [
              'Minimizzare $E$ in $K$ dà trivialmente $K=l$ ($E=0$), e usare classi (Purity) nega lo scopo non supervisionato del clustering.',
              'Perché l’errore di quantizzazione $E$ raggiunge sempre il proprio minimo unico per $K=2$.',
              'Perché la Purity non richiede alcuna etichetta di classe per essere calcolata.'
            ],
            correctReason: 0,
            explanation: 'FALSO (Unsupervised-SOM slide 43): né minimizzare $E$ rispetto a $K$ né la Purity con etichette sono criteri generali validi per il clustering.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_umatrix_reading',
          examTag: 'Slide SOM',
          prompts: [
            'Come si interpreta la U-Matrix di una SOM (zone chiare vs zone scure) e quali sono i 4 usi principali della SOM nelle slide?',
            'Perché la U-Matrix di una SOM supera il limite dei cluster ipersferici del K-Means?',
            'Cosa visualizzano U-Matrix, hit density e Sammon maps in una Self-Organizing Map?'
          ],
          correctVariants: [
            'Nella U-Matrix scuro = grandi distanze (confini tra cluster di forma arbitraria), chiaro = cluster; usi: clustering, VQ, compressione, 2D.',
            'Scuro = prototipi vicini su griglia ma lontani nell’input (confini); chiaro = interno cluster. Usi: clustering, VQ, compressione, proiezione 2D.',
            'U-Matrix mostra distanze tra vicini (scuro = confine, chiaro = cluster, no ipersfere); usi: visualizzazione, clustering, VQ, compressione.'
          ],
          plausibleDistractors: [
            'Nella U-Matrix le zone scure indicano sempre il centro denso di un cluster mentre le zone chiare rappresentano i confini di separazione.',
            'La U-Matrix mostra l’errore di classificazione supervisionato di ciascuna cella rispetto a target noti.',
            'La SOM non può essere usata per la compressione dei dati perché non associa alcun indice BMU ai pattern.',
            'La U-Matrix funziona soltanto quando i cluster nello spazio di input sono esattamente ipersferici.',
            'Le Sammon maps e la hit density sono tecniche di backpropagation per addestrare la fase competitiva.'
          ],
          explanation: 'Slide Unsupervised-SOM (27–31, 39–42): U-Matrix (scuro = alta distanza = confine, chiaro = interno cluster, forme arbitrarie) + 4 usi (clustering, VQ, compressione, proiezione 2D).'
        },
        {
          type: 'concept_card',
          id: 'cc_som_regimes_bio',
          examTag: 'Slide SOM',
          prompts: [
            'Quali sono i 2 regimi temporali di addestramento di una SOM (al decrescere di $\\eta(t)$ e $\\sigma(t)$) e quale analogia biologica citano le slide?',
            'Come cambiano raggio di vicinato $\\sigma(t)$ e comportamento della griglia tra fase iniziale e fase finale della SOM?',
            'Perché nella SOM si parte da un vicinato $\\sigma(t)$ ampio e poi lo si restringe, e cos’è l’Homunculus citato nelle slide?'
          ],
          correctVariants: [
            'Fase 1 (global ordering): $\\sigma(t),\\eta(t)$ grandi ordinano la griglia; Fase 2 (fine-tuning): $\\sigma(t)$ piccolo affina. Analogia: Homunculus.',
            'Prima vicinato largo ordina topologicamente la mappa, poi stretto fa fine-tuning (quasi VQ); ispirazione: corteccia (Homunculus).',
            'Due regimi: ordinamento globale ($\\sigma$ ampio) $\\to$ rifinitura locale ($\\sigma$ piccolo, quasi WTA), ispirati all’Homunculus corticale.'
          ],
          plausibleDistractors: [
            'Nella SOM $\\sigma(t)$ parte da $0$ (WTA puro) e cresce fino a infinito nell’ultima fase del training.',
            'La fase di fine-tuning elimina l’ordine topologico mescolando casualmente i neuroni sulla griglia 2D.',
            'L’analogia dell’Homunculus riguarda la struttura ricorrente temporale delle LSTM e non le mappe auto-organizzanti.',
            'La SOM ammette esclusivamente griglie 1D lineari e non può mai usare vicinati esagonali.',
            'Nella SOM $\\eta(t)$ e $\\sigma(t)$ devono rimanere costanti e grandi per tutta la durata dell’addestramento.'
          ],
          explanation: 'Slide Unsupervised-SOM (27, 34): <em>global ordering</em> ($\\sigma, \\eta$ grandi) $\\to$ <em>fine-tuning</em> ($\\sigma, \\eta$ piccoli); analogia biologica = <em>Homunculus</em> corticale.'
        }
      ]
    },

    // =========================================================================
    // UNIT 13 — RNN, ESN, Transformer e Grafi (ML-24-RNN & ML-24-SDL-Intro)
    // =========================================================================
    13: {
      extraSummaryPoints: [
        'Simple RNN: causalità, stazionarietà (= weight sharing nel tempo) e adattività; Turing-equivalente (es. contatore binario). Unfolding $\\to$ BPTT vs RTRL.',
        'LSTM/GRU/BRNN: gate contro vanishing gradient, ma attenzione — LSTM NON adatte a serie brevi! ESN organizza stati in modo Markoviano (suffix-based); DeepESN = multi-time-scale.',
        'Grafi: NN4G (costruttivo a strati, somma da $j=1\\dots l-1$), GESN (punto fisso + global pooling $X(\\cdot)$), GraphConv, over-smoothing/under-reaching/eterofilia vs Graph Kernels.'
      ],
      formulas: [
        {
          id: 'u13_nn4g',
          name: 'NN4G (Neural Network for Graphs — Micheli 2009)',
          examTag: 'Slide SDL',
          family: 'rnn_gnn',
          scenario: 'Come aggiorna lo stato $h_v(l)$ lo strato costruttivo $l$ di NN4G aggregando sia le label locali $L(v)$ sia gli stati dei vicini da TUTTI gli strati precedenti?',
          latex: 'h_v(l) = f\\!\\left(\\sum_{j=0}^{L_v} \\bar{w}_{lj} L_j(v) + \\sum_{j=1}^{l-1} \\hat{w}_{lj} \\sum_{u \\in \\mathcal{N}(v)} h_u(j)\\right)',
          blindLatex: 'f\\!\\left(\\sum_{j=0}^{L_v} \\bar{w}_{lj} L_j(v) + \\sum_{j=1}^{l-1} \\hat{w}_{lj} \\sum_{u \\in \\mathcal{N}(v)} h_u(j)\\right)',
          confusables: [
            'f\\!\\left(\\sum_{j=0}^{L_v} \\bar{w}_{lj} L_j(v) + \\hat{w}_{l} \\sum_{u \\in \\mathcal{N}(v)} h_u(l-1)\\right)',
            '\\mathrm{ReLU}\\big(\\hat{A}\\, H^{(l-1)}\\, W^{(l)}\\big)',
            '\\tanh\\!\\left(W_{\\mathrm{in}}\\mathbf{u}(t) + \\hat{W}\\mathbf{x}(t-1)\\right)'
          ],
          meaning: 'NN4G (prima DGN a strati costruttivi!) aggiunge un layer alla volta senza backprop tra strati, collegando il layer $l$ alle somme sul vicinato $\\mathcal{N}(v)$ di TUTTI i layer precedenti $j=1\\dots l-1$ (skip connections implicite).',
          notationHint: 'Al layer $l=1$ la seconda sommatoria è vuota: $h_v(1) = f(\\sum_{j=0}^{L_v} \\bar{w}_{1j} L_j(v))$ (solo etichette del nodo).',
          tokens: ['h_v(l) = f\\!\\Big(', '\\sum_{j=0}^{L_v} \\bar{w}_{lj} L_j(v)', '+', '\\sum_{j=1}^{l-1} \\hat{w}_{lj} \\sum_{u \\in \\mathcal{N}(v)} h_u(j)', '\\Big)'],
          distractors: ['h_u(l-1)', '\\hat{A} H^{(l-1)}'],
          cloze: {
            before: 'h_v(l) = f\\!\\left(\\sum_{j=0}^{L_v} \\bar{w}_{lj} L_j(v) + ',
            after: ' \\sum_{u \\in \\mathcal{N}(v)} h_u(j)\\right)',
            answer: '\\sum_{j=1}^{l-1} \\hat{w}_{lj}',
            options: ['\\sum_{j=1}^{l-1} \\hat{w}_{lj}', '\\hat{w}_l', '\\prod_{j=1}^{l-1} \\hat{w}_{lj}', '\\frac{1}{l}']
          },
          bug: {
            wrongLatex: 'h_v(l) = f\\!\\left(\\sum_{j=0}^{L_v} \\bar{w}_{lj} L_j(v) + \\hat{w}_{l} \\sum_{u \\in \\mathcal{N}(v)} h_u(l-1)\\right)',
            prompt: 'Così si usa solo lo strato $l-1$ perdendo le skip connections caratteristiche di NN4G! Cosa manca?',
            options: ['La somma su tutti gli strati precedenti $\\sum_{j=1}^{l-1} \\hat{w}_{lj} \\sum_{u\\in\\mathcal{N}(v)} h_u(j)$', 'Il raggio spettrale $\\rho < 1$', 'Il prodotto $\\prod_j$', 'La funzione $\\arg\\min$'],
            correctIndex: 0,
            explanation: 'NN4G (Micheli 2009) aggrega i vicini su TUTTI gli strati precedenti $j=1\\dots l-1$ (architettura incrementale a cascata, niente backprop profonda tra strati).'
          },
          anatomy: {
            symbols: [
              { sym: '$L_j(v)$', desc: '$j$-esima feature/etichetta del nodo $v$' },
              { sym: '$\\sum_{j=1}^{l-1} \\hat{w}_{lj}$', desc: 'Connessioni a tutti gli strati precedenti (decoupling / no vanishing tra layer)' },
              { sym: '$\\mathcal{N}(v)$', desc: 'Vicinato del nodo $v$ (somma permutazione-invariante)' }
            ],
            validity: 'Supera i limiti della backprop end-to-end su grafi (decoupling: i layer vengono costruiti e congelati incrementalmente).',
            sourceRef: 'Slide ML-24 SDL-Intro (37, 40)',
            examIds: ['T11']
          }
        },
        {
          id: 'u13_gesn',
          name: 'GraphESN (GESN) e Global Pooling Readout',
          examTag: 'Slide SDL',
          family: 'rnn_gnn',
          scenario: 'Come si scrivono la transizione ricorsiva a punto fisso di una GraphESN (reservoir su grafi) e il readout a livello di intero grafo $y(\\mathbf{g})$?',
          latex: '\\mathbf{h}_v(l) = \\tanh\\!\\left(\\sum_{j=0}^{L_v} \\bar{w}_{lj} L_j(v) + \\sum_{u \\in \\mathcal{N}(v)} \\hat{\\mathbf{W}}\\mathbf{h}_u(l-1)\\right), \\qquad y(\\mathbf{g}) = \\mathbf{W}^{\\mathrm{out}} X\\big(\\mathbf{h}(\\mathbf{g})\\big)',
          blindLatex: '\\tanh\\!\\left(\\mathbf{W}_{\\mathrm{in}}\\mathbf{L}_v + \\sum_{u \\in \\mathcal{N}(v)} \\hat{\\mathbf{W}}\\mathbf{h}_u(l-1)\\right), \\quad y(\\mathbf{g}) = \\mathbf{W}^{\\mathrm{out}} X(\\mathbf{h}(\\mathbf{g}))',
          confusables: [
            '\\mathrm{ReLU}\\big(\\hat{A} H^{(l-1)} W^{(l)}\\big), \\quad y(\\mathbf{g}) = \\mathbf{h}_1(L)',
            '\\tanh\\!\\left(W\\mathbf{l}(t) + \\hat{W}\\mathbf{x}(t-1)\\right), \\quad y(t) = W^{\\mathrm{out}}\\mathbf{x}(t)',
            '\\tanh\\!\\left(\\sum_{u \\in \\mathcal{N}(v)} \\mathbf{h}_u(l-1)\\right), \\quad y(\\mathbf{g}) = \\prod_v \\mathbf{h}_v'
          ],
          meaning: 'Estende l’Echo State Network ai grafi: $\\hat{\\mathbf{W}}$ è fissata casualmente (controllo diretto di $\\|\\hat{\\mathbf{W}}\\|$) e si itera fino a punto fisso, poi il global pooling $X(\\cdot)$ aggrega i nodi per il readout lineare $\\mathbf{W}^{\\mathrm{out}}$.',
          notationHint: 'Estremamente veloce (10x+ su grafi $>100\\text{K}$ nodi) e permette controllo diretto di $\\|\\hat{\\mathbf{W}}\\|$ (anche $>1$!).',
          tokens: ['\\mathbf{h}_v(l) = \\tanh\\!\\Big(\\dots + \\sum_{u\\in\\mathcal{N}(v)}\\hat{\\mathbf{W}}\\mathbf{h}_u(l-1)\\Big)', ',', 'y(\\mathbf{g}) = \\mathbf{W}^{\\mathrm{out}} X(\\mathbf{h}(\\mathbf{g}))'],
          distractors: ['W^{(l)}', 'y(\\mathbf{g}) = \\mathbf{h}_1'],
          cloze: {
            before: '\\text{Readout a livello di grafo in GESN: } y(\\mathbf{g}) = \\mathbf{W}^{\\mathrm{out}}\\,',
            after: '',
            answer: 'X(\\mathbf{h}(\\mathbf{g}))',
            options: ['X(\\mathbf{h}(\\mathbf{g}))', '\\mathbf{h}_1(L)', '\\hat{\\mathbf{W}}\\mathbf{h}_v', 'A^L']
          },
          bug: {
            wrongLatex: 'y(\\mathbf{g}) = \\mathbf{W}^{\\mathrm{out}}\\, [\\mathbf{h}_1; \\mathbf{h}_2; \\dots; \\mathbf{h}_{|V|}]',
            prompt: 'Concatenare gli stati dei nodi per un task graph-based rompe due proprietà essenziali dei grafi! Cosa va usato al posto della concatenazione?',
            options: ['Un global pooling permutazione-invariante $X(\\mathbf{h}(\\mathbf{g}))$ (es. somma/media)', 'Solo lo stato del primo nodo $\\mathbf{h}_1$', 'La matrice di adiacenza $A$ non normalizzata', 'Il prodotto delle etichette $L_j(v)$'],
            correctIndex: 0,
            explanation: 'Per grafi di taglia variabile senza ordine canonico serve un global pooling permutazione-invariante $X(\\mathbf{h}(\\mathbf{g}))$ prima di $\\mathbf{W}^{\\mathrm{out}}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\hat{\\mathbf{W}}$', desc: 'Matrice ricorrente fissa del reservoir (non addestrata via backprop)' },
              { sym: '$X(\\mathbf{h}(\\mathbf{g}))$', desc: 'Operatore di global pooling permutazione-invariante (somma/media sui nodi)' },
              { sym: '$\\mathbf{W}^{\\mathrm{out}}$', desc: 'Readout lineare addestrato in forma chiusa (Ridge)' }
            ],
            validity: 'Combina contrattività/punto fisso (o controllo diretto di $\\|\\hat{\\mathbf{W}}\\|$) con efficienza di Reservoir Computing su grafi enormi.',
            sourceRef: 'Slide ML-24 SDL-Intro (39, 65–66)',
            examIds: ['T11']
          }
        },
        {
          id: 'u13_rnn_system',
          name: 'Sistema di Transizione di Stato Generale (RNN)',
          examTag: 'Slide RNN',
          family: 'rnn_gnn',
          scenario: 'Come formalizzano le slide RNN un sistema dinamico discreto con funzione di transizione $\\tau$, funzione di uscita $g$ e stato iniziale?',
          latex: '\\mathbf{x}(t) = \\tau\\big(\\mathbf{x}(t-1),\\, \\mathbf{l}(t)\\big), \\qquad \\mathbf{y}(t) = g\\big(\\mathbf{x}(t),\\, \\mathbf{l}(t)\\big), \\qquad \\mathbf{x}(0) = \\mathbf{0}',
          blindLatex: '\\mathbf{x}(t) = \\tau(\\mathbf{x}(t-1), \\mathbf{l}(t)), \\quad \\mathbf{y}(t) = g(\\mathbf{x}(t), \\mathbf{l}(t)), \\quad \\mathbf{x}(0) = \\mathbf{0}',
          confusables: [
            '\\mathbf{x}(t) = \\tau(\\mathbf{x}(t+1), \\mathbf{l}(t)), \\quad \\mathbf{y}(t) = g(\\mathbf{l}(t)), \\quad \\mathbf{x}(0) = \\mathbf{1}',
            '\\mathbf{x}(t) = \\tau(\\mathbf{l}(t)), \\quad \\mathbf{y}(t) = g(\\mathbf{y}(t-1))',
            '\\mathbf{x}(t) = \\sum_{i=1}^t \\mathbf{l}(i), \\quad \\mathbf{y}(t) = \\mathbf{x}(0)'
          ],
          meaning: 'Incorpora causalità ($\\mathbf{x}(t)$ dipende solo da passato $\\mathbf{x}(t-1)$ e input presente $\\mathbf{l}(t)$), stazionarietà ($\\tau$ e $g$ non dipendono da $t$) e adattività (parametri appresi).',
          notationHint: 'Base astratta da cui discendono sia la Simple RNN di Elman sia LSTM/GRU/ESN.',
          tokens: ['\\mathbf{x}(t) = \\tau(\\mathbf{x}(t-1), \\mathbf{l}(t))', ',', '\\mathbf{y}(t) = g(\\mathbf{x}(t), \\mathbf{l}(t))', ',', '\\mathbf{x}(0) = \\mathbf{0}'],
          distractors: ['\\mathbf{x}(t+1)', '\\tau_t'],
          cloze: {
            before: '\\mathbf{x}(t) = \\tau\\big(',
            after: ',\\, \\mathbf{l}(t)\\big), \\quad \\mathbf{y}(t) = g\\big(\\mathbf{x}(t),\\, \\mathbf{l}(t)\\big)',
            answer: '\\mathbf{x}(t-1)',
            options: ['\\mathbf{x}(t-1)', '\\mathbf{x}(t+1)', '\\mathbf{y}(t+1)', '\\mathbf{x}(0)']
          },
          bug: {
            wrongLatex: '\\mathbf{x}(t) = \\tau\\big(\\mathbf{x}(t+1),\\, \\mathbf{l}(t)\\big)',
            prompt: 'Questa equazione viola una delle 3 assunzioni chiave della Simple RNN! Quale assunzione è violata da $\\mathbf{x}(t+1)$?',
            options: ['La causalità (usa lo stato futuro $t+1$ invece di $t-1$)', 'La stazionarietà', 'La non linearità', 'La permutazione-invarianza'],
            correctIndex: 0,
            explanation: 'Un sistema causale aggiorna lo stato usando solo il passato $\\mathbf{x}(t-1)$ e l’ingresso corrente $\\mathbf{l}(t)$ (per leggere il futuro servono BRNN).'
          },
          anatomy: {
            symbols: [
              { sym: '$\\tau(\\cdot)$', desc: 'Funzione di transizione di stato (indipendente da $t \\implies$ stazionarietà / weight sharing)' },
              { sym: '$g(\\cdot)$', desc: 'Funzione di uscita (readout) allo step $t$' },
              { sym: '$\\mathbf{x}(0) = \\mathbf{0}$', desc: 'Condizione iniziale dello stato nascosto' }
            ],
            validity: 'Formalizza causalità, stazionarietà e adattività; consente di approssimare qualsiasi sistema dinamico non lineare (Turing-equivalenza).',
            sourceRef: 'Slide ML-24 RNN (17–19)',
            examIds: ['DEMO']
          }
        },
        {
          id: 'u13_graphconv',
          name: 'GraphConv (Pesi Distinti Stato Proprio e Vicinato)',
          examTag: 'Slide SDL',
          family: 'rnn_gnn',
          scenario: 'Come differenzia GraphConv (Morris et al. 2019) il contributo dello stato proprio di un nodo da quello aggregato dai suoi vicini?',
          latex: '\\mathbf{h}^{(l)} = f\\!\\left(\\mathbf{W}_1^{(l)}\\mathbf{h}^{(l-1)} + \\mathbf{W}_2^{(l)}\\mathbf{A}\\mathbf{h}^{(l-1)}\\right)',
          blindLatex: 'f\\!\\left(\\mathbf{W}_1^{(l)}\\mathbf{h}^{(l-1)} + \\mathbf{W}_2^{(l)}\\mathbf{A}\\mathbf{h}^{(l-1)}\\right)',
          confusables: [
            '\\mathrm{ReLU}\\big(\\hat{A}\\, H^{(l-1)}\\, W^{(l)}\\big)',
            'f\\!\\left(\\mathbf{W}_1^{(l)}\\mathbf{h}^{(l-1)} \\cdot \\mathbf{W}_2^{(l)}\\mathbf{A}\\right)',
            'f\\!\\left(\\mathbf{W}^{(l)}\\mathbf{A}^2\\mathbf{h}^{(l-1)}\\right)'
          ],
          meaning: 'Usa due matrici distinte per strato: $\\mathbf{W}_1^{(l)}$ trasforma lo stato proprio del nodo e $\\mathbf{W}_2^{(l)}$ trasforma la somma degli stati dei vicini ($\\mathbf{A}\\mathbf{h}^{(l-1)}$).',
          notationHint: 'A differenza della GCN base (che fonde nodo e vicini con un’unica $\\hat{A}HW$), separa il peso del nodo da quello del vicinato.',
          tokens: ['\\mathbf{h}^{(l)} = f\\!\\Big(', '\\mathbf{W}_1^{(l)}\\mathbf{h}^{(l-1)}', '+', '\\mathbf{W}_2^{(l)}\\mathbf{A}\\mathbf{h}^{(l-1)}', '\\Big)'],
          distractors: ['\\hat{A}', '\\mathbf{h}^{(l)}'],
          cloze: {
            before: '\\mathbf{h}^{(l)} = f\\!\\left(\\mathbf{W}_1^{(l)}\\mathbf{h}^{(l-1)} + ',
            after: '\\mathbf{h}^{(l-1)}\\right)',
            answer: '\\mathbf{W}_2^{(l)}\\mathbf{A}',
            options: ['\\mathbf{W}_2^{(l)}\\mathbf{A}', '\\mathbf{W}_1^{(l)}', '\\mathbf{A}^L', '\\hat{W}']
          },
          bug: {
            wrongLatex: '\\mathbf{h}^{(l)} = f\\!\\left(\\mathbf{W}_1^{(l)}\\mathbf{h}^{(l-1)} + \\mathbf{W}_2^{(l)}\\mathbf{h}^{(l-1)}\\right)',
            prompt: 'Questa equazione non scambia alcun messaggio tra nodi vicini (è un semplice MLP per nodo)! Quale matrice manca?',
            options: ['La matrice di adiacenza $\\mathbf{A}$ nel secondo termine', 'La matrice identità $I$', 'La matrice inversa $\\mathbf{W}_1^{-1}$', 'Il raggio spettrale $\\rho$'],
            correctIndex: 0,
            explanation: 'Senza $\\mathbf{A}$ nel secondo termine non avviene alcun message passing tra vicini: serve $\\mathbf{W}_2^{(l)}\\mathbf{A}\\mathbf{h}^{(l-1)}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{W}_1^{(l)}$', desc: 'Pesi dedicati allo stato proprio di ciascun nodo allo strato $l$' },
              { sym: '$\\mathbf{W}_2^{(l)}\\mathbf{A}$', desc: 'Pesi dedicati all’aggregazione (somma) dei vicini tramite adiacenza $\\mathbf{A}$' }
            ],
            validity: 'Più espressiva della GCN semplice (separa centro e vicinato, utile anche in contesti meno omofili).',
            sourceRef: 'Slide ML-24 SDL-Intro (32)',
            examIds: []
          }
        },
        {
          id: 'u13_dirichlet_homophily',
          name: 'Energia di Dirichlet e Omofilia nei Grafi',
          examTag: 'Slide SDL',
          family: 'rnn_gnn',
          scenario: 'Come si misura quantitativamente l’over-smoothing (appiattimento degli stati tra nodi adiacenti) e l’omofilia di un grafo?',
          latex: 'E(\\mathbf{h}) = \\sum_{v\\in\\mathcal{V}}\\sum_{u\\in\\mathcal{N}_v} \\|\\mathbf{h}_v - \\mathbf{h}_u\\|^2, \\qquad \\mathrm{Homophily} = \\frac{\\text{intra-class edges}}{\\text{total edges}}',
          blindLatex: '\\sum_{v\\in\\mathcal{V}}\\sum_{u\\in\\mathcal{N}_v} \\|\\mathbf{h}_v - \\mathbf{h}_u\\|^2, \\quad \\frac{\\text{intra-class edges}}{\\text{total edges}}',
          confusables: [
            '\\sum_{v\\in\\mathcal{V}} \\|\\mathbf{h}_v\\|^2, \\quad \\frac{\\text{inter-class edges}}{\\text{intra-class edges}}',
            '\\sum_{v\\in\\mathcal{V}}\\sum_{u\\in\\mathcal{N}_v} \\mathbf{h}_v^T\\mathbf{h}_u, \\quad \\frac{|V|}{|E|}',
            '\\max_{v,u} \\|\\mathbf{h}_v - \\mathbf{h}_u\\|, \\quad \\frac{\\text{nodes}}{\\text{edges}}'
          ],
          meaning: 'Quando l’Energia di Dirichlet $E(\\mathbf{h}) \\to 0$ all’aumentare dei layer, tutti i nodi connessi diventano identici (over-smoothing); alta omofilia ($\\approx 1$) indica che nodi collegati hanno la stessa classe.',
          notationHint: 'Slide SDL (62–64): in forma spettrale $E(\\mathbf{h}) = \\sum_i \\lambda_i |\\hat{\\mathbf{h}}(\\lambda_i)|^2$ (via Laplaciano $L = D - A$).',
          tokens: ['E(\\mathbf{h}) = \\sum_{v\\in\\mathcal{V}}\\sum_{u\\in\\mathcal{N}_v} \\|\\mathbf{h}_v - \\mathbf{h}_u\\|^2', ',', '\\mathrm{Homophily} = \\frac{\\text{intra-class}}{\\text{total edges}}'],
          distractors: ['\\|\\mathbf{h}_v + \\mathbf{h}_u\\|^2', '\\text{inter-class}'],
          cloze: {
            before: 'E(\\mathbf{h}) = \\sum_{v\\in\\mathcal{V}}\\sum_{u\\in\\mathcal{N}_v} ',
            after: ' \\quad (\\to 0 \\text{ in over-smoothing})',
            answer: '\\|\\mathbf{h}_v - \\mathbf{h}_u\\|^2',
            options: ['\\|\\mathbf{h}_v - \\mathbf{h}_u\\|^2', '\\|\\mathbf{h}_v + \\mathbf{h}_u\\|^2', '\\mathbf{h}_v^T\\mathbf{h}_u', 'A_{uv}']
          },
          bug: {
            wrongLatex: 'E(\\mathbf{h}) \\to \\infty \\implies \\text{over-smoothing (stati tutti uguali)}',
            prompt: 'Quando tutti i nodi collassano sullo stesso vettore ($\\mathbf{h}_v = \\mathbf{h}_u$), a cosa tende davvero l’Energia di Dirichlet $E(\\mathbf{h})$?',
            options: ['E(\\mathbf{h}) \\to 0', 'E(\\mathbf{h}) \\to 1', 'E(\\mathbf{h}) \\to |V|!', 'E(\\mathbf{h}) \\to -\\infty'],
            correctIndex: 0,
            explanation: 'Se $\\mathbf{h}_v \\approx \\mathbf{h}_u$ per ogni arco $(u,v)$, tutte le differenze $\\|\\mathbf{h}_v - \\mathbf{h}_u\\|^2$ si annullano $\\implies E(\\mathbf{h}) \\to 0$.'
          },
          anatomy: {
            symbols: [
              { sym: '$E(\\mathbf{h}) \\to 0$', desc: 'Firma dell’over-smoothing: il message passing agisce da filtro passa-basso appiattendo i nodi' },
              { sym: '$\\mathrm{Homophily}$', desc: 'Frazione di archi tra nodi della stessa classe (bassa $\\implies$ grafo eterofilo, difficile per GCN standard)' }
            ],
            validity: 'Sui grafi eterofili (segnali ad alta frequenza) il filtraggio passa-basso di una GCN standard degrada pesantemente le prestazioni.',
            sourceRef: 'Slide ML-24 SDL-Intro (62–65)',
            examIds: ['T08']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_seq_transductions',
          examTag: 'Slide RNN & Demo',
          prompts: [
            'Quali sono i 4 tipi di trasduzioni sequenziali e le 3 assunzioni chiave di una Simple RNN (inclusa la Turing equivalence e il contatore binario)?',
            'Come classifica la slide 12 di RNN i task su sequenze, e perché una Simple RNN con 1 unità può contare gli "1" su uno stream infinito?',
            'Quali proprietà teoriche (causalità, stazionarietà, adattività, Turing equivalence) caratterizzano la Simple RNN rispetto a una IDNN?'
          ],
          correctVariants: [
            '4 task: classification, IO-isomorfa, next-step, generation. Assume causalità, stazionarietà e adattività; è Turing-equivalente (1 unità conta gli "1").',
            'Task: classificazione, IO passo-passo, next-step e generazione. Causalità + stazionarietà + adattività permettono a 1 neurone di contare gli "1".',
            'Copre classificazione/IO/next-step/generazione con causalità, stazionarietà (pesi condivisi) e adattività: è Turing-equivalente.'
          ],
          plausibleDistractors: [
            'Una Simple RNN può eseguire solo sequence classification con output finale e mai predizione passo-passo.',
            'Le 3 assunzioni della Simple RNN sono acausalità (leggere il futuro), pesi diversi a ogni istante $t$ e pesi casuali fissi.',
            'Anche una IDNN a finestra di taglia 3 è Turing-equivalente e può contare gli "1" in uno stream di lunghezza arbitraria.',
            'La Simple RNN non è in grado di simulare un automa a stati finiti senza almeno 10 strati di attenzione.',
            'Stazionarietà significa che lo stato $\\mathbf{x}(t)$ resta costantemente uguale a $\\mathbf{0}$ per ogni $t$.'
          ],
          explanation: 'Slide RNN (12–13, 17–22) & Demo: 4 trasduzioni + causalità/stazionarietà/adattività + Turing equivalence & esercizio 1-unit counter.'
        },
        {
          type: 'concept_card',
          id: 'cc_unfolding_bptt_rtrl',
          examTag: 'Slide RNN',
          prompts: [
            'Cos’è l’unfolding nel tempo ("encoding network") di una Simple RNN, e come si confrontano BPTT e RTRL?',
            'Quale legame diretto esiste tra stazionarietà della RNN e weight sharing nell’encoding network svolto nel tempo?',
            'In che modo BPTT e RTRL calcolano i gradienti di una RNN e perché l’unfolding spiega il vanishing gradient nel tempo?'
          ],
          correctVariants: [
            'Unfolding lungo $T$ genera un MLP (encoding network) con pesi condivisi (= stazionarietà); BPTT e RTRL danno gli stessi gradienti (vanishing su $T$).',
            'L’unfolding crea una rete feedforward profonda $T$ con weight sharing temporale; BPTT (indietro) e RTRL (avanti) danno gli stessi gradienti.',
            'Encoding network = MLP srotolato con weight sharing su $t=1\\dots T$; BPTT e RTRL calcolano gli stessi gradienti, entrambi soggetti al vanishing.'
          ],
          plausibleDistractors: [
            'Nell’encoding network svolto nel tempo ogni istante $t$ possiede una matrice di pesi completamente indipendente e non condivisa.',
            'BPTT e RTRL calcolano funzioni obiettivo totalmente diverse e producono gradienti incompatibili tra loro.',
            'L’unfolding nel tempo ha profondità fissa indipendente dalla lunghezza della sequenza in ingresso.',
            'RTRL elimina completamente il problema del vanishing gradient sulle sequenze di lunghezza $T = 10\\,000$.',
            'L’unfolding trasforma una RNN in una Self-Organizing Map bidimensionale.'
          ],
          explanation: 'Slide RNN (23–24): unfolding $\\to$ encoding network (weight sharing $\\iff$ stazionarietà); BPTT e RTRL calcolano gli stessi gradienti; profondità $T \\implies$ vanishing.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_lstm_short_series',
          examTag: 'Slide RNN',
          trueVersion: {
            isTrue: true,
            statement: 'Le LSTM (e la loro semplificazione GRU) usano unità gate per gestire dipendenze a lungo termine, ma le slide avvertono esplicitamente che NON sono adatte a serie brevi e non vanno usate acriticamente.',
            reasons: [
              'Le LSTM aggiungono gate e molti parametri per memoria lunga (BRNN aggiunge il futuro): su serie corte rischiano overfitting.',
              'Perché le LSTM non possono mai elaborare sequenze di lunghezza inferiore a 1000 step.',
              'Perché le GRU sono più complesse delle LSTM e hanno il doppio dei gate.'
            ],
            correctReason: 0,
            explanation: 'VERO (RNN slide 25): LSTM (gate per memoria lunga, NON usare acriticamente su serie brevi!), GRU (LSTM semplificata), BRNN (contesto sinistro + destro).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché le LSTM risolvono il vanishing gradient con i gate, le slide raccomandano di usarle sempre di default anche su serie temporali molto brevi al posto di modelli più semplici.',
            reasons: [
              'Le slide avvertono: le LSTM servono per dipendenze lunghe, NON per serie brevi e non vanno scelte acriticamente (GRU è semplificata).',
              'Perché le LSTM sono modelli puramente lineari privi di funzioni di attivazione.',
              'Perché le LSTM possono guardare sia il passato sia il futuro senza bisogno di architetture bidirezionali (BRNN).'
            ],
            correctReason: 0,
            explanation: 'FALSO (RNN slide 25): avvertenza esplicita del docente — LSTM nate per memoria lunga, NON adatte a serie brevi!'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_esn_markov_deep',
          examTag: 'Slide RNN',
          prompts: [
            'Come organizza intrinsecamente lo spazio degli stati il reservoir di una ESN senza training, e cosa aggiunge la DeepESN?',
            'Cosa si intende per organizzazione "Markoviana / suffix-based" nelle ESN e gerarchia "multi-time-scale" nelle DeepESN?',
            'Quali due proprietà emergenti del Reservoir Computing evidenziano le slide 33–42 di RNN?'
          ],
          correctVariants: [
            'Sotto ESP ($\\rho<1$) il reservoir organizza stati per suffisso (Markoviano); DeepESN crea gerarchia multi-time-scale (strati profondi = basse freq.).',
            'Senza allenare $\\hat{W}$, la contrattività raggruppa stati per suffisso (Markoviano); DeepESN separa scale temporali sempre più lente.',
            'ESN = clustering intrinseco suffix-based degli stati senza backprop; DeepESN = separazione gerarchica delle scale temporali (verificata via FFT nelle slide).'
          ],
          plausibleDistractors: [
            'Lo spazio degli stati di una ESN si organizza in modo Markoviano soltanto dopo almeno 500 epoche di BPTT su $\\hat{W}$.',
            'In una DeepESN gli strati più profondi catturano esclusivamente le frequenze più alte e veloci del segnale.',
            'L’organizzazione suffix-based significa che la ESN ricorda solo il primo elemento $\\mathbf{u}(1)$ dimenticando gli input recenti.',
            'Una DeepESN richiede di imporre $\\rho(\\hat{W}) > 2$ su ogni strato per garantire stabilità.',
            'Le ESN non possono essere impilate in strati profondi perché non usano attivazioni non lineari.'
          ],
          explanation: 'Slide RNN (33, 37, 41–42): ESN = organizzazione Markoviana suffix-based intrinseca; DeepESN = gerarchia multi-time-scale (strati profondi $\\to$ basse frequenze).'
        },
        {
          type: 'concept_card',
          id: 'cc_recnn_trees',
          examTag: 'Slide RNN & SDL',
          prompts: [
            'Come estendono le Recursive Neural Networks (RecNN) la ricorrenza dalle sequenze agli alberi radicati?',
            'Quale direzione di elaborazione e quale tipo di weight sharing caratterizzano una Recursive Neural Network su alberi (es. molecole)?',
            'In che modo si costruisce l’encoding network di una RecNN rispetto a una Simple RNN?'
          ],
          correctVariants: [
            'Elabora l’albero bottom-up dai figli alla radice; l’unfolding segue la topologia di ogni albero con weight sharing su tutti i nodi.',
            'Estende la RNN agli alberi: transizione bottom-up dai figli, encoding network guidato dall’albero e pesi condivisi ovunque.',
            'Codifica bottom-up ricorsiva dai figli al padre, unfolding adattato al singolo albero e condivisione dei pesi tra nodi e tra alberi diversi.'
          ],
          plausibleDistractors: [
            'Una RecNN appiattisce prima l’albero in una matrice quadrata $100 \\times 100$ di pixel e applica filtri CNN 3×3.',
            'Le RecNN funzionano solo su sequenze lineari 1D e non possono elaborare alberi o molecole.',
            'Una RecNN usa pesi completamente diversi per ogni nodo e per ogni albero del training set senza condivisione.',
            'Una RecNN calcola gli stati solo top-down dalla radice alle foglie ignorando le etichette delle foglie.',
            'Le RecNN sono sinonimo di K-Means gerarchico non supervisionato.'
          ],
          explanation: 'Slide RNN (44–45) & SDL (15): RecNN su alberi radicati = encoding bottom-up dai figli, unfolding per singolo albero, weight sharing ovunque.'
        },
        {
          type: 'concept_card',
          id: 'cc_graph_tasks_vs_cnn',
          examTag: 'Slide SDL',
          prompts: [
            'Quali sono i 3 tipi di task (trasduzioni) su grafi, quando serve il Global Pooling, e perché una CNN non si applica direttamente ai grafi?',
            'Perché la convoluzione su immagine (CNN) non è trasferibile tal quale a un grafo generico, e come si produce un’uscita a livello di intero grafo?',
            'Confrontando CNN su griglie 2D e DGN su grafi nelle slide SDL, quali due differenze strutturali impongono l’aggregazione permutazione-invariante?'
          ],
          correctVariants: [
            '3 task: node, graph (usa Global Pooling invariante) ed edge. La CNN fallisce perché nei grafi i vicini hanno taglia variabile e non ordinata.',
            'Sui grafi grado variabile e vicini non ordinati impongono aggregazioni permutazione-invarianti ($l$-hop) + Global Pooling per task graph-based.',
            'Task node/edge/graph (Global Pooling permutazione-invariante); le CNN richiedono griglie fisse e ordinate, assenti nei grafi.'
          ],
          plausibleDistractors: [
            'Il Global Pooling è necessario nei task node-based per assegnare un’etichetta diversa a ciascun nodo del grafo.',
            'Una CNN 2D si applica direttamente a qualunque grafo perché ogni nodo ha sempre esattamente 4 vicini ordinati.',
            'I grafi non possono mai essere usati per task edge-based (link prediction), ma solo per classificazione di sequenze.',
            'Aumentare la profondità $l$ di una DGN riduce il campo recettivo del nodo da $l$-hop a $1$-hop.',
            'L’aggregazione su grafi deve essere strettamente dipendente dall’ordine di numerazione dei nodi.'
          ],
          explanation: 'Slide SDL (22–25, 30–35): node/graph/edge tasks, Global Pooling permutazione-invariante, CNN richiede griglia fissa/ordinata vs grafi a vicinato variabile e non ordinato.'
        },
        {
          type: 'concept_card',
          id: 'cc_over_het_decoupling',
          examTag: 'Slide SDL',
          prompts: [
            'Cosa sono Under-reaching, Over-smoothing, Eterofilia e GAT nei grafi, e come supera i limiti del training E2E il "Decoupling" (NN4G / GESN)?',
            'Perché le GCN profonde spesso crollano oltre 4–5 layer (conflitto under-reaching vs over-smoothing) e perché soffrono sui grafi eterofili?',
            'Come separano NN4G e GESN il bias induttivo del message passing dai problemi della backpropagation end-to-end sui grafi?'
          ],
          correctVariants: [
            'Under-reaching vs over-smoothing bloccano GCN a 4–5 layer (e soffrono eterofilia); GAT usa attenzione, NN4G/GESN disaccoppiano MP e backprop E2E.',
            'Pochi layer $\\implies$ under-reaching, molti $\\implies$ over-smoothing/squashing (male su eterofili); NN4G e GESN evitano backprop E2E (decoupling).',
            'Under-reaching vs over-smoothing limitano le GCN e l’eterofilia penalizza la media; GAT pesa gli archi, NN4G/GESN fanno decoupling.'
          ],
          plausibleDistractors: [
            'L’under-reaching accade quando una GNN ha troppi strati (oltre 50) e mescola eccessivamente tutti i nodi del grafo.',
            'I grafi eterofili sono quelli in cui tutti i nodi adiacenti condividono la stessa etichetta di classe (alta frequenza = tutti uguali).',
            'GAT (Graph Attention Network) elimina il message passing sui vicini usando solo un K-Means sui gradi dei nodi.',
            'NN4G e GESN risolvono l’over-smoothing addestrando 100 strati end-to-end con Adam e Cross-Entropy.',
            'Il message passing standard agisce come un filtro passa-alto che amplifica sempre le differenze tra nodi vicini.'
          ],
          explanation: 'Slide SDL (32, 40, 47–66): under-reaching vs over-smoothing, eterofilia (alta frequenza), GAT (attenzione archi), decoupling via NN4G e GESN.'
        },
        {
          type: 'concept_card',
          id: 'cc_graph_kernels_vit',
          examTag: 'Slide SDL & RNN',
          prompts: [
            'Quali limiti strutturali hanno i Graph Kernels rispetto alle DGN (incluso il legame con Graph Isomorphism), e come si distinguono BERT, GPT e ViT?',
            'Confrontando Graph Kernels (es. random walks) e DGN nelle slide SDL, quali svantaggi presentano i primi?',
            'Perché un Graph Kernel "completo" è intrattabile (Graph Isomorphism) e come si differenziano Encoder-only (BERT) e Decoder-only (GPT)?'
          ],
          correctVariants: [
            'Graph Kernels: non adattivi, $O(N^2)$ e limite Graph Isomorphism. Nei Transformer: BERT = Encoder-only, GPT = Decoder-only, ViT = patch immagini.',
            'Graph Kernels fissano la similarità ($N\\times N$, limite Graph Isomorphism) vs DGN adattive; multi-head attention alimenta BERT, GPT e ViT.',
            'Graph Kernels = non adattivi, $O(N^2)$, limite Graph Isomorphism; DGN = adattive. Transformer: BERT (encoder), GPT (decoder), ViT (patch).'
          ],
          plausibleDistractors: [
            'I Graph Kernels apprendono automaticamente le proprie feature di nodo via backpropagation con costo lineare $O(N)$.',
            'Esiste un Graph Kernel polinomiale noto che risolve esattamente Graph Isomorphism su qualunque grafo in tempo $O(1)$.',
            'BERT è un modello Decoder-only autoregressivo mentre GPT è un modello Encoder-only privo di attenzione.',
            'I Vision Transformers (ViT) non utilizzano meccanismi di attenzione ma solo filtri convoluzionali 1D ricorrenti.',
            'Le DGN hanno sempre costo quadratico nel numero di grafi del dataset come i Graph Kernels.'
          ],
          explanation: 'Slide SDL (94–97) & RNN (29–30): Graph Kernels (non adattivi, $O(N^2)$, limite Graph Isomorphism) vs DGN; Transformer = multi-head attention, BERT (encoder), GPT (decoder), ViT.'
        }
      ]
    }
  };

  // Rebalanced thematic stages for Units 7–13 (preserves ALL legacy stage IDs for localStorage compatibility!)
  const PACK2_STAGES = {
    7: [
      { id: 'u7_s1', kind: 'topic', iconName: 'star', title: 'Neurone, Hebb & Perceptron', stepsTotal: 2, formulaIds: ['u7_neuron_net', 'u7_perceptron'], trapIds: ['cc_perc_vs_lms', 'ptf_perc_lms_sep', 'cc_hebb_rejection'] },
      { id: 'u7_s2', kind: 'topic', iconName: 'blocks', title: 'Convergenza & XOR a 2 Strati', stepsTotal: 2, formulaIds: ['u7_perc_bound', 'u7_perceptron'], derivationIds: ['drv_perceptron_conv'], trapIds: ['cc_xor_mlp_2layer'] },
      { id: 'u7_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u7_s3', kind: 'topic', iconName: 'shield', title: 'Sigmoidi, RBF, Softplus & Delta Rule', stepsTotal: 2, formulaIds: ['u7_logistic', 'u7_logistic_param', 'u7_tanh', 'u7_delta_tanh', 'u7_batch_sig_grad', 'u7_rbf_softplus'], plotIds: ['activations'], derivationIds: ['drv_delta_tanh'], trapIds: ['cc_log_vs_tanh', 'cc_sig_sat_perc'] },
      { id: 'u7_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u7_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 7', stepsTotal: 1 }
    ],
    8: [
      { id: 'u8_s1', kind: 'topic', iconName: 'star', title: 'MLP, Adaptive LBE & UAT', stepsTotal: 2, formulaIds: ['u8_mlp_eq', 'u8_adaptive_lbe', 'u8_uat_eps'], trapIds: ['cc_uat_limits', 'ptf_linear_collapse', 'cc_mlp_vs_lbe_svm', 'cc_nn_smoothness_loading', 'cc_nn_var_vcdim'] },
      { id: 'u8_s2', kind: 'topic', iconName: 'blocks', title: 'Backpropagation: δ, Batch & O(#W)', stepsTotal: 2, formulaIds: ['u8_bp_gen', 'u8_bp_out', 'u8_bp_hid', 'u8_bp_batch_tot'], derivationIds: ['drv_backprop'], trapIds: ['cc_bp_magic_fact'] },
      { id: 'u8_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u8_s3', kind: 'topic', iconName: 'shield', title: 'Softmax & Cross-Entropy', stepsTotal: 2, formulaIds: ['u8_softmax', 'u8_cross_entropy'], trapIds: ['ptf_linear_collapse'] },
      { id: 'u8_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u8_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 8', stepsTotal: 1 }
    ],
    9: [
      { id: 'u9_s1', kind: 'topic', iconName: 'star', title: 'Glorot Init, Preprocessing & SGD/MB', stepsTotal: 2, formulaIds: ['u9_glorot_init', 'u9_lr_scale', 'u9_preproc_ema'], derivationIds: ['drv_wd_batch_vs_mb'], trapIds: ['ptf_zero_init', 'cc_batch_sgd_mb'] },
      { id: 'u9_s2', kind: 'topic', iconName: 'blocks', title: 'Momentum, Nesterov, LR Decay & Adam', stepsTotal: 2, formulaIds: ['u9_momentum', 'u9_momentum_gain', 'u9_nesterov', 'u9_lr_decay'], trapIds: ['cc_adaptive_opt', 'ptf_saddle_newton'] },
      { id: 'u9_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u9_s3', kind: 'topic', iconName: 'shield', title: 'Weight Decay & Early Stopping', stepsTotal: 2, formulaIds: ['u9_weight_decay', 'u9_mom_wd', 'u9_decoupled_wd'], plotIds: ['early_stopping'], trapIds: ['cc_early_stop_reg', 'cc_early_stop_cv', 'ptf_reg_convergence', 'cc_es_patience_targets'] },
      { id: 'u9_s4', kind: 'topic', iconName: 'star', title: 'Cascade Correlation, Minimi & XAI', stepsTotal: 2, formulaIds: ['u9_cc_cov', 'u9_decoupled_wd'], trapIds: ['cc_cascade_corr', 'cc_multi_minima_xai'] },
      { id: 'u9_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u9_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 9', stepsTotal: 1 }
    ],
    10: [
      { id: 'u10_s1', kind: 'topic', iconName: 'star', title: 'Hard-Margin: Primale, Margine & Cover', stepsTotal: 2, formulaIds: ['u10_margin_rho', 'u10_svm_primal'], trapIds: ['cc_cover_theorem_svm'] },
      { id: 'u10_s2', kind: 'topic', iconName: 'blocks', title: 'Duale SVM, KKT & Vapnik', stepsTotal: 2, formulaIds: ['u10_svm_dual', 'u10_kkt_svm', 'u10_vapnik_margin'], derivationIds: ['drv_svm_dual', 'drv_kkt_sv_types'], trapIds: ['ptf_svm_infdim'] },
      { id: 'u10_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u10_s3', kind: 'topic', iconName: 'shield', title: 'Soft-Margin, Duale Kernel & Predizione', stepsTotal: 2, formulaIds: ['u10_svm_soft', 'u10_svm_dual_soft', 'u10_svm_pred'], trapIds: ['ptf_svm_convex', 'cc_svm_c_gamma', 'ptf_svm_sparsity'] },
      { id: 'u10_s4', kind: 'topic', iconName: 'star', title: 'Kernel Trick, Distanza & Chiusura', stepsTotal: 2, formulaIds: ['u10_kernel_rbf', 'u10_kernel_poly', 'u10_kernel_dist', 'u10_kernel_closure'], trapIds: ['ptf_svm_curse_input', 'cc_kernelization_struct', 'cc_svm_comp_vs_nn'] },
      { id: 'u10_s5', kind: 'topic', iconName: 'blocks', title: 'Support Vector Regression (SVR)', stepsTotal: 2, formulaIds: ['u10_svr', 'u10_svr_constraints'], plotIds: ['svr_eps'] },
      { id: 'u10_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u10_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 10', stepsTotal: 1 }
    ],
    11: [
      { id: 'u11_s1', kind: 'topic', iconName: 'star', title: 'CNN: Convoluzione, Pooling & LeCun', stepsTotal: 2, formulaIds: ['u11_conv1d', 'u11_conv_size'], trapIds: ['cc_cnn_pooling_lecun'] },
      { id: 'u11_s2', kind: 'topic', iconName: 'blocks', title: 'Vanishing/Exploding, Clipping & ReLU', stepsTotal: 2, formulaIds: ['u11_vanishing', 'u11_grad_exp', 'u11_grad_clip', 'u11_relu'], plotIds: ['activations'], trapIds: ['cc_relu_details', 'cc_exploding_cliffs', 'cc_batchnorm'] },
      { id: 'u11_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u11_s3', kind: 'topic', iconName: 'shield', title: 'Dropout, Double Descent & Parità', stepsTotal: 2, formulaIds: ['u11_parity_gates', 'u11_grad_exp'], plotIds: ['double_descent'], trapIds: ['ptf_deep_shallow', 'ptf_local_dist', 'cc_dropout', 'cc_dropout_scaling', 'cc_double_descent_emb'] },
      { id: 'u11_s4', kind: 'topic', iconName: 'star', title: 'Autoencoder, Pretraining & Transfer', stepsTotal: 2, formulaIds: ['u11_autoencoder'], trapIds: ['cc_autoencoder_pretrain', 'cc_transfer_multitask'] },
      { id: 'u11_s5', kind: 'topic', iconName: 'blocks', title: 'Reti Randomizzate (RVFL / ELM) & Cover', stepsTotal: 2, formulaIds: ['u11_rvfl', 'u11_rvfl_pinv'], trapIds: ['cc_cover_rand_nn'] },
      { id: 'u11_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u11_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 11', stepsTotal: 1 }
    ],
    12: [
      { id: 'u12_s1', kind: 'topic', iconName: 'star', title: 'VQ, Voronoi & K-Means (WTA / Lloyd)', stepsTotal: 2, formulaIds: ['u12_vq_error', 'u12_vq_continuous', 'u12_voronoi_cell', 'u12_kmeans_online', 'u12_kmeans_batch'], plotIds: ['voronoi'], derivationIds: ['drv_kmeans_online_batch'], trapIds: ['cc_kmeans_limits', 'ptf_purity_trap'] },
      { id: 'u12_s2', kind: 'topic', iconName: 'blocks', title: 'SOM: BMU & Fase Cooperativa', stepsTotal: 2, formulaIds: ['u12_som_bmu', 'u12_som_coop'], trapIds: ['ptf_som_kmeans', 'cc_som_regimes_bio'] },
      { id: 'u12_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u12_s3', kind: 'topic', iconName: 'shield', title: 'Vicinato Topologico & U-Matrix', stepsTotal: 2, formulaIds: ['u12_som_neigh', 'u12_som_coop'], trapIds: ['ptf_som_kmeans', 'cc_umatrix_reading'] },
      { id: 'u12_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u12_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 12', stepsTotal: 1 }
    ],
    13: [
      { id: 'u13_s1', kind: 'topic', iconName: 'star', title: 'Simple RNN, Unfolding, BPTT & LSTM', stepsTotal: 2, formulaIds: ['u13_rnn_system', 'u13_rnn_state'], trapIds: ['cc_idnn_vs_rnn', 'cc_seq_transductions', 'cc_unfolding_bptt_rtrl', 'ptf_lstm_short_series'] },
      { id: 'u13_s2', kind: 'topic', iconName: 'blocks', title: 'ESN, DeepESN & RecNN su Alberi', stepsTotal: 2, formulaIds: ['u13_esn_esp', 'u13_rnn_state'], trapIds: ['cc_esn_markov_deep', 'cc_recnn_trees'] },
      { id: 'u13_chest', kind: 'chest', iconName: 'chest', title: 'Forziere Bonus', stepsTotal: 1 },
      { id: 'u13_s3', kind: 'topic', iconName: 'shield', title: 'DGN: Message Passing, GCN & GraphConv', stepsTotal: 2, formulaIds: ['u13_dgn_mp', 'u13_gcn_matrix', 'u13_graphconv'], trapIds: ['ptf_mlp_graphs', 'cc_graph_tasks_vs_cnn', 'cc_dgn_layered_rec'] },
      { id: 'u13_s4', kind: 'topic', iconName: 'star', title: 'NN4G, GraphESN & Over-smoothing', stepsTotal: 2, formulaIds: ['u13_nn4g', 'u13_gesn', 'u13_oversquashing', 'u13_dirichlet_homophily'], trapIds: ['cc_over_het_decoupling'] },
      { id: 'u13_s5', kind: 'topic', iconName: 'blocks', title: 'Transformer, ViT & Graph Kernels', stepsTotal: 2, formulaIds: ['u13_nn4g', 'u13_dirichlet_homophily'], trapIds: ['cc_transformer_att', 'cc_graph_kernels_vit'] },
      { id: 'u13_rev', kind: 'review', iconName: 'dumbbell', title: 'Ripasso Mirato', stepsTotal: 1 },
      { id: 'u13_boss', kind: 'boss', iconName: 'trophy', title: 'Boss Unità 13', stepsTotal: 1 }
    ]
  };

  // Merge Pack 2 cleanly into window.DUO_UNITS (preserving all legacy indices and IDs!)
  (window.DUO_UNITS || []).forEach(u => {
    const p = PACK2[u.id];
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
    if (PACK2_STAGES[u.id]) {
      u.stages = PACK2_STAGES[u.id];
    }
  });
})();
