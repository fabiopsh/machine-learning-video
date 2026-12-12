# Soluzioni e Griglia di Autovalutazione — Simulation #09

> **Compito associato**: [`TEST_ML_09.pdf`](../compiti/TEST_ML_09.pdf)  
> **Soluzione in formato PDF**: [`Soluzione_Test_09.pdf`](Soluzione_Test_09.pdf)  
> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  
> **Argomenti coperti**: MLP Equation & Universal Approximation, Randomized NNs (RVFL/ELM), VC Bound & SRM, Distributed vs Local Representations

### Regola di autovalutazione (come da indicazioni del docente)
- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.
- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.
- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.

---

## Domanda 1 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 3 – Neural Networks (MLP) | **Tipologia**: Equation + Theorem + Limitations

> Please, 1) Write the complete **mathematical equation** of a **Multi-Layer Perceptron (MLP)** with 1 hidden layer (1 output unit, $H$ hidden units, $n$ inputs) 2) State the **Universal Approximation Theorem** and briefly explain its **practical limitations**

### Risposta modello concisa
**1) 1-Hidden-Layer MLP Equation**
Given input $\mathbf{x} = (x_1, \dots, x_n)^T$, hidden activation $f_h$ (non-linear, e.g., sigmoid/$\tanh$), and output activation $f_o$ (e.g., linear for regression or sigmoid for classification):
$$o(\mathbf{x}) = f_o\!\left(w_{o,0} + \sum_{j=1}^{H} w_{o,j}\, f_h\!\left(w_{j,0} + \sum_{i=1}^{n} w_{j,i}\, x_i\right)\right)$$
*(Or in compact vector form with augmented inputs/hidden outputs: $o(\mathbf{x}) = f_o\big(\mathbf{w}_{out}^T f_h(\mathbf{W}_{hid}\mathbf{x})\big)$).*

**2) Universal Approximation Theorem (Cybenko / Hornik) & Practical Limitations**
- **Statement**: an MLP with **a single hidden layer** containing a finite number of units with a bounded, non-constant, continuous (e.g., sigmoidal) activation function (and linear output) can **approximate any continuous function on a compact subset of $\mathbb{R}^n$ to any desired accuracy $\varepsilon > 0$**.
- **Practical limitations**:
  - It is purely an **existence theorem**: it does **not** specify how many hidden units $H$ are needed (for complex/compositional functions, $H$ may grow **exponentially** with input dimension).
  - It gives **no guarantee** that gradient-based training (backpropagation) will find the optimal weights from finite noisy data, nor that the learned network will **generalize** well.

### Checklist di autovalutazione
- [ ] Equazione completa e corretta di un MLP a 1 strato nascosto (somme annidate, bias, attivazioni $f_h$ e $f_o$).
- [ ] Enunciato preciso del Teorema di Approssimazione Universale (funzioni continue su compatti, 1 strato nascosto non lineare, precisione arbitraria).
- [ ] Limiti pratici: teorema di sola esistenza, numero di unità potenzialmente esponenziale, nessuna garanzia su apprendibilità da dati finiti o generalizzazione.

---

## Domanda 2 · Parte 1 — Base (Soglia sufficienza)
**Modulo**: Mod. 11 – Randomized Neural Networks | **Tipologia**: Equations + Bullet-Point Pros/Cons

> Please, 1) Write the **equations** (hidden representation + closed-form Ridge readout) of a **Feedforward Randomized Neural Network** (e.g., RVFL / ELM) 2) **List by bullet points (·)** its main **advantages** and **disadvantages** compared to a standard MLP trained with backpropagation

### Risposta modello concisa
**1) Equations of a Feedforward Randomized NN**
- **Forward pass**: hidden weights $\mathbf{W}$ are drawn **randomly and kept fixed (untrained)**; only the linear readout weights $\mathbf{W}^{out}$ are trained:
$$\mathbf{h}(\mathbf{x}) = f(\mathbf{W}\mathbf{x}), \qquad \mathbf{o}(\mathbf{x}) = \mathbf{W}^{out}\,\mathbf{h}(\mathbf{x}) = \mathbf{W}^{out}\,f(\mathbf{W}\mathbf{x})$$
- **Closed-form training of the readout** (letting $\mathbf{H}$ be the matrix with one row $\mathbf{h}(\mathbf{x}_p)^T$ per example and $\mathbf{d}$ the target vector):
$$\mathbf{W}^{out} = \mathbf{H}^+\mathbf{d} \qquad \text{or with } L_2\text{ (Ridge) regularization:} \qquad \mathbf{W}^{out} = (\mathbf{H}^T\mathbf{H} + \lambda\mathbf{I})^{-1}\mathbf{H}^T\mathbf{d}$$

**2) Pros and Cons vs Standard Backprop MLP**
- **Advantages**:
  - Extremely **fast training** (one-shot closed-form linear solve; no iterative backpropagation).
  - **Convex optimization** for the readout: unique global optimum, no local minima or vanishing gradients.
  - Still retains universal approximation properties (random non-linear basis expansion).
