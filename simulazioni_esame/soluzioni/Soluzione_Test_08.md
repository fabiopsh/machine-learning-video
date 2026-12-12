# Soluzioni e Griglia di Autovalutazione — Simulation #08

> **Compito associato**: [`TEST_ML_08.pdf`](../compiti/TEST_ML_08.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_08.pdf`](Soluzione_Test_08.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: Confusion Matrix & ROC Curve, Early Stopping & Weight Decay, Kernel Trick & Mercer, MLP on Graphs

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 1 – Classification Metrics | **Tipologia**: Table + Formulas + Plot

> Please, 1) Draw the **Confusion Matrix** for binary classification and write the formulas for **Accuracy**, **Precision**, and **Recall (TPR)** 2) **Draw a ROC curve** (labeling axes, random classifier, and ideal point) and explain why Accuracy alone can be misleading

### Risposta modello concisa
**1) Confusion Matrix & Metrics**

| | Predicted Positive | Predicted Negative |
|---|---|---|
| **Actual Positive** | $TP$ | $FN$ |
| **Actual Negative** | $FP$ | $TN$ |

$$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}, \qquad \text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall (TPR)} = \frac{TP}{TP + FN}$$
*(Also $\text{FPR} = \frac{FP}{FP + TN} = 1 - \text{Specificity}$).*

**2) ROC Curve & Pitfall of Accuracy**
- **ROC plot**: plots **TPR (Sensitivity / Recall)** on the y-axis vs **FPR ($1 - \text{Specificity}$)** on the x-axis as the decision threshold varies, in $[0, 1] \times [0, 1]$.
  - **Diagonal line** ($TPR = FPR$): random guessing classifier ($AUC = 0.5$).
  - **Top-left corner $(0, 1)$**: ideal perfect classifier ($TPR = 1, FPR = 0$, $AUC = 1$).
  - Better classifiers produce curves bowed closer to $(0, 1)$ (larger Area Under the Curve, **AUC**).
- **Why Accuracy can be misleading**: on **imbalanced datasets** (e.g., 99% negative, 1% positive), a trivial classifier that always predicts Negative achieves **99% accuracy** while failing completely on the minority class ($Recall = 0$). Also, Accuracy ignores asymmetric misclassification costs ($FP$ vs $FN$).

### Checklist di autovalutazione
- [ ] Matrice di confusione corretta (TP, FP, TN, FN) e formule esatte di Accuracy, Precision e Recall.
- [ ] Grafico ROC corretto: assi FPR (x) e TPR (y) in $[0,1]$, diagonale casuale, punto ideale $(0,1)$.
- [ ] Spiegazione chiara del limite dell'Accuracy (classi sbilanciate e costi asimmetrici degli errori).

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 4 – Neural Networks (Regularization) | **Tipologia**: Plot + Equation + Explanation

> Please, 1) Explain **Early Stopping** as a regularization method by **drawing** typical $TR$ and $VL$ error curves across training epochs 2) Write the **Weight Decay** update equation for a neural network and explain its relation to $L_2$ regularization

### Risposta modello concisa
**1) Early Stopping (Plot & Mechanism)**
- **Plot**: horizontal axis = training epochs; vertical axis = error.
  - **Training error ($TR$)**: decreases monotonically toward a low value.
  - **Validation error ($VL$)**: initially decreases alongside $TR$, reaches a **minimum** at epoch $t^*$, and then **starts increasing** (onset of overfitting).
- **Mechanism**: stop training at (or restore the weights from) epoch $t^*$ where $VL$ error is minimal. Starting from small random weights, stopping early restricts how far weights can grow from $\mathbf{0}$, implicitly keeping the network in a smoother, lower-capacity regime (acting as implicit regularization). *Crucial*: requires a dedicated **Validation set ($VL$)**, never the Test set ($TS$).

**2) Weight Decay & Relation to $L_2$ Regularization**
Adding an $L_2$ penalty to the neural network loss:
$$\text{Loss}(\mathbf{w}) = E_{data}(\mathbf{w}) + \lambda \|\mathbf{w}\|^2 = \sum_p (d_p - o(\mathbf{x}_p))^2 + \lambda \sum_i w_i^2$$
Taking the negative gradient gives the **Weight Decay** update rule:
$$\mathbf{w}_{new} = \mathbf{w} + \eta\,\Delta\mathbf{w}_{data} - 2\lambda\,\mathbf{w} = (1 - 2\lambda)\mathbf{w} + \eta\,\Delta\mathbf{w}_{data}$$
*(where $\lambda$ here absorbs $\eta$ as in the course slides)*. At each step, weights decay proportionally to their current magnitude, driving unused/excessive weights toward zero and producing smoother decision functions.

### Checklist di autovalutazione
- [ ] Grafico TR/VL corretto vs epoche con punto di arresto ottimo al minimo dell'errore su $VL$.
- [ ] Spiegazione intuitiva del perché regolarizza (limita la crescita dei pesi da valori iniziali piccoli) e uso obbligatorio di $VL$ (non $TS$).
- [ ] Equazione di Weight Decay esatta ($-2\lambda\mathbf{w}$) derivata dalla penalità $L_2$ ($\lambda\|\mathbf{w}\|^2$).

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 7 – SVM & Kernel Methods | **Tipologia**: Equations + Concept

> Please, 1) Explain the **Kernel Trick** in **mathematical form** and state the condition a valid kernel must satisfy (Mercer / Gram matrix) 2) Write the **Polynomial** and **Gaussian RBF** kernel equations and the resulting **kernelized SVM decision function**

### Risposta modello concisa
**1) The Kernel Trick & Validity Condition**
- To handle non-linearly separable data, map inputs $\mathbf{x} \in \mathbb{R}^n$ into a high-dimensional feature space via $\Phi(\mathbf{x})$.
- Because the SVM dual objective and decision function depend on data **only through inner products** $\Phi(\mathbf{x}_i)^T \Phi(\mathbf{x}_j)$, the **Kernel Trick** replaces the explicit mapping with a kernel function computed directly in input space:
$$k(\mathbf{x}_i, \mathbf{x}_j) = \Phi(\mathbf{x}_i)^T \Phi(\mathbf{x}_j)$$
avoiding the explicit computation (and storage) of high- or infinite-dimensional vectors $\Phi(\mathbf{x})$.
- **Validity (Mercer's theorem)**: $k$ corresponds to an inner product in a Hilbert space iff it is symmetric and for any finite set of inputs $\{\mathbf{x}_1, \dots, \mathbf{x}_N\}$, the **Gram (Kernel) matrix** $K_{ij} = k(\mathbf{x}_i, \mathbf{x}_j)$ is **positive semi-definite (PSD)** ($\mathbf{c}^T\mathbf{K}\mathbf{c} \ge 0$).

**2) Main Kernels & Kernelized SVM Decision Function**
- **Polynomial kernel**: $k(\mathbf{x}, \mathbf{x}') = (\mathbf{x}^T\mathbf{x}' + c)^p$ (with $c \ge 0$, degree $p \in \mathbb{N}$).
- **Gaussian RBF kernel**: $k(\mathbf{x}, \mathbf{x}') = \exp\!\left(-\frac{\|\mathbf{x} - \mathbf{x}'\|^2}{2\sigma^2}\right) = \exp\!\big(-\gamma\|\mathbf{x} - \mathbf{x}'\|^2\big)$.
- **Decision function**:
$$h(\mathbf{x}) = \operatorname{sign}\!\left(\sum_{i=1}^{N} \alpha_{o,i}\, d_i\, k(\mathbf{x}_i, \mathbf{x}) + b_o\right)$$

### Checklist di autovalutazione
- [ ] Definizione formale $k(\mathbf{x}_i, \mathbf{x}_j) = \Phi(\mathbf{x}_i)^T\Phi(\mathbf{x}_j)$ e motivazione (il duale usa solo prodotti scalari, evitando il calcolo esplicito di $\Phi$).
- [ ] Condizione di Mercer / matrice Gram $\mathbf{K}$ simmetrica e semidefinita positiva.
- [ ] Equazioni corrette di kernel Polinomiale, Gaussiano RBF e funzione di decisione SVM con $k(\mathbf{x}_i, \mathbf{x})$.

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 14 – Structured Data & Graphs | **Tipologia**: True/False + Motivation

> Standard **Multi-Layer Perceptrons (MLPs)** can directly and effectively process general **graphs** by simply concatenating all node feature vectors into a single fixed-length input vector: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation:**
- **Variable size**: different graphs have different numbers of nodes $|V|$ and edges $|E|$ (and nodes have variable degrees $|\mathcal{N}(v)|$), whereas an MLP requires a **fixed-size flat vector** input.
- **No canonical node ordering (Permutation invariance / equivariance)**: graphs have no natural ordering of nodes. Concatenating node features into a vector imposes an **arbitrary ordering**: permuting the nodes of the *same* graph produces a completely different input vector, forcing an MLP to re-learn all $|V|!$ permutations independently.
- **Loss of topological structure**: simple concatenation ignores the **connectivity (adjacency / edges)** that defines relational dependencies between nodes.
- **Solution**: Deep Graph Networks (GNNs / message passing) share weights across nodes/edges and use permutation-invariant neighborhood aggregations (e.g., sum/mean), naturally handling variable topology and guaranteeing permutation equivariance/invariance.

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Almeno 3 motivi strutturali chiave: dimensione variabile dei grafi, assenza di ordinamento canonico (mancanza di invarianza alle permutazioni), perdita della topologia/connettività.
- [ ] Breve riferimento alla necessità di modelli dedicati (GNN / message passing con aggregazione invariante alle permutazioni).

---
