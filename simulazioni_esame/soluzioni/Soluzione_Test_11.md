# Soluzioni e Griglia di Autovalutazione — Simulation #11

> **Compito associato**: [`TEST_ML_11.pdf`](../compiti/TEST_ML_11.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_11.pdf`](Soluzione_Test_11.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: XOR & Basis Functions, CNN Convolution & Pooling, Support Vector Regression (SVR), Deep Graph Networks (Message Passing & Over-*)

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 2 – Limits of Linear Models | **Tipologia**: Drawing + Conceptual Solution

> Please, 1) Explain why a single linear classifier **cannot solve the XOR problem** (support your answer with a **drawing** in $\mathbb{R}^2$) 2) Show how **basis functions** $\Phi(\mathbf{x})$ (or a 1-hidden-layer MLP) overcome linear inseparability

### Risposta modello concisa
**1) Why XOR is Not Linearly Separable**
- **Drawing in $\mathbb{R}^2$**: plot the four Boolean vertices: $(0,0)$ and $(1,1)$ have class $0$ (or $-1$); $(0,1)$ and $(1,0)$ have class $1$ (or $+1$).
- Because opposite vertices share the same label, **no single straight line** $w_1 x_1 + w_2 x_2 + w_0 = 0$ can put $(0,0),(1,1)$ on one side and $(0,1),(1,0)$ on the other *(algebraically: $w_0 < 0$, $w_1 + w_0 \ge 0$, $w_2 + w_0 \ge 0 \implies w_1 + w_2 + 2w_0 \ge 0 \implies w_1 + w_2 + w_0 > 0$, contradicting class $0$ at $(1,1)$)*.

**2) Overcoming Linear Inseparability**
- **Non-linear feature mapping $\Phi(\mathbf{x})$ (Basis Functions)**: map inputs into a new space where the classes become linearly separable, e.g.:
  - Fixed basis: $\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$ — in this 3D space, $x_1 + x_2 - 2 x_1 x_2 = 0.5$ separates XOR linearly.
- **1-Hidden-Layer MLP (Adaptive Basis Functions)**: two hidden units compute $h_1 = \text{AND}(x_1, x_2)$ and $h_2 = \text{OR}(x_1, x_2)$ (mapping $(0,1)$ and $(1,0)$ to the same point $(0,1)$ in $(h_1, h_2)$-space); the output linear unit then easily separates $\bar{h}_1 \land h_2$ with a single line!

### Checklist di autovalutazione
- [ ] Disegno esatto dei 4 punti di XOR in $\mathbb{R}^2$ e chiara spiegazione (geometrica o algebrica) dell'impossibilità di separarli con una retta.
- [ ] Soluzione tramite mappa non lineare $\Phi(\mathbf{x})$ (es. $x_1 x_2$) oppure strato nascosto MLP ($h_1=\text{AND}, h_2=\text{OR}$ e separatore lineare in uscita) con relativo disegno/formula.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 9 – CNN (Convolution & Pooling) | **Tipologia**: Equation/Diagram + Explanation

> Please, 1) Write the **equation** (and/or draw a clear diagram) of a **1D discrete convolution** with a filter of size 3, explaining the role of **stride** and **feature maps** 2) Explain what **Pooling** (Max vs Average) does and why it is used in CNNs

### Risposta modello concisa
**1) 1D Convolution, Stride & Feature Maps**
For an input stream $x_t$ and a filter (kernel) of size 3 with shared weights $(w_1, w_2, w_3)$:
$$out_t = \sum_{i=1}^{3} w_i\, x_{t + i - 2} = w_1 x_{t-1} + w_2 x_t + w_3 x_{t+1}$$
*(followed by adding bias and a non-linear activation, e.g., ReLU; in 2D, the same sliding weighted sum runs over a $k \times k$ spatial window)*.
- **Feature map**: the spatial grid of activations produced by sliding **one filter** across the entire input (multiple filters produce multiple channels / feature maps detecting different patterns).
- **Stride ($s$)**: the step size by which the filter slides across the input ($s=1$ moves by 1 position; $s > 1$ skips positions, downsampling the output feature map).

**2) Pooling (Max vs Average)**
- **Operation**: aggregates activations within small local windows (e.g., $2 \times 2$) of each feature map without adding trainable weights:
  - **Max Pooling**: outputs the maximum value in the window (detects presence of the strongest feature).
  - **Average Pooling**: outputs the arithmetic mean in the window.
- **Purpose**: reduces spatial dimensionality (fewer parameters/computations in deeper layers), increases the effective receptive field of subsequent layers, and provides **local translation invariance** (small shifts of a feature inside the window do not change the pooled output).

### Checklist di autovalutazione
- [ ] Equazione corretta della convoluzione 1D ($out_t = \sum_{i=1}^3 w_i x_{t+i-2}$ o equivalente con indici coerenti) e/o diagramma chiaro.
- [ ] Definizione corretta di stride e feature map.
- [ ] Spiegazione chiara di Max vs Average pooling e dei suoi ruoli (riduzione dimensionale, invarianza locale alle traslazioni, aumento del campo recettivo).

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 7 – Support Vector Regression (SVR) | **Tipologia**: Equation + Plot + Primal Formulation

> Please, 1) Write the **$\varepsilon$-insensitive loss function** equation and **draw its plot** 2) Write the **Support Vector Regression (SVR) primal problem** in **mathematical form** (**by equations**) and explain what the **$\varepsilon$-tube** and **support vectors** represent in SVR

### Risposta modello concisa
**1) $\varepsilon$-Insensitive Loss & Plot**
$$L_\varepsilon(d, y) = \begin{cases} 0 & \text{if } |d - y| \le \varepsilon \\ |d - y| - \varepsilon & \text{if } |d - y| > \varepsilon \end{cases}$$
- **Plot** (as a function of error $e = d - y$): flat at $0$ in the interval $[-\varepsilon, +\varepsilon]$, then increases linearly with slope $+1$ for $e > \varepsilon$ and $-1$ for $e < -\varepsilon$ (symmetric flat-bottomed V-shape).

**2) SVR Primal Problem & Interpretation**
Introducing non-negative slack variables $\xi_i$ (errors above the tube) and $\xi'_i$ (errors below the tube), **minimize**:
$$\Psi(\mathbf{w}, \boldsymbol{\xi}, \boldsymbol{\xi}') = \frac{1}{2}\mathbf{w}^T\mathbf{w} + C\sum_{i=1}^{N}(\xi_i + \xi'_i)$$
subject to:
$$d_i - (\mathbf{w}^T\Phi(\mathbf{x}_i) + b) \le \varepsilon + \xi_i, \qquad (\mathbf{w}^T\Phi(\mathbf{x}_i) + b) - d_i \le \varepsilon + \xi'_i, \qquad \xi_i \ge 0,\; \xi'_i \ge 0 \quad \forall i$$
- **$\varepsilon$-tube**: a band of half-width $\varepsilon$ around the regression function; points strictly inside the tube incur **zero loss**.
- **Support Vectors in SVR**: only the points lying **on the boundary of or outside the $\varepsilon$-tube** have non-zero dual multipliers and determine the regression function (preserving **sparsity**).

### Checklist di autovalutazione
- [ ] Formula esatta della loss $\varepsilon$-insensitive e grafico corretto (piatto a 0 in $[-\varepsilon, +\varepsilon]$, lineare fuori).
- [ ] Problema primale SVR corretto con doppie variabili slack $\xi_i, \xi'_i \ge 0$ e relativi vincoli sopra/sotto il tubo.
- [ ] Significato corretto di $\varepsilon$-tube (errori $< \varepsilon$ non penalizzati) e Support Vector (punti sul bordo o fuori dal tubo $\Rightarrow$ sparsità).

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 14 – Deep Graph Networks (GNN) | **Tipologia**: Equation + Conceptual Synthesis

> Please, 1) Write the general **Message Passing / Deep Graph Network (DGN)** layer equation for node $v$ and explain its analogy with CNNs 2) Distinguish the **layered** (e.g., NN4G / GCN) vs **recursive** (e.g., GNN / GraphESN) approaches and briefly define **over-smoothing** and **over-squashing**

### Risposta modello concisa
**1) General Message Passing / DGN Equation & CNN Analogy**
At layer $l$, the embedding $\mathbf{h}_v^{(l)}$ of node $v$ aggregates its own label/state and the embeddings of its neighbors $\mathcal{N}(v)$:
$$\mathbf{h}_v^{(l)} = \text{AGG}_{W^{(l)}}\!\Big(\mathbf{L}_v,\; \mathbf{h}_v^{(l-1)},\; \big\{\mathbf{h}_u^{(l-1)} : u \in \mathcal{N}(v)\big\}\Big)$$
*(e.g., $\mathbf{h}_v^{(l)} = f\!\big(W_{self}^{(l)}\mathbf{h}_v^{(l-1)} + \sum_{u \in \mathcal{N}(v)} W_{neigh}^{(l)}\mathbf{h}_u^{(l-1)}\big)$, using a permutation-invariant aggregator on the multiset of neighbors).*
- **Analogy with CNNs**: generalizes spatial convolution from regular fixed grids (images) to **irregular, variable-size graph neighborhoods** using local connectivity and **weight sharing** across all nodes; stacking $l$ layers enlarges each node's receptive field to its $l$-hop neighborhood.

**2) Layered vs Recursive & "Over-\*" Depth Issues**
- **Layered / Constructive (NN4G, GCN)**: $L$ distinct layers with layer-specific weights $W^{(l)}$; context expands step by step ($l$ layers $\to l$-hop context).
- **Recursive / Fixed-point (GNN, GraphESN)**: shares the **same weights** across iterations until state convergence (requires **contractivity** of the state transition map, analogous to ESP in ESNs).
- **Over-smoothing**: as depth $L$ grows, repeated neighborhood averaging causes node representations across the graph to **converge to indistinguishable vectors**, losing discriminative power.
- **Over-squashing**: the $L$-hop neighborhood grows exponentially with $L$, forcing an exponentially large amount of distant information to be **compressed into a fixed-size node vector**, creating information bottlenecks (bound $\|\partial\mathbf{h}_v^{(L)}/\partial\mathbf{x}_u\| \le \prod_l \|W^{(l)}\| (A^L)_{u,v}$).

### Checklist di autovalutazione
- [ ] Equazione generale del message passing con vicinato $\mathcal{N}(v)$ e aggregazione invariante alle permutazioni + analogia con le CNN (località e weight sharing su vicinati irregolari).
- [ ] Distinzione corretta tra approccio a strati (NN4G/GCN) e ricorsivo/punto fisso (GNN/GraphESN con contrattività).
- [ ] Definizioni corrette di **over-smoothing** (embedding dei nodi diventano indistinguibili) e **over-squashing** (collo di bottiglia nel comprimere un vicinato che cresce esponenzialmente).

---