- **Disadvantages**:
  - Typically requires **many more hidden units** (higher memory/inference cost) than a trained MLP to reach comparable accuracy.
  - **No adaptive representation learning** in the hidden layer (features are not tailored to the task, which hurts on complex/structured high-dimensional domains like raw images).
  - Performance depends on random initialization scaling and hyperparameter $\lambda$.

### Checklist di autovalutazione
- [ ] Equazione di uscita con strato nascosto casuale fisso $f(\mathbf{W}\mathbf{x})$ e readout lineare $\mathbf{W}^{out}$.
- [ ] Soluzione chiusa corretta (pseudoinversa o Ridge $(\mathbf{H}^T\mathbf{H} + \lambda\mathbf{I})^{-1}\mathbf{H}^T\mathbf{d}$).
- [ ] Elenco per punti bilanciato con pro (velocità, convessità, no backprop/vanishing) e contro (più unità nascoste, nessun representation learning adattivo).

---

## Domanda 3 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 6 – SLT & Structural Risk Minimization | **Tipologia**: Equation + Plot + Strategies

> Please, 1) Write the **Vapnik–Chervonenkis generalization bound** $R[h] \le R_{emp}[h] + \varepsilon(VC, N, \delta)$ 2) **Draw the plot** illustrating **Structural Risk Minimization (SRM)** ($R_{emp}$, confidence term $\varepsilon$, and guaranteed risk bound vs $VC$) and state the **two practical ways** to implement SRM

### Risposta modello concisa
**1) Vapnik–Chervonenkis Generalization Bound**
With probability at least $1 - \delta$ (for $N$ training examples and VC-dimension $h = VC$):
$$R[h] \le R_{emp}[h] + \varepsilon(VC, N, \delta), \qquad \varepsilon(VC, N, \delta) = \sqrt{\frac{VC\!\left(\ln\frac{2N}{VC} + 1\right) - \ln\frac{\delta}{4}}{N}}$$

**2) SRM Plot & Two Practical Approaches**
- **Nested structure**: $H_1 \subseteq H_2 \subseteq \dots \subseteq H_n$ with $VC(H_1) \le VC(H_2) \le \dots \le VC(H_n)$.
- **Plot vs $VC$ (capacity)**:
  - **$R_{emp}$**: monotonically **decreasing** as $VC$ grows.
  - **Confidence term $\varepsilon$** (VC-confidence): monotonically **increasing** with $VC$ (for fixed $N$).
  - **Guaranteed Risk Bound ($R_{emp} + \varepsilon$)**: **U-shaped** curve; SRM selects the class $H_{k^*}$ minimizing this upper bound.
- **Two practical ways to implement SRM**:
  1. **Fix the capacity** (hypothesis class / architecture) and **minimize $R_{emp}$** (e.g., MLP / neural networks with validation over architectures, or regularization).
  2. **Fix $R_{emp}$** (e.g., require $R_{emp} = 0$ on separable data) and **minimize capacity ($VC$-dimension)** $\Rightarrow$ this is the exact principle behind **hard-margin SVMs** (maximizing the margin minimizes $VC$!).

### Checklist di autovalutazione
- [ ] Bound di Vapnik esatto con $R_{emp}$ e termine di confidenza $\varepsilon(VC, N, \delta)$ (dipendenza corretta da $VC/N$ e $\delta$).
- [ ] Grafico SRM corretto: $R_{emp}$ decrescente, $\varepsilon$ crescente, bound a U con minimo ottimo.
- [ ] Due strategie pratiche di SRM: (1) fissa capacità e minimizza $R_{emp}$ (es. NN), (2) fissa $R_{emp}$ e minimizza capacità (es. SVM).

---

## Domanda 4 · Parte 2 — Approfondimento (Voto alto)
**Modulo**: Mod. 10 – Deep Learning (Representations) | **Tipologia**: True/False + Motivation

> **Local models** (such as K-NN or RBF kernels) can represent complex high-dimensional functions with the same sample and unit efficiency as models using **distributed representations**: **true or false**? Make comments (**motivate your answer**)

### Risposta modello concisa
**FALSE.**

**Motivation:**
- **Local representations** (e.g., K-NN, clustering, Gaussian RBF kernels) partition the input space into separate local regions, requiring **at least one template/prototype/example per region** ($O(k)$ units $\to O(k)$ regions). In high dimensions, the number of regions needed grows **exponentially** with dimension (**curse of dimensionality**).
- **Distributed representations** (e.g., hidden layers of Deep NNs / MLPs) represent concepts through **combinations of shared attributes/features** simultaneously active across $k$ units. Each unit splits the space (e.g., a hyperplane), so $k$ units can distinguish **exponentially many regions/concepts** (up to $O(2^k)$ combinations!).
- Consequently, distributed representations enable **combinatorial generalization** to unseen combinations of known attributes (e.g., "red" + "square" without needing separate examples for every combination) with exponentially fewer parameters and samples.

### Checklist di autovalutazione
- [ ] Risposta esplicita: **FALSE**.
- [ ] Confronto quantitativo/concettuale: rappresentazioni locali ($O(k)$ regioni, soffrono la curse of dimensionality) vs distribuite ($O(2^k)$ combinazioni di attributi condivisi).
- [ ] Concetto chiave di generalizzazione combinatoria su combinazioni non viste di feature.

---
