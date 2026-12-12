# Soluzioni e Griglia di Autovalutazione — Simulation #03

> **Compito associato**: [`TEST_ML_03.pdf`](../compiti/TEST_ML_03.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_03.pdf`](Soluzione_Test_03.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: Ridge Regression (L2), Bias-Variance Decomposition, Self-Organizing Map (SOM), Zero Weight Initialization

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 2 – Linear Models & Regularization | **Tipologia**: Equations + Meaning

> Please, 1) Write the regularized **objective function** of **Ridge Regression** (Tikhonov / $L_2$ regularization) 2) Write both its **closed-form solution** and its **gradient descent (weight decay) update rule** 3) Explain the role of the hyperparameter $\lambda$

### Risposta modello concisa
**1) Objective function (Tikhonov / Ridge / $L_2$)**
$$E_{reg}(\mathbf{w}) = \sum_{p=1}^{l}\big(y_p - \mathbf{w}^T\mathbf{x}_p\big)^2 + \lambda \|\mathbf{w}\|^2 = \|\mathbf{y} - \mathbf{X}\mathbf{w}\|^2 + \lambda \mathbf{w}^T\mathbf{w}$$
*(Note: usually the bias term $w_0$ is excluded from the penalty $\|\mathbf{w}\|^2$).*

**2) Closed-form solution & Gradient Descent (Weight Decay)**
- **Closed-form**:
$$\mathbf{w} = (\mathbf{X}^T\mathbf{X} + \lambda\mathbf{I})^{-1}\mathbf{X}^T\mathbf{y}$$
- **Iterative update (Weight Decay)**:
$$\mathbf{w}_{new} = \mathbf{w} + \eta\,\Delta\mathbf{w}_{data} - 2\lambda_{wd}\,\mathbf{w} = (1 - 2\lambda_{wd})\mathbf{w} + \eta\,\Delta\mathbf{w}_{data}$$
*(where $\Delta\mathbf{w}_{data} = -\nabla E_{data}(\mathbf{w})$ and $\lambda_{wd} = \eta\lambda$ absorbs $\eta$ in the course notation).*

**3) Role of $\lambda \ge 0$**
- Controls the trade-off between **data fitting** and **model complexity** (small weight norm $\Rightarrow$ smoother function, lower variance).
- **Numerical benefit**: adding $\lambda\mathbf{I}$ ($\lambda > 0$) makes $(\mathbf{X}^T\mathbf{X} + \lambda\mathbf{I})$ **strictly positive definite and invertible**, resolving collinearity / ill-conditioning.
- **$\lambda \to 0$**: unregularized LMS (risk of overfitting). **$\lambda$ too large**: excessive shrinkage toward $\mathbf{0}$ (high bias / underfitting).

### Checklist di autovalutazione
- [ ] Funzione obiettivo corretta con termine sui dati + $\lambda \|\mathbf{w}\|^2$.
- [ ] Entrambe le formule esatte: forma chiusa $(\mathbf{X}^T\mathbf{X} + \lambda\mathbf{I})^{-1}\mathbf{X}^T\mathbf{y}$ e weight decay $-2\lambda\mathbf{w}$.
- [ ] Ruolo di $\lambda$: controllo complessità/overfitting (compromesso bias-varianza) e miglioramento del condizionamento/invertibilità.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 8 – Bias-Variance Trade-off | **Tipologia**: Equation + Plot + Meaning

> Please, 1) Write the **Bias–Variance decomposition** of the expected prediction error (regression, squared error) in **mathematical form** 2) Briefly define each of the three components 3) **Draw the plot** of $\text{Bias}^2$, Variance, and Total Error versus model complexity

### Risposta modello concisa
**1) Bias–Variance Decomposition**
Assuming $y = f(\mathbf{x}) + \varepsilon$ with $\mathbb{E}[\varepsilon] = 0$, $\operatorname{Var}(\varepsilon) = \sigma^2$, and $\bar{h}(\mathbf{x}) = \mathbb{E}_D[h(\mathbf{x})]$:
$$\mathbb{E}_P\big[(y - h(\mathbf{x}))^2\big] = \underbrace{\mathbb{E}_P\big[(h(\mathbf{x}) - \bar{h}(\mathbf{x}))^2\big]}_{\text{Variance}} + \underbrace{\big(\bar{h}(\mathbf{x}) - f(\mathbf{x})\big)^2}_{\text{Bias}^2} + \underbrace{\mathbb{E}_P\big[(y - f(\mathbf{x}))^2\big]}_{\text{Irreducible Noise } (\sigma^2)}$$

**2) Meaning of the three terms**
- **$\text{Bias}^2$**: systematic error measuring how far the *average* model $\bar{h}(\mathbf{x})$ (over different training sets) is from the true target function $f(\mathbf{x})$ (high bias $\Rightarrow$ underfitting).
- **Variance**: sensitivity of the learned model $h(\mathbf{x})$ to fluctuations in the specific training set sampled (high variance $\Rightarrow$ overfitting).
- **Irreducible Noise ($\sigma^2$)**: intrinsic noise in the data generation process; cannot be reduced by any model.

**3) Plot vs Model Complexity**
- Horizontal axis: **Model Complexity** (increasing from left to right; or decreasing $\lambda$).
- **$\text{Bias}^2$**: monotonically **decreasing** curve.
- **Variance**: monotonically **increasing** curve.
- **Total Expected Error**: **U-shaped curve** above the horizontal noise floor $\sigma^2$, reaching its minimum at an optimal intermediate complexity (sweet spot between underfitting on the left and overfitting on the right).

### Checklist di autovalutazione
- [ ] Formula matematica esatta con i 3 termini (Variance + $\text{Bias}^2$ + Noise$^2$) e definizione di $\bar{h}(\mathbf{x})$.
- [ ] Definizione chiara di Bias (errore sistematico medio), Varianza (sensibilità al campione di training) e Rumore irriducibile.
- [ ] Grafico corretto con $\text{Bias}^2$ decrescente, Varianza crescente ed Errore totale a U (con soglia rumore).

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 12 – Unsupervised Learning (SOM) | **Tipologia**: Equations + Conceptual Explanation

> Please, 1) Write the **competitive** and **cooperative update equations** of a **Self-Organizing Map (SOM)** 2) Explain the role of the neighborhood function $h_{i,i^*}(t)$ and how $\eta(t)$ and $\sigma(t)$ must evolve during training

### Risposta modello concisa
**1) SOM Competitive & Cooperative Equations**
Given an input pattern $\mathbf{x} \in \mathbb{R}^n$ and map units indexed by $i$ with prototype weights $\mathbf{w}_i \in \mathbb{R}^n$ and lattice coordinates $\mathbf{r}_i$:
- **Competitive phase (Best Matching Unit / Winner-Take-All)**:
$$i^*(\mathbf{x}) = \arg\min_i \|\mathbf{x} - \mathbf{w}_i\|$$
- **Cooperative phase (Weight update at iteration $t$)**:
$$\mathbf{w}_i(t+1) = \mathbf{w}_i(t) + \eta(t)\, h_{i, i^*(\mathbf{x})}(t)\,\big[\mathbf{x} - \mathbf{w}_i(t)\big]$$
where a standard Gaussian neighborhood kernel on the **map lattice** is:
$$h_{i, i^*}(t) = \exp\!\left(-\frac{\|\mathbf{r}_i - \mathbf{r}_{i^*}\|^2}{2\sigma^2(t)}\right)$$

**2) Role of $h_{i,i^*}(t)$ and schedule of $\eta(t), \sigma(t)$**
- **$h_{i,i^*}(t)$** couples the winner $i^*$ with its topological neighbors **on the 2D map grid** (not in input space), pulling nearby map units toward similar inputs and causing **topological ordering** to emerge (nearby inputs map to nearby units).
- **Schedule**: both the learning rate $\eta(t)$ and neighborhood radius $\sigma(t)$ **decrease monotonically** over time:
  - *Initial phase (ordering)*: large $\sigma(t)$ and $\eta(t)$ establish global topological alignment of the lattice.
  - *Final phase (convergence / fine-tuning)*: small $\sigma(t)$ and $\eta(t)$ refine local prototype accuracy.

### Checklist di autovalutazione
- [ ] Equazione esatta della fase competitiva (BMU $i^*(\mathbf{x})$).
- [ ] Equazione esatta della fase cooperativa con $\eta(t)$, $h_{i,i^*}(t)$ (es. gaussiana sulle coordinate della mappa $\mathbf{r}_i$) e $(\mathbf{x} - \mathbf{w}_i)$.
- [ ] Chiarezza sul fatto che la vicinanza è definita **sulla griglia/mappa** (preservazione topologica) e che $\eta(t), \sigma(t)$ decrescono nel tempo (ordinamento globale $\to$ raffinamento locale).

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 4 – Neural Networks (Part 2) | **Tipologia**: True/False + Motivation

> When training a Multi-Layer Perceptron (MLP) with gradient descent, **initializing all weights to zero** is a good neutral starting point: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation (Symmetry Breaking):**
- If all weights in an MLP are initialized to zero (or to any identical constant), **every hidden unit in a layer computes the exact same net input, the exact same activation, and receives the exact same backpropagated error $\delta_j$ and weight update $\Delta w_{ji}$**.
- Consequently, the **symmetry is never broken**: all hidden units remain permanently identical throughout training, collapsing the hidden layer's effective capacity to that of a **single unit** (and for activations like $\tanh$ or ReLU, gradients can even vanish identically at zero).
- **Correct practice**: initialize weights to **small random values** centered around zero (e.g., uniform in $[-a, +a]$ or scaled by fan-in) — *random* to break symmetry, and *small* to keep units in the linear, non-saturated region of sigmoidal activations where derivatives are large.

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Motivazione chiave: problema della **simmetria** (tutte le unità nascoste calcolano lo stesso output e ricevono lo stesso gradiente/aggiornamento, restando identiche).
- [ ] Pratica corretta: pesi inizializzati **casuali** (symmetry breaking) e **piccoli** (per evitare saturazione delle sigmoidi).

---
