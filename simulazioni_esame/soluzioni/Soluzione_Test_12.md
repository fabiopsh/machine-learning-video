# Soluzioni e Griglia di Autovalutazione — Simulation #12

> **Compito associato**: [`TEST_ML_12.pdf`](../compiti/TEST_ML_12.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_12.pdf`](Soluzione_Test_12.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: 0–1 Loss vs Smooth Surrogate, Batch vs SGD vs Mini-Batch, L2 vs L1 Sparsity Geometry, SVM Margin Bound in High-Dim Feature Space

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 1 – Tasks & Loss Functions | **Tipologia**: Equations + Conceptual Explanation

> Please, 1) Write the **0–1 classification loss** and the **squared-error (MSE) loss** in **mathematical form** 2) Explain **why** in practice gradient-based learning minimizes a **smooth surrogate loss** instead of minimizing the 0–1 loss directly

### Risposta modello concisa
**1) 0–1 Classification Loss & Squared-Error Loss**
- **0–1 Loss** (for binary/multiclass classification):
$$L_{0/1}\big(h_{\mathbf{w}}(\mathbf{x}_p), d_p\big) = \begin{cases} 0 & \text{if } h_{\mathbf{w}}(\mathbf{x}_p) = d_p \\ 1 & \text{otherwise} \end{cases}, \qquad E_{0/1}(\mathbf{w}) = \frac{1}{l}\sum_{p=1}^{l} L_{0/1}\big(h_{\mathbf{w}}(\mathbf{x}_p), d_p\big)$$
- **Squared-Error Loss (MSE)**:
$$E(\mathbf{w}) = \frac{1}{l}\sum_{p=1}^{l} \big(d_p - h_{\mathbf{w}}(\mathbf{x}_p)\big)^2$$

**2) Why a Smooth Surrogate Loss Is Used**
- The 0–1 loss is **piecewise constant (discontinuous step function)**: its derivative is **zero almost everywhere** and **undefined at the decision boundary** (non-differentiable and non-convex).
- Consequently, gradient-based optimization (gradient descent / backpropagation) gets **no informative gradient direction**, and direct minimization of 0–1 loss is **NP-hard** in general.
- Replacing it with a **smooth, differentiable surrogate** (e.g., squared error / LMS, cross-entropy, or hinge loss in SVMs) enables efficient numerical optimization via gradients or convex QP.

### Checklist di autovalutazione
- [ ] Equazioni esatte della loss 0–1 e della MSE.
- [ ] Motivazione matematica: la loss 0–1 è discontinua, non derivabile sulla soglia e ha gradiente nullo quasi ovunque (non convessa / ottimizzazione intrattabile).
- [ ] Ruolo della surrogate loss liscia (permette discesa del gradiente / ottimizzazione trattabile).

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 4 – Neural Networks (Training Modes) | **Tipologia**: Bullet-Point Comparison

> Please, **list by bullet points (·)** the main properties, **advantages**, and **disadvantages** of **Batch**, **On-line (SGD)**, and **Mini-batch** gradient descent for training neural networks

### Risposta modello concisa
- **Batch Gradient Descent** (computes $\nabla E$ over the entire $TR$ of $l$ examples before 1 update):
  - *Pros*: exact gradient direction, smooth/stable convergence, well-defined theoretical stopping criteria.
  - *Cons*: slow and memory-intensive on very large datasets; can get trapped in shallow local minima; no exploitation of redundancy in $TR$.
- **On-line / Stochastic Gradient Descent (SGD)** (updates weights after every single example $p$):
  - *Pros*: very fast initial progress on large/redundant datasets; stochastic noise helps **escape shallow local minima / saddle points**; works naturally on streaming data.
  - *Cons*: noisy, oscillating updates (needs decaying learning rate $\eta$ to converge); poor hardware vectorization (GPU underutilization).
- **Mini-batch Gradient Descent** (updates after a small subset of $B$ examples, e.g., $B = 32$–$256$, shuffled each epoch):
  - *Pros*: best practical compromise — **lower gradient variance** than SGD, retains stochasticity to escape poor minima, and **efficiently exploits parallel/vectorized hardware (GPUs)**.
  - *Cons*: introduces an extra hyperparameter (batch size $B$); requires proper shuffling of examples.

### Checklist di autovalutazione
- [ ] Formato per punti chiaro per tutte e 3 le modalità (Batch, On-line/SGD, Mini-batch).
- [ ] Differenza esatta nella frequenza di aggiornamento (tutto $TR$, 1 pattern, sottoinsieme di $B$ pattern).
- [ ] Pro e contro essenziali: stabilità vs costo (Batch), fuga da minimi locali/ridondanza vs oscillazioni (SGD), compromesso ottimale + parallelizzazione GPU (Mini-batch).

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 2 – Regularization (L2 vs L1) | **Tipologia**: Equations + Geometric Drawing

> Please, 1) Write the regularized loss functions for **$L_2$ (Ridge)** and **$L_1$ (Lasso)** regularization 2) **Draw** the 2D geometric interpretation (error contour ellipses + norm constraint regions) to explain **why $L_1$ induces sparsity** while $L_2$ does not

### Risposta modello concisa
**1) Regularized Loss Functions**
- **$L_2$ (Ridge / Tikhonov)**:
$$E_{L_2}(\mathbf{w}) = E_{data}(\mathbf{w}) + \lambda \sum_{j=1}^{n} w_j^2 = E_{data}(\mathbf{w}) + \lambda \|\mathbf{w}\|_2^2$$
- **$L_1$ (Lasso)**:
$$E_{L_1}(\mathbf{w}) = E_{data}(\mathbf{w}) + \lambda \sum_{j=1}^{n} |w_j| = E_{data}(\mathbf{w}) + \lambda \|\mathbf{w}\|_1$$

**2) 2D Geometric Interpretation (Drawing) & Sparsity**
Minimizing the regularized loss is equivalent to minimizing $E_{data}(\mathbf{w})$ subject to a norm constraint ($\|\mathbf{w}\|_2^2 \le t$ or $\|\mathbf{w}\|_1 \le t$). The optimal solution lies at the **first point of tangency** between the expanding **elliptical contours** of $E_{data}(\mathbf{w})$ (centered at the unregularized minimum $\hat{\mathbf{w}}$) and the constraint region:
- **$L_2$ region**: a **circle (Euclidean ball)** $w_1^2 + w_2^2 \le t$ with a smooth boundary $\Rightarrow$ tangency typically occurs **off the axes**, shrinking weights smoothly toward zero without setting them **identically** to $0$.
- **$L_1$ region**: a **diamond (rhombus)** $|w_1| + |w_2| \le t$ with **sharp corners lying directly on the coordinate axes** $\Rightarrow$ the expanding ellipses very frequently hit a **corner** first, where one or more coordinates are **exactly zero** ($w_j = 0$), inducing **sparsity** (automatic feature selection).

### Checklist di autovalutazione
- [ ] Equazioni esatte di $L_2$ ($\sum w_j^2$) e $L_1$ ($\sum |w_j|$).
- [ ] Disegno 2D corretto: curve di livello **ellittiche** dell'errore quadratico tangenti al **cerchio** ($L_2$) e al **rombo/diamante** ($L_1$).
- [ ] Spiegazione chiara della sparsità: gli spigoli del rombo $L_1$ giacciono sugli assi coordinati ($w_j = 0$), mentre il cerchio $L_2$ è liscio e riduce i pesi senza azzerarli esattamente.

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 7 – SVM & SLT Generalization | **Tipologia**: True/False + Motivation (Vapnik Bound)

> In a Support Vector Machine, mapping inputs into a **very high-dimensional** (or infinite-dimensional) feature space necessarily leads to severe overfitting due to the curse of dimensionality: **true or false**? Make comments (**motivate your answer** using the margin VC-dimension bound)

### Risposta modello concisa
**FALSE.**

**Motivation (Vapnik's Margin Theorem):**
- For general unconstrained hyperplanes in a feature space of dimension $m_0$, $VC = m_0 + 1$, which would explode as $m_0 \to \infty$.
- However, for **canonical hyperplanes with margin $\rho = \frac{2}{\|\mathbf{w}\|}$** on data enclosed in a sphere of diameter $D$ (radius $R = D/2$), **Vapnik's theorem** bounds the VC-dimension as:
$$VC(H) \le \min\!\left(\frac{D^2}{\rho^2},\; m_0\right) + 1 = \min\!\big(R^2\|\mathbf{w}\|^2,\; m_0\big) + 1$$
- **Key insight**: when the margin $\rho$ is **maximized** (equivalently minimizing $\frac{1}{2}\|\mathbf{w}\|^2$), the effective capacity ($VC$-dimension) is bounded by $D^2/\rho^2 + 1$, which is **independent of the feature space dimensionality $m_0$**!
- Thus, an SVM can operate safely even in infinite-dimensional feature spaces (such as with a Gaussian RBF kernel) without necessarily overfitting, **provided** the margin is kept large (and hyperparameters $C, \gamma$ are properly selected).

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Citazione del bound di Vapnik sugli iperpiani canonici con margine: $VC \le \min(D^2/\rho^2, m_0) + 1$ (o $R^2\|\mathbf{w}\|^2 + 1$).
- [ ] Spiegazione chiave: massimizzare il margine $\rho$ controlla la capacità (VC-dim) in modo **indipendente dalla dimensione $m_0$** dello spazio delle feature (anche infinito con RBF), purché $C$ e il kernel siano ben regolati.

---
