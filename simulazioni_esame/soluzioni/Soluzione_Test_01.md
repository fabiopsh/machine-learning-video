# Soluzioni e Griglia di Autovalutazione — Simulation #01

> **Compito associato**: [`TEST_ML_01.pdf`](../compiti/TEST_ML_01.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_01.pdf`](Soluzione_Test_01.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: Linear Regression & Normal Eq., Model Selection vs Assessment, CNN Properties, VC-Dimension vs Parameters

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 2 – Linear Models | **Tipologia**: Equations + Derivation

> Please, 1) Write the **equation** of a multivariate linear regression model and its **squared-error loss function** $E(\mathbf{w})$ for $l$ examples 2) Write the **closed-form solution** (normal equations) in matrix form 3) Briefly state when this closed-form solution cannot be applied directly (and how it is handled)

### Risposta modello concisa
**1) Linear regression model & squared-error loss**
Using augmented input vectors $\mathbf{x}_p = [1, x_{p,1}, \dots, x_{p,n}]^T$ and weights $\mathbf{w} = [w_0, w_1, \dots, w_n]^T$:
$$h_{\mathbf{w}}(\mathbf{x}) = \mathbf{w}^T \mathbf{x} = w_0 + \sum_{j=1}^{n} w_j x_j$$
For a training set of $l$ examples $\{(\mathbf{x}_p, y_p)\}_{p=1}^{l}$, the squared-error loss (LMS / SSE) is:
$$E(\mathbf{w}) = \sum_{p=1}^{l} \big(y_p - h_{\mathbf{w}}(\mathbf{x}_p)\big)^2 = \|\mathbf{y} - \mathbf{X}\mathbf{w}\|^2$$
*(equivalently with factor $\frac{1}{l}$ or $\frac{1}{2}$ — same minimizer).*

**2) Closed-form solution (Normal Equations)**
Setting $\nabla_{\mathbf{w}} E(\mathbf{w}) = \mathbf{0}$ yields $\mathbf{X}^T\mathbf{X}\mathbf{w} = \mathbf{X}^T\mathbf{y}$, hence:
$$\mathbf{w} = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y} = \mathbf{X}^+\mathbf{y}$$
where $\mathbf{X} \in \mathbb{R}^{l \times (n+1)}$ is the design matrix and $\mathbf{X}^+$ is the Moore–Penrose pseudoinverse.

**3) When direct inversion fails & remedies**
- $(\mathbf{X}^T\mathbf{X})$ is **singular (non-invertible)** or **ill-conditioned** when features are collinear/linearly dependent or when $l < n+1$ (fewer examples than parameters).
- Also computationally expensive ($O(n^3)$) when $n$ is very large.
- **Remedies**: compute the pseudoinverse via **SVD**, add **$L_2$ (Ridge/Tikhonov) regularization** $(\mathbf{X}^T\mathbf{X} + \lambda\mathbf{I})^{-1}\mathbf{X}^T\mathbf{y}$, or use iterative **Gradient Descent (LMS)**.

### Checklist di autovalutazione
- [ ] Equazione corretta di $h_{\mathbf{w}}(\mathbf{x})$ (incluso bias $w_0$ o notazione aumentata) e loss $E(\mathbf{w})$.
- [ ] Equazioni normali esatte $\mathbf{w} = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}$.
- [ ] Condizione di non invertibilità / mal condizionamento (collinearità o $l < n+1$) e almeno un rimedio (SVD, Ridge $\lambda\mathbf{I}$, o Gradient Descent).

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 5 – Validation | **Tipologia**: Definitions + Formal Scheme

> Please, 1) Clearly explain the difference between **model selection** and **model assessment** (risk estimation) 2) **Draw or write** the combined **Hold-out** scheme (TR / VL / TS), explicitly specifying the role of each subset

### Risposta modello concisa
**1) Model Selection vs Model Assessment**
- **Model Selection**: estimating the relative performance of different models / hyperparameter configurations (e.g., $\lambda$, $K$, hidden units) in order to **choose the best model** $h^*$.
- **Model Assessment (Risk Estimation)**: once the final model has been selected, estimating its **generalization error (expected risk)** $R(h)$ on **completely unseen data**.

**2) Combined Hold-out scheme ($D = TR \cup VL \cup TS$, pairwise disjoint)**
1. Split the dataset $D$ into three disjoint sets: **Training ($TR$)**, **Validation ($VL$)**, and **Test ($TS$)**.
2. **Model Selection phase**:
   - For each candidate model / hyperparameter setting $m \in \mathcal{M}$, train on $TR$ to obtain $h_m$.
   - Evaluate $R_{emp}(h_m, VL)$ on $VL$ and select $m^* = \arg\min_m R_{emp}(h_m, VL)$.
3. **Model Assessment phase**:
   - *(Optional standard practice)* Retrain model $m^*$ on $TR \cup VL$ (or keep $h_{m^*}$ trained on $TR$).
   - Evaluate **only once** on $TS$ to obtain an unbiased risk estimate $R_{emp}(h_{m^*}, TS)$.

**Roles**:
- **$TR$**: fits the model's internal parameters ($\mathbf{w}$).
- **$VL$**: selects hyperparameters / architecture (never used to report final generalization error).
- **$TS$**: strictly untouched during training and selection; provides an unbiased estimate of generalization risk.

### Checklist di autovalutazione
- [ ] Distinzione netta tra selezione del modello/iperparametri e stima imparziale del rischio di generalizzazione.
- [ ] Partizione disgiunta in 3 insiemi ($TR, VL, TS$) con schema corretto del flusso.
- [ ] Ruolo esplicito di ciascun insieme e divieto di usare $TS$ nella fase di selezione.

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 9 – CNN | **Tipologia**: Bullet-Point Synthesis

> Please, **list by bullet points (·)** the **main architectural properties** (inductive bias) of a **Convolutional Neural Network (CNN)**, highlighting why they drastically reduce parameters compared to a fully connected MLP

### Risposta modello concisa
- **Local receptive fields (sparse connectivity)**: each neuron connects only to a small local spatial neighborhood (patch/kernel) of the previous layer rather than to all inputs, exploiting spatial locality of images/signals.
- **Weight sharing (tied weights)**: the same filter (kernel) weights are applied across all spatial positions to produce a *feature map*; a single detector finds the same local pattern anywhere in the input.
- **Drastic parameter reduction**: because of local connectivity + weight sharing, the number of weights per feature map depends only on the kernel size (e.g., $3 \times 3 + 1$) and **not** on the input resolution (unlike an MLP where weights scale with input pixels $\times$ hidden units), greatly reducing overfitting and computation.
- **Translation equivariance (convolution)**: shifting the input shifts the resulting feature map by the same amount.
- **Local translation invariance & subsampling (pooling)**: pooling layers (e.g., max/average pooling) aggregate local neighborhoods, reducing spatial dimensionality and making representations robust to small shifts/distortions.
- **Hierarchical feature extraction**: stacking conv + pooling layers automatically builds a hierarchy from low-level local features (edges/textures) to high-level semantic parts/objects, followed by a classifier (e.g., FC layers).

### Checklist di autovalutazione
- [ ] Formato per punti sintetico e preciso.
- [ ] Presenti: local receptive fields (sparse connectivity), weight sharing, translation equivariance, pooling (invarianza locale/subsampling), gerarchia di feature.
- [ ] Spiegazione chiara del perché i parametri crollano rispetto a un MLP (dipendono dalla dimensione del filtro, non dalla dimensione dell'immagine).

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 6 – SLT & VC-Dimension | **Tipologia**: True/False + Motivation

> The **VC-dimension** of a hypothesis space always equals the number of free parameters of the model: **true or false**? Make comments (**motivate your answer** with a concrete example)

### Risposta modello concisa
**FALSE.**

**Motivation:**
- Although for some simple families (such as linear hyperplanes in $\mathbb{R}^n$) the VC-dimension happens to equal the number of free parameters ($VC = n + 1$), in general **VC-dimension is NOT equal to (and can be much larger or smaller than) the number of free parameters**.
- **Classic counterexample (1 parameter, infinite VC-dim)**: consider the 1-parameter family $h_\alpha(x) = \operatorname{sign}(\sin(\alpha x))$ with $\alpha \in \mathbb{R}$. It has **only 1 free parameter**, yet by choosing $\alpha$ sufficiently large (high oscillation frequency) it can **shatter arbitrarily many points** (for suitable point placements), so $VC(H) = \infty$.
- **Opposite case (many parameters, small VC-dim)**: a model with many redundant/constrained parameters (or a high-dimensional SVM with large margin $\rho$, where $VC \le \min(D^2/\rho^2, m_0) + 1$) can have a **much smaller** effective VC-dimension than its raw parameter count.
- **Takeaway**: VC-dimension measures the **combinatorial shattering capacity** of the functional family, not merely its parameter count.

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Controesempio canonico del corso: $h_\alpha(x) = \text{sign}(\sin(\alpha x))$ (1 parametro, $VC = \infty$).
- [ ] Spiegazione concettuale: la VC-dim misura la capacità di shattering, non il conteggio dei parametri (menzione opzionale del caso opposto: SVM con margine grande).

---
