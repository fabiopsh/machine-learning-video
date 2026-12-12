# Soluzioni e Griglia di Autovalutazione — Simulation #05

> **Compito associato**: [`TEST_ML_05.pdf`](../compiti/TEST_ML_05.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_05.pdf`](Soluzione_Test_05.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: Linear Hyperplane Geometry, Vector Quantization & K-Means, Soft-Margin SVM, Linear Hidden Layers

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 2 – Linear Classification | **Tipologia**: Drawing + Geometric Formulas

> Consider a linear binary classifier defined by the hyperplane $\mathbf{w}^T\mathbf{x} + w_0 = 0$. Please, 1) **Draw** the hyperplane in $\mathbb{R}^2$ showing the **geometric meaning** of $\mathbf{w}$, $w_0$, and the decision regions 2) Write the **formula** for the signed distance of a point $\mathbf{x}$ from the hyperplane

### Risposta modello concisa
**1) Drawing & Geometric Meaning in $\mathbb{R}^2$**
- The equation $g(\mathbf{x}) = \mathbf{w}^T\mathbf{x} + w_0 = 0$ defines a separating line (in general, a hyperplane in $\mathbb{R}^n$) dividing the space into two half-spaces (decision regions):
  - Positive region ($+1$): $\mathbf{w}^T\mathbf{x} + w_0 > 0$ (side pointed to by $\mathbf{w}$).
  - Negative region ($-1$): $\mathbf{w}^T\mathbf{x} + w_0 < 0$ (opposite side).
- **$\mathbf{w}$**: is **orthogonal (normal)** to the hyperplane (for any two points $\mathbf{x}_A, \mathbf{x}_B$ on the hyperplane, $\mathbf{w}^T(\mathbf{x}_A - \mathbf{x}_B) = 0$) and points toward the positive half-space.
- **$w_0$ (bias / threshold)**: determines the **offset from the origin**; the signed distance of the hyperplane from the origin $\mathbf{0}$ is $-\frac{w_0}{\|\mathbf{w}\|}$ (so $w_0 = 0 \iff$ hyperplane passes through the origin).

**2) Signed distance of a point $\mathbf{x}$ from the hyperplane**
Decomposing $\mathbf{x} = \mathbf{x}_p + r \frac{\mathbf{w}}{\|\mathbf{w}\|}$ where $\mathbf{x}_p$ is the orthogonal projection onto the hyperplane ($g(\mathbf{x}_p)=0$):
$$r = \frac{\mathbf{w}^T\mathbf{x} + w_0}{\|\mathbf{w}\|} = \frac{g(\mathbf{x})}{\|\mathbf{w}\|}$$
*(Euclidean distance is $|r| = \frac{|\mathbf{w}^T\mathbf{x} + w_0|}{\|\mathbf{w}\|}$).*

### Checklist di autovalutazione
- [ ] Disegno in $\mathbb{R}^2$ con retta separatrice, regioni $+1$/$-1$ e vettore $\mathbf{w}$ ortogonale rivolto verso la regione positiva.
- [ ] Significato geometrico di $\mathbf{w}$ (normale/orientamento) e $w_0$ (traslazione rispetto all'origine, distanza $-w_0/\|\mathbf{w}\|$).
- [ ] Formula esatta della distanza con segno $r = (\mathbf{w}^T\mathbf{x} + w_0)/\|\mathbf{w}\|$.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 12 – Unsupervised Learning (VQ & K-Means) | **Tipologia**: Equations + Algorithm

> Please, 1) Write the **Quantization Error (distortion)** equation for Vector Quantization / K-Means over $l$ patterns and $K$ prototypes 2) Write the **on-line (WTA)** and **batch** K-Means update equations

### Risposta modello concisa
**1) Quantization Error (Distortion)**
Given $l$ patterns $\{\mathbf{x}_1, \dots, \mathbf{x}_l\}$ and $K$ centroids (prototypes) $\{\mathbf{w}_1, \dots, \mathbf{w}_K\}$:
$$E = \sum_{i=1}^{l}\sum_{j=1}^{K} \|\mathbf{x}_i - \mathbf{w}_j\|^2\, \delta_{winner}(i, j)$$
where $\delta_{winner}(i, j) = 1$ if $j = i^*(\mathbf{x}_i) = \arg\min_k \|\mathbf{x}_i - \mathbf{w}_k\|^2$ and $0$ otherwise.

**2) On-line (WTA) vs Batch K-Means**
- **On-line (Competitive Learning / Winner-Take-All)**: for each extracted pattern $\mathbf{x}_i$, find the winning prototype $i^* = \arg\min_k \|\mathbf{x}_i - \mathbf{w}_k\|^2$ and update **only the winner** (by gradient descent on $E$):
$$\mathbf{w}_{i^*}^{new} = \mathbf{w}_{i^*} + \eta\,(\mathbf{x}_i - \mathbf{w}_{i^*})$$
- **Batch K-Means (Lloyd's algorithm)**: iterate until convergence:
  1. *Assignment step*: assign every $\mathbf{x}_i$ to its nearest centroid $i^*(\mathbf{x}_i) = \arg\min_k \|\mathbf{x}_i - \mathbf{w}_k\|^2$.
  2. *Update step*: recompute each centroid as the mean of its assigned cluster:
$$\mathbf{w}_k = \frac{1}{|\text{cluster}_k|} \sum_{\mathbf{x}_i \in \text{cluster}_k} \mathbf{x}_i$$

### Checklist di autovalutazione
- [ ] Equazione esatta dell'errore di quantizzazione $E$ con indicatore $\delta_{winner}$ (o somma per cluster).
- [ ] Regola on-line WTA corretta: $\Delta\mathbf{w}_{i^*} = \eta(\mathbf{x}_i - \mathbf{w}_{i^*})$ applicata solo al vincitore.
- [ ] Algoritmo batch completo: passo di assegnazione al centroide più vicino + ricalcolo come media del cluster.

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 7 – SVM (Soft-Margin) | **Tipologia**: Equations + Geometric Interpretation

> Please, 1) Write the **SVM soft-margin primal problem** in **mathematical form** (**by equations**) 2) Explain (with a **drawing**) the geometric meaning of the slack variables $\xi_i$ and the role of the hyperparameter $C$

### Risposta modello concisa
**1) Soft-Margin SVM Primal Problem**
Find $\mathbf{w}$, $b$, and slack variables $\boldsymbol{\xi} = (\xi_1, \dots, \xi_N)$ that **minimize**:
$$\Psi(\mathbf{w}, \boldsymbol{\xi}) = \frac{1}{2}\mathbf{w}^T\mathbf{w} + C\sum_{i=1}^{N}\xi_i$$
subject to:
$$d_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1 - \xi_i, \qquad \xi_i \ge 0 \qquad \forall i = 1,\dots,N$$

**2) Meaning of $\xi_i$ (with drawing) & Role of $C$**
In the drawing (separating hyperplane $\mathbf{w}^T\mathbf{x}+b = 0$ and margin boundaries $\pm 1$):
- **$\xi_i = 0$**: pattern is correctly classified and lies **on or outside** the margin.
- **$0 < \xi_i < 1$**: pattern is **inside the margin** (violates the margin), but still on the **correct side** of the decision boundary (at $\xi_i = 1$ it lies on the boundary).
- **$\xi_i > 1$**: pattern is **misclassified** (on the wrong side of the separating hyperplane).

**Role of $C > 0$**:
- Regularization hyperparameter controlling the trade-off between **maximizing the margin** ($\frac{1}{2}\|\mathbf{w}\|^2$) and **penalizing margin violations / training errors** ($\sum_i \xi_i$).
- **Small $C$**: wide margin, tolerates more violations $\Rightarrow$ stronger regularization (risk of **underfitting**).
- **Large $C$**: heavily penalizes errors, approaches hard-margin SVM $\Rightarrow$ narrower margin (risk of **overfitting** on noisy data). *(In the dual, $C$ imposes the box constraint $0 \le \alpha_i \le C$).*

### Checklist di autovalutazione
- [ ] Problema primale esatto: $\min \frac{1}{2}\mathbf{w}^T\mathbf{w} + C\sum_i \xi_i$ con entrambi i vincoli $d_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1 - \xi_i$ e $\xi_i \ge 0$.
- [ ] Disegno chiaro con i 3 regimi di $\xi_i$: $\xi_i=0$ (fuori/sul margine), $0 < \xi_i < 1$ (dentro il margine, corretto), $\xi_i > 1$ (errato).
- [ ] Ruolo di $C$: compromesso margine vs errori ($C$ basso $\to$ underfitting, $C$ alto $\to$ overfitting).

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 3 – Neural Networks (Part 1) | **Tipologia**: True/False + Motivation

> Stacking multiple hidden layers with **linear activation functions** increases the representational power (expressivity) of a neural network compared to a single linear layer: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation (Algebraic proof):**
- The composition of linear (or affine) transformations is still a **single linear (affine) transformation**.
- Consider a 2-layer network with linear activations $f(net) = net$:
$$\mathbf{h} = \mathbf{W}^{(1)}\mathbf{x}, \qquad \mathbf{o} = \mathbf{W}^{(2)}\mathbf{h} = \mathbf{W}^{(2)}\mathbf{W}^{(1)}\mathbf{x} = \mathbf{W}_{eq}\mathbf{x}$$
where $\mathbf{W}_{eq} = \mathbf{W}^{(2)}\mathbf{W}^{(1)}$ is an equivalent single-layer weight matrix *(same holds with bias terms: $\mathbf{W}^{(2)}(\mathbf{W}^{(1)}\mathbf{x} + \mathbf{b}^{(1)}) + \mathbf{b}^{(2)} = \mathbf{W}_{eq}\mathbf{x} + \mathbf{b}_{eq}$)*.
- Therefore, a deep network with purely linear activations can only represent **linear functions** (e.g., it still cannot solve XOR).
- **Non-linear activation functions** (e.g., sigmoid, $\tanh$, ReLU) in hidden layers are strictly essential to achieve non-linear decision boundaries and universal approximation.

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Dimostrazione algebrica concisa: la composizione di trasformazioni lineari è lineare ($\mathbf{W}^{(2)}\mathbf{W}^{(1)}\mathbf{x} = \mathbf{W}_{eq}\mathbf{x}$).
- [ ] Conclusione: le attivazioni non lineari negli strati nascosti sono indispensabili per rappresentare funzioni non lineari (es. XOR).

---
