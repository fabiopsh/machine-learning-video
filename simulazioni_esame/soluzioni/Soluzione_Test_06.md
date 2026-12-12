# Soluzioni e Griglia di Autovalutazione — Simulation #06

> **Compito associato**: [`TEST_ML_06.pdf`](../compiti/TEST_ML_06.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_06.pdf`](Soluzione_Test_06.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: Shattering & VC-Dim of Hyperplanes, Momentum & Learning Rate Scaling, Double K-Fold CV, SVM Convexity Myth

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 6 – SLT & VC-Dimension | **Tipologia**: Definition + Geometric Proof

> Please, 1) Define **shattering** and the **VC-dimension** of a binary hypothesis space $H$ 2) Show (with a **drawing**) why $VC(H) = 3$ for linear separators (lines) in $\mathbb{R}^2$, and state the general value in $\mathbb{R}^n$

### Risposta modello concisa
**1) Shattering & VC-Dimension**
- **Shattering**: a set of $m$ points $\{\mathbf{x}_1, \dots, \mathbf{x}_m\}$ is *shattered* by $H$ if for **every** possible binary labeling ($2^m$ dichotomies) there exists at least one hypothesis $h \in H$ that separates the two classes without error.
- **VC-Dimension ($VC(H)$)**: the **maximum number of points** that can be shattered by $H$ (there exists *at least one* configuration of $h$ points that can be shattered, and *no* configuration of $h+1$ points can be shattered). If $H$ can shatter arbitrarily large sets, $VC(H) = \infty$.

**2) Lines in $\mathbb{R}^2$ ($VC = 3$) & Generalization to $\mathbb{R}^n$**
- **$m = 3$ points can be shattered**: take 3 **non-collinear** points (vertices of a triangle); all $2^3 = 8$ binary labelings (all same, or 1 vs 2) can be separated by a straight line. Hence $VC \ge 3$.
- **No $m = 4$ points can be shattered**:
  - *Case A (convex quadrilateral)*: the XOR labeling (opposite vertices with the same label) cannot be separated by a single line.
  - *Case B (triangle + 1 interior point)*: giving the interior point label $+1$ and the 3 vertices label $-1$ cannot be separated by a line.
  - *Case C (3 or 4 collinear points)*: alternating labels along the line cannot be separated.
  Hence $VC < 4 \implies VC = 3$.
- **General value in $\mathbb{R}^n$**: for hyperplanes in $\mathbb{R}^n$, $VC(H) = n + 1$.

### Checklist di autovalutazione
- [ ] Definizione formale di shattering (tutte le $2^m$ dicotomie) e di VC-dimension (esiste almeno una configurazione di $h$ punti, ma nessuna di $h+1$).
- [ ] Disegno e verifica per $m=3$ punti non allineati in $\mathbb{R}^2$ (tutte le 8 dicotomie separabili).
- [ ] Dimostrazione che $m=4$ non è mai frantumabile (quadrilatero convesso $\to$ XOR; punto interno al triangolo; punti allineati) e generalizzazione $VC = n+1$.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 4 – Neural Networks (Part 2) | **Tipologia**: Equations + Optimization Role

> Please, 1) Write the **gradient descent weight update equation with Momentum** ($\alpha$) 2) Explain its effect on the optimization trajectory (e.g., narrow valleys / plateaus) 3) Explain why the learning rate $\eta$ is scaled by $1/l$ in batch LMS

### Risposta modello concisa
**1) Gradient Descent with Momentum**
$$\Delta\mathbf{w}_{new} = -\eta\,\nabla E(\mathbf{w}) + \alpha\,\Delta\mathbf{w}_{old}$$
$$\mathbf{w}_{new} = \mathbf{w} + \Delta\mathbf{w}_{new}$$
where $\eta > 0$ is the learning rate and $\alpha \in [0, 1)$ is the momentum coefficient (typically $0.5 \le \alpha \le 0.9$).

**2) Effect on Optimization**
- Adds inertia (exponentially weighted moving average of past updates):
  - **Narrow valleys (oscillations)**: gradient components with alternating signs cancel out, **damping oscillations** across steep walls.
  - **Consistent directions / flat plateaus**: gradient components with the same sign accumulate, **accelerating convergence** (up to a factor $\approx \frac{1}{1-\alpha}$).
  - Can also help **escape shallow local minima / saddle points**.

**3) Scaling $\eta$ by $1/l$ in batch LMS**
- In batch mode, the total error $E_{tot} = \sum_{p=1}^{l} E_p$ sums gradients over all $l$ training examples, so the gradient magnitude grows proportionally to $l$.
- Dividing by $l$ (i.e., using $\eta' = \eta / l$, equivalent to minimizing the mean squared error $\frac{1}{l}\sum_p E_p$) makes the effective step size **independent of the dataset size $l$**, preventing divergence / overshooting when $l$ is large.

### Checklist di autovalutazione
- [ ] Equazione esatta del momentum $\Delta\mathbf{w}_{new} = -\eta\nabla E(\mathbf{w}) + \alpha\Delta\mathbf{w}_{old}$ con $\alpha \in [0, 1)$.
- [ ] Effetti: smorza oscillazioni nelle valli strette, accelera su direzioni coerenti/plateau, aiuta a superare piccoli minimi locali.
- [ ] Motivazione dello scaling $1/l$: compensa la crescita lineare del gradiente batch con il numero di esempi $l$.

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 5 – Validation (Formal Schemes) | **Tipologia**: Formal Scheme + Motivation

> Please, 1) **Draw or write** the formal scheme of **Double (Nested) K-Fold Cross-Validation** 2) Explain **why** two nested loops are strictly necessary and what each loop estimates

### Risposta modello concisa
**1) Formal Scheme of Double (Nested) K-Fold CV**
Partition the dataset $D$ into $K_{out}$ disjoint outer folds $\{F_1, \dots, F_{K_{out}}\}$:
- **Outer loop** (for $k = 1, \dots, K_{out}$):
  1. Set $TS_k = F_k$ (outer test fold) and $D_k = D \setminus F_k$ (development set).
  2. **Inner loop** (Model Selection inside $D_k$):
     - Partition $D_k$ into $K_{in}$ inner folds.
     - For each candidate hyperparameter setting $m \in \mathcal{M}$, run $K_{in}$-fold CV on $D_k$ to compute average inner validation error $\bar{E}_{VL}(m)$.
     - Select the best configuration $m_k^* = \arg\min_m \bar{E}_{VL}(m)$.
  3. Retrain configuration $m_k^*$ on the whole $D_k$ to get $h_{m_k^*}$.
  4. Evaluate $e_k = R_{emp}(h_{m_k^*}, TS_k)$ on the untouched outer fold $TS_k$.
- **Final risk estimate (Model Assessment)**: average across outer folds:
$$\hat{R}_{TS} = \frac{1}{K_{out}}\sum_{k=1}^{K_{out}} e_k$$
*(To deploy the final model, run model selection on the entire $D$ and retrain on $D$).*

**2) Why two nested loops are necessary**
- **Inner loop** performs **Model Selection** (tuning hyperparameters).
- **Outer loop** performs **Model Assessment** (unbiased risk estimation of the *entire* selection + training procedure) using folds that were **never touched** during inner selection.
- With a single K-fold CV loop, using the same folds for both selection and evaluation leaks validation information and produces an **optimistically biased** error estimate.

### Checklist di autovalutazione
- [ ] Schema corretto con doppio ciclo annidato: partizione esterna ($TS_k$ e $D_k$) e CV interna esclusivamente su $D_k$.
- [ ] Riaddestramento di $m_k^*$ su $D_k$, valutazione su $TS_k$ e media finale sugli outer fold.
- [ ] Motivazione chiara: ciclo interno = model selection, ciclo esterno = model assessment imparziale senza data leakage.

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 7 – SVM (Critical View) | **Tipologia**: True/False + Motivation

> Because Support Vector Machines solve a **convex quadratic optimization problem** with a unique global minimum, they are immune to overfitting and hyperparameter tuning is not critical: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation:**
- **Convexity guarantees global optimality of the training objective**, NOT optimal generalization! Finding the exact global minimum of a poorly configured objective still overfits or underfits.
- **Hyperparameters are critical** in practical (soft-margin, kernelized) SVMs:
  - **$C$** controls the trade-off between margin width and training error penalty: a very large $C$ forces the SVM to fit noisy points/outliers (overfitting), while a very small $C$ causes underfitting.
  - **Kernel parameters** (e.g., Gaussian RBF width $\sigma$ or $\gamma = 1/(2\sigma^2)$, or polynomial degree $p$): a very large $\gamma$ (tiny $\sigma$) creates sharp localized bumps around each training example $\Rightarrow$ almost every point becomes a Support Vector and the model severely **overfits** (memorization); a very small $\gamma$ makes the model nearly linear (**underfitting**).
- Therefore, **rigorous model selection** (e.g., grid search on $(C, \gamma)$ via CV) is strictly required for SVMs.

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Distinzione netta tra ottimo globale del problema di ottimizzazione (convessità) e buona generalizzazione.
- [ ] Ruolo critico di $C$ e dei parametri del kernel (es. $\gamma / \sigma$ nel kernel RBF o grado del polinomio) con esempi concreti di overfitting/underfitting.

---
