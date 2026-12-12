# Soluzioni e Griglia di Autovalutazione — Simulation #04

> **Compito associato**: [`TEST_ML_04.pdf`](../compiti/TEST_ML_04.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_04.pdf`](Soluzione_Test_04.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: Backpropagation Derivation, Overfitting & Polynomial Fitting, Vanishing Gradient, K-Fold CV Pitfalls

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 3 – Neural Networks (Backpropagation) | **Tipologia**: Mathematical Derivation

> Consider an MLP with squared error $E_p = \frac{1}{2}\sum_k (d_k - o_k)^2$, $net_t = \sum_s w_{ts} o_s$, $o_t = f_t(net_t)$. Please, **derive (develop)** via the chain rule the **Backpropagation equations** for $\Delta_p w_{tu} = -\frac{\partial E_p}{\partial w_{tu}}$ for: 1) an **output unit** ($t = k$) 2) a **hidden unit** ($t = j$)

### Risposta modello concisa
**General weight gradient (chain rule)**
$$\Delta_p w_{tu} = -\frac{\partial E_p}{\partial w_{tu}} = \underbrace{-\frac{\partial E_p}{\partial net_t}}_{\delta_t} \cdot \underbrace{\frac{\partial net_t}{\partial w_{tu}}}_{o_u} = \delta_t\, o_u$$
where $\delta_t = -\frac{\partial E_p}{\partial net_t} = -\frac{\partial E_p}{\partial o_t}\, f'_t(net_t)$.

**1) Case 1 — Output unit ($t = k$)**
Since $E_p = \frac{1}{2}\sum_{k'} (d_{k'} - o_{k'})^2$, we have $\frac{\partial E_p}{\partial o_k} = -(d_k - o_k)$, so:
$$\delta_k = (d_k - o_k)\, f'_k(net_k), \qquad \Delta_p w_{kj} = \delta_k\, o_j$$

**2) Case 2 — Hidden unit ($t = j$)**
$o_j$ influences $E_p$ through all downstream units $k$ connected to $j$ ($net_k = \sum_{j'} w_{kj'} o_{j'}$):
$$-\frac{\partial E_p}{\partial o_j} = \sum_k \left(-\frac{\partial E_p}{\partial net_k}\right)\frac{\partial net_k}{\partial o_j} = \sum_k \delta_k\, w_{kj}$$
Multiplying by $f'_j(net_j)$:
$$\delta_j = f'_j(net_j) \sum_k \delta_k\, w_{kj}, \qquad \Delta_p w_{ji} = \delta_j\, o_i$$
*(Final weight update with learning rate $\eta$: $w_{tu}^{new} = w_{tu} + \eta\,\delta_t o_u$, summed over $p$ in batch mode).*

### Checklist di autovalutazione
- [ ] Scomposizione corretta con chain rule $\Delta_p w_{tu} = \delta_t o_u$ e definizione di $\delta_t = -\partial E_p / \partial net_t$.
- [ ] Derivazione esatta per unità di uscita: $\delta_k = (d_k - o_k) f'_k(net_k)$.
- [ ] Derivazione esatta per unità nascosta con somma sui nodi a valle: $\delta_j = f'_j(net_j) \sum_k \delta_k w_{kj}$.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 1 – Generalization & Overfitting | **Tipologia**: Plot + Conceptual Explanation

> Consider polynomial curve fitting of degree $M$ on a dataset of size $l$. Please, 1) **Draw the plot** of **training error** and **test error** versus polynomial degree $M$ 2) Clearly explain **underfitting**, **overfitting**, and the effect of increasing the dataset size $l$

### Risposta modello concisa
**1) Plot of Training Error & Test Error vs Polynomial Degree $M$**
- Horizontal axis: polynomial degree $M$ (e.g., $0, 1, 3, \dots, 9$); vertical axis: RMS error.
- **Training error**: decreases monotonically as $M$ increases, reaching $0$ when $M \ge l - 1$ (exact interpolation of all $l$ training points).
- **Test error**: high for very small $M$, decreases to a minimum at an intermediate degree (e.g., $M \approx 3$), then **rises sharply** for large $M$.

**2) Underfitting, Overfitting & Effect of $l$**
- **Underfitting** (small $M$, left side): model is too rigid/simple to capture the underlying target function $\Rightarrow$ **both** training error and test error are high.
- **Overfitting** (large $M$, right side): model has excessive flexibility (large oscillating weights $w_j$) and fits the random noise in the training data $\Rightarrow$ training error is very low ($\approx 0$), but test error is very high (poor generalization).
- **Effect of increasing $l$**: with more training data (e.g., $l = 100$ instead of $l = 10$), even a high-degree polynomial ($M = 9$) is much more constrained, so **overfitting is strongly reduced** (less severe for a fixed complexity $M$).

### Checklist di autovalutazione
- [ ] Grafico corretto: training error decrescente fino a 0, test error a U che risale bruscamente ad alti $M$.
- [ ] Definizione precisa di underfitting (alti entrambi gli errori) e overfitting (basso TR error, alto TS error; adattamento al rumore).
- [ ] Effetto dell'aumento di $l$: riduce l'overfitting a parità di grado $M$.

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 10 – Deep Learning | **Tipologia**: Mathematical Explanation + Bullet Points

> Please, 1) Explain the **mathematical cause** of the **vanishing gradient problem** in deep neural networks (using the chain rule across layers) 2) **List by bullet points (·)** the main techniques used to mitigate it

### Risposta modello concisa
**1) Mathematical Cause**
For a deep network of $M$ layers $F = F_M \circ \dots \circ F_1$, the gradient with respect to weights $w_l$ in an early layer $l$ is a **product of layer Jacobians** via the chain rule:
$$\frac{\partial F}{\partial w_l} = \frac{\partial F_M}{\partial \mathbf{h}_{M-1}} \cdot \frac{\partial F_{M-1}}{\partial \mathbf{h}_{M-2}} \cdots \frac{\partial F_l}{\partial w_l}$$
Each factor includes the activation derivative $f'(net)$ and weight matrix $W$. For sigmoidal activations, $f'(net) \le 0.25$ (and $\approx 0$ in saturation). Multiplying many factors with norm $< 1$ causes the gradient magnitude to **decay exponentially** with depth $(M - l)$: early (lower) layers receive almost zero gradient and fail to learn. *(Conversely, norms $> 1$ cause exploding gradients).*

**2) Mitigation Techniques**
- **Non-saturating activations (ReLU and variants)**: derivative is constant ($1$) for $x > 0$, preserving gradient flow without exponential attenuation.
- **Residual / Skip connections (ResNet)**: shortcut identity paths $\mathbf{h}_{l} = \mathbf{h}_{l-1} + \mathcal{F}(\mathbf{h}_{l-1})$ create an additive gradient highway directly to early layers.
- **Batch Normalization**: normalizes layer pre-activations to zero mean / unit variance, preventing saturation and stabilizing gradient scales.
- **Proper weight initialization** (e.g., Xavier / He scaling with fan-in) to keep forward activations and backward gradients near unit variance.
- *(Note for exploding gradients: **Gradient Clipping**, rescaling $\mathbf{g} \leftarrow v\,\mathbf{g}/\|\mathbf{g}\|$ when $\|\mathbf{g}\| > v$; and **LSTM/gates** in RNNs).*

### Checklist di autovalutazione
- [ ] Formula/spiegazione con chain rule: prodotto di derivate/Jacobiani attraverso gli strati (con $f'(net) \le 0.25$ per sigmoide $\Rightarrow$ decadimento esponenziale nei layer iniziali).
- [ ] Elenco per punti con almeno 3 tecniche chiave del corso (ReLU, Skip/Residual connections, Batch Normalization, inizializzazione adeguata; bonus: pre-training / LSTM).

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 5 – Validation Pitfalls | **Tipologia**: True/False + Motivation

> Using **K-Fold Cross-Validation** for model selection guarantees that the selected model cannot overfit the validation score, and that its CV error is an **unbiased estimate** of the generalization risk: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation:**
- **Overfitting the validation / CV score**: when comparing many candidate models or hyperparameter combinations on the same K-fold CV splits, selecting the minimum CV error introduces **selection bias** — a model can win partly due to random favorable variance on those folds ("overfitting the validation set").
- **Optimistically biased risk estimate**: because the CV error was actively used to *choose* the hyperparameters (information leaked from the validation folds into the model choice), the resulting CV error of the winning model is **optimistically biased (underestimates the true risk)**.
- **Correct methodology**: to obtain an unbiased risk estimate (model assessment), the final selected model must be evaluated on a **strictly separate Test Set ($TS$)** (Hold-out TS or an outer loop in **Double / Nested K-Fold CV**).

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Spiegazione del selection bias / overfitting della CV quando si provano molti iperparametri.
- [ ] Chiara distinzione tra stima ottimistica su $VL$/CV usata per selezione e necessità di $TS$ separato (o Double CV) per una stima imparziale del rischio.

---
