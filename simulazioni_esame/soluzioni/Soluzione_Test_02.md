# Soluzioni e Griglia di Autovalutazione — Simulation #02

> **Compito associato**: [`TEST_ML_02.pdf`](../compiti/TEST_ML_02.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_02.pdf`](Soluzione_Test_02.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: Tanh Unit & Delta Rule, Expected vs Empirical Risk (ERM), SVM Hard-Margin Dual, Unbiased Learner

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 3 – Neural Networks (Part 1) | **Tipologia**: Equation + Plot + Derivation

> Please, 1) Write the **equation** of the **hyperbolic tangent** (tanh) activation function and its **derivative** 2) Draw the **plot** 3) Write (develop) the **equation of the learning rule** (LMS / delta rule) for 1 neural unit with this activation function

### Risposta modello concisa
**1) Equation and derivative of $\tanh$**
$$o = f(net) = \tanh(net) = \frac{e^{net} - e^{-net}}{e^{net} + e^{-net}}, \qquad net = \mathbf{w}^T\mathbf{x} = \sum_j w_j x_j$$
Its derivative with respect to $net$ is:
$$f'(net) = 1 - \tanh^2(net) = 1 - o^2$$

**2) Plot**
- Smooth S-shaped (sigmoidal), odd function ($f(-net) = -f(net)$) passing through the origin $(0, 0)$ with maximum slope $f'(0) = 1$.
- Horizontal asymptotes at $o \to +1$ as $net \to +\infty$ and $o \to -1$ as $net \to -\infty$ (zero-centered range $(-1, +1)$).

**3) Learning rule for 1 neural unit (Delta rule / Gradient Descent on $E_p = \frac{1}{2}(d_p - o_p)^2$)**
$$\frac{\partial E_p}{\partial w_j} = -(d_p - o_p)\,\frac{\partial o_p}{\partial net_p}\,\frac{\partial net_p}{\partial w_j} = -(d_p - o_p)\,(1 - o_p^2)\,x_{p,j}$$
Weight update (on-line for pattern $p$, or summed over $p=1,\dots,l$ for batch):
$$\Delta w_j = -\eta \frac{\partial E_p}{\partial w_j} = \eta\,(d_p - o_p)\,(1 - o_p^2)\,x_{p,j}$$
$$\mathbf{w}_{new} = \mathbf{w} + \eta\,(d_p - o_p)\,(1 - o_p^2)\,\mathbf{x}_p$$
*(For batch mode: $\mathbf{w}_{new} = \mathbf{w} + \eta \sum_{p=1}^{l} (d_p - o_p)(1 - o_p^2)\mathbf{x}_p$).*

### Checklist di autovalutazione
- [ ] Equazione esatta di $\tanh(net)$ e derivata $f'(net) = 1 - o^2$.
- [ ] Grafico corretto con asintoti a $-1$ e $+1$, passaggio per $(0,0)$ e simmetria dispari.
- [ ] Sviluppo completo della regola di aggiornamento tramite regola della catena con il fattore $(1 - o^2)$.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 6 – SLT & VC-Dimension | **Tipologia**: Equations + Conceptual Meaning

> Please, 1) Write the **equations** of **Expected Risk** $R(h)$ and **Empirical Risk** $R_{emp}(h)$ in **mathematical form** 2) Explain why minimizing $R_{emp}$ alone (ERM principle) is **not sufficient** to guarantee good generalization

### Risposta modello concisa
**1) Expected Risk & Empirical Risk**
Let $z = (\mathbf{x}, d)$ be drawn i.i.d. from an unknown joint probability distribution $P(\mathbf{x}, d)$ and $L(d, h(\mathbf{x}))$ be a loss function.
- **Expected Risk (True Risk)**:
$$R(h) = \mathbb{E}[L(d, h(\mathbf{x}))] = \int L\big(d, h(\mathbf{x})\big)\, dP(\mathbf{x}, d)$$
- **Empirical Risk** on a finite training set $D_l = \{(\mathbf{x}_p, d_p)\}_{p=1}^{l}$:
$$R_{emp}(h) = \frac{1}{l}\sum_{p=1}^{l} L\big(d_p, h(\mathbf{x}_p)\big)$$

**2) Why ERM alone is not sufficient**
- $P(\mathbf{x}, d)$ is unknown, so we can only observe $R_{emp}(h)$ on a finite sample of size $l$.
- If the hypothesis space $H$ has **high capacity (high VC-dimension)** relative to $l$, ERM can easily select a hypothesis that achieves $R_{emp}(h) \approx 0$ by **memorizing the training examples and their noise (overfitting)**, while having a very large true risk $R(h)$.
- By SLT, uniform convergence requires controlling **both** $R_{emp}(h)$ and the **capacity / confidence term** $\varepsilon(VC, l, \delta)$ (leading to Structural Risk Minimization).

### Checklist di autovalutazione
- [ ] Integrale/valore atteso esatto per $R(h)$ con distribuzione ignota $P(\mathbf{x}, d)$.
- [ ] Media campionaria esatta su $l$ (o $N$) esempi per $R_{emp}(h)$.
- [ ] Spiegazione chiara del problema dell'ERM: con spazio $H$ troppo ricco rispetto a $l$, $R_{emp} \to 0$ porta a overfitting senza controllare $R(h)$.

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 7 – SVM | **Tipologia**: Mathematical Formulation + Meaning

> Please, 1) Write the **SVM hard-margin dual problem** in **mathematical form** (**by equations**) 2) Define **Support Vectors** in terms of the Lagrange multipliers $\alpha_i$ and write the resulting **decision function**

### Risposta modello concisa
**1) SVM Hard-Margin Dual Problem**
Find Lagrange multipliers $\boldsymbol{\alpha} = (\alpha_1, \dots, \alpha_N)$ that **maximize**:
$$Q(\boldsymbol{\alpha}) = \sum_{i=1}^{N} \alpha_i - \frac{1}{2}\sum_{i=1}^{N}\sum_{j=1}^{N} \alpha_i \alpha_j d_i d_j\, \mathbf{x}_i^T \mathbf{x}_j$$
subject to the constraints:
$$\sum_{i=1}^{N} \alpha_i d_i = 0, \qquad \alpha_i \ge 0 \quad \forall i = 1,\dots,N$$

**2) Support Vectors & Decision Function**
- From KKT complementary slackness, $\alpha_i \big[d_i(\mathbf{w}^T\mathbf{x}_i + b) - 1\big] = 0$.
- **Support Vectors (SVs)** are the training patterns with **$\alpha_i > 0$**; they lie exactly on the margin hyperplanes $d_i(\mathbf{w}^T\mathbf{x}_i + b) = 1$ and solely determine the solution ($\mathbf{w}_o = \sum_{i \in SV} \alpha_{o,i} d_i \mathbf{x}_i$). All other patterns have $\alpha_i = 0$.
- **Decision function**:
$$h(\mathbf{x}) = \operatorname{sign}\!\left(\sum_{i=1}^{N} \alpha_{o,i}\, d_i\, \mathbf{x}_i^T \mathbf{x} + b_o\right)$$
where $b_o = d_s - \sum_{i=1}^{N} \alpha_{o,i} d_i \mathbf{x}_i^T \mathbf{x}_s$ computed using any support vector $\mathbf{x}_s$ (e.g., $b_o = 1 - \mathbf{w}_o^T\mathbf{x}^{(s)}$ for $d_s = +1$).

### Checklist di autovalutazione
- [ ] Funzione obiettivo duale esatta da massimizzare con segno corretto e prodotti scalari $\mathbf{x}_i^T\mathbf{x}_j$.
- [ ] Entrambi i vincoli presenti: $\sum_i \alpha_i d_i = 0$ e $\alpha_i \ge 0$.
- [ ] Definizione di Support Vector ($\alpha_i > 0$, punti sul margine) e funzione di decisione espressa tramite $\alpha_{o,i}$ e $b_o$.

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 1 – Foundations & Inductive Bias | **Tipologia**: True/False + Motivation

> An **unbiased learner** (whose hypothesis space $H$ contains all possible functions over the input domain) is the best learner because it makes no prior assumptions: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation (Futility of bias-free learning):**
- Learning from finite data is an **ill-posed problem**: infinitely many (or $2^{2^n - l}$ for Boolean functions on $n$ variables) hypotheses are equally consistent with the $l$ observed training examples.
- An **unbiased learner** can only memorize the training set: for any unseen instance $\mathbf{x} \notin TR$, exactly half of the consistent hypotheses in $H$ predict $+1$ and half predict $-1$ (or all output values remain equally consistent). Therefore, **it cannot generalize beyond the observed training examples**.
- Generalization strictly requires an **inductive bias** — either a **language (restriction) bias** (restricting $H$, e.g., linear models, conjunctive rules) or a **search (preference) bias** (preferring simpler/smoother hypotheses via regularization or search order).

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Spiegazione chiara: su un nuovo esempio $\mathbf{x} \notin TR$ le ipotesi consistenti votano equamente per ogni output, quindi un unbiased learner può solo memorizzare il training set e non generalizza.
- [ ] Riferimento al concetto di problema mal posto e alla necessità del bias induttivo (language/restriction bias e/o search/preference bias).

---
