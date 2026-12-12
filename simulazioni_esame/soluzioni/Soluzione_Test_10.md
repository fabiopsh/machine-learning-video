# Soluzioni e Griglia di Autovalutazione — Simulation #10

> **Compito associato**: [`TEST_ML_10.pdf`](../compiti/TEST_ML_10.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_10.pdf`](Soluzione_Test_10.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: ReLU Activation, Simple RNN Equations & BPTT Unfolding, Bagging vs Boosting, SOM vs Soft-Max K-Means

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 10 – Deep Learning (ReLU) | **Tipologia**: Equation + Plot + Bullet Points

> Please, 1) Write the **equation** of the **ReLU** activation function and its **derivative** 2) Draw its **plot** 3) **List by bullet points (·)** its main **advantages** over sigmoidal activations in deep networks and mention one **drawback**

### Risposta modello concisa
**1) Equation & Derivative of ReLU (Rectified Linear Unit)**
$$f(x) = \max(0, x) = \begin{cases} 0 & x < 0 \\ x & x \ge 0 \end{cases}, \qquad f'(x) = \begin{cases} 0 & x < 0 \\ 1 & x > 0 \end{cases}$$
*(non-differentiable at $x = 0$; in practice subgradient $0$ or $1$ is used).*

**2) Plot**
- Flat along the horizontal axis ($y = 0$) for $x < 0$; linear identity line ($y = x$, slope $1$) for $x \ge 0$ (piecewise-linear, non-saturating for $x > 0$).

**3) Advantages & Drawback**
- **Efficient gradient propagation**: constant derivative $f'(x) = 1$ for $x > 0$ avoids saturation on the positive side and strongly mitigates the **vanishing gradient** problem.
- **Computational efficiency**: only requires a threshold/comparison (no expensive exponentials as in sigmoid/$\tanh$).
- **Sparse activations**: units with $x < 0$ output exact $0$, naturally inducing sparse, efficient representations.
- **Drawback — Dying ReLU**: if a unit's weights are pushed so that $net < 0$ for all training inputs (e.g., due to a large learning rate), its gradient is permanently $0$ and the neuron stops learning forever (mitigated by Leaky ReLU / ELU).

### Checklist di autovalutazione
- [ ] Equazione esatta $f(x) = \max(0, x)$ e derivata a tratti ($0$ per $x<0$, $1$ per $x>0$).
- [ ] Grafico corretto (0 sul semiasse negativo, bisettrice sul semiasse positivo).
- [ ] Vantaggi chiave per punti (mitigazione vanishing gradient, efficienza computazionale, sparsità) + svantaggio (dying ReLU).

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 13 – Recurrent Neural Networks | **Tipologia**: Equations + Unfolding Diagram

> Please, 1) Write the **state-transition** and **output equations** of a **Simple RNN (Elman)** as a dynamical system 2) **Draw** the **unfolding in time** scheme used by Backpropagation Through Time (BPTT) and briefly explain why long-term dependencies are difficult to learn

### Risposta modello concisa
**1) Simple RNN (Elman) Equations**
Using the course state-space notation (input sequence $\mathbf{l}(t)$, hidden state $\mathbf{x}(t)$, output $\mathbf{y}(t)$, initial state $\mathbf{x}(0) = \mathbf{0}$):
$$\begin{cases} \mathbf{x}(t) = \tau\big(\mathbf{x}(t-1), \mathbf{l}(t)\big) \\ \mathbf{y}(t) = g\big(\mathbf{x}(t)\big) \end{cases}$$
Specifically, for recurrent hidden unit $i$:
$$x_i(t) = f\!\left(\sum_{j=1}^{m} w_{ij}\, l_j(t) + \sum_{k} \hat{w}_{ik}\, x_k(t-1) + \theta_i\right)$$
*(In matrix form: $\mathbf{x}(t) = f(\mathbf{W}\mathbf{l}(t) + \hat{\mathbf{W}}\mathbf{x}(t-1) + \boldsymbol{\theta})$, $\mathbf{y}(t) = f_{out}(\mathbf{W}_{out}\mathbf{x}(t))$).*

**2) Unfolding in Time (BPTT) & Long-Term Dependencies**
- **Unfolding drawing**: unroll the cyclic network across time steps $t = 1, 2, \dots, T$ into a **deep feedforward network** of depth $T$, where every step receives $\mathbf{l}(t)$, passes state $\mathbf{x}(t)$ to step $t+1$, and **shares the exact same weights** $(\mathbf{W}, \hat{\mathbf{W}}, \mathbf{W}_{out})$ at every time step.
- **Long-term dependencies issue**: backpropagating gradients across $T$ time steps repeatedly multiplies by the same recurrent weight matrix $\hat{\mathbf{W}}$ and activation derivatives $f'$. Over long sequences, gradients **vanish or explode exponentially** with $T$, preventing Simple RNNs from capturing distant temporal dependencies *(motivating gated architectures like LSTM/GRU or Attention)*.

### Checklist di autovalutazione
- [ ] Equazioni di transizione di stato e di uscita della Simple RNN (con dipendenza da $\mathbf{x}(t-1)$ e input $\mathbf{l}(t)$, più stato iniziale $\mathbf{x}(0)$).
- [ ] Disegno chiaro dell'unfolding nel tempo con pesi condivisi tra gli istanti $t=1,\dots,T$.
- [ ] Spiegazione della difficoltà sulle dipendenze a lungo termine: moltiplicazione ripetuta di $\hat{\mathbf{W}}$ e $f'$ $\Rightarrow$ vanishing/exploding gradient nel tempo.

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 8 – Ensemble Learning | **Tipologia**: Bullet-Point Comparison

> Please, **list by bullet points (·)** the main mechanisms and properties of **Bagging** versus **Boosting (e.g., AdaBoost)**, clearly contrasting their effects on **variance**, **bias**, and **noisy data**

### Risposta modello concisa
**Bagging (Bootstrap Aggregating):**
- **Mechanism**: trains $K$ models **independently in parallel** on different **bootstrap samples** (sampling with replacement from $TR$) and combines predictions by uniform averaging (regression) or majority voting (classification).
- **Bias–Variance effect**: primarily **reduces variance** (averages out fluctuations of unstable, high-variance / low-bias base learners such as deep decision trees), while leaving bias roughly unchanged.
- **Noisy data**: **robust** to label noise and outliers (averaging dampens noise).

**Boosting (e.g., AdaBoost):**
- **Mechanism**: trains models **sequentially**; each new weak learner focuses more heavily on the training examples **misclassified by previous learners** (by increasing their sample weights), and final predictions are combined via a **weighted vote** based on each learner's accuracy.
- **Bias–Variance effect**: primarily **reduces bias** (converts weak, high-bias learners into a strong composite learner), and can also reduce variance.
- **Noisy data**: **sensitive to label noise / outliers** — because misclassified noisy points receive exponentially growing weights, boosting may over-focus on noise and degrade generalization.

### Checklist di autovalutazione
- [ ] Formato per punti pulito e contrastivo.
- [ ] Meccanismo esatto: Bagging = parallelo su campioni bootstrap + voto/media uniforme; Boosting = sequenziale con ripesatura degli errori + voto pesato.
- [ ] Effetti esatti: Bagging riduce principalmente la **varianza** ed è robusto al rumore; Boosting riduce principalmente il **bias** (da weak a strong learner) ma soffre i dati rumorosi.

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 12 – Unsupervised Learning (K-Means vs SOM) | **Tipologia**: True/False + Motivation

> A **Self-Organizing Map (SOM)** is equivalent to **on-line K-Means** extended with a soft-max update based on distances in the **input data space**: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation:**
- Standard on-line K-Means uses pure **winner-take-all (WTA)** (updates only the single winning prototype $i^*$), and its **soft-max** extension updates nearby prototypes weighted by their distance to $\mathbf{x}$ **in the input data space**. Neither induces any spatial organization among prototype indices.
- In a **SOM**, the cooperative neighborhood function $h_{i, i^*}(t)$ is defined over **topological distances on the low-dimensional output map lattice** ($\|\mathbf{r}_i - \mathbf{r}_{i^*}\|$), **NOT** in the input space!
- **Crucial consequence**: because cooperation occurs between neighbors **on the grid**, the SOM enforces **topological ordering** (nearby inputs map to physically adjacent units on the 2D lattice), enabling dimensionality reduction and visualization (e.g., U-Matrix), which K-Means / input-space soft-max cannot achieve.

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Distinzione cruciale del corso: la funzione di vicinato della SOM misura la distanza **sulla griglia/mappa (output lattice)**, non nello spazio dei dati di input.
- [ ] Conseguenza: nella SOM emerge l'ordine topologico (e visualizzazione/U-Matrix), assente in K-Means e nel suo soft-max.

---
