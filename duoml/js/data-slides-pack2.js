// DuoML — Expansion Pack 2 (Units 7–13)
// Unified Machine Learning curriculum (Neurons, MLP, Backprop, Optimization, SVM, CNN, Deep, Randomized, SOM, RNN, GNN).
(function () {
  const PACK2 = {
    // =========================================================================
    // UNIT 7 — Perceptron e Sigmoidi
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
          examTag: 'Cap. 7 · Neuroni',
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
            prompt: 'Individua la correzione necessaria in questa funzione logistica parametrica:',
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
            sourceRef: 'Cap. 7 · Neuroni & Perceptron (Haykin)',
            examIds: []
          }
        },
        {
          id: 'u7_batch_sig_grad',
          name: 'Gradiente Batch LMS per Unità Logistica',
          examTag: 'Cap. 7 · Neuroni',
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
            prompt: 'Individua la correzione necessaria in questa derivata della loss per unità sigmoidale:',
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
            sourceRef: 'Cap. 7 · Neuroni & Perceptron (Haykin)',
            examIds: ['T01']
          }
        },
        {
          id: 'u7_rbf_softplus',
          name: 'Attivazioni Gaussiana (RBF) e Softplus',
          examTag: 'Cap. 7 · Neuroni',
          family: 'activations',
          scenario: 'Oltre a sigmoide e tanh, quali due funzioni di attivazione realizzano rispettivamente una risposta radiale locale e un’approssimazione liscia della ReLU?',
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
            prompt: 'Individua la correzione necessaria in questa funzione di attivazione Gaussiana (RBF):',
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
            sourceRef: 'Cap. 7 · Neuroni & Perceptron (Haykin)',
            examIds: []
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_xor_mlp_2layer',
          examTag: 'Cap. 7 · Neuroni',
          prompts: [
            'Come risolve lo XOR un MLP a 2 strati secondo McCulloch–Pitts / Minsky–Papert, e qual è il meccanismo chiave dello strato nascosto?',
            'Quali due funzioni logiche calcolano le unità nascoste $h_1, h_2$ nella soluzione classica a 2 strati dello XOR?',
            'Perché lo strato nascosto di un MLP rende linearmente separabile il problema dello XOR?'
          ],
          correctVariants: [
            'Le unità nascoste ($h_1=\\text{AND}, h_2=\\text{OR}$) mappano $(1,0)$ e $(0,1)$ nello stesso punto $(0,1)$, rendendo le classi separabili.',
            '1 LTU realizza AND/OR/NOT ma non XOR (Minsky & Papert 1969); $h_1=\\text{AND}$ e $h_2=\\text{OR}$ ri-rappresentano lo spazio separandolo.',
            'Lo strato nascosto collassa $(1,0)$ e $(0,1)$ nel punto $(0,1)$ tramite $h_1=\\text{AND}$ e $h_2=\\text{OR}$, così l’uscita separa con una retta.'
          ],
          plausibleDistractors: [
            'Una singola LTU separa lo XOR non appena si aggiunge il termine di bias $w_0 \\neq 0$ e si riduce il learning rate $\\eta$ sotto $10^{-2}$.',
            'Le unità nascoste calcolano $h_1=\\text{NOR}$ e $h_2=\\text{NAND}$, mappando i quattro vertici di $\\{0,1\\}^2$ su quattro punti distinti non collineari.',
            'Per separare lo XOR con unità a soglia servono almeno 2 strati nascosti ($3$ livelli di pesi), perché un solo strato nascosto è ancora lineare.',
            'Lo strato nascosto sostituisce la soglia LTU con una sigmoide $f_\\sigma(x)$, rendendo separabile lo XOR anche con $h_1=x_1$ e $h_2=x_2$ identità.',
            'Minsky & Papert (1969) dimostrarono che la convergenza dello XOR fallisce su un MLP a 2 strati a meno di usare pesi iniziali simmetrici $w_{ji}=0$.'
          ],
          explanation: 'McCulloch–Pitts (1943) e Minsky–Papert (1969): una LTU calcola AND/OR/NOT ma non XOR; 2 unità nascoste ($h_1=\\text{AND}, h_2=\\text{OR}$) ri-rappresentano lo spazio collassando $(1,0)$ e $(0,1)$ in $(0,1)$.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_perc_lms_sep',
          examTag: 'Cap. 7 · Neuroni',
          trueVersion: {
            isTrue: true,
            statement: 'Su un dataset linearmente separabile, il Perceptron garantisce 0 errori di classificazione, mentre un classificatore lineare LMS può comunque sbagliare alcuni pattern.',
            reasons: [
              'Perceptron aggiorna sui soli errori fino a $0$; LMS minimizza $(d_p - \\mathbf{w}^T\\mathbf{x}_p)^2$ anche su punti corretti lontani, spostando il bordo.',
              'LMS minimizza la norma $\\|\\mathbf{w}\\|_2^2$ con vincolo di margine $1/\\|\\mathbf{w}\\|$, sacrificando i punti vicini al confine per ridurre la varianza.',
              'Su dati linearmente separabili la matrice $\\mathbf{X}^T\\mathbf{X}$ dell’LMS diventa singolare, impedendo la convergenza del gradiente verso una soglia valida.'
            ],
            correctReason: 0,
            explanation: 'VERO: su dati linearmente separabili il Perceptron converge a 0 errori in passi finiti, mentre l’LMS penalizza anche pattern corretti ma lontani da $\\pm 1$, potendo inclinare l’iperpiano fino a misclassificare punti vicino al bordo.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Se un dataset binario è linearmente separabile, minimizzare la loss quadratica LMS garantisce 0 errori di classificazione esattamente come il Perceptron.',
            reasons: [
              'LMS penalizza $(d_p - \\mathbf{w}^T\\mathbf{x}_p)^2$ anche su punti già corretti ma lontani, inclinando l’iperpiano fino a creare errori sul bordo.',
              'Sui dati separabili la loss quadratica $E(\\mathbf{w})$ dell’LMS perde la convessità, arrestando il gradiente in minimi locali con errori residui.',
              'L’algoritmo LMS aggiorna i pesi soltanto sui pattern con $\\mathbf{w}^T\\mathbf{x}_p = 0$, trascurando i punti misclassificati lontano dall’origine.'
            ],
            correctReason: 0,
            explanation: 'FALSO: solo il Perceptron garantisce 0 errori sui dati linearmente separabili; l’LMS minimizza la SSE globale e può essere deviato da punti corretti molto lontani dal confine.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_hebb_rejection',
          examTag: 'Cap. 7 · Neuroni',
          prompts: [
            'Cosa afferma il principio di apprendimento Hebbiano (1949) e cos’è la "rejection zone" attorno alla soglia di una sigmoide?',
            'In che modo la sigmoide continua permette una "rejection zone" impossibile per una soglia rigida (LTU)?',
            'Qual è il legame storico di Hebb (1949) con le reti neurali e come si usa l’uscita continua della sigmoide per gestire l’incertezza?'
          ],
          correctVariants: [
            'Hebb (1949): la co-attivazione rafforza $\\Delta w$; la sigmoide offre una rejection zone (es. $o \\in [0.4, 0.6]$) per casi incerti.',
            'Hebb lega $\\Delta w$ alla correlazione pre/post-sinaptica; l’uscita continua della sigmoide definisce una fascia di rifiuto attorno a $0.5$.',
            'Hebb ispira l’aggiornamento per co-attivazione; la continuità della sigmoide fornisce confidenza per rifiutare predizioni vicino a $o=0.5$.'
          ],
          plausibleDistractors: [
            'La rejection zone coincide con i tratti saturi della sigmoide ($o < 0.1$ oppure $o > 0.9$), dove la derivata $f\'(\\mathrm{net})$ scende vicino a $0$.',
            'La regola di Hebb aggiorna $\\Delta w = -\\eta(d - o)x$ usando il segnale di errore supervisionato e introduce la soglia di rifiuto attorno a $o=0$.',
            'Una LTU a gradino genera una rejection zone calibrata misurando la distanza $|\\mathbf{w}^T\\mathbf{x}|$ direttamente sull’uscita binaria $\\{-1, +1\\}$.',
            'La rejection zone della sigmoide identifica le feature con peso $|w_j| < \\lambda$ che vengono azzerate durante la regolarizzazione $L_1$.',
            'Hebb (1949) introdusse la derivata $f\'_\\sigma = o(1-o)$ per attenuare i pesi sinaptici quando due neuroni adiacenti si attivano insieme.'
          ],
          explanation: 'Hebb (1949): "cells that fire together wire together" (co-attivazione locale senza target); la sigmoide continua permette una <em>rejection zone</em> attorno alla soglia centrale $0.5$ per gestire l’incertezza.'
        },
        {
          type: 'concept_card',
          id: 'cc_sig_sat_perc',
          examTag: 'Cap. 7 · Neuroni',
          prompts: [
            'Qual è il ponte matematico tra una singola unità sigmoidale addestrata con Delta Rule e il Perceptron quando la pendenza $a \\to \\infty$?',
            'Cosa accade al comportamento di un neurone sigmoidale al tendere della pendenza $a$ a $0$ e a $+\\infty$?',
            'Perché la Delta Rule su sigmoide in forte saturazione può bloccare l’apprendimento anche su un pattern completamente sbagliato?'
          ],
          correctVariants: [
            '$a \\to 0$ rende la sigmoide lineare, $a \\to \\infty$ una LTU; in saturazione $f\'(\\mathrm{net})=a\\,o(1-o) \\to 0$ blocca la Delta Rule.',
            'Per $a$ grande tende al gradino LTU, ma in regime saturo ($o \\approx 0$ o $1$) $f\'(\\mathrm{net}) \\approx 0$ azzera $\\delta_p$ anche con errore alto.',
            'Con $a \\to 0$ è quasi lineare, con $a \\to \\infty$ imita la LTU — ma $f\'(\\mathrm{net})$ nella Delta Rule paralizza gli aggiornamenti in saturazione.'
          ],
          plausibleDistractors: [
            'Per $a \\to \\infty$ la derivata $f\'_\\sigma(\\mathrm{net}) = a\\,o(1-o)$ cresce linearmente con $a$ ovunque, accelerando la Delta Rule sui punti sbagliati.',
            'Per $a \\to 0$ la sigmoide collassa nella funzione a gradino LTU, mentre per $a \\to \\infty$ si appiattisce in una risposta lineare su tutto $\\mathbb{R}$.',
            'In saturazione ($o \\approx 0$ o $1$) il fattore $(d_p - o_p)$ prevale su $f\'(\\mathrm{net})$, amplificando $\\delta_p$ e causando oscillazioni dei pesi.',
            'La sigmoide logistica non può imitare una LTU simmetrica perché $f_\\sigma(x) \\in (0,1)$ ha pendenza massima $1$ indipendente dal parametro $a$.',
            'Aumentare la pendenza $a$ nella Delta Rule equivale a rimuovere $f\'(\\mathrm{net})$ dal gradiente, recuperando esattamente la regola del Perceptron.'
          ],
          explanation: 'Con $a \\to 0$ la sigmoide è lineare e con $a \\to \\infty$ tende al gradino LTU; tuttavia, nella Delta Rule il fattore $f\'(\\mathrm{net})=a\\,o(1-o) \\to 0$ in saturazione azzera il gradiente anche quando $|d_p - o_p|$ è grande.'
        }
      ]
    },

    // =========================================================================
    // UNIT 8 — MLP e Backpropagation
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
          examTag: 'Cap. 8 · MLP & BP',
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
          notationHint: 'Confronto chiave tra paradigmi: MLP = funzioni di base adattive; LBE/SVM = dizionario di basi o kernel fissi.',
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
            prompt: 'Individua cosa manca per rappresentare correttamente le basi nascoste di un MLP:',
            options: ['La dipendenza dai pesi $\\phi_j(\\mathbf{x}, \\mathbf{w})$', 'La penalità di norma $\\|\\mathbf{w}\\|_2^2$', 'Il fattore di media $1/l$', 'La soglia discreta $\\arg\\max$'],
            correctIndex: 0,
            explanation: 'Nell’MLP le funzioni di base nascoste $\\phi_j(\\mathbf{x}, \\mathbf{w}) = f_j(\\sum_i w_{ji}x_i)$ sono adattate durante il training tramite i pesi $w_{ji}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\phi_j(\\mathbf{x}, \\mathbf{w})$', desc: 'Funzione di base adattiva realizzata dal $j$-esimo neurone nascosto' },
              { sym: '$w_{ji}, w_{kj}$', desc: 'Pesi ingresso→nascosto (modellano le basi) e nascosto→uscita (combinano le basi)' }
            ],
            validity: 'Rende il modello non lineare nei parametri (perdendo la convessità della loss), ma elimina la scelta manuale del dizionario di basi.',
            sourceRef: 'Cap. 8 · MLP & Backpropagation (Haykin)',
            examIds: ['T03', 'T09']
          }
        },
        {
          id: 'u8_uat_eps',
          name: 'Teorema di Approssimazione Universale (Forma ε)',
          examTag: 'Cap. 8 · MLP & BP',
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
            prompt: 'Individua la sequenza corretta di quantificatori per il Teorema di Approssimazione Universale:',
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
            sourceRef: 'Cap. 8 · MLP & Backpropagation (Cybenko / Hornik)',
            examIds: ['T03']
          }
        },
        {
          id: 'u8_bp_batch_tot',
          name: 'Errore Totale e Aggiornamento Batch Backprop',
          examTag: 'Cap. 8 · MLP & BP',
          family: 'backprop_deltas',
          scenario: 'Nella formulazione batch della Backpropagation, come si collegano l’errore sul singolo pattern $E_p$, l’errore totale $E_{\\mathrm{tot}}$ e la somma dei gradienti?',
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
            prompt: 'Individua la correzione necessaria in questa formula di Backpropagation batch:',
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
            sourceRef: 'Cap. 8 · Backpropagation (Rumelhart / Haykin)',
            examIds: ['T03', 'T09']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_bp_magic_fact',
          examTag: 'Cap. 8 · MLP & BP',
          prompts: [
            'Cos’è la "magic factorization" della Backpropagation e come riduce la complessità computazionale rispetto al calcolo ingenuo delle derivate?',
            'Quali due proprietà algoritmiche rendono praticabile la Backpropagation su reti con milioni/miliardi di pesi?',
            'In che senso la Backpropagation è un algoritmo distinto sia dal modello (MLP) sia dalla regola di aggiornamento dei pesi?'
          ],
          correctVariants: [
            'Riutilizza i $\\delta$ all’indietro, tagliando il costo da $O(\\#W^2)$ a $O(\\#W)$ con calcolo locale; BP fornisce solo il gradiente.',
            'Fattorizza i $\\delta$ riducendo il costo da $O(\\#W^2)$ a $O(\\#W)$ via passi locali; BP calcola il gradiente, distinta da MLP e GD.',
            'Riusa i $\\delta$ all’indietro portando il costo da $O(\\#W^2)$ a $O(\\#W)$ con dati locali ai nodi; BP resta separata dalla update rule.'
          ],
          plausibleDistractors: [
            'Fattorizza l’Hessiana in blocchi diagonali per ridurre l’inversione da $O(\\#W^3)$ a $O(\\#W^2)$ durante l’aggiornamento del secondo ordine.',
            'Sostituisce la discesa del gradiente con una regola chiusa $O(\\#W)$ che aggiorna simultaneamente i pesi di tutti gli strati dell’MLP.',
            'Riduce la complessità a $O(\\#W)$ approssimando le derivate tramite differenze finite in avanti senza memorizzare le attivazioni $o_u$.',
            'Consente il calcolo in $O(\\#W)$ solo con aggiornamento on-line, perché in batch la somma $\\sum_p \\Delta_p w$ riporta il costo a $O(\\#W^2)$.',
            'Richiede che ogni nodo conosca i pesi di tutti gli strati a monte per ricomporre il segnale $\\delta_t = f\'(\\mathrm{net}_t)\\sum_k \\delta_k w_{kt}$.'
          ],
          explanation: 'La "magic factorization" riutilizza i segnali $\\delta$ all’indietro tagliando la complessità da $O(\\#W^2)$ a $O(\\#W)$ con calcolo locale a ciascun nodo; Backpropagation calcola il gradiente ed è distinta sia dal modello (MLP) sia dall’ottimizzatore (GD/SGD/Adam).'
        },
        {
          type: 'concept_card',
          id: 'cc_mlp_vs_lbe_svm',
          examTag: 'Cap. 8 · MLP & BP',
          prompts: [
            'Qual è la differenza strutturale fondamentale tra un MLP e modelli come Linear Basis Expansion (LBE) o SVM in termini di funzioni di base?',
            'Perché l’MLP viene contrapposto ai "dictionary approaches" come LBE e SVM?',
            'Come cambiano le funzioni di base e la convessità della loss passando da LBE/SVM a un MLP?'
          ],
          correctVariants: [
            'LBE e SVM usano basi fisse (loss convessa); l’MLP apprende basi adattive $\\phi_j(\\mathbf{x},\\mathbf{w})$ con loss non convessa.',
            'MLP adatta le basi $\\phi_j(\\mathbf{x},\\mathbf{w})$ ai dati (non convesso); LBE e SVM fissano basi o kernel mantenendo un problema convesso.',
            'Basi adattive $\\phi_j(\\mathbf{x},\\mathbf{w})$ apprese via gradiente (MLP, non convesso) contro dizionario fisso $\\phi_j(\\mathbf{x})$ (LBE/SVM, convesso).'
          ],
          plausibleDistractors: [
            'Sia l’MLP sia la SVM apprendono le funzioni di base $\\phi_j(\\mathbf{x},\\mathbf{w})$ via ottimizzazione non convessa, mentre la sola LBE usa basi fisse.',
            'La LBE e l’MLP mantengono una loss convessa rispetto ai parametri $\\mathbf{w}$, mentre la SVM introduce minimi locali passando al duale kernelizzato.',
            'In una SVM il kernel $k(\\mathbf{x},\\mathbf{x}_i)$ modifica iterativamente la mappa $\\Phi(\\mathbf{x})$ sui dati di training, rendendo le basi adattive.',
            'Nell’MLP i pesi $w_{ji}$ dello strato nascosto definiscono un dizionario fisso di basi $\\phi_j(\\mathbf{x})$, mentre solo $w_{kj}$ viene ottimizzato.',
            'Un MLP a 1 strato nascosto con attivazioni sigmoidali equivale a una LBE convessa purché la funzione di uscita $f_k$ sia lineare.'
          ],
          explanation: 'MLP = funzioni di base adattive $\\phi_j(\\mathbf{x}, \\mathbf{w})$ apprese durante il training (representation learning, ottimizzazione non convessa); LBE e SVM = dizionario di basi o kernel fissi a priori (problema convesso).'
        },
        {
          type: 'concept_card',
          id: 'cc_nn_smoothness_loading',
          examTag: 'Cap. 8 · MLP & BP',
          prompts: [
            'Qual è l’inductive bias delle reti neurali con Backpropagation e cosa afferma il Loading Problem di Judd (1990)?',
            'Che tipo di funzioni privilegia un MLP con pesi piccoli iniziali e qual è la complessità teorica del Loading Problem?',
            'Cosa dimostra il risultato di Judd (1990) sul training di una rete neurale fissata e quale bias guida la Backpropagation?'
          ],
          correctVariants: [
            'Inductive bias = smoothness (pesi piccoli, attivazioni lisce); il Loading Problem (pesi su rete fissa) è NP-completo (Judd 1990).',
            'Le NN con BP prediligono funzioni lisce (smoothness); trovare pesi per un TR su architettura fissa (Loading Problem) è NP-completo.',
            'Smoothness come preferenza di ricerca (da pesi piccoli verso funzioni più complesse) e NP-completezza del Loading Problem (Judd 1990).'
          ],
          plausibleDistractors: [
            'Il Teorema di Approssimazione Universale rende il Loading Problem risolvibile in tempo polinomiale su architetture con almeno 1 strato nascosto.',
            'L’inductive bias delle NN con BP è la sparsità $L_0$ dei pesi, mentre il Loading Problem di Judd (1990) dimostra la convergenza locale di SGD.',
            'Le reti neurali con Backpropagation sono prive di inductive bias grazie all’universalità; Judd (1990) riguarda solo la stima della VC-dimension.',
            'Il Loading Problem di Judd (1990) prova che una rete con architettura fissata può fittare un intero training set solo se i pesi partono da zero.',
            'L’inductive bias della BP privilegia partizioni a gradini discontinui ad alto margine, rendendo NP-completo solo il calcolo del gradiente batch.'
          ],
          explanation: 'L’inductive bias delle reti neurali addestrate con Backpropagation è la smoothness (partendo da pesi piccoli); Judd (1990) dimostra che il Loading Problem (decidere se esistono pesi che fittano un dato training set su una rete fissata) è NP-completo.'
        },
        {
          type: 'concept_card',
          id: 'cc_nn_var_vcdim',
          examTag: 'Cap. 8 · MLP & BP',
          prompts: [
            'Perché una Rete Neurale addestrata con gradiente può essere vista come uno "spazio di ipotesi a dimensione variabile"?',
            'Come evolve la capacità effettiva (VC-dim) di un MLP partito da pesi piccoli al crescere delle epoche di addestramento?',
            'Quale legame collega i pesi iniziali piccoli di un MLP alla Structural Risk Minimization (SRM)?'
          ],
          correctVariants: [
            'Da pesi piccoli le sigmoidi sono lineari (bassa capacità); crescendo con le epoche aumenta la VC effettiva (SRM implicita).',
            'A topologia fissa i pesi crescono con le epoche da regime lineare a non lineare: l’Early Stopping seleziona la capacità effettiva.',
            'La rete parte quasi lineare e aumenta la propria capacità effettiva con le epoche, realizzando una catena annidata in stile SRM.'
          ],
          plausibleDistractors: [
            'Durante il training con Backpropagation l’ottimizzatore rimuove progressivamente unità ridondanti, facendo decrescere la VC-dimension effettiva.',
            'Partendo da pesi piccoli la rete esplora subito funzioni ad alta curvatura non lineare, che poi il gradiente appiattisce riducendo la capacità.',
            'La dimensione variabile deriva dal fatto che la VC-dimension teorica di un MLP dipende dalla taglia del mini-batch e non dal numero di pesi.',
            'La catena annidata SRM richiede di variare esplicitamente il numero di strati nascosti a ogni epoca, perché a topologia fissa la capacità è costante.',
            'Inizializzando i pesi con varianza elevata le sigmoidi partono nella regione lineare centrale, mantenendo bassa la capacità iniziale del modello.'
          ],
          explanation: 'Con pesi iniziali piccoli le sigmoidi lavorano nella fascia lineare centrale (bassa capacità effettiva); al crescere delle epoche e di $\\|\\mathbf{w}\\|$ emergono non linearità crescenti, realizzando una catena annidata in stile SRM selezionabile tramite Early Stopping.'
        }
      ]
    },

    // =========================================================================
    // UNIT 9 — Addestramento Reti Neurali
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
          examTag: 'Cap. 9 · Ottimizzazione',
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
            prompt: 'Individua la correzione necessaria in questa inizializzazione Glorot–Bengio:',
            options: ['\\sqrt{\\text{fan-in}} \\to (\\text{fan-in})^{-1/2}', 'b = 0 \\to b \\sim \\mathcal{U}[-1, 1]', '\\mathcal{U} \\to \\mathcal{N}(0, \\text{fan-in})', 'w \\to w / \\|\\mathbf{x}\\|_2'],
            correctIndex: 0,
            explanation: 'Più ingressi (fan-in) si sommano in $\\mathrm{net}$, più piccoli devono essere i singoli pesi: $\\pm 1/\\sqrt{\\text{fan-in}}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\text{fan-in}$', desc: 'Numero di connessioni in ingresso al neurone' },
              { sym: '$b = 0$', desc: 'Bias inizializzati a zero (non c’è problema di simmetria sui bias una volta rotta sui pesi)' }
            ],
            validity: 'Evita sia la simmetria dei neuroni ($w=0$) sia la saturazione iniziale delle attivazioni sigmoidali.',
            sourceRef: 'Cap. 9 · Addestramento NN (Glorot & Bengio)',
            examIds: ['T03']
          }
        },
        {
          id: 'u9_nesterov',
          name: 'Nesterov Accelerated Momentum',
          examTag: 'Cap. 9 · Ottimizzazione',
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
          notationHint: 'Migliora il tasso di convergenza nel caso BATCH convesso, ma non garantisce lo stesso guadagno nel caso puramente stocastico.',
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
            prompt: 'Individua dove viene valutato $\\nabla E$ nel Nesterov Accelerated Gradient:',
            options: ['In $\\mathbf{w} + \\alpha\\,\\Delta\\mathbf{w}_{\\mathrm{old}}$', 'In $\\mathbf{w} - \\eta\\,\\Delta\\mathbf{w}_{\\mathrm{old}}$', 'In $\\mathbf{w} - 2\\lambda\\mathbf{w}$', 'In $\\mathbf{w} + \\eta\\mathbf{w}_{\\mathrm{old}}$'],
            correctIndex: 0,
            explanation: 'Nesterov fa prima lo step di inerzia $\\tilde{\\mathbf{w}} = \\mathbf{w} + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$ e poi calcola il gradiente correttivo $\\nabla E(\\tilde{\\mathbf{w}})$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\tilde{\\mathbf{w}} = \\mathbf{w} + \\alpha\\Delta\\mathbf{w}_{\\mathrm{old}}$', desc: 'Punto look-ahead in cui si valuta il gradiente correttivo' },
              { sym: '$\\alpha \\in [0,1)$', desc: 'Coefficiente di momentum' }
            ],
            validity: 'Accelera la convergenza in regime batch riducendo le oscillazioni; nel regime stocastico il vantaggio teorico non è garantito.',
            sourceRef: 'Cap. 9 · Ottimizzazione (Goodfellow)',
            examIds: []
          }
        },
        {
          id: 'u9_lr_decay',
          name: 'Decadimento Lineare del Learning Rate',
          examTag: 'Cap. 9 · Ottimizzazione',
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
            prompt: 'Individua l’errore in questo decadimento lineare del learning rate:',
            options: ['I pesi di $\\eta_0$ e $\\eta_\\tau$ sono scambiati', 'Il segno centrale deve essere $-$', 'Il rapporto deve essere $\\tau / s$', 'La soglia deve essere $s \\ge \\tau$'],
            correctIndex: 0,
            explanation: 'A $s=0$ ($\\gamma=0$) deve valere $\\eta_0$ e a $s=\\tau$ ($\\gamma=1$) deve valere $\\eta_\\tau$: quindi $(1-\\gamma)\\eta_0 + \\gamma\\eta_\\tau$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\eta_0, \\eta_\\tau$', desc: 'Learning rate iniziale e finale (tipicamente $\\eta_\\tau \\approx 0.01\\,\\eta_0$)' },
              { sym: '$s, \\tau$', desc: 'Passo corrente e numero di passi del decadimento lineare ($\\gamma = s/\\tau$)' }
            ],
            validity: 'Indispensabile in SGD/mini-batch: un $\\eta$ alto all’inizio accelera, un $\\eta$ piccolo alla fine smorza il rumore stocastico intorno al minimo.',
            sourceRef: 'Cap. 9 · Ottimizzazione (Goodfellow)',
            examIds: []
          }
        },
        {
          id: 'u9_decoupled_wd',
          name: 'Regola Disaccoppiata (η, α, λ) e Scaling λ Mini-Batch',
          examTag: 'Cap. 9 · Ottimizzazione',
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
          notationHint: 'A differenza della forma accoppiata in cui $-\\lambda w_{tu}$ entra nella memoria $\\Delta w^{\\mathrm{old}}$, il disaccoppiamento evita l’amplificazione del decadimento da parte di $\\alpha$.',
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
            prompt: 'Individua lo scaling corretto del weight decay $\\lambda_{\\mathrm{mb}}$ in regime mini-batch:',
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
            sourceRef: 'Cap. 9 · Regolarizzazione & Weight Decay',
            examIds: ['T05']
          }
        },
        {
          id: 'u9_cc_cov',
          name: 'Cascade Correlation: Covarianza S e Gradiente',
          examTag: 'Cap. 9 · Ottimizzazione',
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
          notationHint: 'Con $E_{p,k} = o_{p,k} - d_{p,k}$ si usa <em>gradient ascent</em> ($+\\eta\\,\\partial S/\\partial w_j$) perché l’obiettivo $S$ va MASSIMIZZATO.',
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
            prompt: 'Individua l’errore nella regola di aggiornamento della Cascade Correlation:',
            options: ['Il segno meno davanti a $\\eta$', 'Il passo $\\eta$ costante', 'La derivata rispetto a $w_j$', 'La funzione di covarianza $S$'],
            correctIndex: 0,
            explanation: 'Poiché $S$ va MASSIMIZZATA, l’unità candidata si addestra con <em>gradient ascent</em>: $w_j^{\\mathrm{new}} = w_j + \\eta\\,\\partial S/\\partial w_j$.'
          },
          anatomy: {
            symbols: [
              { sym: '$o_p, \\bar{o}$', desc: 'Uscita dell’unità candidata sul pattern $p$ e sua media su $TR$' },
              { sym: '$E_{p,k}, \\bar{E}_k$', desc: 'Errore residuo $o_{p,k}-d_{p,k}$ sull’uscita $k$ e sua media' },
              { sym: '$\\mathrm{sgn}(S_k)$', desc: 'Segno della correlazione sull’uscita $k$ (derivata del valore assoluto)' }
            ],
            validity: 'Addestra un solo strato alla volta (veloce, nessun vanishing gradient), ma l’approccio greedy può generare reti profonde che overfittano.',
            sourceRef: 'Cap. 9 · Algoritmi Costruttivi (Fahlman & Lebiere)',
            examIds: []
          }
        },
        {
          id: 'u9_preproc_ema',
          name: 'Preprocessing Input e Momentum EMA',
          examTag: 'Cap. 9 · Ottimizzazione',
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
            prompt: 'Individua la correzione necessaria per la normalizzazione min-max in $[0, 1]$:',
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
            sourceRef: 'Cap. 9 · Preprocessing & Ottimizzazione',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_wd_batch_vs_mb',
          examTag: 'Cap. 9 · Ottimizzazione',
          prompt: 'Ordina i 4 passaggi per passare in modo coerente da aggiornamento Batch a Mini-Batch (scaling di $\\eta$ e $\\lambda$):',
          steps: [
            'In Batch LMS si sommano $l$ gradienti in 1 solo update per epoca: per svincolare $\\eta$ da $l$ si usa $\\eta\' = \\eta / l$.',
            'In Mini-Batch di taglia $mb$, un’epoca esegue $l / mb$ aggiornamenti distinti (dopo aver fatto shuffling del $TR$).',
            'Poiché il weight decay $-\\lambda w$ si applica a ogni update, in un’epoca verrebbe applicato $l/mb$ volte in più.',
            'Per mantenere la stessa regolarizzazione per epoca si scala $\\lambda_{\\mathrm{mb}} = \\lambda \\cdot \\frac{mb}{l}$ (e si disaccoppia $-\\lambda w$ dal momentum).'
          ],
          explanation: 'Shuffling del training set, scaling $\\eta/l$ e riscalamento $\\lambda_{\\mathrm{mb}} = \\lambda\\cdot mb/l$ (con weight decay disaccoppiato dal momentum) garantiscono comportamento coerente tra batch e mini-batch.'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_batch_sgd_mb',
          examTag: 'Cap. 9 · Ottimizzazione',
          prompts: [
            'Confrontando Batch, On-line (SGD) e Mini-Batch, qual è il vantaggio di scalabilità di SGD/Mini-Batch e perché serve lo shuffling?',
            'Perché SGD/Mini-Batch possono addestrare su milioni di dati con costo quasi indipendente da $l$, e quale rischio nasce senza shuffling?',
            'Quali compromessi governano la scelta tra Batch, On-line e Mini-Batch nell’addestramento delle reti neurali?'
          ],
          correctVariants: [
            'Batch usa il gradiente esatto ma scala male con $l$; SGD/Mini-Batch aggiornano più spesso (scalabili) e richiedono shuffling contro il drift.',
            'Mini-Batch bilancia parallelismo GPU e rumore utile sui minimi locali; lo shuffling rompe gli ordinamenti che causano oscillazioni.',
            'In SGD/Mini-Batch il costo per passo non dipende dalla taglia $l$ del dataset, ma serve lo shuffling dei pattern per evitare drift periodico.'
          ],
          plausibleDistractors: [
            'In modalità Batch lo shuffling è indispensabile a ogni epoca perché la somma dei gradienti $\\sum_{p=1}^{l} \\Delta_p w$ dipende dall’ordine dei pattern.',
            'Con Mini-Batch di taglia $mb$ si riduce il rumore stocastico a zero, garantendo la discesa monotona di $E_{\\mathrm{tot}}$ a ogni singolo passo.',
            'L’aggiornamento On-line (SGD) esegue un solo passo per epoca ma con costo $O(l)$, risultando più lento del Batch su dataset molto ridondanti.',
            'In Mini-Batch conviene ordinare il dataset per classe così che ogni batch contenga etichette omogenee e produca gradienti a bassa varianza.',
            'Passando da Batch a Mini-Batch il learning rate $\\eta$ e il weight decay $\\lambda$ restano invarianti perché il numero di epoche non cambia.'
          ],
          explanation: 'SGD e Mini-Batch eseguono molti aggiornamenti per epoca con costo indipendente da $l$, sfruttano il parallelismo hardware e usano il rumore per uscire da minimi piatti, ma richiedono lo shuffling del $TR$ per evitare drift da ordinamento.'
        },
        {
          type: 'concept_card',
          id: 'cc_adaptive_opt',
          examTag: 'Cap. 9 · Ottimizzazione',
          prompts: [
            'Quale caratteristica distingue gli ottimizzatori adattivi (AdaGrad, RMSProp, Adam) e R-prop rispetto al GD classico con $\\eta$ scalare unico?',
            'Come opera R-prop rispetto al Momentum classico, e quale meccanismo accomuna AdaGrad, RMSProp e Adam?',
            'Qual è l’idea di fondo dei metodi Adaptive Learning Rate (AdaGrad, RMSProp, Adam) e di R-prop?'
          ],
          correctVariants: [
            'Adattano il passo per singolo peso (AdaGrad/RMSProp/Adam sui gradienti quadrati); R-prop usa solo il segno del gradiente.',
            'Usano un passo per peso (AdaGrad somma gradienti², RMSProp usa EMA, Adam aggiunge momentum); R-prop guarda solo il segno.',
            'Superano il singolo $\\eta$ scalando ogni peso dai gradienti passati (AdaGrad/RMSProp/Adam); R-prop ignora la magnitudine e usa il segno.'
          ],
          plausibleDistractors: [
            'Adam e RMSProp stimano la matrice Hessiana completa e la invertono a ogni iterazione con costo $O(\\#W^3)$ per scalare le direzioni principali.',
            'R-prop aggiorna i pesi proporzionalmente al modulo del gradiente $\\|\\nabla E\\|$ con decadimento lineare $\\eta_s$, ignorandone i cambi di segno.',
            'AdaGrad applica una media mobile esponenziale sui gradienti quadrati per evitare il crollo del passo, mentre RMSProp ne accumula la somma.',
            'Adam combina il solo segno del gradiente (come R-prop) con una penalizzazione $L_1$ per indurre sparsità automatica nei pesi nascosti.',
            'In RMSProp e Adam il learning rate adattivo è condiviso globalmente da tutto lo strato e decresce soltanto al termine di ciascuna epoca.'
          ],
          explanation: 'AdaGrad (somma dei gradienti quadrati), RMSProp (media mobile esponenziale) e Adam (EMA + momentum) adattano il passo per singolo peso; R-prop aggiorna il passo per peso guardando solo il segno (cambi di segno) del gradiente.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_saddle_newton',
          examTag: 'Cap. 9 · Ottimizzazione',
          trueVersion: {
            isTrue: true,
            statement: 'Nelle reti neurali ad alta dimensione i punti di sella crescono esponenzialmente e il metodo di Newton puro rischia di esserne attratto, mentre la discesa del gradiente empiricamente ne sfugge.',
            reasons: [
              'Newton punta a ogni punto stazionario $\\nabla E = \\mathbf{0}$ (anche selle a curvatura mista), mentre GD/SGD scivola lungo autovalori negativi.',
              'La discesa del gradiente calcola gli autovalori $\\lambda_i$ dell’Hessiana $\\mathbf{H}$ a ogni passo, scartando le direzioni con $\\lambda_i \\le 0$.',
              'In alta dimensione i punti di sella hanno gradiente $\\nabla E \\neq \\mathbf{0}$, quindi Newton vi converge mentre GD si arresta sui minimi locali.'
            ],
            correctReason: 0,
            explanation: 'VERO: in alta dimensione i punti di sella dominano esponenzialmente sui minimi locali; Newton puro punta a qualsiasi punto con $\\nabla E=\\mathbf{0}$ (incluse le selle), mentre GD/SGD sfugge lungo le direzioni a curvatura negativa.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Nelle reti neurali ad alta dimensione il metodo di Newton puro evita i punti di sella perché segue la curvatura del secondo ordine verso il minimo globale.',
            reasons: [
              'Newton cerca $\\nabla E=\\mathbf{0}$ senza distinguere minimi da selle (rischiando di convergervi, oltre al costo $O(\\#W^3)$).',
              'In alta dimensione l’Hessiana $\\mathbf{H}$ diventa definita positiva ovunque, rendendo Newton equivalente a SGD con momentum senza alcun vantaggio.',
              'Il metodo di Newton utilizza soltanto le derivate prime $\\nabla E$, quindi non riesce a rilevare la curvatura negativa dei punti di sella.'
            ],
            correctReason: 0,
            explanation: 'FALSO: Newton puro è attratto da qualunque punto stazionario $\\nabla E=\\mathbf{0}$ (comprese le selle con autovalori di segno misto) e richiede l’inversione dell’Hessiana $O(\\#W^3)$; in pratica si usano GD/SGD o metodi quasi-Newton/LM.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_cascade_corr',
          examTag: 'Cap. 9 · Ottimizzazione',
          prompts: [
            'Come costruisce la rete l’algoritmo Cascade Correlation (approccio costruttivo) e quali pro/contro ha rispetto a un MLP fisso?',
            'Qual è il ruolo del "freezing" dei pesi nascosti e del pool di candidati nella Cascade Correlation?',
            'Perché Cascade Correlation evita la Backpropagation profonda ma rischia comunque overfitting?'
          ],
          correctVariants: [
            'Aggiunge 1 unità alla volta in cascata (massimizzando covarianza $S$ con l’errore) congelando i pesi precedenti: veloce ma greedy.',
            'Approccio costruttivo (opposto al pruning): congela le unità esistenti e allena 1 strato per volta via $S$, ma crea reti profonde e greedy.',
            'Costruisce l’architettura in cascata: ogni nuova unità sceglie da un pool la massima covarianza $S$ con l’errore e poi congela i propri pesi.'
          ],
          plausibleDistractors: [
            'Parte da un MLP sovradimensionato e rimuove iterativamente i neuroni con minima covarianza $S$ verso l’errore residuo (pruning costruttivo).',
            'Dopo l’inserimento di ogni nuova unità in cascata riaddestra end-to-end tutti gli strati precedenti con Backpropagation per ridurre il bias.',
            'Genera i pesi in ingresso di ciascuna unità candidata in modo puramente casuale e congelato senza ottimizzare $S$, come in RVFL/ELM.',
            'Minimizza la covarianza $S$ con gradient descent ($-\\eta\\,\\partial S/\\partial w_j$) per rendere ogni nuova unità ortogonale agli errori residui.',
            'Aggiunge unità parallele nello stesso unico strato nascosto senza connessioni tra unità nascoste, evitando così l’aumento di profondità.'
          ],
          explanation: 'Cascade Correlation è un algoritmo costruttivo (opposto al pruning): seleziona da un pool la candidata che massimizza la covarianza $S$ con l’errore residuo e ne congela i pesi. Evita la BP profonda, ma la crescita greedy produce reti profonde soggette a overfitting.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_reg_convergence',
          examTag: 'Cap. 9 · Ottimizzazione',
          trueVersion: {
            isTrue: true,
            statement: 'La regolarizzazione (es. Weight Decay $\\lambda$) serve a controllare la capacità/VC-dimension del modello per generalizzare meglio, e NON a rendere più liscia o veloce la curva di convergenza del training.',
            reasons: [
              '$\\lambda$ vincola $\\|\\mathbf{w}\\|^2$ (bias–varianza/SRM, escluso $w_0$), mentre la convergenza dipende da $\\eta$, momentum e scaling.',
              'Il Weight Decay $\\lambda\\|\\mathbf{w}\\|^2$ agisce solo in fase di validazione, senza entrare nel gradiente di $E_{\\mathrm{emp}}$ durante il training.',
              'La penalità $\\lambda\\|\\mathbf{w}\\|^2$ sostituisce il momentum $\\alpha$ nella riduzione delle oscillazioni ma lascia invariata la capacità effettiva.'
            ],
            correctReason: 0,
            explanation: 'VERO: la regolarizzazione ($\\lambda$) controlla la capacità del modello e il compromesso bias–varianza (escludendo il bias $w_0$), non la dinamica di convergenza (gestita da $\\eta$, momentum e preprocessing).'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Lo scopo principale del Weight Decay ($\\lambda$) nell’addestramento di un MLP è stabilizzare le oscillazioni della curva di convergenza sostituendo la scelta del learning rate $\\eta$.',
            reasons: [
              '$\\lambda$ controlla la capacità (SRM via $\\|\\mathbf{w}\\|^2$), mentre oscillazioni e velocità di convergenza si gestiscono con $\\eta$ e momentum.',
              'Il Weight Decay penalizza il solo termine di bias $w_0$ per centrare le attivazioni sigmoidali, lasciando liberi i pesi connessi agli input.',
              'In un MLP il termine $-\\lambda w$ aumenta progressivamente la norma $\\|\\mathbf{w}\\|^2$ per accelerare l’uscita dai plateau iniziali della loss.'
            ],
            correctReason: 0,
            explanation: 'FALSO: il ruolo di $\\lambda$ è il controllo della capacità (generalizzazione/SRM), distinto dal ruolo di $\\eta$ e momentum $\\alpha$ che governano la velocità e la stabilità della convergenza.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_es_patience_targets',
          examTag: 'Cap. 9 · Ottimizzazione',
          prompts: [
            'Come si gestiscono le oscillazioni della curva di Validation nell’Early Stopping e i target binari con uscite sigmoidali?',
            'A cosa servono Patience e Backtracking nell’Early Stopping e quale problema causano target esattamente $0$ e $1$ su una sigmoide?',
            'Quali due accorgimenti pratici migliorano Early Stopping su curve rumorose e codifica dei target per uscite sigmoidali?'
          ],
          correctVariants: [
            'Patience attende più epoche e Backtracking ripristina il miglior VL; target $0.9/0.1$ evitano $\\|\\mathbf{w}\\| \\to \\infty$ verso gli asintoti.',
            'Patience evita stop prematuri sul rumore di VL (ripristinando il best con Backtracking); target $0.9/0.1$ prevengono saturazione estrema.',
            'Early Stopping usa Patience + Backtracking al minimo VL; target $0.9/0.1$ evitano di spingere i pesi verso gli asintoti $0/1$ della sigmoide.'
          ],
          plausibleDistractors: [
            'Patience fissa il numero di epoche iniziali senza validazione, mentre Backtracking riduce $\\eta$ della metà ogni volta che sale l’errore di training.',
            'Con target $0.9/0.1$ la sigmoide resta centrata nel punto di massimo gradiente $f\'(0)=0.25$, eliminando il bisogno di regolarizzazione $L_2$.',
            'Target esattamente $0$ e $1$ impediscono alla sigmoide di uscire dalla fascia lineare, mantenendo la norma $\\|\\mathbf{w}\\|$ piccola fino alla convergenza.',
            'Il Backtracking riaddestra la rete sull’unione $TR \\cup VL$ partendo da zero per il numero di epoche indicato da Patience, senza salvare checkpoint.',
            'Usare target $0.9/0.1$ serve soltanto per uscite lineari o ReLU in regressione, perché sulla sigmoide riduce il margine di separazione delle classi.'
          ],
          explanation: 'Patience evita fermate premature dovute a fluttuazioni sul Validation Set e Backtracking ripristina i pesi del miglior checkpoint; target $0.9/0.1$ (o $\\pm 0.9$ per $\\tanh$) evitano che il gradiente spinga $\\|\\mathbf{w}\\| \\to \\infty$ per inseguire gli asintoti.'
        },
        {
          type: 'concept_card',
          id: 'cc_multi_minima_xai',
          examTag: 'Cap. 9 · Ottimizzazione',
          prompts: [
            'Perché nell’addestramento di un MLP NON è necessario raggiungere il minimo globale di $R_{\\mathrm{emp}}$, e cos’è il problema Black-Box / XAI?',
            'Come si affrontano i minimi locali multipli in una NN e quali tecniche di Explainable AI (XAI) aiutano ad aprire la Black-Box?',
            'Che legame esiste tra minimi locali, multi-trial e spiegabilità (XAI) nell’uso pratico delle reti neurali?'
          ],
          correctVariants: [
            'Il minimo globale di $R_{\\mathrm{emp}}$ spesso overfitta (stop a $\\nabla E \\neq \\mathbf{0}$, 5–10 multi-trial); la Black-Box richiede XAI (sensitivity, LRP).',
            'Conta generalizzare, non azzerare $R_{\\mathrm{emp}}$ (multi-trial per media/varianza); l’opacità Black-Box motiva tecniche XAI come sensitivity e LRP.',
            'Azzerare $R_{\\mathrm{emp}}$ può portare overfitting; multi-trial gestisce i minimi locali, mentre la natura Black-Box si mitiga con XAI (sensitivity, LRP).'
          ],
          plausibleDistractors: [
            'Per garantire buona generalizzazione occorre convergere a $\\nabla E = \\mathbf{0}$ nel minimo globale di $R_{\\mathrm{emp}}$ tramite multi-trial su almeno 50 seed.',
            'LRP (Layer-wise Relevance Propagation) è un ottimizzatore adattivo che combina multi-trial e momentum per evitare i minimi locali più profondi.',
            'Il multi-trial serve a mediare i pesi $\\mathbf{w}$ di reti diverse in un unico modello lineare, risolvendo direttamente l’opacità Black-Box dell’MLP.',
            'Con attivazioni sigmoidali lisce la superficie di $R_{\\mathrm{emp}}$ è quasi convessa, quindi il multi-trial riduce solo il rumore del mini-batch.',
            'La sensitivity analysis estrae regole logiche simboliche esatte da un MLP profondo rendendolo interpretabile quanto un albero di decisione.'
          ],
          explanation: 'Il minimo globale di $R_{\\mathrm{emp}}$ corrisponde spesso a overfitting (spesso ci si ferma a $\\nabla E \\neq \\mathbf{0}$ con Early Stopping e 5–10 multi-trial per stimare media/varianza); la natura Black-Box delle NN si affronta con tecniche XAI come sensitivity analysis e LRP.'
        }
      ]
    },

    // =========================================================================
    // UNIT 10 — SVM, Kernel e SVR
    // =========================================================================
    10: {
      extraSummaryPoints: [
        'Condizioni KKT (Soft-Margin): $\\alpha_i(d_i(\\mathbf{w}^T\\mathbf{x}_i+b)+\\xi_i-1)=0$, $\\mu_i\\xi_i=0$ $\\implies$ $0 < \\alpha_i < C$ sul margine ($\\xi_i=0$), $\\alpha_i=C$ dentro/oltre il margine ($\\xi_i\\ge 0$).',
        'Predizione kernelizzata SVM: $h(\\mathbf{x})=\\mathrm{sign}(\\sum_i \\alpha_{o,i} d_i k(\\mathbf{x},\\mathbf{x}_i) + b_o)$; SVR: $h(\\mathbf{x})=\\sum_i (\\alpha_i-\\alpha\'_i)k(\\mathbf{x}_i,\\mathbf{x})$.',
        'Folklore SVM: (1) SVM NON risolve la curse of dimensionality nello spazio di input; (2) gli SV non sono garantiti sparsi (42–45% su classi sovrapposte); (3) $(C,\\gamma)$ vanno cercati congiuntamente.'
      ],
      formulas: [
        {
          id: 'u10_kkt_svm',
          name: 'Condizioni di Kuhn–Tucker (KKT) e Classificazione SV',
          examTag: 'Cap. 10 · SVM',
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
            prompt: 'Per le condizioni KKT della Soft-Margin SVM, cosa vale per $\\xi_i$ quando $0 < \\alpha_i < C$?',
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
            sourceRef: 'Cap. 10 · SVM & Kernel (Vapnik / Haykin)',
            examIds: ['T02', 'T09']
          }
        },
        {
          id: 'u10_svm_pred',
          name: 'Ricostruzione w_o, Bias b_o e Predizione Kernel SVM',
          examTag: 'Cap. 10 · SVM',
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
            prompt: 'Individua il fattore mancante in questa funzione di decisione SVM kernelizzata:',
            options: ['L’etichetta $d_i$', 'Il fattore $1/N$', 'La slack $\\xi_i$', 'Il parametro $C$'],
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
            sourceRef: 'Cap. 10 · SVM & Kernel (Vapnik / Haykin)',
            examIds: ['T02', 'T09']
          }
        },
        {
          id: 'u10_svm_dual_soft',
          name: 'Problema Duale SVM Soft-Margin / Kernel',
          examTag: 'Cap. 10 · SVM',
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
            prompt: 'Individua come entra il parametro $C$ nella formulazione duale Soft-Margin SVM:',
            options: ['Nel box constraint $0 \\le \\alpha_i \\le C$', 'Come peso $C\\,k(\\mathbf{x}_i,\\mathbf{x}_j)$', 'Nel vincolo $\\sum_i \\alpha_i d_i = C$', 'Nel termine lineare $C\\sum_i \\alpha_i$'],
            correctIndex: 0,
            explanation: 'Derivando la Lagrangiana rispetto a $\\xi_i$ si ottiene $C - \\alpha_i - \\mu_i = 0$, che elimina $\\xi_i$ da $Q(\\boldsymbol{\\alpha})$ imponendo $0 \\le \\alpha_i \\le C$.'
          },
          anatomy: {
            symbols: [
              { sym: '$0 \\le \\alpha_i \\le C$', desc: 'Box constraint: limita l’influenza massima di ogni singolo pattern (inclusi gli outlier)' },
              { sym: '$k(\\mathbf{x}_i, \\mathbf{x}_j)$', desc: 'Matrice di Gram $N\\times N$ (semidefinita positiva per il teorema di Mercer)' }
            ],
            validity: 'Problema di programmazione quadratica convesso di dimensione $N$: ottimo globale unico, scalabilità limitata da $N\\times N$.',
            sourceRef: 'Cap. 10 · SVM & Kernel (Vapnik / Haykin)',
            examIds: ['T02', 'T09']
          }
        },
        {
          id: 'u10_svr_constraints',
          name: 'Vincoli Primali e Predizione Kernelizzata SVR',
          examTag: 'Cap. 10 · SVM',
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
            prompt: 'Individua la combinazione corretta dei moltiplicatori nella predizione SVR:',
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
            sourceRef: 'Cap. 10 · Support Vector Regression (Vapnik)',
            examIds: ['T07']
          }
        },
        {
          id: 'u10_kernel_dist',
          name: 'Distanza Indotta da un Kernel nel Feature Space',
          examTag: 'Cap. 10 · SVM',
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
          notationHint: 'Base della "Kernelization": permette di estendere i metodi a kernel anche a K-NN, K-Means e SOM.',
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
            prompt: 'Individua la correzione necessaria in questa distanza Euclidea indotta dal kernel:',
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
            sourceRef: 'Cap. 10 · Kernel Methods (Shawe-Taylor / Cristianini)',
            examIds: []
          }
        },
        {
          id: 'u10_kernel_closure',
          name: 'Chiusura dei Kernel e Kernel Sigmoide',
          examTag: 'Cap. 10 · SVM',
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
            prompt: 'Cosa rende inesatta questa affermazione sul Kernel Sigmoide rispetto a Mercer?',
            options: ['Vale Mercer solo per dati $\\beta_0 > 0, \\beta_1 < 0$', 'Richiede $\\beta_0 < 0$ e $\\beta_1 > 0$ per essere PSD', 'È valido per qualsiasi $\\beta_0, \\beta_1 \\in \\mathbb{R}$', 'Richiede che $k(\\mathbf{x}, \\mathbf{x}_i)$ sia normalizzato a $1$'],
            correctIndex: 0,
            explanation: 'Il kernel sigmoide $\\tanh(\\beta_0 \\mathbf{x}^T\\mathbf{x}_i + \\beta_1)$ soddisfa il teorema di Mercer soltanto per alcune combinazioni di $\\beta_0 > 0$ e $\\beta_1 < 0$.'
          },
          anatomy: {
            symbols: [
              { sym: '$k_1+k_2, \\alpha k_1, k_1 k_2$', desc: 'Proprietà di chiusura per costruire nuovi kernel complessi da kernel semplici' },
              { sym: '$\\beta_0 > 0, \\beta_1 < 0$', desc: 'Parametri del kernel sigmoide (valido secondo Mercer solo in regioni ristrette)' }
            ],
            validity: 'La chiusura permette di progettare kernel modulari su domini compositi garantendo a priori la convessità del duale SVM.',
            sourceRef: 'Cap. 10 · SVM & Kernel (Vapnik / Haykin)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_kkt_sv_types',
          examTag: 'Cap. 10 · SVM',
          prompt: 'Ordina i 4 passaggi per classificare i punti di training di una SVM Soft-Margin tramite le condizioni KKT:',
          steps: [
            'Scrivere le complementarità KKT: $\\alpha_i(d_i(\\mathbf{w}^T\\mathbf{x}_i+b)+\\xi_i-1)=0$, $\\mu_i\\xi_i=0$ e il vincolo $\\alpha_i + \\mu_i = C$.',
            'Caso $\\alpha_i = 0$: il punto non è uno Support Vector (giace fuori dal margine con $\\xi_i = 0$ e non entra in $\\mathbf{w}_o$).',
            'Caso $0 < \\alpha_i < C$: segue $\\mu_i = C - \\alpha_i > 0 \\implies \\xi_i = 0$, quindi è uno SV libero esattamente sul bordo $d_i(\\mathbf{w}^T\\mathbf{x}_i+b)=1$ (usato per calcolare $b_o$).',
            'Caso $\\alpha_i = C$: $\\mu_i = 0$ consente $\\xi_i \\ge 0$ (SV vincolato: dentro il margine se $0<\\xi_i\\le 1$, misclassificato se $\\xi_i > 1$).'
          ],
          explanation: 'Dalle 3 relazioni KKT discende la tripartizione esatta tra punti non-SV ($\\alpha_i=0$), Support Vector liberi sul bordo ($0 < \\alpha_i < C$, $\\xi_i=0$) e Support Vector vincolati dentro/oltre il margine ($\\alpha_i=C$, $\\xi_i \\ge 0$).'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_cover_theorem_svm',
          examTag: 'Cap. 10 · SVM',
          prompts: [
            'Cosa afferma il Teorema di Cover (1965) e perché giustifica la proiezione non lineare $\\Phi(\\mathbf{x})$ nelle SVM?',
            'Quale effetto ha una proiezione non lineare in alta dimensione sulla separabilità dei dati secondo il Teorema di Cover?',
            'Come collega il Teorema di Cover lo spazio di input allo spazio delle feature delle SVM (e delle reti randomizzate)?'
          ],
          correctVariants: [
            'Una proiezione non lineare $\\Phi(\\mathbf{x})$ in alta dimensione (non densa) aumenta la probabilità di separabilità lineare rispetto a bassa dim.',
            'Cover (1965): mappare non linearmente in uno spazio ad alta dimensione rende più probabile la separabilità lineare (base di $\\Phi$ e Kernel Trick).',
            'Proiettare non linearmente in alta dimensione aumenta la probabilità di separabilità lineare, fondando SVM, LBE, RBF e RVFL/ELM.'
          ],
          plausibleDistractors: [
            'Una proiezione lineare $\\mathbf{W}\\mathbf{x}$ in alta dimensione garantisce la separabilità lineare dei pattern non appena $m > n$, anche senza non linearità.',
            'Aumentare la dimensione $m$ dello spazio delle feature riduce il numero di Support Vector e limita la VC-dimension a $m + 1$ senza regolarizzazione.',
            'Il Teorema di Cover stabilisce che ogni kernel simmetrico continuo $k(\\mathbf{x}, \\mathbf{x}\')$ induce una mappa $\\Phi$ con matrice di Gram semidefinita positiva.',
            'Mappare i dati in alta dimensione tramite $\\Phi(\\mathbf{x})$ garantisce che l’errore di generalizzazione scenda proporzionalmente a $1/\\sqrt{m}$ sui nuovi dati.',
            'La separabilità lineare cresce riducendo la dimensione dello spazio tramite PCA ($m < n$), perché i pattern proiettati occupano un sottospazio più denso.'
          ],
          explanation: 'Teorema di Cover (1965): un problema di classificazione proiettato non linearmente in uno spazio ad alta dimensione (non denso) ha maggiore probabilità di essere linearmente separabile rispetto a uno spazio a bassa dimensione.'
        },
        {
          type: 'concept_card',
          id: 'cc_svm_c_gamma',
          examTag: 'Cap. 10 · SVM',
          prompts: [
            'In una SVM con kernel RBF, cosa accade quando $\\sigma \\to 0$ ($\\gamma$ molto grande) e perché $C$ e $\\gamma$ vanno selezionati congiuntamente?',
            'Perché il bound di Vapnik sul margine NON basta a impedire l’overfitting in una Soft-Margin SVM con kernel RBF?',
            'Come interagiscono gli iperparametri $C$ e $\\gamma = 1/(2\\sigma^2)$ in una SVM con kernel RBF?'
          ],
          correctVariants: [
            'Per $\\sigma \\to 0$ ($\\gamma$ grande) la RBF tende a 1-NN ($\\mathrm{VC}=\\infty$); con $\\sigma$ grande è globale. $C$ ottimo dipende da $\\gamma$ (grid congiunta).',
            'Il bound di Vapnik non copre soft-margin/kernel: $\\gamma$ alto crea isole attorno ai punti (1-NN) e il $C$ ottimale varia fortemente con $\\gamma$.',
            'RBF stretto ($\\gamma$ grande) porta verso $\\mathrm{VC}=\\infty$ (overfitting), RBF largo regolarizza; $C$ e $\\gamma$ interagiscono e vanno tarati insieme.'
          ],
          plausibleDistractors: [
            'Poiché $C$ controlla la penalità sulle slack $\\xi_i$ e $\\gamma$ la scala del kernel, i due iperparametri sono ortogonali e ammettono ricerca sequenziale.',
            'Per $\\sigma \\to 0$ ($\\gamma \\to \\infty$) le Gaussiane si sovrappongono su tutto lo spazio rendendo il confine quasi lineare con VC-dimension vicina a $n+1$.',
            'In una SVM RBF il margine $2/\\|\\mathbf{w}\\|$ nello spazio delle feature limita la capacità effettiva anche per $C$ e $\\gamma$ molto grandi, prevenendo overfitting.',
            'Aumentare $\\sigma$ riduce il raggio d’azione di ciascuno Support Vector e fa crescere il numero di isole decisionali locali, compensando un $C$ piccolo.',
            'Al crescere di $\\gamma = 1/(2\\sigma^2)$ il numero di Support Vector crolla verso $2$ perché solo i punti sul bordo mantengono $k(\\mathbf{x},\\mathbf{x}_i) > 0$.'
          ],
          explanation: 'Nel kernel RBF, $\\sigma \\to 0$ ($\\gamma$ grande) fa degenerare il confine in isole locali stile 1-NN ($\\mathrm{VC}=\\infty$, forte overfitting), mentre $\\sigma$ grande rende il modello globale; $C$ e $\\gamma$ hanno forti effetti incrociati e richiedono una grid search congiunta.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_svm_curse_input',
          examTag: 'Cap. 10 · SVM',
          trueVersion: {
            isTrue: true,
            statement: 'Sebbene la SVM gestisca efficacemente spazi delle feature ad altissima (o infinita) dimensione tramite il margine e il kernel, essa NON risolve la curse of dimensionality nello spazio di input originale.',
            reasons: [
              'Feature rumorose degradano $\\mathbf{x}^T\\mathbf{x}\'$ e $\\|\\mathbf{x}-\\mathbf{x}\'\\|^2$ nel kernel $k$, peggiorando il test.',
              'La matrice di Gram $N \\times N$ cresce esponenzialmente con la dimensione $n$ dell’input, rendendo intrattabile la soluzione del duale.',
              'Il teorema di Mercer decade quando la dimensione $n$ dello spazio di input supera il numero di pattern di training $N$.'
            ],
            correctReason: 0,
            explanation: 'VERO: la SVM controlla la complessità nel <em>feature space</em> tramite il margine, ma feature rumorose nello <em>spazio di input</em> corrompono i prodotti scalari e le distanze dentro il kernel, degradando la generalizzazione.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Grazie al Kernel Trick e alla massimizzazione del margine, una SVM è immune dalla curse of dimensionality nello spazio di input anche aggiungendo migliaia di feature rumorose.',
            reasons: [
              'Feature rumorose alterano $\\mathbf{x}^T\\mathbf{x}\'$ nel kernel: SVM regge alta dim. nel feature space, non nell’input.',
              'Aggiungere feature rumorose nello spazio di input rende non convesso il duale $Q(\\boldsymbol{\\alpha})$, introducendo numerosi minimi locali spuri.',
              'Il Kernel Trick proietta i vettori in dimensione ridotta $m < n$, scartando le coordinate informative quando $n$ cresce.'
            ],
            correctReason: 0,
            explanation: 'FALSO: la SVM gestisce l’alta dimensionalità del <em>feature space</em>, ma soffre la curse of dimensionality nello <em>spazio di input</em> perché le feature irrilevanti inquinano il calcolo del kernel.'
          }
        },
        {
          type: 'polar_tf',
          id: 'ptf_svm_sparsity',
          examTag: 'Cap. 10 · SVM',
          trueVersion: {
            isTrue: true,
            statement: 'Nelle SVM reali la sparsità degli Support Vector NON è garantita a priori: su problemi complessi (es. misture di Gaussiane sovrapposte) quasi metà dei punti di training può diventare Support Vector.',
            reasons: [
              'Su distribuzioni sovrapposte molti punti cadono dentro o oltre il margine ($\\alpha_i = C$), raggiungendo il 42–45% del training set come SV.',
              'Nel duale Soft-Margin il vincolo $\\sum_i \\alpha_i d_i = 0$ obbliga almeno la metà dei pattern di ciascuna classe ad avere $\\alpha_i > 0$.',
              'Il kernel RBF produce una mappa $\\Phi$ a dimensione infinita che trasforma ogni punto di training in uno Support Vector libero $0 < \\alpha_i < C$.'
            ],
            correctReason: 0,
            explanation: 'VERO: la sparsità della soluzione SVM non è garantita — su classi sovrapposte o rumorose fino al 42–45% dei pattern di training può diventare Support Vector, aumentando il costo di inferenza.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Una proprietà garantita di ogni SVM Soft-Margin è che meno del 5% dei punti di training diventi Support Vector, indipendentemente dalla sovrapposizione tra le classi.',
            reasons: [
              'Con classi sovrapposte molti punti cadono dentro o oltre il margine con $\\alpha_i = C$ (fino al 42–45% del training set).',
              'Nelle SVM Soft-Margin il numero di Support Vector è fissato esattamente dall’iperparametro $C$ prima di risolvere il problema duale.',
              'Aumentando $C$ diminuiscono i vincoli attivi sul margine ma il duale forza $\\alpha_i < 0$ sui punti esterni, rompendo la sparsità.'
            ],
            correctReason: 0,
            explanation: 'FALSO: la sparsità dipende dai dati e da $(C, \\gamma)$; su distribuzioni sovrapposte gli Support Vector possono arrivare al 42–45% del training set.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_kernelization_struct',
          examTag: 'Cap. 10 · SVM',
          prompts: [
            'Cosa si intende per "Kernelization" (Kernel Methods oltre le SVM) e perché è potente su dati strutturati come stringhe, alberi e grafi?',
            'Quale separazione modulare offrono i Kernel Methods quando si affrontano dati non vettoriali (sequenze, alberi, grafi)?',
            'In che modo i kernel permettono di applicare algoritmi di ML a stringhe o grafi senza trasformarli prima in vettori di lunghezza fissa?'
          ],
          correctVariants: [
            'Ogni algoritmo a prodotti scalari o distanze ($d_k$) è kernelizzabile: separa la background knowledge (kernel su strutture) dal solver.',
            'Estende K-NN, K-Means, Ridge o SVM a stringhe/alberi/grafi tramite similarità $k(s,t)$ senza costruire esplicitamente vettori $\\Phi(s)$.',
            'Disaccoppia la rappresentazione del dominio (codificata in $k(s,t)$ su coppie di strutture) dall’algoritmo di apprendimento a valle.'
          ],
          plausibleDistractors: [
            'La Kernelization trasforma alberi e grafi in vettori densi di lunghezza fissa mediante una mappa esplicita $\\Phi(s)$ appresa via backpropagation.',
            'Solo i classificatori a massimo margine (SVM e SVR) ammettono il Kernel Trick, perché K-NN e K-Means dipendono dalla distanza Euclidea diretta.',
            'Sostituire $\\mathbf{x}_i^T\\mathbf{x}_j$ con $k(s_i,s_j)$ riduce la complessità temporale da $O(N^2)$ a $O(N)$ evitando di costruire la matrice di Gram.',
            'Un kernel strutturale su stringhe o grafi apprende automaticamente la propria misura di similarità durante il training senza scelte di dominio.',
            'La distanza indotta $d_k(s,t) = \\sqrt{k(s,s)+2k(s,t)+k(t,t)}$ consente di proiettare un grafo in $\\mathbb{R}^2$ preservando le adiacenze.'
          ],
          explanation: 'La Kernelization estende qualsiasi algoritmo basato su prodotti scalari o distanze ($d_k(s,t)=\\sqrt{k(s,s)-2k(s,t)+k(t,t)}$) — inclusi K-NN, K-Means, Ridge e SOM — a stringhe, alberi e grafi, separando la conoscenza di dominio (kernel) dal solver.'
        },
        {
          type: 'concept_card',
          id: 'cc_svm_comp_vs_nn',
          examTag: 'Cap. 10 · SVM',
          prompts: [
            'Come scala computazionalmente il duale SVM (SMO / matrice di Gram) rispetto al numero di esempi $N$, e come si confronta architetturalmente con una NN?',
            'Qual è il principale collo di bottiglia delle SVM kernelizzate su grandi dataset ($>20\\,000$ esempi) rispetto a una NN con SGD?',
            'Confrontando SVM e Rete Neurale, quali differenze emergono su scalabilità (batch vs SGD), convessità e natura delle unità nascoste?'
          ],
          correctVariants: [
            'Duale SVM è batch con Gram $N\\times N$ (SMO fatica oltre ~20K dati), convesso con unità = SV fissi; NN usa SGD e basi adattive (non convessa).',
            'Primale scala in $m$, duale in $N^2$ (Gram/SMO); SVM è convessa con centri SV fissi, NN è non convessa ma scala con mini-batch SGD.',
            'SVM: QP convesso, batch su matrice $N\\times N$ (SMO), unità = SV; NN: non convessa, basi adattive e scalabile a milioni di dati con mini-batch.'
          ],
          plausibleDistractors: [
            'Nel duale SVM la dimensione del problema QP dipende dalla dimensionalità $m$ del feature space, mentre il primale scala quadraticamente in $N^2$.',
            'SMO (Sequential Minimal Optimization) decompone il duale in mini-batch stocastici a costo $O(1)$ per pattern, scalando meglio di SGD oltre $10^6$ dati.',
            'A differenza dell’MLP che ha loss convessa ma richiede molti strati, la SVM kernelizzata soffre di minimi locali dovuti al box constraint $0 \\le \\alpha_i \\le C$.',
            'In una SVM kernelizzata gli Support Vector agiscono come neuroni nascosti adattivi le cui coordinate $\\mathbf{x}_i$ vengono aggiornate via gradiente.',
            'Il costo di inferenza di una SVM kernelizzata è costante $O(1)$ indipendentemente dal numero di Support Vector, grazie al calcolo della matrice di Gram.'
          ],
          explanation: 'Il duale SVM è un QP convesso con ottimo unico, ma richiede la matrice di Gram $N\\times N$ in modalità batch (SMO rallenta oltre ~20K esempi) e usa unità fisse (SV); una NN è non convessa ma apprende basi adattive e scala con mini-batch SGD.'
        }
      ]
    },

    // =========================================================================
    // UNIT 11 — CNN, Deep Learning e Reti Randomizzate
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
          examTag: 'Cap. 11 · Deep',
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
            prompt: 'Individua la dipendenza corretta della norma del gradiente dalla profondità $M - l + 1$:',
            options: ['Esponenziale: $\\rho^{M - l + 1}$', 'Logaritmica: $\\log(\\rho(M-l))$', 'Lineare: $\\rho\\,(M - l + 1)$', 'Quadratica: $\\rho^2(M - l)$'],
            correctIndex: 0,
            explanation: 'Moltiplicare $M - l + 1$ fattori di norma $\\approx \\rho$ lungo la chain rule produce una crescita o un decadimento ESPONENZIALE $\\rho^{M - l + 1}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\rho$', desc: 'Norma tipica dello Jacobiano per singolo strato $\\|\\partial F_i / \\partial \\mathbf{h}_i\\|$' },
              { sym: '$M - l + 1$', desc: 'Numero di strati attraversati a ritroso dall’uscita $M$ allo strato $l$' }
            ],
            validity: 'Spiega perché i primi strati di una rete profonda imparano lentissimamente ($\\rho<1$) oppure divergono su pareti ripide ($\\rho>1$).',
            sourceRef: 'Cap. 11 · Deep Learning (Goodfellow)',
            examIds: ['T08', 'T12']
          }
        },
        {
          id: 'u11_grad_clip',
          name: 'Gradient Clipping (Anti-Exploding)',
          examTag: 'Cap. 11 · Deep',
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
            prompt: 'Individua il fattore mancante in questa regola di Gradient Clipping:',
            options: ['Dividere per $\\|\\mathbf{g}\\|$', 'Moltiplicare per $\\eta$', 'Dividere per $v^2$', 'Invertire il segno $-$'],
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
            sourceRef: 'Cap. 11 · Deep Learning (Goodfellow)',
            examIds: []
          }
        },
        {
          id: 'u11_autoencoder',
          name: 'Autoencoder (Encoder f e Decoder g)',
          examTag: 'Cap. 11 · Deep',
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
            prompt: 'Quale rischio corre un Autoencoder overcomplete ($\\dim\\mathbf{h} \\ge \\dim\\mathbf{x}$) senza regolarizzazione?',
            options: ['Può apprendere la funzione identità $g(f(\\mathbf{x})) = \\mathbf{x}$', 'Produce uno spazio latente identico alle componenti PCA', 'Diverge durante la backprop per perdita di rango in $\\mathbf{h}$', 'Richiede la cross-entropy con etichette di classe supervisionate'],
            correctIndex: 0,
            explanation: 'Senza collo di bottiglia (undercomplete) o regolarizzazione (sparsità / denoising), un Autoencoder overcomplete copia banalmente l’input.'
          },
          anatomy: {
            symbols: [
              { sym: '$f(\\mathbf{x}) = \\mathbf{h}$', desc: 'Encoder: mappa l’input nella rappresentazione latente (codice)' },
              { sym: '$g(\\mathbf{h}) = \\mathbf{r}$', desc: 'Decoder: ricostruisce l’input $\\mathbf{x}$ dal codice $\\mathbf{h}$' }
            ],
            validity: 'Base storica del Greedy Layer-Wise Unsupervised Pretraining (Bengio) e dei Denoising/Variational Autoencoders.',
            sourceRef: 'Cap. 11 · Autoencoder & Representation Learning (Bengio)',
            examIds: []
          }
        },
        {
          id: 'u11_parity_gates',
          name: 'Parità N-bit: Shallow (2 Strati) vs Deep (log N Strati)',
          examTag: 'Cap. 11 · Deep',
          family: 'cnn_deep',
          scenario: 'Vuoi quantificare esattamente il guadagno esponenziale di profondità (no-flattening) sulla funzione parità a $N$ bit:',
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
            prompt: 'Individua il numero corretto di porte richiesto dalla parità a $N$ bit in 2 strati:',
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
            sourceRef: 'Cap. 11 · Deep Learning & Profondità (Bengio / Goodfellow)',
            examIds: ['T08']
          }
        },
        {
          id: 'u11_rvfl_pinv',
          name: 'Soluzione Chiusa RVFL / ELM via Pseudoinversa',
          examTag: 'Cap. 11 · Reti Randomizzate',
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
            prompt: 'Individua la matrice corretta per calcolare il readout $\\mathbf{W}^{\\mathrm{out}}$ in RVFL / ELM:',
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
            sourceRef: 'Cap. 11 · Reti Randomizzate (Pao / Huang)',
            examIds: ['T05']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_autoencoder_pretrain',
          examTag: 'Cap. 11 · Deep',
          prompts: [
            'Come funzionano gli Autoencoder (Undercomplete, Overcomplete, Denoising) e il Greedy Layer-Wise Unsupervised Pretraining (algoritmo di Bengio)?',
            'Quale legame esiste tra Autoencoder lineare undercomplete e PCA, e quali sono i passi del pretraining greedy di Bengio?',
            'Perché il pretraining non supervisionato strato per strato (AE / RBM / DBN) aiutava il training profondo e dove rimane centrale oggi?'
          ],
          correctVariants: [
            'Undercomplete lineare+LMS $\\leftrightarrow$ PCA; Overcomplete richiede sparsità/Denoising; Bengio fa pretraining greedy + fine-tuning (oggi BERT/GPT).',
            'Pretraining greedy (Bengio) inizializza strati non etichettati riducendo varianza; Undercomplete comprime (PCA se lineare), Denoising ripulisce.',
            'AE (Undercomplete/Overcomplete/Denoising) e RBM/DBN addestrati 1 strato per volta prima del fine-tuning: pilastro oggi in NLP (BERT/GPT).'
          ],
          plausibleDistractors: [
            'Un Autoencoder overcomplete ($\\dim\\mathbf{h} \\ge \\dim\\mathbf{x}$) con decoder lineare e loss MSE proietta i dati sul sottospazio principale della PCA.',
            'Nel Greedy Layer-Wise Pretraining di Bengio si addestrano prima i pesi di uscita supervisionati e poi si congelano procedendo verso lo strato di input.',
            'Un Denoising Autoencoder corrompe i pesi interni durante l’inferenza ($p=0.5$ come il Dropout) per forzare la ricostruzione media su più sotto-reti.',
            'Un Autoencoder undercomplete ($\\dim\\mathbf{h} < \\dim\\mathbf{x}$) non lineare resta limitato al sottospazio lineare della PCA finché minimizza la MSE.',
            'Il pretraining non supervisionato funge da riduzione pura del bias empirico, aumentando la varianza iniziale prima della discesa supervisionata.'
          ],
          explanation: 'Un Autoencoder undercomplete lineare con MSE recupera il sottospazio della PCA; un overcomplete necessita di regolarizzazione (sparsità/Denoising) per evitare la copia identità. Il Greedy Layer-Wise Pretraining (Bengio) inizializza strati non supervisionati prima del fine-tuning (oggi centrale in BERT/GPT).'
        },
        {
          type: 'concept_card',
          id: 'cc_transfer_multitask',
          examTag: 'Cap. 11 · Deep',
          prompts: [
            'Qual è la differenza tra Transfer Learning, Multi-Task Learning e Domain Adaptation nelle reti profonde (es. AlexNet)?',
            'Come si applica il Transfer Learning con una rete pre-addestrata (es. AlexNet su ImageNet) a un nuovo task con pochi dati?',
            'In che modo Multi-Task Learning e Transfer Learning sfruttano la gerarchia di feature di una rete profonda?'
          ],
          correctVariants: [
            'Transfer riusa i primi layer (es. AlexNet) affinando gli ultimi FC su pochi dati; Multi-Task condivide feature su più target; Domain Adaptation cambia dominio.',
            'Transfer congela/riusa feature generali e rifinisce i layer finali; Multi-Task allena più task dallo stesso input; Domain Adaptation adatta a nuovi domini.',
            'Transfer = riuso primi strati + fine-tuning finale (AlexNet); Multi-Task = stesso input con più target; Domain Adaptation = cambio distribuzione input.'
          ],
          plausibleDistractors: [
            'Nel Transfer Learning si congelano gli ultimi strati fully-connected di AlexNet (specifici del task) e si riaddestrano da zero i primi filtri convoluzionali.',
            'Nel Multi-Task Learning ogni task possiede una dorsale convoluzionale separata e condivide soltanto l’ultimo classificatore lineare per ridurre il costo.',
            'Domain Adaptation e Transfer Learning coincidono: in entrambi i casi la distribuzione di input resta identica mentre cambiano soltanto le etichette di classe.',
            'Il Multi-Task Learning peggiora la generalizzazione sui singoli task rispetto all’addestramento isolato perché forza la rete a stimare meno parametri comuni.',
            'Il fine-tuning su pochi dati richiede di re-inizializzare casualmente tutti gli strati di AlexNet e di usare un learning rate più alto del pretraining iniziale.'
          ],
          explanation: 'Transfer Learning riusa i primi layer (feature generali, es. AlexNet) rifinendo gli ultimi strati su pochi dati; Multi-Task condivide la rappresentazione su più target dallo stesso input (effetto regolarizzante); Domain Adaptation gestisce il cambio di distribuzione in ingresso.'
        },
        {
          type: 'concept_card',
          id: 'cc_cover_rand_nn',
          examTag: 'Cap. 11 · Reti Randomizzate',
          prompts: [
            'Quale teorema fonda teoricamente le Reti Randomizzate (RVFL / ELM) e qual è il compromesso pratico tra random features e learned features?',
            'Come lega il Teorema di Cover le reti RVFL/ELM a RBF, LBE e Kernel, e in quali scenari (es. Edge/IoT) brillano le reti randomizzate?',
            'Perché lasciare fissi e casuali i pesi nascosti in RVFL/ELM può comunque funzionare bene?'
          ],
          correctVariants: [
            'Cover (1965): proiezione non lineare in alta dim. favorisce separabilità lineare; random features danno training rapido (Edge/IoT) ma più unità.',
            'Cover giustifica l’espansione casuale non lineare; RVFL/ELM evitano la backprop (training istantaneo) al costo di più neuroni nascosti.',
            'Base teorica = Teorema di Cover; compromesso = training chiuso ultraveloce (Edge/IoT) contro rappresentazioni meno compatte delle feature apprese.'
          ],
          plausibleDistractors: [
            'In RVFL/ELM i pesi nascosti casuali sono più compatti delle feature apprese via BP, quindi servono meno unità nascoste a parità di accuratezza.',
            'Il Teorema di Cover richiede che lo strato nascosto casuale comprima l’input in dimensione inferiore ($m < n$) per evitare l’overfitting del readout.',
            'In RVFL/ELM il readout lineare viene fissato casualmente per regolarizzare, mentre i pesi nascosti vengono ottimizzati in forma chiusa via $\\mathbf{H}^+$.',
            'Poiché i pesi nascosti sono casuali, l’ottimizzazione del readout lineare in RVFL/ELM resta non convessa e richiede multi-trial con SGD per convergere.',
            'Le reti randomizzate superano il limite dei dizionari fissi (LBE/RBF) adattando i pesi nascosti ai dati senza usare la pseudoinversa $\\mathbf{H}^+$.'
          ],
          explanation: 'Il Teorema di Cover (1965) unifica RVFL/ELM, RBF, LBE e Kernel: proiettare non linearmente in alta dimensione favorisce la separabilità lineare. Le reti randomizzate offrono training istantaneo (ideali per Edge/IoT) al prezzo di richiedere più unità nascoste delle feature apprese.'
        },
        {
          type: 'concept_card',
          id: 'cc_cnn_pooling_lecun',
          examTag: 'Cap. 11 · CNN',
          prompts: [
            'Quali ruoli svolgono Pooling e Weight Sharing in una CNN rispetto a una rete densa?',
            'Come agiscono Max/Average Pooling e crescita del campo recettivo a "cono" in una CNN, e qual è l’effetto regolarizzante mostrato da LeCun Net-1..Net-5?',
            'Perché nella CNN di LeCun (Net-5 su ZIP/MNIST) il test error scende all’1.6% rispetto a reti dense con lo stesso training error $0$?'
          ],
          correctVariants: [
            'Pooling riduce risoluzione, allarga il campo recettivo e dà invarianza locale; Weight Sharing taglia i pesi (Net-5: 1060 su 5194 archi).',
            'Pooling (max/avg o stride $> 1$) offre invarianza a piccoli shift; Weight Sharing riduce i gradi di libertà (Net-5: 1060 pesi) e il test error.',
            'Connessioni locali, weight sharing e pooling comprimono la capacità effettiva (1060 pesi liberi in Net-5) allargando il campo recettivo a cono.'
          ],
          plausibleDistractors: [
            'Il Weight Sharing aumenta la capacità effettiva moltiplicando i parametri liberi per il numero di posizioni spaziali (5194 pesi indipendenti in Net-5).',
            'Il Max-Pooling conferisce invarianza globale a rotazioni di $180^\\circ$ e cambi di scala, sostituendo la necessità di connessioni locali e gerarchiche.',
            'Ridurre la risoluzione col Pooling restringe progressivamente il campo recettivo negli strati profondi, concentrando ogni filtro su singoli pixel locali.',
            'In LeCun Net-5 il test error scende all’1.6% perché la rete densa non riesce ad azzerare il training error, mentre la CNN raggiunge $R_{\\mathrm{emp}}=0$.',
            'Sostituire il Pooling con convoluzioni a stride $> 1$ mantiene la dimensione delle feature map e raddoppia il numero di pesi liberi del filtro.'
          ],
          explanation: 'I 4 pilastri della CNN (località, weight sharing, pooling, gerarchia) riducono drasticamente i gradi di libertà (LeCun Net-5: 1060 pesi liberi su 5194 connessioni), allargano il campo recettivo e forniscono invarianza locale a piccole traslazioni.'
        },
        {
          type: 'concept_card',
          id: 'cc_dropout_scaling',
          examTag: 'Cap. 11 · Deep',
          prompts: [
            'Come opera il Dropout in fase di training rispetto alla fase di test?',
            'Quali probabilità tipiche di inclusione si usano per Dropout su input/hidden e quale regola si applica ai pesi in inferenza?',
            'Come preserva il valore atteso delle attivazioni il Dropout in fase di test, e a cosa equivale nella regressione lineare?'
          ],
          correctVariants: [
            'In training usa maschere binarie ($p=0.8$ input, $0.5$ hidden) su $2^n$ reti condivise; a test scala i pesi per $p$ (in lineare $\\equiv L_2$).',
            'In training spegne unità ($p \\approx 0.8$ input, $0.5$ hidden); a test attiva tutto scalando i pesi per $p$ per preservare il valore atteso.',
            'Maschera per mini-batch con parameter sharing tra $2^n$ reti e weight scaling per $p$ a test time (equivale a $L_2$ in regressione lineare).'
          ],
          plausibleDistractors: [
            'A test time il Dropout mantiene attiva la maschera casuale ($p=0.5$) su un singolo passaggio forward per preservare la regolarizzazione stocastica.',
            'Per compensare i neuroni spenti in training, a test time i pesi vengono moltiplicati per $1/p$ (es. $\\times 2$ sugli strati nascosti) anziché per $p$.',
            'Il Dropout addestra $2^n$ sotto-reti indipendenti senza condivisione di pesi, con probabilità tipiche di inclusione $p=0.2$ in input e $0.9$ negli hidden.',
            'Nella regressione lineare il Dropout equivale alla regolarizzazione $L_1$ (Lasso), azzerando esattamente le coordinate meno correlate con il target.',
            'La weight scaling inference rule si applica solo durante la backpropagation del training, lasciando invariati i pesi in fase di inferenza standard.'
          ],
          explanation: 'In training il Dropout applica maschere binarie per mini-batch ($p \\approx 0.8$ input, $0.5$ hidden) con parameter sharing tra $2^n$ sotto-reti; a test time usa l’intera rete scalando i pesi per $p$ (weight scaling inference rule). In regressione lineare equivale a regolarizzazione $L_2$.'
        },
        {
          type: 'concept_card',
          id: 'cc_relu_details',
          examTag: 'Cap. 11 · Deep',
          prompts: [
            'Quali dettagli pratici della ReLU riguardano $x=0$, sparsità, bias iniziale e varianti Leaky ReLU / ELU?',
            'Come si previene il problema dei "neuroni morti" (dying ReLU) all’inizio del training e quale vantaggio offrono Leaky ReLU ed ELU?',
            'Perché la ReLU produce attivazioni sparse (~50%) e come gestiscono le librerie la non differenziabilità in $x=0$?'
          ],
          correctVariants: [
            'Non diff. in $x=0$ (convenzione $0/1$), ~50% sparsità, bias iniziale positivo ($+0.1$) anti-morte; Leaky ReLU/ELU salvano $x < 0$.',
            'ReLU dà ~50% sparsità; bias positivo ($+0.1$) evita neuroni morti all’avvio; Leaky ReLU ed ELU mantengono pendenza non nulla per $x < 0$.',
            'Convenzione $0/1$ in $x=0$, sparsità ~50%, bias iniziale $+0.1$ anti-dying-ReLU, e Leaky ReLU/ELU per preservare gradiente su $x < 0$.'
          ],
          plausibleDistractors: [
            'La ReLU è differenziabile ovunque con derivata compresa in $(0, 0.25]$, e richiede bias iniziali negativi ($-0.1$) per evitare l’exploding gradient.',
            'Per prevenire il dying ReLU si inizializzano i bias a $-1$ così che il 50% dei neuroni resti inattivo fin dalla prima epoca aumentando la sparsità.',
            'Leaky ReLU ed ELU azzerano il gradiente per $x > 0$ limitando la crescita delle attivazioni, mentre per $x < 0$ mantengono derivata unitaria pari a $1$.',
            'La ReLU elimina la necessità del Gradient Clipping perché la sua derivata $f\'(x) \\in \\{0,1\\}$ impedisce allo Jacobiano di avere norma $\\rho > 1$.',
            'L’attivazione ReLU produce rappresentazioni dense (~100% neuroni attivi), mentre la sigmoide introduce sparsità naturale attorno al 50%.'
          ],
          explanation: 'La ReLU non è differenziabile in $x=0$ (le librerie fissano $0$ o $1$), genera ~50% di sparsità e usa spesso bias iniziali positivi ($+0.1$) contro il <em>dying ReLU</em>; Leaky ReLU ed ELU mantengono una pendenza non nulla per $x < 0$.'
        },
        {
          type: 'concept_card',
          id: 'cc_exploding_cliffs',
          examTag: 'Cap. 11 · Deep',
          prompts: [
            'Oltre al Vanishing Gradient, cos’è l’Exploding Gradient ("cliffs" della superficie di errore) e come si interviene?',
            'Come nasce l’Exploding Gradient nei layer profondi quando $\\rho > 1$ e come si mitiga in pratica?',
            'Confrontando Vanishing ($\\rho < 1$) ed Exploding ($\\rho > 1$) gradient, perché quest’ultimo può distruggere in 1 solo passo i progressi del training?'
          ],
          correctVariants: [
            'Per $\\rho > 1$ il gradiente esplode ($\\rho^{M-l+1}$) creando "cliff" che catapultano i pesi; Gradient Clipping limita $\\|\\mathbf{g}\\|$ preservando direzione.',
            'I cliffs sono pareti ripide da prodotti $\\rho > 1$: senza freno i pesi divergono; Gradient Clipping tronca la norma $\\|\\mathbf{g}\\|$ alla soglia $v$.',
            'L’exploding gradient ($\\rho > 1$) causa salti catastrofici sui cliff della loss; il Gradient Clipping riscala $\\mathbf{g}$ a norma $v$ tenendo la direzione.'
          ],
          plausibleDistractors: [
            'L’exploding gradient insorge quando $\\rho < 1$ lungo la chain rule, generando regioni piatte ("cliffs") dove il gradiente si annulla verso i primi strati.',
            'Il Gradient Clipping interviene quando $\\|\\mathbf{g}\\| < v$, riscalando il gradiente verso l’alto per risolvere simultaneamente vanishing ed exploding.',
            'Per superare un cliff si azzera il gradiente ($\\mathbf{g} \\leftarrow \\mathbf{0}$) quando $\\|\\mathbf{g}\\| > v$ e si moltiplica il learning rate $\\eta$ per $v$.',
            'L’exploding gradient riguarda soltanto attivazioni sigmoidali sature ($f\' \\le 0.25$), perché con attivazioni ReLU la norma $\\rho$ resta limitata a $1$.',
            'Il Gradient Clipping modifica solo l’ultimo strato di uscita $M$ lasciando inalterati i gradienti $\\rho^{M-l+1}$ sui primi strati vicini all’ingresso.'
          ],
          explanation: 'Quando $\\rho > 1$ il prodotto degli Jacobiani cresce esponenzialmente ($\\rho^{M-l+1}$) creando pareti quasi verticali (<em>cliffs</em>) che catapultano i pesi lontano dal bacino; il Gradient Clipping riscala $\\mathbf{g} \\leftarrow v\\,\\mathbf{g}/\\|\\mathbf{g}\\|$ preservando la direzione.'
        },
        {
          type: 'concept_card',
          id: 'cc_double_descent_emb',
          examTag: 'Cap. 11 · Deep',
          prompts: [
            'Cosa mostrano Word Embeddings (vs One-Hot), Deep Double Descent e Lottery Ticket Hypothesis nel Deep Learning moderno?',
            'Perché la codifica One-Hot ha distanza fissa $\\sqrt{2}$ tra parole, e cos’è la curva Deep Double Descent?',
            'Quali fenomeni moderni del Deep Learning sono descritti da Word Embeddings, Double Descent, Pruning/Lottery Ticket e GAN?'
          ],
          correctVariants: [
            'Embeddings apprendono semantica (vs one-hot a distanza $\\sqrt{2}$); Double Descent ha una 2ª discesa oltre il picco; Lottery Ticket trova sotto-reti sparse.',
            'Embeddings superano one-hot ($\\sqrt{2}$); Deep Double Descent riscende in overparametrizzazione (SGD); Lottery Ticket e Pruning rivelano ridondanza.',
            'Embeddings semantici (vs one-hot $\\sqrt{2}$), Deep Double Descent (2ª discesa oltre l’interpolazione), Lottery Ticket (sotto-reti sparse) e GAN.'
          ],
          plausibleDistractors: [
            'Nella codifica One-Hot due parole semanticamente simili hanno distanza Euclidea inferiore a $1$, mentre i Word Embeddings impongono ortogonalità a $\\sqrt{2}$.',
            'La curva Deep Double Descent mostra che il test error raggiunge il minimo esatto alla soglia di interpolazione ($p = N$) e poi diverge monotonicamente.',
            'La Lottery Ticket Hypothesis dimostra che potare oltre il 20% dei pesi $\\mathbf{w}$ di una rete sovraparametrizzata ne distrugge l’addestrabilità.',
            'Il fenomeno del Deep Double Descent contraddice la classica curva a U solo in regime underparametrizzato, mentre oltre l’interpolazione resta valido il bias–varianza.',
            'Le reti profonde sovraparametrizzate riducono la ridondanza interna a zero, rendendo inefficaci sia il pruning strutturale sia le architetture GAN.'
          ],
          explanation: 'I Word Embeddings apprendono relazioni semantiche (a differenza dell’one-hot, dove ogni coppia distinta dista $\\sqrt{2}$); il Deep Double Descent mostra una seconda discesa del test error in regime overparametrizzato; la Lottery Ticket Hypothesis evidenzia sotto-reti sparse addestrabili fin dall’inizializzazione.'
        }
      ]
    },

    // =========================================================================
    // UNIT 12 — Non Supervisionato: VQ, K-Means e SOM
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
          examTag: 'Cap. 12 · SOM',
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
          notationHint: 'In forma più generale per una distorsione $f(d)$: $E = \\int f(d(\\mathbf{x}, \\mathbf{w}_{i^*(\\mathbf{x})}))\\,p(\\mathbf{x})\\,d\\mathbf{x}$.',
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
            prompt: 'Individua il fattore mancante in questo errore continuo di Vector Quantization:',
            options: ['La densità di probabilità $p(\\mathbf{x})$', 'Il target supervisionato $d(\\mathbf{x})$', 'Il tasso di apprendimento $\\eta(t)$', 'Il fattore di media $1/K$'],
            correctIndex: 0,
            explanation: 'L’errore di quantizzazione atteso integra la distorsione pesata dalla densità dei dati $p(\\mathbf{x})$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{w}_{i^*(\\mathbf{x})}$', desc: 'Prototipo vincitore (codebook vector) più vicino al punto $\\mathbf{x}$' },
              { sym: '$p(\\mathbf{x})$', desc: 'Densità di probabilità dei dati nello spazio di input' }
            ],
            validity: 'L’integrando presenta discontinuità di derivata sui bordi delle celle di Voronoi quando un punto cambia prototipo vincitore.',
            sourceRef: 'Cap. 12 · Vector Quantization & SOM (Kohonen)',
            examIds: ['T10']
          }
        },
        {
          id: 'u12_voronoi_cell',
          name: 'Definizione Formale delle Celle di Voronoi (VQ)',
          examTag: 'Cap. 12 · SOM',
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
            prompt: 'Individua la correzione necessaria in questa definizione di cella di Voronoi $V_i$:',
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
            sourceRef: 'Cap. 12 · Vector Quantization & SOM (Kohonen)',
            examIds: []
          }
        }
      ],
      derivations: [
        {
          id: 'drv_kmeans_online_batch',
          examTag: 'Cap. 12 · SOM',
          prompt: 'Ordina i 4 passaggi per derivare l’algoritmo Batch di K-Means (Lloyd) partendo dalla regola On-line:',
          steps: [
            'Partire dalla regola on-line sul vincitore $k$: $\\Delta_i \\mathbf{w}_k = \\eta(\\mathbf{x}_i - \\mathbf{w}_k)$ per ogni pattern $\\mathbf{x}_i \\in \\mathrm{cluster}_k$.',
            'Mediare gli aggiornamenti su tutti i $|\\mathrm{cluster}_k|$ punti assegnati al prototipo $k$: $\\Delta \\mathbf{w}_k = \\frac{\\eta}{|\\mathrm{cluster}_k|}\\sum_{\\mathbf{x}_i \\in \\mathrm{cluster}_k}(\\mathbf{x}_i - \\mathbf{w}_k)$.',
            'Porre il passo $\\eta = 1$ (passo esatto al minimo della somma quadratica sul cluster fissato).',
            'Semplificare $\\mathbf{w}_k^{\\mathrm{new}} = \\mathbf{w}_k + \\frac{1}{|\\mathrm{cluster}_k|}\\sum \\mathbf{x}_i - \\mathbf{w}_k = \\frac{1}{|\\mathrm{cluster}_k|}\\sum_{\\mathbf{x}_i \\in \\mathrm{cluster}_k} \\mathbf{x}_i$ (baricentro di Lloyd!).'
          ],
          explanation: 'Mediando la regola on-line sul cluster con passo $\\eta=1$, il termine corrente $\\mathbf{w}_k$ si cancella e si ottiene esattamente il baricentro batch di Lloyd.'
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_kmeans_limits',
          examTag: 'Cap. 12 · SOM',
          prompts: [
            'Quali sono i 4 limiti strutturali fondamentali di Vector Quantization e K-Means?',
            'Perché K-Means non garantisce il codebook ottimo globale e su quali geometrie di cluster fallisce?',
            'Cosa si intende per "metric dominance" e complessità NP-completa nel clustering VQ / K-Means?'
          ],
          correctVariants: [
            'VQ ottimo è NP-completo (minimi locali/init), richiede $K$ a priori, fallisce su forme non ipersferiche (Voronoi) e dipende dalla metrica.',
            'VQ è NP-completo (sensibile a init e $K$); le celle di Voronoi sono convesse (cluster ipersferici) e la metrica scelta domina il risultato.',
            'Limiti: NP-completezza (minimi locali), scelta a priori di $K$, ipotesi di cluster compatti/ipersferici e dipendenza forte dalla metrica.'
          ],
          plausibleDistractors: [
            'Poiché la distorsione $E$ è una somma di quadrati, K-Means minimizza un obiettivo convesso convergendo all’ottimo globale indipendentemente dall’init.',
            'Scegliendo un valore abbastanza grande di $K$ le celle di Voronoi diventano non convesse e modellano cluster a mezzaluna o anelli concentrici.',
            'L’algoritmo batch di Lloyd elimina la dipendenza dalla metrica di distanza perché ricalcola ciascun prototipo $\\mathbf{w}_k$ come media aritmetica.',
            'K-Means determina automaticamente il numero ottimale di cluster $K$ arrestandosi quando la riduzione dell’errore di quantizzazione scende sotto $\\varepsilon$.',
            'La complessità NP-completa di VQ riguarda solo l’aggiornamento on-line con $\\eta < 1$, mentre l’algoritmo batch di Lloyd è polinomiale ed esatto.'
          ],
          explanation: 'Trovare il codebook VQ ottimo è NP-completo (K-Means converge a minimi locali dipendenti dall’init), richiede di fissare $K$ a priori, assume cluster convessi/ipersferici (celle di Voronoi) ed è fortemente dominato dalla metrica di distanza.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_purity_trap',
          examTag: 'Cap. 12 · SOM',
          trueVersion: {
            isTrue: true,
            statement: 'Valutare un algoritmo di clustering non supervisionato confrontando i cluster con etichette di classificazione ("Purity" / entropia) NON è un criterio generale valido, e l’errore di quantizzazione $E$ decresce banalmente al crescere di $K$.',
            reasons: [
              'Se si dispongono di classi si usa un modello supervisionato (i cluster possono non coincidervi), e $E(K)=0$ trivialmente per $K=l$.',
              'L’errore di quantizzazione $E(K)$ cresce monotonicamente con $K$ per via dell’overfitting, quindi non permette di confrontare valori di $K$.',
              'La metrica Purity è definita solo per le celle topologiche di una SOM ($K \\le n$) e diventa indeterminata nei partizionamenti di K-Means.'
            ],
            correctReason: 0,
            explanation: 'VERO: l’errore $E$ decresce banalmente fino a $E=0$ per $K=l$ (un prototipo per dato), e valutare un clustering con etichette di classe (<em>purity</em>) è metodologicamente scorretto perché i cluster non supervisionati possono non coincidere con le classi.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Per scegliere il numero ottimo di cluster $K$ in K-Means basta minimizzare l’errore di quantizzazione $E$, oppure misurare la "Purity" rispetto a etichette di classificazione come criterio universale.',
            reasons: [
              'Minimizzare $E$ in $K$ seleziona banalmente $K=l$ ($E=0$), e usare classi note (Purity) contraddice il contesto non supervisionato.',
              'L’errore di quantizzazione $E(K)$ presenta un unico minimo stretto a $K = \\sqrt{l}$, rendendo superflui indici interni e curva a gomito.',
              'La Purity misura soltanto la compattezza geometrica intracluster $\\|\\mathbf{x}_i - \\mathbf{w}_k\\|^2$ senza sfruttare etichette esterne.'
            ],
            correctReason: 0,
            explanation: 'FALSO: minimizzare $E(K)$ rispetto a $K$ porta banalmente a $K=l$ ($E=0$), e la Purity basata su etichette di classe non è un criterio generale valido per un problema non supervisionato.'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_umatrix_reading',
          examTag: 'Cap. 12 · SOM',
          prompts: [
            'Come si interpreta la U-Matrix di una SOM (zone chiare vs zone scure) e quali sono i 4 usi principali della SOM?',
            'Perché la U-Matrix di una SOM supera il limite dei cluster ipersferici del K-Means?',
            'Cosa visualizzano U-Matrix, hit density e Sammon maps in una Self-Organizing Map?'
          ],
          correctVariants: [
            'Nella U-Matrix scuro = grandi distanze (confini tra cluster di forma arbitraria), chiaro = cluster; usi: clustering, VQ, compressione, 2D.',
            'Scuro = prototipi vicini su griglia ma lontani nell’input (confini); chiaro = interno cluster. Usi: clustering, VQ, compressione, proiezione 2D.',
            'U-Matrix mostra distanze tra vicini (scuro = confine, chiaro = cluster, no ipersfere); usi: visualizzazione 2D, clustering, VQ e compressione.'
          ],
          plausibleDistractors: [
            'Nella U-Matrix le celle scure rappresentano regioni ad alta densità interna (centri dei cluster), mentre le bande chiare marcano i confini di separazione.',
            'La U-Matrix visualizza la distanza tra i neuroni direttamente sulla griglia 2D $\\|\\mathbf{r}_i - \\mathbf{r}_j\\|$, assumendo cluster compatti e ipersferici.',
            'La SOM serve per visualizzazione 2D e clustering, ma non supporta VQ o compressione perché i prototipi sulla griglia non definiscono un codebook.',
            'La hit density misura la distanza Euclidea media tra prototipi adiacenti, mentre la U-Matrix conta quanti pattern attivano ciascuna BMU sulla mappa.',
            'Le Sammon maps sostituiscono la fase cooperativa della SOM proiettando i prototipi tramite PCA lineare senza preservare le distanze locali.'
          ],
          explanation: 'Nella U-Matrix le zone scure indicano grandi distanze tra prototipi adiacenti nello spazio di input (confini tra cluster di forma anche arbitraria) e le zone chiare l’interno dei cluster; i 4 usi della SOM sono visualizzazione 2D, clustering, VQ e compressione.'
        },
        {
          type: 'concept_card',
          id: 'cc_som_regimes_bio',
          examTag: 'Cap. 12 · SOM',
          prompts: [
            'Quali sono i 2 regimi temporali di addestramento di una SOM (al decrescere di $\\eta(t)$ e $\\sigma(t)$) e quale analogia biologica ispira la mappa topologica?',
            'Come cambiano raggio di vicinato $\\sigma(t)$ e comportamento della griglia tra fase iniziale e fase finale della SOM?',
            'Perché nella SOM si parte da un vicinato $\\sigma(t)$ ampio e poi lo si restringe, e cos’è l’Homunculus corticale?'
          ],
          correctVariants: [
            'Fase 1 (global ordering): $\\sigma(t),\\eta(t)$ grandi ordinano la griglia; Fase 2 (fine-tuning): $\\sigma(t)$ piccolo affina. Analogia: Homunculus.',
            'Prima vicinato $\\sigma(t)$ largo ordina topologicamente la mappa, poi stretto fa fine-tuning (quasi VQ); ispirazione: corteccia (Homunculus).',
            'Due regimi: ordinamento globale ($\\sigma$ ampio) $\\to$ rifinitura locale ($\\sigma$ piccolo, quasi WTA), ispirati all’Homunculus corticale.'
          ],
          plausibleDistractors: [
            'Fase 1 parte con $\\sigma(t) \\approx 0$ (WTA puro) per fissare i prototipi locali, e Fase 2 allarga $\\sigma(t)$ per collegare topologicamente la griglia.',
            'Per preservare l’ordine topologico durante tutto l’addestramento occorre mantenere $\\sigma(t)$ costante e ampio, riducendo soltanto $\\eta(t) \\to 0$.',
            'Nella fase di fine-tuning $\\eta(t)$ aumenta progressivamente mentre $\\sigma(t)$ decresce, consentendo alla BMU di riorganizzare la topologia globale.',
            'L’analogia dell’Homunculus corticale descrive il meccanismo di gating ricorrente delle LSTM e la memoria a breve termine nei sistemi dinamici.',
            'Restringere $\\sigma(t)$ nella seconda fase distrugge la topologia appresa nella prima fase, trasformando la SOM in un clustering gerarchico agglomerativo.'
          ],
          explanation: 'L’addestramento della SOM attraversa due regimi: <em>global ordering</em> ($\\sigma(t), \\eta(t)$ grandi per distendere e ordinare la griglia) seguito da <em>fine-tuning</em> ($\\sigma(t), \\eta(t)$ piccoli, quasi WTA/VQ); l’analogia biologica è l’<em>Homunculus</em> corticale.'
        }
      ]
    },

    // =========================================================================
    // UNIT 13 — RNN, ESN, Transformer e Grafi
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
          examTag: 'Cap. 13 · RNN & GNN',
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
            prompt: 'Individua il termine mancante nella transizione di stato di NN4G:',
            options: ['$\\sum_{j=1}^{l-1} \\hat{w}_{lj} \\sum_{u\\in\\mathcal{N}(v)} h_u(j)$', '$\\sum_{u\\in\\mathcal{N}(v)} \\rho\\,h_u(l-1)$', '$\\prod_{j=1}^{l-1} \\hat{w}_{lj}\\,h_v(j)$', '$\\arg\\min_{u\\in\\mathcal{N}(v)} \\|h_v - h_u\\|$'],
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
            sourceRef: 'Cap. 13 · Deep Graph Networks (Micheli 2009)',
            examIds: ['T11']
          }
        },
        {
          id: 'u13_gesn',
          name: 'GraphESN (GESN) e Global Pooling Readout',
          examTag: 'Cap. 13 · RNN & GNN',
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
            prompt: 'Individua cosa va usato per aggregare gli stati dei nodi in un task graph-based (GESN/DGN):',
            options: ['Un global pooling permutazione-invariante $X(\\mathbf{h}(\\mathbf{g}))$', 'Lo stato del solo nodo a grado massimo $\\mathbf{h}_{v^*}$', 'Il prodotto diretto della matrice $A$ per $\\mathbf{h}_v$', 'La concatenazione ordinata per indice di nodo'],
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
            sourceRef: 'Cap. 13 · Reservoir Computing su Grafi (Gallicchio & Micheli)',
            examIds: ['T11']
          }
        },
        {
          id: 'u13_rnn_system',
          name: 'Sistema di Transizione di Stato Generale (RNN)',
          examTag: 'Cap. 13 · RNN & GNN',
          family: 'rnn_gnn',
          scenario: 'Come si formalizza un sistema dinamico discreto (RNN) con funzione di transizione $\\tau$, funzione di uscita $g$ e stato iniziale?',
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
            prompt: 'Individua quale assunzione della Simple RNN è violata da questa equazione:',
            options: ['La causalità temporale', 'La stazionarietà dei pesi', 'L’adattività parametrica', 'La permutazione-invarianza'],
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
            sourceRef: 'Cap. 13 · Recurrent Neural Networks (Elman / Goodfellow)',
            examIds: ['DEMO']
          }
        },
        {
          id: 'u13_graphconv',
          name: 'GraphConv (Pesi Distinti Stato Proprio e Vicinato)',
          examTag: 'Cap. 13 · RNN & GNN',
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
            prompt: 'Individua cosa manca in questo strato GraphConv per aggregare il vicinato:',
            options: ['La matrice di adiacenza $\\mathbf{A}$', 'La matrice identità $\\mathbf{I}$', 'L’inversa dei pesi $\\mathbf{W}_1^{-1}$', 'Il raggio spettrale $\\rho$'],
            correctIndex: 0,
            explanation: 'Senza $\\mathbf{A}$ nel secondo termine non avviene alcun message passing tra vicini: serve $\\mathbf{W}_2^{(l)}\\mathbf{A}\\mathbf{h}^{(l-1)}$.'
          },
          anatomy: {
            symbols: [
              { sym: '$\\mathbf{W}_1^{(l)}$', desc: 'Pesi dedicati allo stato proprio di ciascun nodo allo strato $l$' },
              { sym: '$\\mathbf{W}_2^{(l)}\\mathbf{A}$', desc: 'Pesi dedicati all’aggregazione (somma) dei vicini tramite adiacenza $\\mathbf{A}$' }
            ],
            validity: 'Più espressiva della GCN semplice (separa centro e vicinato, utile anche in contesti meno omofili).',
            sourceRef: 'Cap. 13 · Deep Graph Networks (Morris et al. 2019)',
            examIds: []
          }
        },
        {
          id: 'u13_dirichlet_homophily',
          name: 'Energia di Dirichlet e Omofilia nei Grafi',
          examTag: 'Cap. 13 · RNN & GNN',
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
          notationHint: 'In forma spettrale tramite il Laplaciano $L = D - A$ vale $E(\\mathbf{h}) = \\sum_i \\lambda_i |\\hat{\\mathbf{h}}(\\lambda_i)|^2$.',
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
            prompt: 'Individua il limite corretto dell’Energia di Dirichlet $E(\\mathbf{h})$ in regime di over-smoothing:',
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
            sourceRef: 'Cap. 13 · Deep Graph Networks & Analisi Spettrale',
            examIds: ['T08']
          }
        }
      ],
      traps: [
        {
          type: 'concept_card',
          id: 'cc_seq_transductions',
          examTag: 'Cap. 13 · RNN & GNN',
          prompts: [
            'Quali trasduzioni sequenziali gestisce una Simple RNN e su quali assunzioni teoriche si basa?',
            'Come si classificano i 4 task su sequenze e quale capacità espressiva distingue una Simple RNN da una IDNN?',
            'Quali proprietà teoriche caratterizzano la Simple RNN rispetto a una rete feedforward a finestra?'
          ],
          correctVariants: [
            '4 task: classification, IO-isomorfa, next-step, generation. Assume causalità, stazionarietà e adattività; è Turing-equivalente (1 unità conta gli "1").',
            'Task: classificazione, IO passo-passo, next-step e generazione. Causalità, stazionarietà e adattività consentono a 1 neurone di contare gli "1".',
            'Copre classificazione, IO, next-step e generazione con causalità, stazionarietà (pesi condivisi) e adattività: è Turing-equivalente.'
          ],
          plausibleDistractors: [
            'La Simple RNN assume acausalità (accesso simultaneo a $\\mathbf{l}(t+1)$), pesi tempo-varianti $\\tau_t$ e adattività, risultando equivalente a una IDNN.',
            'Una IDNN a finestra finita $k$ con pesi condivisi nel tempo è Turing-equivalente e può contare gli "1" in uno stream binario di lunghezza arbitraria.',
            'La stazionarietà di una Simple RNN impone che lo stato $\\mathbf{x}(t)$ resti costante al variare di $t$, limitandola ai soli task di sequence classification.',
            'Per raggiungere la Turing-equivalenza una Simple RNN richiede gate moltiplicativi (come LSTM) e almeno due stati nascosti separati per il contatore.',
            'I 4 task sequenziali includono la classificazione di grafi non ordinati e richiedono che la transizione $\\tau$ sia permutazione-invariante rispetto a $t$.'
          ],
          explanation: 'I 4 task sequenziali sono sequence classification, IO-isomorfa, next-step prediction e generation. La Simple RNN assume causalità, stazionarietà (weight sharing nel tempo) e adattività, ed è Turing-equivalente (già 1 unità ricorrente può contare gli "1" su stream di lunghezza arbitraria).'
        },
        {
          type: 'concept_card',
          id: 'cc_unfolding_bptt_rtrl',
          examTag: 'Cap. 13 · RNN & GNN',
          prompts: [
            'Cos’è l’unfolding nel tempo ("encoding network") di una Simple RNN, e come si confrontano BPTT e RTRL?',
            'Quale legame diretto esiste tra stazionarietà della RNN e weight sharing nell’encoding network svolto nel tempo?',
            'In che modo BPTT e RTRL calcolano i gradienti di una RNN e perché l’unfolding spiega il vanishing gradient nel tempo?'
          ],
          correctVariants: [
            'Unfolding lungo $T$ crea un MLP (encoding network) a pesi condivisi (= stazionarietà); BPTT e RTRL danno gli stessi gradienti (vanishing su $T$).',
            'L’unfolding genera una rete feedforward profonda $T$ con weight sharing temporale; BPTT (indietro) e RTRL (avanti) calcolano gli stessi gradienti.',
            'Encoding network = MLP srotolato con weight sharing su $t=1\\dots T$; BPTT e RTRL danno gli stessi gradienti, entrambi esposti al vanishing.'
          ],
          plausibleDistractors: [
            'Srotolando la RNN per $T$ passi si ottiene un MLP in cui ogni istante $t$ apprende una matrice di pesi $\\hat{W}_t$ indipendente per modellare la non-stazionarietà.',
            'BPTT e RTRL ottimizzano funzioni obiettivo differenti: RTRL propaga le derivate in avanti evitando il vanishing gradient sulle sequenze lunghe $T$.',
            'La profondità dell’encoding network dipende soltanto dal numero di strati nascosti della cella e resta costante al crescere della lunghezza $T$.',
            'BPTT calcola il gradiente esatto su sequenze finite $T$, mentre RTRL è un’approssimazione stocastica che trascura le dipendenze oltre $t-1$.',
            'Il weight sharing nell’encoding network elimina il fattore esponenziale $\\rho^T$ lungo la chain rule perché si applica la stessa matrice $\\hat{W}$ a ogni passo.'
          ],
          explanation: 'L’unfolding trasforma la RNN su una sequenza di lunghezza $T$ in un MLP profondo $T$ (encoding network) con weight sharing temporale (= stazionarietà); BPTT e RTRL calcolano esattamente gli stessi gradienti e soffrono entrambi del vanishing gradient in $T$.'
        },
        {
          type: 'polar_tf',
          id: 'ptf_lstm_short_series',
          examTag: 'Cap. 13 · RNN & GNN',
          trueVersion: {
            isTrue: true,
            statement: 'Le LSTM (e la loro semplificazione GRU) usano unità gate per gestire dipendenze a lungo termine, ma NON sono adatte a serie brevi e non vanno scelte acriticamente al posto di modelli più semplici.',
            reasons: [
              'Le LSTM introducono gate e molti parametri per memoria lunga (BRNN aggiunge il futuro): su serie brevi aumentano il rischio di overfitting.',
              'Le celle LSTM richiedono sequenze di lunghezza minima $T > 500$ affinché il forget gate riesca a inizializzare correttamente lo stato $c(t)$.',
              'Le GRU raddoppiano il numero di gate e parametri rispetto alle LSTM, rendendo l’intera famiglia computazionalmente intrattabile su serie brevi.'
            ],
            correctReason: 0,
            explanation: 'VERO: LSTM (con gate di memoria) e GRU (versione semplificata) nascono per dipendenze lunghe (e BRNN per contesto bidirezionale), ma su serie brevi l’alto numero di parametri le rende sovradimensionate e soggette a overfitting.'
          },
          falseVersion: {
            isTrue: false,
            statement: 'Poiché le LSTM risolvono il vanishing gradient tramite i gate, conviene usarle di default anche su serie temporali molto brevi al posto di modelli più parsimoniosi.',
            reasons: [
              'Le LSTM sono progettate per dipendenze a lungo termine e hanno molti parametri (GRU le semplifica): su serie brevi favoriscono overfitting.',
              'Su serie brevi i gate moltiplicativi della LSTM degenerano in una funzione lineare identità incapace di modellare relazioni non lineari.',
              'Le LSTM accedono automaticamente sia al passato sia al futuro senza architettura bidirezionale (BRNN), violando la causalità su serie corte.'
            ],
            correctReason: 0,
            explanation: 'FALSO: le LSTM nascono per dipendenze a lungo termine; su serie brevi l’elevata complessità dei gate rischia overfitting rispetto a modelli più semplici (es. finestre/IDNN o Simple RNN/GRU).'
          }
        },
        {
          type: 'concept_card',
          id: 'cc_esn_markov_deep',
          examTag: 'Cap. 13 · RNN & GNN',
          prompts: [
            'Come organizza intrinsecamente lo spazio degli stati il reservoir di una ESN senza training, e cosa aggiunge la DeepESN?',
            'Come si organizza lo spazio degli stati di una ESN contrattiva e cosa cambia impilando più reservoir (DeepESN)?',
            'Quali due proprietà emergenti del Reservoir Computing caratterizzano ESN e DeepESN?'
          ],
          correctVariants: [
            'Sotto ESP ($\\rho < 1$) il reservoir organizza stati per suffisso (Markoviano); DeepESN crea gerarchia multi-time-scale (strati profondi = basse freq.).',
            'Senza allenare $\\hat{W}$, la contrattività raggruppa stati per suffisso (Markoviano); DeepESN separa scale temporali via via più lente nei layer profondi.',
            'ESN = clustering suffix-based intrinseco degli stati senza backprop; DeepESN = separazione gerarchica delle scale temporali (evidente via FFT).'
          ],
          plausibleDistractors: [
            'L’organizzazione Markoviana suffix-based emerge nella ESN soltanto dopo il fine-tuning della matrice ricorrente $\\hat{W}$ con BPTT e raggio $\\rho > 1$.',
            'In una DeepESN gli strati più vicini all’ingresso filtrano le frequenze lente, mentre gli strati più profondi estraggono le oscillazioni ad alta frequenza.',
            'L’organizzazione suffix-based significa che lo stato $\\mathbf{x}(t)$ dipende soprattutto dal prefisso iniziale $\\mathbf{u}(1)$ anziché dagli ingressi più recenti.',
            'Per garantire la separazione multi-time-scale nella DeepESN occorre fissare $\\rho(\\hat{W}^{(l)}) > 1.5$ su ciascuno strato così da amplificare la memoria.',
            'La proprietà contrattiva ESP ($\\rho < 1$) impedisce di impilare più reservoir in cascata, quindi DeepESN allena i layer superiori con LSTM.'
          ],
          explanation: 'In una ESN contrattiva ($\\rho < 1$, ESP), il reservoir organizza spontaneamente gli stati per suffisso comune (organizzazione Markoviana) senza training di $\\hat{W}$; impilando più reservoir, la DeepESN realizza una gerarchia multi-time-scale in cui gli strati profondi catturano frequenze progressivamente più basse.'
        },
        {
          type: 'concept_card',
          id: 'cc_recnn_trees',
          examTag: 'Cap. 13 · RNN & GNN',
          prompts: [
            'Come estendono le Recursive Neural Networks (RecNN) la ricorrenza dalle sequenze agli alberi radicati?',
            'Quale direzione di elaborazione e quale tipo di weight sharing caratterizzano una Recursive Neural Network su alberi (es. molecole)?',
            'In che modo si costruisce l’encoding network di una RecNN rispetto a una Simple RNN?'
          ],
          correctVariants: [
            'Elabora l’albero bottom-up dai figli alla radice; l’unfolding segue la topologia di ogni albero con weight sharing su tutti i nodi.',
            'Estende la RNN agli alberi: transizione bottom-up dai figli al padre, encoding network guidato dall’albero e pesi condivisi ovunque.',
            'Codifica ricorsiva bottom-up dalle foglie alla radice, unfolding adattato a ogni singolo albero e condivisione dei pesi tra nodi e alberi.'
          ],
          plausibleDistractors: [
            'Calcola gli stati top-down dalla radice verso le foglie e usa una matrice di pesi distinta per ogni livello di profondità senza weight sharing.',
            'Converte ogni albero radicato in una sequenza lineare tramite visita in pre-ordine e applica una Simple RNN perdendo la topologia dei figli.',
            'Costruisce un encoding network a topologia fissa condivisa da tutto il dataset, azzerando i rami mancanti con maschere di padding statiche.',
            'Aggrega i nodi dell’albero tramite un kernel fisso non adattivo (Tree Kernel), evitando la backpropagation attraverso l’encoding network.',
            'Richiede che tutti gli alberi del training set abbiano identica profondità e grado di ramificazione costante per poter condividere i pesi.'
          ],
          explanation: 'Le Recursive Neural Networks (RecNN) estendono la ricorrenza agli alberi radicati: elaborano bottom-up dai figli verso la radice, generano un encoding network specifico per la topologia di ciascun albero e condividono gli stessi pesi su tutti i nodi e alberi.'
        },
        {
          type: 'concept_card',
          id: 'cc_graph_tasks_vs_cnn',
          examTag: 'Cap. 13 · RNN & GNN',
          prompts: [
            'Quali sono i 3 tipi di task (trasduzioni) su grafi, quando serve il Global Pooling, e perché una CNN non si applica direttamente ai grafi?',
            'Perché la convoluzione su immagine (CNN) non è trasferibile tal quale a un grafo generico, e come si produce un’uscita a livello di intero grafo?',
            'Confrontando CNN su griglie 2D e DGN su grafi, quali due differenze strutturali impongono l’aggregazione permutazione-invariante?'
          ],
          correctVariants: [
            '3 task: node, graph (usa Global Pooling invariante) ed edge. La CNN fallisce perché nei grafi il vicinato ha grado variabile e non ordinato.',
            'Sui grafi grado variabile e vicini non ordinati impongono aggregazioni permutazione-invarianti ($l$-hop) e Global Pooling nei task graph-based.',
            'Task node/edge/graph (Global Pooling permutazione-invariante); la CNN richiede griglie a vicinato fisso e ordinato, assenti nei grafi.'
          ],
          plausibleDistractors: [
            'Il Global Pooling si applica nei task node-based per produrre un vettore di classe distinto per ciascun nodo del grafo dopo $l$ passi di message passing.',
            'Una CNN 2D si applica direttamente alla matrice di adiacenza $\\mathbf{A}$ di un generico grafo perché la convoluzione è invariante alle permutazioni.',
            'La concatenazione ordinata $[\\mathbf{h}_1; \\dots; \\mathbf{h}_{|V|}]$ è preferibile al Global Pooling nei task graph-based perché preserva la taglia variabile $|V|$.',
            'Aumentare il numero di strati $l$ di una DGN restringe il campo recettivo del nodo attorno al solo vicinato $1$-hop, riducendo il rischio di over-smoothing.',
            'Nei grafi le aggregazioni sui vicini devono dipendere dall’ordine di indicizzazione dei nodi per mantenere la stessa espressività dei filtri CNN.'
          ],
          explanation: 'I 3 task su grafi sono node-level, edge-level e graph-level (che richiede un Global Pooling permutazione-invariante come somma/media); a differenza delle immagini (griglie fisse e ordinate per le CNN), i grafi hanno vicinati di taglia variabile e privi di ordine canonico.'
        },
        {
          type: 'concept_card',
          id: 'cc_over_het_decoupling',
          examTag: 'Cap. 13 · RNN & GNN',
          prompts: [
            'Quali limiti colpiscono le GCN profonde su nodi distanti e grafi eterofili, e come intervengono GAT, NN4G e GESN?',
            'Perché le GCN profonde spesso crollano oltre 4–5 layer (conflitto under-reaching vs over-smoothing) e perché soffrono sui grafi eterofili?',
            'Come separano NN4G e GESN il bias induttivo del message passing dai problemi della backpropagation end-to-end sui grafi?'
          ],
          correctVariants: [
            'Under-reaching vs over-smoothing bloccano GCN a 4–5 layer (male su eterofilia); GAT pesa gli archi, NN4G/GESN disaccoppiano MP e backprop E2E.',
            'Pochi layer $\\implies$ under-reaching, molti $\\implies$ over-smoothing/squashing (male su eterofili); NN4G e GESN evitano backprop E2E (decoupling).',
            'Under-reaching vs over-smoothing limitano le GCN e l’eterofilia penalizza la media; GAT usa attenzione sugli archi, NN4G/GESN fanno decoupling.'
          ],
          plausibleDistractors: [
            'L’under-reaching insorge oltre 10 strati quando l’Energia di Dirichlet $E(\\mathbf{h}) \\to 0$ e tutti gli stati nodali convergono verso lo stesso vettore.',
            'I grafi eterofili hanno omofilia vicina a $1$ (nodi vicini con stessa classe), condizione in cui il filtro passa-basso della GCN collassa per sovra-adattamento.',
            'Il message passing standard agisce come filtro passa-alto che amplifica le differenze tra nodi vicini, causando over-smoothing ($E(\\mathbf{h}) \\to \\infty$).',
            'NN4G e GESN risolvono l’over-smoothing addestrando 50 strati di message passing end-to-end con Adam e attenzione multi-head su tutti gli archi.',
            'GAT elimina la dipendenza dalla matrice di adiacenza $\\mathbf{A}$ calcolando un’attenzione densa $O(|V|^2)$ su tutte le coppie di nodi senza message passing.'
          ],
          explanation: 'Le GCN end-to-end sono strette tra under-reaching (pochi layer) e over-smoothing/over-squashing (molti layer, $E(\\mathbf{h}) \\to 0$), e soffrono l’eterofilia (segnali ad alta frequenza). GAT pesa i vicini con attenzione; NN4G (costruttivo) e GESN (reservoir) disaccoppiano il message passing dalla backprop end-to-end.'
        },
        {
          type: 'concept_card',
          id: 'cc_graph_kernels_vit',
          examTag: 'Cap. 13 · RNN & GNN',
          prompts: [
            'Quali limiti computazionali e teorici hanno i Graph Kernels rispetto alle DGN, e come si distinguono BERT, GPT e ViT?',
            'Confrontando Graph Kernels e DGN, quali svantaggi presentano i primi?',
            'Qual è il limite teorico di un Graph Kernel completo, e come si differenziano le architetture BERT, GPT e ViT?'
          ],
          correctVariants: [
            'Graph Kernels: non adattivi, $O(N^2)$ e limite Graph Isomorphism (vs DGN adattive). Nei Transformer: BERT = Encoder-only, GPT = Decoder-only, ViT = patch.',
            'Graph Kernels fissano la similarità ($N\\times N$, limite Graph Isomorphism) vs DGN adattive; multi-head attention alimenta BERT, GPT e ViT.',
            'Graph Kernels = non adattivi, $O(N^2)$, limite Graph Isomorphism; DGN = adattive. Transformer: BERT (encoder), GPT (decoder), ViT (patch immagini).'
          ],
          plausibleDistractors: [
            'I Graph Kernels apprendono feature nodali adattive via backpropagation con costo $O(N)$, mentre le DGN richiedono la matrice di Gram $O(N^2)$ tra grafi.',
            'Esistono Graph Kernels basati su random walk polinomiali che risolvono esattamente Graph Isomorphism su ogni coppia di grafi in tempo $O(|V|)$.',
            'Nei Transformer BERT è un’architettura Decoder-only autoregressiva (maschera causale), mentre GPT è Encoder-only bidirezionale per classificazione.',
            'I Vision Transformers (ViT) sostituiscono la multi-head self-attention con convoluzioni gerarchiche 2D sui pixel per mantenere la complessità lineare.',
            'Le DGN standard superano il limite di Graph Isomorphism grazie al message passing locale, distinguendo in $O(|E|)$ ogni coppia di grafi non isomorfi.'
          ],
          explanation: 'I Graph Kernels sono non adattivi, scalano in $O(N^2)$ sul dataset e incontrano il limite teorico del Graph Isomorphism (un kernel completo è intrattabile), laddove le DGN apprendono rappresentazioni adattive. Nei Transformer: BERT è Encoder-only, GPT è Decoder-only e ViT applica self-attention a patch di immagini.'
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
