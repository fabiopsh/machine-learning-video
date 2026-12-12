# Soluzioni e Griglia di Autovalutazione — Simulation #07

> **Compito associato**: [`TEST_ML_07.pdf`](../compiti/TEST_ML_07.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_07.pdf`](Soluzione_Test_07.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: K-NN & Voronoi, Perceptron vs LMS, Echo State Networks (ESP), Effect of λ and K on Bias-Variance

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 2 – K-Nearest Neighbors | **Tipologia**: Equations + Drawing + Conceptual

> Please, 1) Write the **K-Nearest Neighbors (K-NN)** prediction rule for **classification** and **regression** (including the distance-weighted version) 2) **Draw** a 1-NN **Voronoi tessellation** example and explain the effect of $K$ and the **curse of dimensionality**

### Risposta modello concisa
**1) K-NN Prediction Rules**
Let $N_K(\mathbf{x}_q)$ be the set of the $K$ training instances closest to query $\mathbf{x}_q$ under a distance metric $d(\mathbf{x}_q, \mathbf{x}_i)$ (typically Euclidean):
- **Classification** (majority vote):
$$\hat{f}(\mathbf{x}_q) = \arg\max_{v \in V} \sum_{i \in N_K(\mathbf{x}_q)} \delta(v, f(\mathbf{x}_i))$$
- **Regression** (local mean):
$$\hat{f}(\mathbf{x}_q) = \frac{1}{K}\sum_{i \in N_K(\mathbf{x}_q)} f(\mathbf{x}_i)$$
- **Distance-weighted version** (with weights $w_i = \frac{1}{d(\mathbf{x}_q, \mathbf{x}_i)^2}$):
$$\hat{f}(\mathbf{x}_q) = \frac{\sum_{i \in N_K(\mathbf{x}_q)} w_i f(\mathbf{x}_i)}{\sum_{i \in N_K(\mathbf{x}_q)} w_i} \quad (\text{regression}), \qquad \arg\max_{v} \sum_{i \in N_K(\mathbf{x}_q)} w_i\,\delta(v, f(\mathbf{x}_i)) \quad (\text{classification})$$

**2) Voronoi Tessellation, Effect of $K$ & Curse of Dimensionality**
- **1-NN Voronoi drawing**: convex polygonal cells around each training point $\mathbf{x}_i$ (bisectors between neighboring points); the decision boundary is a piecewise-linear union of cell edges separating different classes.
- **Effect of $K$**: small $K$ (e.g., $K=1$) gives complex boundaries, **low bias / high variance** (sensitive to noise, overfitting); large $K$ gives smoother boundaries, **high bias / low variance** (underfitting if too large; $K = l$ always predicts the majority class / global mean).
- **Curse of dimensionality**: in high-dimensional spaces (especially with irrelevant attributes), distances between all pairs of points become similar and neighborhoods require exponentially many samples to stay local $\Rightarrow$ K-NN degrades sharply.

### Checklist di autovalutazione
- [ ] Regole esatte per classificazione (voto di maggioranza), regressione (media) e versione pesata con la distanza $w_i = 1/d^2$.
- [ ] Disegno coerente della tassellazione di Voronoi per 1-NN (celle poligonali con assi dei segmenti).
- [ ] Effetto di $K$ (piccolo $\to$ overfitting/alta varianza; grande $\to$ smoothing/alto bias) e curse of dimensionality.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 3 – Neural Networks (Perceptron vs LMS) | **Tipologia**: Equations + Theorem + Comparison

> Please, 1) Write the **Perceptron learning rule** and state the **Perceptron Convergence Theorem** 2) Compare the **Perceptron** algorithm with the **LMS (Delta Rule)** (loss/gradient, convergence on non-linearly separable data)

### Risposta modello concisa
**1) Perceptron Learning Rule & Convergence Theorem**
For an LTU with output $o = \operatorname{sign}(\mathbf{w}^T\mathbf{x}) \in \{-1, +1\}$ and target $d \in \{-1, +1\}$:
$$\mathbf{w}_{new} = \mathbf{w} + \frac{1}{2}\eta\,(d - o)\,\mathbf{x} \quad \big(\text{or } \mathbf{w}_{new} = \mathbf{w} + \eta\,d\,\mathbf{x} \text{ only when } o \neq d\big)$$
- **Perceptron Convergence Theorem**: if the training data are **linearly separable**, the Perceptron learning algorithm converges to a separating hyperplane (zero training error) in a **finite number of steps**, regardless of the initial weight vector $\mathbf{w}(0)$ (for $\eta > 0$).

**2) Comparison: Perceptron vs LMS (Delta Rule)**
- **Output used in error**: Perceptron uses the **thresholded** discrete output $o = \operatorname{sign}(\mathbf{w}^T\mathbf{x})$ (error-driven: updates only on misclassified examples); LMS uses the **linear continuous** net output $net = \mathbf{w}^T\mathbf{x}$ (true gradient descent on the smooth squared error $E(\mathbf{w}) = \sum_p (d_p - \mathbf{w}^T\mathbf{x}_p)^2$).
- **Linearly separable data**: Perceptron is guaranteed to find a separating hyperplane in finite steps; LMS minimizes squared error (which may not always give zero classification error if outliers dominate, though it finds a unique minimum of $E$).
- **Non-linearly separable data**: Perceptron **never converges** (cycles/oscillates indefinitely); LMS **always converges** (for suitable $\eta$) to the best least-squares approximation.

### Checklist di autovalutazione
- [ ] Regola del Perceptron corretta (aggiornamento solo su errore con $o = \text{sign}(\mathbf{w}^T\mathbf{x})$).
- [ ] Enunciato esatto del Teorema di Convergenza (separabilità lineare $\Rightarrow$ convergenza in passi finiti).
- [ ] Confronto netto con LMS: output sogliato vs lineare (discesa del gradiente su MSE) e comportamento su dati non linearmente separabili (oscillazione vs convergenza al minimo LMS).

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 13 – RNN & Echo State Networks | **Tipologia**: Architecture + Equations + Property

> Please, 1) **Draw** the architecture and write the state/output **equations** of an **Echo State Network (ESN)** 2) Define the **Echo State Property (ESP)**, its mathematical condition, and the main computational advantage of ESNs

### Risposta modello concisa
**1) ESN Architecture & Equations (Reservoir Computing)**
- **Architecture drawing**: Input $\mathbf{u}(t)$ $\xrightarrow{\mathbf{W}_{in}\text{ (fixed random)}}$ large sparsely-connected recurrent **Reservoir** $\mathbf{x}(t)$ with recurrent weights $\hat{\mathbf{W}}$ *(fixed random, untrained)* $\xrightarrow{\mathbf{W}_{out}\text{ (trained)}}$ linear **Readout** $\mathbf{y}(t)$.
- **Equations**:
$$\mathbf{x}(t) = f\big(\mathbf{W}_{in}\mathbf{u}(t) + \hat{\mathbf{W}}\mathbf{x}(t-1)\big), \qquad \mathbf{y}(t) = \mathbf{W}_{out}\,\mathbf{x}(t)$$
where $\mathbf{W}_{in}$ and $\hat{\mathbf{W}}$ are initialized randomly and left **untrained**; only $\mathbf{W}_{out}$ is trained via efficient linear methods (e.g., Ridge Regression: $\mathbf{W}_{out} = \mathbf{Y}_{target}\mathbf{X}^T(\mathbf{X}\mathbf{X}^T + \lambda\mathbf{I})^{-1}$ or pseudoinverse).

**2) Echo State Property (ESP) & Advantage**
- **ESP Definition**: the recurrent state $\mathbf{x}(t)$ asymptotically depends **only on the input history** (as a fading "echo") and **not on the initial state** $\mathbf{x}(0)$ — i.e., the reservoir is a stable/contractive dynamical system.
- **Mathematical condition**: contractivity of the state-transition map; in practice ensured by scaling the **spectral radius** of the reservoir matrix $\rho(\hat{\mathbf{W}}) < 1$ (necessary condition for $\tanh$ with zero input; $\|\hat{\mathbf{W}}\|_2 < 1$ is sufficient).
- **Main advantage**: **extremely fast, convex training** (closed-form linear readout), completely avoiding BPTT, local minima, and vanishing gradients in the recurrent weights.

### Checklist di autovalutazione
- [ ] Schema corretto con distinzione chiara tra pesi fissi/casuali ($\mathbf{W}_{in}, \hat{\mathbf{W}}$) e readout lineare addestrato ($\mathbf{W}_{out}$).
- [ ] Equazioni di stato e di uscita dell'ESN.
- [ ] Definizione di Echo State Property (dipendenza asintotica solo dalla storia degli input / stabilità), condizione sul raggio spettrale $\rho(\hat{\mathbf{W}}) < 1$ (contrattività) e vantaggio computazionale (no BPTT).

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 8 – Bias-Variance Trade-off | **Tipologia**: True/False + Motivation

> Increasing the regularization hyperparameter $\lambda$ in Ridge Regression (or increasing $K$ in K-Nearest Neighbors) **decreases bias and increases variance**: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.** *(The exact opposite occurs: both **increase bias** and **decrease variance**.)*

**Motivation:**
- **Increasing $\lambda$ in Ridge Regression**: penalizes $\|\mathbf{w}\|^2$ more strongly, shrinking weights toward $\mathbf{0}$ and reducing model flexibility.
  - Because the model is more constrained, it varies much less across different training sets $\Rightarrow$ **Variance decreases**.
  - Because it is pulled away from the unbiased least-squares fit toward a smoother/flatter function $\Rightarrow$ **Bias increases** (for $\lambda \to \infty$, $\mathbf{w} \to \mathbf{0}$, zero variance and maximal bias).
- **Increasing $K$ in K-NN**: averages over a larger neighborhood of points.
  - Averaging more neighbors reduces sensitivity to individual noisy points $\Rightarrow$ **Variance decreases** ($\propto 1/K$ for local noise).
  - Using a wider neighborhood blurs local variations of $f(\mathbf{x})$ $\Rightarrow$ **Bias increases** (for $K = l$, constant prediction).

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE** (l'effetto è l'opposto: aumentano il bias e riducono la varianza).
- [ ] Motivazione chiara per Ridge ($\lambda$ grande $\Rightarrow$ shrinkage verso 0, modello rigido, meno sensibile al training set).
- [ ] Motivazione chiara per K-NN ($K$ grande $\Rightarrow$ media su vicinati più ampi, confine più liscio, meno varianza ma maggiore bias).

---
