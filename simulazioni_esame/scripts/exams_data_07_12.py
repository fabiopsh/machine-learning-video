# -*- coding: utf-8 -*-
"""Simulations 07 to 12: Questions (demo-faithful HTML) and concise model solutions (Markdown + LaTeX)."""

EXAMS_07_12 = [
    {
        "id": 7,
        "code": "07",
        "title": "TEST ML 2026 – Simulation #07",
        "topics_summary": "K-NN & Voronoi, Perceptron vs LMS, Echo State Networks (ESP), Effect of λ and K on Bias-Variance",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 2 – K-Nearest Neighbors",
                "archetype": "Equations + Drawing + Conceptual",
                "prompt_html": (
                    "Please, 1) Write the <b>K-Nearest Neighbors (K-NN)</b> prediction rule for "
                    "<b>classification</b> and <b>regression</b> (including the distance-weighted version) "
                    "2) <b>Draw</b> a 1-NN <b>Voronoi tessellation</b> example and explain the effect of "
                    "<i>K</i> and the <b>curse of dimensionality</b>"
                ),
                "prompt_md": (
                    "Please, 1) Write the **K-Nearest Neighbors (K-NN)** prediction rule for "
                    "**classification** and **regression** (including the distance-weighted version) "
                    "2) **Draw** a 1-NN **Voronoi tessellation** example and explain the effect of "
                    "$K$ and the **curse of dimensionality**"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Regole esatte per classificazione (voto di maggioranza), regressione (media) e versione pesata con la distanza $w_i = 1/d^2$.",
                    "Disegno coerente della tassellazione di Voronoi per 1-NN (celle poligonali con assi dei segmenti).",
                    "Effetto di $K$ (piccolo $\\to$ overfitting/alta varianza; grande $\\to$ smoothing/alto bias) e curse of dimensionality."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 3 – Neural Networks (Perceptron vs LMS)",
                "archetype": "Equations + Theorem + Comparison",
                "prompt_html": (
                    "Please, 1) Write the <b>Perceptron learning rule</b> and state the "
                    "<b>Perceptron Convergence Theorem</b> "
                    "2) Compare the <b>Perceptron</b> algorithm with the <b>LMS (Delta Rule)</b> "
                    "(loss/gradient, convergence on non-linearly separable data)"
                ),
                "prompt_md": (
                    "Please, 1) Write the **Perceptron learning rule** and state the "
                    "**Perceptron Convergence Theorem** "
                    "2) Compare the **Perceptron** algorithm with the **LMS (Delta Rule)** "
                    "(loss/gradient, convergence on non-linearly separable data)"
                ),
                "solution_md": r"""
**1) Perceptron Learning Rule & Convergence Theorem**
For an LTU with output $o = \operatorname{sign}(\mathbf{w}^T\mathbf{x}) \in \{-1, +1\}$ and target $d \in \{-1, +1\}$:
$$\mathbf{w}_{new} = \mathbf{w} + \frac{1}{2}\eta\,(d - o)\,\mathbf{x} \quad \big(\text{or } \mathbf{w}_{new} = \mathbf{w} + \eta\,d\,\mathbf{x} \text{ only when } o \neq d\big)$$
- **Perceptron Convergence Theorem**: if the training data are **linearly separable**, the Perceptron learning algorithm converges to a separating hyperplane (zero training error) in a **finite number of steps**, regardless of the initial weight vector $\mathbf{w}(0)$ (for $\eta > 0$).

**2) Comparison: Perceptron vs LMS (Delta Rule)**
- **Output used in error**: Perceptron uses the **thresholded** discrete output $o = \operatorname{sign}(\mathbf{w}^T\mathbf{x})$ (error-driven: updates only on misclassified examples); LMS uses the **linear continuous** net output $net = \mathbf{w}^T\mathbf{x}$ (true gradient descent on the smooth squared error $E(\mathbf{w}) = \sum_p (d_p - \mathbf{w}^T\mathbf{x}_p)^2$).
- **Linearly separable data**: Perceptron is guaranteed to find a separating hyperplane in finite steps; LMS minimizes squared error (which may not always give zero classification error if outliers dominate, though it finds a unique minimum of $E$).
- **Non-linearly separable data**: Perceptron **never converges** (cycles/oscillates indefinitely); LMS **always converges** (for suitable $\eta$) to the best least-squares approximation.
""",
                "rubric": [
                    "Regola del Perceptron corretta (aggiornamento solo su errore con $o = \\text{sign}(\\mathbf{w}^T\\mathbf{x})$).",
                    "Enunciato esatto del Teorema di Convergenza (separabilità lineare $\\Rightarrow$ convergenza in passi finiti).",
                    "Confronto netto con LMS: output sogliato vs lineare (discesa del gradiente su MSE) e comportamento su dati non linearmente separabili (oscillazione vs convergenza al minimo LMS)."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 13 – RNN & Echo State Networks",
                "archetype": "Architecture + Equations + Property",
                "prompt_html": (
                    "Please, 1) <b>Draw</b> the architecture and write the state/output <b>equations</b> "
                    "of an <b>Echo State Network (ESN)</b> "
                    "2) Define the <b>Echo State Property (ESP)</b>, its mathematical condition, and "
                    "the main computational advantage of ESNs"
                ),
                "prompt_md": (
                    "Please, 1) **Draw** the architecture and write the state/output **equations** "
                    "of an **Echo State Network (ESN)** "
                    "2) Define the **Echo State Property (ESP)**, its mathematical condition, and "
                    "the main computational advantage of ESNs"
                ),
                "solution_md": r"""
**1) ESN Architecture & Equations (Reservoir Computing)**
- **Architecture drawing**: Input $\mathbf{u}(t)$ $\xrightarrow{\mathbf{W}_{in}\text{ (fixed random)}}$ large sparsely-connected recurrent **Reservoir** $\mathbf{x}(t)$ with recurrent weights $\hat{\mathbf{W}}$ *(fixed random, untrained)* $\xrightarrow{\mathbf{W}_{out}\text{ (trained)}}$ linear **Readout** $\mathbf{y}(t)$.
- **Equations**:
$$\mathbf{x}(t) = f\big(\mathbf{W}_{in}\mathbf{u}(t) + \hat{\mathbf{W}}\mathbf{x}(t-1)\big), \qquad \mathbf{y}(t) = \mathbf{W}_{out}\,\mathbf{x}(t)$$
where $\mathbf{W}_{in}$ and $\hat{\mathbf{W}}$ are initialized randomly and left **untrained**; only $\mathbf{W}_{out}$ is trained via efficient linear methods (e.g., Ridge Regression: $\mathbf{W}_{out} = \mathbf{Y}_{target}\mathbf{X}^T(\mathbf{X}\mathbf{X}^T + \lambda\mathbf{I})^{-1}$ or pseudoinverse).

**2) Echo State Property (ESP) & Advantage**
- **ESP Definition**: the recurrent state $\mathbf{x}(t)$ asymptotically depends **only on the input history** (as a fading "echo") and **not on the initial state** $\mathbf{x}(0)$ — i.e., the reservoir is a stable/contractive dynamical system.
- **Mathematical condition**: contractivity of the state-transition map; in practice ensured by scaling the **spectral radius** of the reservoir matrix $\rho(\hat{\mathbf{W}}) < 1$ (necessary condition for $\tanh$ with zero input; $\|\hat{\mathbf{W}}\|_2 < 1$ is sufficient).
- **Main advantage**: **extremely fast, convex training** (closed-form linear readout), completely avoiding BPTT, local minima, and vanishing gradients in the recurrent weights.
""",
                "rubric": [
                    "Schema corretto con distinzione chiara tra pesi fissi/casuali ($\\mathbf{W}_{in}, \\hat{\\mathbf{W}}$) e readout lineare addestrato ($\\mathbf{W}_{out}$).",
                    "Equazioni di stato e di uscita dell'ESN.",
                    "Definizione di Echo State Property (dipendenza asintotica solo dalla storia degli input / stabilità), condizione sul raggio spettrale $\\rho(\\hat{\\mathbf{W}}) < 1$ (contrattività) e vantaggio computazionale (no BPTT)."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 8 – Bias-Variance Trade-off",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "Increasing the regularization hyperparameter &lambda; in Ridge Regression (or increasing "
                    "<i>K</i> in K-Nearest Neighbors) <b>decreases bias and increases variance</b>: "
                    "<u>true or false</u>? Make comments (<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "Increasing the regularization hyperparameter $\\lambda$ in Ridge Regression (or increasing "
                    "$K$ in K-Nearest Neighbors) **decreases bias and increases variance**: "
                    "**true or false**? Make comments (**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.** *(The exact opposite occurs: both **increase bias** and **decrease variance**.)*

**Motivation:**
- **Increasing $\lambda$ in Ridge Regression**: penalizes $\|\mathbf{w}\|^2$ more strongly, shrinking weights toward $\mathbf{0}$ and reducing model flexibility.
  - Because the model is more constrained, it varies much less across different training sets $\Rightarrow$ **Variance decreases**.
  - Because it is pulled away from the unbiased least-squares fit toward a smoother/flatter function $\Rightarrow$ **Bias increases** (for $\lambda \to \infty$, $\mathbf{w} \to \mathbf{0}$, zero variance and maximal bias).
- **Increasing $K$ in K-NN**: averages over a larger neighborhood of points.
  - Averaging more neighbors reduces sensitivity to individual noisy points $\Rightarrow$ **Variance decreases** ($\propto 1/K$ for local noise).
  - Using a wider neighborhood blurs local variations of $f(\mathbf{x})$ $\Rightarrow$ **Bias increases** (for $K = l$, constant prediction).
""",
                "rubric": [
                    "Risposta esplicita: **FALSE** (l'effetto è l'opposto: aumentano il bias e riducono la varianza).",
                    "Motivazione chiara per Ridge ($\\lambda$ grande $\\Rightarrow$ shrinkage verso 0, modello rigido, meno sensibile al training set).",
                    "Motivazione chiara per K-NN ($K$ grande $\\Rightarrow$ media su vicinati più ampi, confine più liscio, meno varianza ma maggiore bias)."
                ]
            }
        ]
    },
    {
        "id": 8,
        "code": "08",
        "title": "TEST ML 2026 – Simulation #08",
        "topics_summary": "Confusion Matrix & ROC Curve, Early Stopping & Weight Decay, Kernel Trick & Mercer, MLP on Graphs",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 1 – Classification Metrics",
                "archetype": "Table + Formulas + Plot",
                "prompt_html": (
                    "Please, 1) Draw the <b>Confusion Matrix</b> for binary classification and write the "
                    "formulas for <b>Accuracy</b>, <b>Precision</b>, and <b>Recall (TPR)</b> "
                    "2) <b>Draw a ROC curve</b> (labeling axes, random classifier, and ideal point) and "
                    "explain why Accuracy alone can be misleading"
                ),
                "prompt_md": (
                    "Please, 1) Draw the **Confusion Matrix** for binary classification and write the "
                    "formulas for **Accuracy**, **Precision**, and **Recall (TPR)** "
                    "2) **Draw a ROC curve** (labeling axes, random classifier, and ideal point) and "
                    "explain why Accuracy alone can be misleading"
                ),
                "solution_md": r"""
**1) Confusion Matrix & Metrics**

| | Predicted Positive | Predicted Negative |
|---|---|---|
| **Actual Positive** | $TP$ | $FN$ |
| **Actual Negative** | $FP$ | $TN$ |

$$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}, \qquad \text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall (TPR)} = \frac{TP}{TP + FN}$$
*(Also $\text{FPR} = \frac{FP}{FP + TN} = 1 - \text{Specificity}$).*

**2) ROC Curve & Pitfall of Accuracy**
- **ROC plot**: plots **TPR (Sensitivity / Recall)** on the y-axis vs **FPR ($1 - \text{Specificity}$)** on the x-axis as the decision threshold varies, in $[0, 1] \times [0, 1]$.
  - **Diagonal line** ($TPR = FPR$): random guessing classifier ($AUC = 0.5$).
  - **Top-left corner $(0, 1)$**: ideal perfect classifier ($TPR = 1, FPR = 0$, $AUC = 1$).
  - Better classifiers produce curves bowed closer to $(0, 1)$ (larger Area Under the Curve, **AUC**).
- **Why Accuracy can be misleading**: on **imbalanced datasets** (e.g., 99% negative, 1% positive), a trivial classifier that always predicts Negative achieves **99% accuracy** while failing completely on the minority class ($Recall = 0$). Also, Accuracy ignores asymmetric misclassification costs ($FP$ vs $FN$).
""",
                "rubric": [
                    "Matrice di confusione corretta (TP, FP, TN, FN) e formule esatte di Accuracy, Precision e Recall.",
                    "Grafico ROC corretto: assi FPR (x) e TPR (y) in $[0,1]$, diagonale casuale, punto ideale $(0,1)$.",
                    "Spiegazione chiara del limite dell'Accuracy (classi sbilanciate e costi asimmetrici degli errori)."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 4 – Neural Networks (Regularization)",
                "archetype": "Plot + Equation + Explanation",
                "prompt_html": (
                    "Please, 1) Explain <b>Early Stopping</b> as a regularization method by <b>drawing</b> "
                    "typical <i>TR</i> and <i>VL</i> error curves across training epochs "
                    "2) Write the <b>Weight Decay</b> update equation for a neural network and explain "
                    "its relation to <i>L</i><sub>2</sub> regularization"
                ),
                "prompt_md": (
                    "Please, 1) Explain **Early Stopping** as a regularization method by **drawing** "
                    "typical $TR$ and $VL$ error curves across training epochs "
                    "2) Write the **Weight Decay** update equation for a neural network and explain "
                    "its relation to $L_2$ regularization"
                ),
                "solution_md": r"""
**1) Early Stopping (Plot & Mechanism)**
- **Plot**: horizontal axis = training epochs; vertical axis = error.
  - **Training error ($TR$)**: decreases monotonically toward a low value.
  - **Validation error ($VL$)**: initially decreases alongside $TR$, reaches a **minimum** at epoch $t^*$, and then **starts increasing** (onset of overfitting).
- **Mechanism**: stop training at (or restore the weights from) epoch $t^*$ where $VL$ error is minimal. Starting from small random weights, stopping early restricts how far weights can grow from $\mathbf{0}$, implicitly keeping the network in a smoother, lower-capacity regime (acting as implicit regularization). *Crucial*: requires a dedicated **Validation set ($VL$)**, never the Test set ($TS$).

**2) Weight Decay & Relation to $L_2$ Regularization**
Adding an $L_2$ penalty to the neural network loss:
$$\text{Loss}(\mathbf{w}) = E_{data}(\mathbf{w}) + \lambda \|\mathbf{w}\|^2 = \sum_p (d_p - o(\mathbf{x}_p))^2 + \lambda \sum_i w_i^2$$
Taking the negative gradient gives the **Weight Decay** update rule:
$$\mathbf{w}_{new} = \mathbf{w} + \eta\,\Delta\mathbf{w}_{data} - 2\lambda\,\mathbf{w} = (1 - 2\lambda)\mathbf{w} + \eta\,\Delta\mathbf{w}_{data}$$
*(where $\lambda$ here absorbs $\eta$ as in the course slides)*. At each step, weights decay proportionally to their current magnitude, driving unused/excessive weights toward zero and producing smoother decision functions.
""",
                "rubric": [
                    "Grafico TR/VL corretto vs epoche con punto di arresto ottimo al minimo dell'errore su $VL$.",
                    "Spiegazione intuitiva del perché regolarizza (limita la crescita dei pesi da valori iniziali piccoli) e uso obbligatorio di $VL$ (non $TS$).",
                    "Equazione di Weight Decay esatta ($-2\\lambda\\mathbf{w}$) derivata dalla penalità $L_2$ ($\\lambda\\|\\mathbf{w}\\|^2$)."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 7 – SVM & Kernel Methods",
                "archetype": "Equations + Concept",
                "prompt_html": (
                    "Please, 1) Explain the <b>Kernel Trick</b> in <u>mathematical form</u> and state the "
                    "condition a valid kernel must satisfy (Mercer / Gram matrix) "
                    "2) Write the <b>Polynomial</b> and <b>Gaussian RBF</b> kernel equations and the "
                    "resulting <b>kernelized SVM decision function</b>"
                ),
                "prompt_md": (
                    "Please, 1) Explain the **Kernel Trick** in **mathematical form** and state the "
                    "condition a valid kernel must satisfy (Mercer / Gram matrix) "
                    "2) Write the **Polynomial** and **Gaussian RBF** kernel equations and the "
                    "resulting **kernelized SVM decision function**"
                ),
                "solution_md": r"""
**1) The Kernel Trick & Validity Condition**
- To handle non-linearly separable data, map inputs $\mathbf{x} \in \mathbb{R}^n$ into a high-dimensional feature space via $\Phi(\mathbf{x})$.
- Because the SVM dual objective and decision function depend on data **only through inner products** $\Phi(\mathbf{x}_i)^T \Phi(\mathbf{x}_j)$, the **Kernel Trick** replaces the explicit mapping with a kernel function computed directly in input space:
$$k(\mathbf{x}_i, \mathbf{x}_j) = \Phi(\mathbf{x}_i)^T \Phi(\mathbf{x}_j)$$
avoiding the explicit computation (and storage) of high- or infinite-dimensional vectors $\Phi(\mathbf{x})$.
- **Validity (Mercer's theorem)**: $k$ corresponds to an inner product in a Hilbert space iff it is symmetric and for any finite set of inputs $\{\mathbf{x}_1, \dots, \mathbf{x}_N\}$, the **Gram (Kernel) matrix** $K_{ij} = k(\mathbf{x}_i, \mathbf{x}_j)$ is **positive semi-definite (PSD)** ($\mathbf{c}^T\mathbf{K}\mathbf{c} \ge 0$).

**2) Main Kernels & Kernelized SVM Decision Function**
- **Polynomial kernel**: $k(\mathbf{x}, \mathbf{x}') = (\mathbf{x}^T\mathbf{x}' + c)^p$ (with $c \ge 0$, degree $p \in \mathbb{N}$).
- **Gaussian RBF kernel**: $k(\mathbf{x}, \mathbf{x}') = \exp\!\left(-\frac{\|\mathbf{x} - \mathbf{x}'\|^2}{2\sigma^2}\right) = \exp\!\big(-\gamma\|\mathbf{x} - \mathbf{x}'\|^2\big)$.
- **Decision function**:
$$h(\mathbf{x}) = \operatorname{sign}\!\left(\sum_{i=1}^{N} \alpha_{o,i}\, d_i\, k(\mathbf{x}_i, \mathbf{x}) + b_o\right)$$
""",
                "rubric": [
                    "Definizione formale $k(\\mathbf{x}_i, \\mathbf{x}_j) = \\Phi(\\mathbf{x}_i)^T\\Phi(\\mathbf{x}_j)$ e motivazione (il duale usa solo prodotti scalari, evitando il calcolo esplicito di $\\Phi$).",
                    "Condizione di Mercer / matrice Gram $\\mathbf{K}$ simmetrica e semidefinita positiva.",
                    "Equazioni corrette di kernel Polinomiale, Gaussiano RBF e funzione di decisione SVM con $k(\\mathbf{x}_i, \\mathbf{x})$."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 14 – Structured Data & Graphs",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "Standard <b>Multi-Layer Perceptrons (MLPs)</b> can directly and effectively process "
                    "general <b>graphs</b> by simply concatenating all node feature vectors into a single "
                    "fixed-length input vector: <u>true or false</u>? Make comments "
                    "(<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "Standard **Multi-Layer Perceptrons (MLPs)** can directly and effectively process "
                    "general **graphs** by simply concatenating all node feature vectors into a single "
                    "fixed-length input vector: **true or false**? Make comments "
                    "(**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation:**
- **Variable size**: different graphs have different numbers of nodes $|V|$ and edges $|E|$ (and nodes have variable degrees $|\mathcal{N}(v)|$), whereas an MLP requires a **fixed-size flat vector** input.
- **No canonical node ordering (Permutation invariance / equivariance)**: graphs have no natural ordering of nodes. Concatenating node features into a vector imposes an **arbitrary ordering**: permuting the nodes of the *same* graph produces a completely different input vector, forcing an MLP to re-learn all $|V|!$ permutations independently.
- **Loss of topological structure**: simple concatenation ignores the **connectivity (adjacency / edges)** that defines relational dependencies between nodes.
- **Solution**: Deep Graph Networks (GNNs / message passing) share weights across nodes/edges and use permutation-invariant neighborhood aggregations (e.g., sum/mean), naturally handling variable topology and guaranteeing permutation equivariance/invariance.
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Almeno 3 motivi strutturali chiave: dimensione variabile dei grafi, assenza di ordinamento canonico (mancanza di invarianza alle permutazioni), perdita della topologia/connettività.",
                    "Breve riferimento alla necessità di modelli dedicati (GNN / message passing con aggregazione invariante alle permutazioni)."
                ]
            }
        ]
    },
    {
        "id": 9,
        "code": "09",
        "title": "TEST ML 2026 – Simulation #09",
        "topics_summary": "MLP Equation & Universal Approximation, Randomized NNs (RVFL/ELM), VC Bound & SRM, Distributed vs Local Representations",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 3 – Neural Networks (MLP)",
                "archetype": "Equation + Theorem + Limitations",
                "prompt_html": (
                    "Please, 1) Write the complete <b>mathematical equation</b> of a "
                    "<b>Multi-Layer Perceptron (MLP)</b> with 1 hidden layer (1 output unit, <i>H</i> hidden units, "
                    "<i>n</i> inputs) "
                    "2) State the <b>Universal Approximation Theorem</b> and briefly explain its "
                    "<b>practical limitations</b>"
                ),
                "prompt_md": (
                    "Please, 1) Write the complete **mathematical equation** of a "
                    "**Multi-Layer Perceptron (MLP)** with 1 hidden layer (1 output unit, $H$ hidden units, "
                    "$n$ inputs) "
                    "2) State the **Universal Approximation Theorem** and briefly explain its "
                    "**practical limitations**"
                ),
                "solution_md": r"""
**1) 1-Hidden-Layer MLP Equation**
Given input $\mathbf{x} = (x_1, \dots, x_n)^T$, hidden activation $f_h$ (non-linear, e.g., sigmoid/$\tanh$), and output activation $f_o$ (e.g., linear for regression or sigmoid for classification):
$$o(\mathbf{x}) = f_o\!\left(w_{o,0} + \sum_{j=1}^{H} w_{o,j}\, f_h\!\left(w_{j,0} + \sum_{i=1}^{n} w_{j,i}\, x_i\right)\right)$$
*(Or in compact vector form with augmented inputs/hidden outputs: $o(\mathbf{x}) = f_o\big(\mathbf{w}_{out}^T f_h(\mathbf{W}_{hid}\mathbf{x})\big)$).*

**2) Universal Approximation Theorem (Cybenko / Hornik) & Practical Limitations**
- **Statement**: an MLP with **a single hidden layer** containing a finite number of units with a bounded, non-constant, continuous (e.g., sigmoidal) activation function (and linear output) can **approximate any continuous function on a compact subset of $\mathbb{R}^n$ to any desired accuracy $\varepsilon > 0$**.
- **Practical limitations**:
  - It is purely an **existence theorem**: it does **not** specify how many hidden units $H$ are needed (for complex/compositional functions, $H$ may grow **exponentially** with input dimension).
  - It gives **no guarantee** that gradient-based training (backpropagation) will find the optimal weights from finite noisy data, nor that the learned network will **generalize** well.
""",
                "rubric": [
                    "Equazione completa e corretta di un MLP a 1 strato nascosto (somme annidate, bias, attivazioni $f_h$ e $f_o$).",
                    "Enunciato preciso del Teorema di Approssimazione Universale (funzioni continue su compatti, 1 strato nascosto non lineare, precisione arbitraria).",
                    "Limiti pratici: teorema di sola esistenza, numero di unità potenzialmente esponenziale, nessuna garanzia su apprendibilità da dati finiti o generalizzazione."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 11 – Randomized Neural Networks",
                "archetype": "Equations + Bullet-Point Pros/Cons",
                "prompt_html": (
                    "Please, 1) Write the <b>equations</b> (hidden representation + closed-form Ridge readout) "
                    "of a <b>Feedforward Randomized Neural Network</b> (e.g., RVFL / ELM) "
                    "2) <u>List by bullet points (·)</u> its main <b>advantages</b> and <b>disadvantages</b> "
                    "compared to a standard MLP trained with backpropagation"
                ),
                "prompt_md": (
                    "Please, 1) Write the **equations** (hidden representation + closed-form Ridge readout) "
                    "of a **Feedforward Randomized Neural Network** (e.g., RVFL / ELM) "
                    "2) **List by bullet points (·)** its main **advantages** and **disadvantages** "
                    "compared to a standard MLP trained with backpropagation"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione di uscita con strato nascosto casuale fisso $f(\\mathbf{W}\\mathbf{x})$ e readout lineare $\\mathbf{W}^{out}$.",
                    "Soluzione chiusa corretta (pseudoinversa o Ridge $(\\mathbf{H}^T\\mathbf{H} + \\lambda\\mathbf{I})^{-1}\\mathbf{H}^T\\mathbf{d}$).",
                    "Elenco per punti bilanciato con pro (velocità, convessità, no backprop/vanishing) e contro (più unità nascoste, nessun representation learning adattivo)."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 6 – SLT & Structural Risk Minimization",
                "archetype": "Equation + Plot + Strategies",
                "prompt_html": (
                    "Please, 1) Write the <b>Vapnik–Chervonenkis generalization bound</b> "
                    "<i>R</i>[<i>h</i>] &le; <i>R</i><sub>emp</sub>[<i>h</i>] + &varepsilon;(<i>VC</i>, <i>N</i>, &delta;) "
                    "2) <b>Draw the plot</b> illustrating <b>Structural Risk Minimization (SRM)</b> "
                    "(<i>R</i><sub>emp</sub>, confidence term &varepsilon;, and guaranteed risk bound vs <i>VC</i>) "
                    "and state the <b>two practical ways</b> to implement SRM"
                ),
                "prompt_md": (
                    "Please, 1) Write the **Vapnik–Chervonenkis generalization bound** "
                    "$R[h] \\le R_{emp}[h] + \\varepsilon(VC, N, \\delta)$ "
                    "2) **Draw the plot** illustrating **Structural Risk Minimization (SRM)** "
                    "($R_{emp}$, confidence term $\\varepsilon$, and guaranteed risk bound vs $VC$) "
                    "and state the **two practical ways** to implement SRM"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Bound di Vapnik esatto con $R_{emp}$ e termine di confidenza $\\varepsilon(VC, N, \\delta)$ (dipendenza corretta da $VC/N$ e $\\delta$).",
                    "Grafico SRM corretto: $R_{emp}$ decrescente, $\\varepsilon$ crescente, bound a U con minimo ottimo.",
                    "Due strategie pratiche di SRM: (1) fissa capacità e minimizza $R_{emp}$ (es. NN), (2) fissa $R_{emp}$ e minimizza capacità (es. SVM)."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 10 – Deep Learning (Representations)",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "<b>Local models</b> (such as K-NN or RBF kernels) can represent complex high-dimensional "
                    "functions with the same sample and unit efficiency as models using <b>distributed "
                    "representations</b>: <u>true or false</u>? Make comments (<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "**Local models** (such as K-NN or RBF kernels) can represent complex high-dimensional "
                    "functions with the same sample and unit efficiency as models using **distributed "
                    "representations**: **true or false**? Make comments (**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation:**
- **Local representations** (e.g., K-NN, clustering, Gaussian RBF kernels) partition the input space into separate local regions, requiring **at least one template/prototype/example per region** ($O(k)$ units $\to O(k)$ regions). In high dimensions, the number of regions needed grows **exponentially** with dimension (**curse of dimensionality**).
- **Distributed representations** (e.g., hidden layers of Deep NNs / MLPs) represent concepts through **combinations of shared attributes/features** simultaneously active across $k$ units. Each unit splits the space (e.g., a hyperplane), so $k$ units can distinguish **exponentially many regions/concepts** (up to $O(2^k)$ combinations!).
- Consequently, distributed representations enable **combinatorial generalization** to unseen combinations of known attributes (e.g., "red" + "square" without needing separate examples for every combination) with exponentially fewer parameters and samples.
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Confronto quantitativo/concettuale: rappresentazioni locali ($O(k)$ regioni, soffrono la curse of dimensionality) vs distribuite ($O(2^k)$ combinazioni di attributi condivisi).",
                    "Concetto chiave di generalizzazione combinatoria su combinazioni non viste di feature."
                ]
            }
        ]
    },
    {
        "id": 10,
        "code": "10",
        "title": "TEST ML 2026 – Simulation #10",
        "topics_summary": "ReLU Activation, Simple RNN Equations & BPTT Unfolding, Bagging vs Boosting, SOM vs Soft-Max K-Means",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 10 – Deep Learning (ReLU)",
                "archetype": "Equation + Plot + Bullet Points",
                "prompt_html": (
                    "Please, 1) Write the <b>equation</b> of the <b>ReLU</b> activation function and its "
                    "<b>derivative</b> "
                    "2) Draw its <b>plot</b> "
                    "3) <u>List by bullet points (·)</u> its main <b>advantages</b> over sigmoidal "
                    "activations in deep networks and mention one <b>drawback</b>"
                ),
                "prompt_md": (
                    "Please, 1) Write the **equation** of the **ReLU** activation function and its "
                    "**derivative** "
                    "2) Draw its **plot** "
                    "3) **List by bullet points (·)** its main **advantages** over sigmoidal "
                    "activations in deep networks and mention one **drawback**"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione esatta $f(x) = \\max(0, x)$ e derivata a tratti ($0$ per $x<0$, $1$ per $x>0$).",
                    "Grafico corretto (0 sul semiasse negativo, bisettrice sul semiasse positivo).",
                    "Vantaggi chiave per punti (mitigazione vanishing gradient, efficienza computazionale, sparsità) + svantaggio (dying ReLU)."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 13 – Recurrent Neural Networks",
                "archetype": "Equations + Unfolding Diagram",
                "prompt_html": (
                    "Please, 1) Write the <b>state-transition</b> and <b>output equations</b> of a "
                    "<b>Simple RNN (Elman)</b> as a dynamical system "
                    "2) <b>Draw</b> the <b>unfolding in time</b> scheme used by Backpropagation Through "
                    "Time (BPTT) and briefly explain why long-term dependencies are difficult to learn"
                ),
                "prompt_md": (
                    "Please, 1) Write the **state-transition** and **output equations** of a "
                    "**Simple RNN (Elman)** as a dynamical system "
                    "2) **Draw** the **unfolding in time** scheme used by Backpropagation Through "
                    "Time (BPTT) and briefly explain why long-term dependencies are difficult to learn"
                ),
                "solution_md": r"""
**1) Simple RNN (Elman) Equations**
Using the course state-space notation (input sequence $\mathbf{l}(t)$, hidden state $\mathbf{x}(t)$, output $\mathbf{y}(t)$, initial state $\mathbf{x}(0) = \mathbf{0}$):
$$\begin{cases} \mathbf{x}(t) = \tau\big(\mathbf{x}(t-1), \mathbf{l}(t)\big) \\ \mathbf{y}(t) = g\big(\mathbf{x}(t)\big) \end{cases}$$
Specifically, for recurrent hidden unit $i$:
$$x_i(t) = f\!\left(\sum_{j=1}^{m} w_{ij}\, l_j(t) + \sum_{k} \hat{w}_{ik}\, x_k(t-1) + \theta_i\right)$$
*(In matrix form: $\mathbf{x}(t) = f(\mathbf{W}\mathbf{l}(t) + \hat{\mathbf{W}}\mathbf{x}(t-1) + \boldsymbol{\theta})$, $\mathbf{y}(t) = f_{out}(\mathbf{W}_{out}\mathbf{x}(t))$).*

**2) Unfolding in Time (BPTT) & Long-Term Dependencies**
- **Unfolding drawing**: unroll the cyclic network across time steps $t = 1, 2, \dots, T$ into a **deep feedforward network** of depth $T$, where every step receives $\mathbf{l}(t)$, passes state $\mathbf{x}(t)$ to step $t+1$, and **shares the exact same weights** $(\mathbf{W}, \hat{\mathbf{W}}, \mathbf{W}_{out})$ at every time step.
- **Long-term dependencies issue**: backpropagating gradients across $T$ time steps repeatedly multiplies by the same recurrent weight matrix $\hat{\mathbf{W}}$ and activation derivatives $f'$. Over long sequences, gradients **vanish or explode exponentially** with $T$, preventing Simple RNNs from capturing distant temporal dependencies *(motivating gated architectures like LSTM/GRU or Attention)*.
""",
                "rubric": [
                    "Equazioni di transizione di stato e di uscita della Simple RNN (con dipendenza da $\\mathbf{x}(t-1)$ e input $\\mathbf{l}(t)$, più stato iniziale $\\mathbf{x}(0)$).",
                    "Disegno chiaro dell'unfolding nel tempo con pesi condivisi tra gli istanti $t=1,\\dots,T$.",
                    "Spiegazione della difficoltà sulle dipendenze a lungo termine: moltiplicazione ripetuta di $\\hat{\\mathbf{W}}$ e $f'$ $\\Rightarrow$ vanishing/exploding gradient nel tempo."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 8 – Ensemble Learning",
                "archetype": "Bullet-Point Comparison",
                "prompt_html": (
                    "Please, <u>list by bullet points (·)</u> the main mechanisms and properties of "
                    "<b>Bagging</b> versus <b>Boosting (e.g., AdaBoost)</b>, clearly contrasting their "
                    "effects on <b>variance</b>, <b>bias</b>, and <b>noisy data</b>"
                ),
                "prompt_md": (
                    "Please, **list by bullet points (·)** the main mechanisms and properties of "
                    "**Bagging** versus **Boosting (e.g., AdaBoost)**, clearly contrasting their "
                    "effects on **variance**, **bias**, and **noisy data**"
                ),
                "solution_md": r"""
**Bagging (Bootstrap Aggregating):**
- **Mechanism**: trains $K$ models **independently in parallel** on different **bootstrap samples** (sampling with replacement from $TR$) and combines predictions by uniform averaging (regression) or majority voting (classification).
- **Bias–Variance effect**: primarily **reduces variance** (averages out fluctuations of unstable, high-variance / low-bias base learners such as deep decision trees), while leaving bias roughly unchanged.
- **Noisy data**: **robust** to label noise and outliers (averaging dampens noise).

**Boosting (e.g., AdaBoost):**
- **Mechanism**: trains models **sequentially**; each new weak learner focuses more heavily on the training examples **misclassified by previous learners** (by increasing their sample weights), and final predictions are combined via a **weighted vote** based on each learner's accuracy.
- **Bias–Variance effect**: primarily **reduces bias** (converts weak, high-bias learners into a strong composite learner), and can also reduce variance.
- **Noisy data**: **sensitive to label noise / outliers** — because misclassified noisy points receive exponentially growing weights, boosting may over-focus on noise and degrade generalization.
""",
                "rubric": [
                    "Formato per punti pulito e contrastivo.",
                    "Meccanismo esatto: Bagging = parallelo su campioni bootstrap + voto/media uniforme; Boosting = sequenziale con ripesatura degli errori + voto pesato.",
                    "Effetti esatti: Bagging riduce principalmente la **varianza** ed è robusto al rumore; Boosting riduce principalmente il **bias** (da weak a strong learner) ma soffre i dati rumorosi."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 12 – Unsupervised Learning (K-Means vs SOM)",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "A <b>Self-Organizing Map (SOM)</b> is equivalent to <b>on-line K-Means</b> extended "
                    "with a soft-max update based on distances in the <b>input data space</b>: "
                    "<u>true or false</u>? Make comments (<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "A **Self-Organizing Map (SOM)** is equivalent to **on-line K-Means** extended "
                    "with a soft-max update based on distances in the **input data space**: "
                    "**true or false**? Make comments (**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation:**
- Standard on-line K-Means uses pure **winner-take-all (WTA)** (updates only the single winning prototype $i^*$), and its **soft-max** extension updates nearby prototypes weighted by their distance to $\mathbf{x}$ **in the input data space**. Neither induces any spatial organization among prototype indices.
- In a **SOM**, the cooperative neighborhood function $h_{i, i^*}(t)$ is defined over **topological distances on the low-dimensional output map lattice** ($\|\mathbf{r}_i - \mathbf{r}_{i^*}\|$), **NOT** in the input space!
- **Crucial consequence**: because cooperation occurs between neighbors **on the grid**, the SOM enforces **topological ordering** (nearby inputs map to physically adjacent units on the 2D lattice), enabling dimensionality reduction and visualization (e.g., U-Matrix), which K-Means / input-space soft-max cannot achieve.
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Distinzione cruciale del corso: la funzione di vicinato della SOM misura la distanza **sulla griglia/mappa (output lattice)**, non nello spazio dei dati di input.",
                    "Conseguenza: nella SOM emerge l'ordine topologico (e visualizzazione/U-Matrix), assente in K-Means e nel suo soft-max."
                ]
            }
        ]
    },
    {
        "id": 11,
        "code": "11",
        "title": "TEST ML 2026 – Simulation #11",
        "topics_summary": "XOR & Basis Functions, CNN Convolution & Pooling, Support Vector Regression (SVR), Deep Graph Networks (Message Passing & Over-*)",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 2 – Limits of Linear Models",
                "archetype": "Drawing + Conceptual Solution",
                "prompt_html": (
                    "Please, 1) Explain why a single linear classifier <b>cannot solve the XOR problem</b> "
                    "(support your answer with a <b>drawing</b> in &Ropf;<sup>2</sup>) "
                    "2) Show how <b>basis functions</b> &Phi;(<b>x</b>) (or a 1-hidden-layer MLP) "
                    "overcome linear inseparability"
                ),
                "prompt_md": (
                    "Please, 1) Explain why a single linear classifier **cannot solve the XOR problem** "
                    "(support your answer with a **drawing** in $\\mathbb{R}^2$) "
                    "2) Show how **basis functions** $\\Phi(\\mathbf{x})$ (or a 1-hidden-layer MLP) "
                    "overcome linear inseparability"
                ),
                "solution_md": r"""
**1) Why XOR is Not Linearly Separable**
- **Drawing in $\mathbb{R}^2$**: plot the four Boolean vertices: $(0,0)$ and $(1,1)$ have class $0$ (or $-1$); $(0,1)$ and $(1,0)$ have class $1$ (or $+1$).
- Because opposite vertices share the same label, **no single straight line** $w_1 x_1 + w_2 x_2 + w_0 = 0$ can put $(0,0),(1,1)$ on one side and $(0,1),(1,0)$ on the other *(algebraically: $w_0 < 0$, $w_1 + w_0 \ge 0$, $w_2 + w_0 \ge 0 \implies w_1 + w_2 + 2w_0 \ge 0 \implies w_1 + w_2 + w_0 > 0$, contradicting class $0$ at $(1,1)$)*.

**2) Overcoming Linear Inseparability**
- **Non-linear feature mapping $\Phi(\mathbf{x})$ (Basis Functions)**: map inputs into a new space where the classes become linearly separable, e.g.:
  - Fixed basis: $\Phi(x_1, x_2) = (x_1, x_2, x_1 x_2)$ — in this 3D space, $x_1 + x_2 - 2 x_1 x_2 = 0.5$ separates XOR linearly.
- **1-Hidden-Layer MLP (Adaptive Basis Functions)**: two hidden units compute $h_1 = \text{AND}(x_1, x_2)$ and $h_2 = \text{OR}(x_1, x_2)$ (mapping $(0,1)$ and $(1,0)$ to the same point $(0,1)$ in $(h_1, h_2)$-space); the output linear unit then easily separates $\bar{h}_1 \land h_2$ with a single line!
""",
                "rubric": [
                    "Disegno esatto dei 4 punti di XOR in $\\mathbb{R}^2$ e chiara spiegazione (geometrica o algebrica) dell'impossibilità di separarli con una retta.",
                    "Soluzione tramite mappa non lineare $\\Phi(\\mathbf{x})$ (es. $x_1 x_2$) oppure strato nascosto MLP ($h_1=\\text{AND}, h_2=\\text{OR}$ e separatore lineare in uscita) con relativo disegno/formula."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 9 – CNN (Convolution & Pooling)",
                "archetype": "Equation/Diagram + Explanation",
                "prompt_html": (
                    "Please, 1) Write the <b>equation</b> (and/or draw a clear diagram) of a "
                    "<b>1D discrete convolution</b> with a filter of size 3, explaining the role of "
                    "<b>stride</b> and <b>feature maps</b> "
                    "2) Explain what <b>Pooling</b> (Max vs Average) does and why it is used in CNNs"
                ),
                "prompt_md": (
                    "Please, 1) Write the **equation** (and/or draw a clear diagram) of a "
                    "**1D discrete convolution** with a filter of size 3, explaining the role of "
                    "**stride** and **feature maps** "
                    "2) Explain what **Pooling** (Max vs Average) does and why it is used in CNNs"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione corretta della convoluzione 1D ($out_t = \\sum_{i=1}^3 w_i x_{t+i-2}$ o equivalente con indici coerenti) e/o diagramma chiaro.",
                    "Definizione corretta di stride e feature map.",
                    "Spiegazione chiara di Max vs Average pooling e dei suoi ruoli (riduzione dimensionale, invarianza locale alle traslazioni, aumento del campo recettivo)."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 7 – Support Vector Regression (SVR)",
                "archetype": "Equation + Plot + Primal Formulation",
                "prompt_html": (
                    "Please, 1) Write the <b>&varepsilon;-insensitive loss function</b> equation and "
                    "<b>draw its plot</b> "
                    "2) Write the <b>Support Vector Regression (SVR) primal problem</b> in "
                    "<u>mathematical form</u> (<b>by equations</b>) and explain what the "
                    "<b>&varepsilon;-tube</b> and <b>support vectors</b> represent in SVR"
                ),
                "prompt_md": (
                    "Please, 1) Write the **$\\varepsilon$-insensitive loss function** equation and "
                    "**draw its plot** "
                    "2) Write the **Support Vector Regression (SVR) primal problem** in "
                    "**mathematical form** (**by equations**) and explain what the "
                    "**$\\varepsilon$-tube** and **support vectors** represent in SVR"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Formula esatta della loss $\\varepsilon$-insensitive e grafico corretto (piatto a 0 in $[-\\varepsilon, +\\varepsilon]$, lineare fuori).",
                    "Problema primale SVR corretto con doppie variabili slack $\\xi_i, \\xi'_i \\ge 0$ e relativi vincoli sopra/sotto il tubo.",
                    "Significato corretto di $\\varepsilon$-tube (errori $< \\varepsilon$ non penalizzati) e Support Vector (punti sul bordo o fuori dal tubo $\\Rightarrow$ sparsità)."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 14 – Deep Graph Networks (GNN)",
                "archetype": "Equation + Conceptual Synthesis",
                "prompt_html": (
                    "Please, 1) Write the general <b>Message Passing / Deep Graph Network (DGN)</b> "
                    "layer equation for node <i>v</i> and explain its analogy with CNNs "
                    "2) Distinguish the <b>layered</b> (e.g., NN4G / GCN) vs <b>recursive</b> (e.g., GNN / GraphESN) "
                    "approaches and briefly define <b>over-smoothing</b> and <b>over-squashing</b>"
                ),
                "prompt_md": (
                    "Please, 1) Write the general **Message Passing / Deep Graph Network (DGN)** "
                    "layer equation for node $v$ and explain its analogy with CNNs "
                    "2) Distinguish the **layered** (e.g., NN4G / GCN) vs **recursive** (e.g., GNN / GraphESN) "
                    "approaches and briefly define **over-smoothing** and **over-squashing**"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione generale del message passing con vicinato $\\mathcal{N}(v)$ e aggregazione invariante alle permutazioni + analogia con le CNN (località e weight sharing su vicinati irregolari).",
                    "Distinzione corretta tra approccio a strati (NN4G/GCN) e ricorsivo/punto fisso (GNN/GraphESN con contrattività).",
                    "Definizioni corrette di **over-smoothing** (embedding dei nodi diventano indistinguibili) e **over-squashing** (collo di bottiglia nel comprimere un vicinato che cresce esponenzialmente)."
                ]
            }
        ]
    },
    {
        "id": 12,
        "code": "12",
        "title": "TEST ML 2026 – Simulation #12",
        "topics_summary": "0–1 Loss vs Smooth Surrogate, Batch vs SGD vs Mini-Batch, L2 vs L1 Sparsity Geometry, SVM Margin Bound in High-Dim Feature Space",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 1 – Tasks & Loss Functions",
                "archetype": "Equations + Conceptual Explanation",
                "prompt_html": (
                    "Please, 1) Write the <b>0–1 classification loss</b> and the <b>squared-error (MSE) loss</b> "
                    "in <u>mathematical form</u> "
                    "2) Explain <b>why</b> in practice gradient-based learning minimizes a <b>smooth "
                    "surrogate loss</b> instead of minimizing the 0–1 loss directly"
                ),
                "prompt_md": (
                    "Please, 1) Write the **0–1 classification loss** and the **squared-error (MSE) loss** "
                    "in **mathematical form** "
                    "2) Explain **why** in practice gradient-based learning minimizes a **smooth "
                    "surrogate loss** instead of minimizing the 0–1 loss directly"
                ),
                "solution_md": r"""
**1) 0–1 Classification Loss & Squared-Error Loss**
- **0–1 Loss** (for binary/multiclass classification):
$$L_{0/1}\big(h_{\mathbf{w}}(\mathbf{x}_p), d_p\big) = \begin{cases} 0 & \text{if } h_{\mathbf{w}}(\mathbf{x}_p) = d_p \\ 1 & \text{otherwise} \end{cases}, \qquad E_{0/1}(\mathbf{w}) = \frac{1}{l}\sum_{p=1}^{l} L_{0/1}\big(h_{\mathbf{w}}(\mathbf{x}_p), d_p\big)$$
- **Squared-Error Loss (MSE)**:
$$E(\mathbf{w}) = \frac{1}{l}\sum_{p=1}^{l} \big(d_p - h_{\mathbf{w}}(\mathbf{x}_p)\big)^2$$

**2) Why a Smooth Surrogate Loss Is Used**
- The 0–1 loss is **piecewise constant (discontinuous step function)**: its derivative is **zero almost everywhere** and **undefined at the decision boundary** (non-differentiable and non-convex).
- Consequently, gradient-based optimization (gradient descent / backpropagation) gets **no informative gradient direction**, and direct minimization of 0–1 loss is **NP-hard** in general.
- Replacing it with a **smooth, differentiable surrogate** (e.g., squared error / LMS, cross-entropy, or hinge loss in SVMs) enables efficient numerical optimization via gradients or convex QP.
""",
                "rubric": [
                    "Equazioni esatte della loss 0–1 e della MSE.",
                    "Motivazione matematica: la loss 0–1 è discontinua, non derivabile sulla soglia e ha gradiente nullo quasi ovunque (non convessa / ottimizzazione intrattabile).",
                    "Ruolo della surrogate loss liscia (permette discesa del gradiente / ottimizzazione trattabile)."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 4 – Neural Networks (Training Modes)",
                "archetype": "Bullet-Point Comparison",
                "prompt_html": (
                    "Please, <u>list by bullet points (·)</u> the main properties, <b>advantages</b>, and "
                    "<b>disadvantages</b> of <b>Batch</b>, <b>On-line (SGD)</b>, and <b>Mini-batch</b> "
                    "gradient descent for training neural networks"
                ),
                "prompt_md": (
                    "Please, **list by bullet points (·)** the main properties, **advantages**, and "
                    "**disadvantages** of **Batch**, **On-line (SGD)**, and **Mini-batch** "
                    "gradient descent for training neural networks"
                ),
                "solution_md": r"""
- **Batch Gradient Descent** (computes $\nabla E$ over the entire $TR$ of $l$ examples before 1 update):
  - *Pros*: exact gradient direction, smooth/stable convergence, well-defined theoretical stopping criteria.
  - *Cons*: slow and memory-intensive on very large datasets; can get trapped in shallow local minima; no exploitation of redundancy in $TR$.
- **On-line / Stochastic Gradient Descent (SGD)** (updates weights after every single example $p$):
  - *Pros*: very fast initial progress on large/redundant datasets; stochastic noise helps **escape shallow local minima / saddle points**; works naturally on streaming data.
  - *Cons*: noisy, oscillating updates (needs decaying learning rate $\eta$ to converge); poor hardware vectorization (GPU underutilization).
- **Mini-batch Gradient Descent** (updates after a small subset of $B$ examples, e.g., $B = 32$–$256$, shuffled each epoch):
  - *Pros*: best practical compromise — **lower gradient variance** than SGD, retains stochasticity to escape poor minima, and **efficiently exploits parallel/vectorized hardware (GPUs)**.
  - *Cons*: introduces an extra hyperparameter (batch size $B$); requires proper shuffling of examples.
""",
                "rubric": [
                    "Formato per punti chiaro per tutte e 3 le modalità (Batch, On-line/SGD, Mini-batch).",
                    "Differenza esatta nella frequenza di aggiornamento (tutto $TR$, 1 pattern, sottoinsieme di $B$ pattern).",
                    "Pro e contro essenziali: stabilità vs costo (Batch), fuga da minimi locali/ridondanza vs oscillazioni (SGD), compromesso ottimale + parallelizzazione GPU (Mini-batch)."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 2 – Regularization (L2 vs L1)",
                "archetype": "Equations + Geometric Drawing",
                "prompt_html": (
                    "Please, 1) Write the regularized loss functions for <b><i>L</i><sub>2</sub> (Ridge)</b> "
                    "and <b><i>L</i><sub>1</sub> (Lasso)</b> regularization "
                    "2) <b>Draw</b> the 2D geometric interpretation (error contour ellipses + norm constraint "
                    "regions) to explain <b>why <i>L</i><sub>1</sub> induces sparsity</b> while <i>L</i><sub>2</sub> does not"
                ),
                "prompt_md": (
                    "Please, 1) Write the regularized loss functions for **$L_2$ (Ridge)** "
                    "and **$L_1$ (Lasso)** regularization "
                    "2) **Draw** the 2D geometric interpretation (error contour ellipses + norm constraint "
                    "regions) to explain **why $L_1$ induces sparsity** while $L_2$ does not"
                ),
                "solution_md": r"""
**1) Regularized Loss Functions**
- **$L_2$ (Ridge / Tikhonov)**:
$$E_{L_2}(\mathbf{w}) = E_{data}(\mathbf{w}) + \lambda \sum_{j=1}^{n} w_j^2 = E_{data}(\mathbf{w}) + \lambda \|\mathbf{w}\|_2^2$$
- **$L_1$ (Lasso)**:
$$E_{L_1}(\mathbf{w}) = E_{data}(\mathbf{w}) + \lambda \sum_{j=1}^{n} |w_j| = E_{data}(\mathbf{w}) + \lambda \|\mathbf{w}\|_1$$

**2) 2D Geometric Interpretation (Drawing) & Sparsity**
Minimizing the regularized loss is equivalent to minimizing $E_{data}(\mathbf{w})$ subject to a norm constraint ($\|\mathbf{w}\|_2^2 \le t$ or $\|\mathbf{w}\|_1 \le t$). The optimal solution lies at the **first point of tangency** between the expanding **elliptical contours** of $E_{data}(\mathbf{w})$ (centered at the unregularized minimum $\hat{\mathbf{w}}$) and the constraint region:
- **$L_2$ region**: a **circle (Euclidean ball)** $w_1^2 + w_2^2 \le t$ with a smooth boundary $\Rightarrow$ tangency typically occurs **off the axes**, shrinking weights smoothly toward zero without setting them **identically** to $0$.
- **$L_1$ region**: a **diamond (rhombus)** $|w_1| + |w_2| \le t$ with **sharp corners lying directly on the coordinate axes** $\Rightarrow$ the expanding ellipses very frequently hit a **corner** first, where one or more coordinates are **exactly zero** ($w_j = 0$), inducing **sparsity** (automatic feature selection).
""",
                "rubric": [
                    "Equazioni esatte di $L_2$ ($\\sum w_j^2$) e $L_1$ ($\\sum |w_j|$).",
                    "Disegno 2D corretto: curve di livello **ellittiche** dell'errore quadratico tangenti al **cerchio** ($L_2$) e al **rombo/diamante** ($L_1$).",
                    "Spiegazione chiara della sparsità: gli spigoli del rombo $L_1$ giacciono sugli assi coordinati ($w_j = 0$), mentre il cerchio $L_2$ è liscio e riduce i pesi senza azzerarli esattamente."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 7 – SVM & SLT Generalization",
                "archetype": "True/False + Motivation (Vapnik Bound)",
                "prompt_html": (
                    "In a Support Vector Machine, mapping inputs into a <b>very high-dimensional</b> "
                    "(or infinite-dimensional) feature space necessarily leads to severe overfitting "
                    "due to the curse of dimensionality: <u>true or false</u>? Make comments "
                    "(<u>motivate your answer</u> using the margin VC-dimension bound)"
                ),
                "prompt_md": (
                    "In a Support Vector Machine, mapping inputs into a **very high-dimensional** "
                    "(or infinite-dimensional) feature space necessarily leads to severe overfitting "
                    "due to the curse of dimensionality: **true or false**? Make comments "
                    "(**motivate your answer** using the margin VC-dimension bound)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation (Vapnik's Margin Theorem):**
- For general unconstrained hyperplanes in a feature space of dimension $m_0$, $VC = m_0 + 1$, which would explode as $m_0 \to \infty$.
- However, for **canonical hyperplanes with margin $\rho = \frac{2}{\|\mathbf{w}\|}$** on data enclosed in a sphere of diameter $D$ (radius $R = D/2$), **Vapnik's theorem** bounds the VC-dimension as:
$$VC(H) \le \min\!\left(\frac{D^2}{\rho^2},\; m_0\right) + 1 = \min\!\big(R^2\|\mathbf{w}\|^2,\; m_0\big) + 1$$
- **Key insight**: when the margin $\rho$ is **maximized** (equivalently minimizing $\frac{1}{2}\|\mathbf{w}\|^2$), the effective capacity ($VC$-dimension) is bounded by $D^2/\rho^2 + 1$, which is **independent of the feature space dimensionality $m_0$**!
- Thus, an SVM can operate safely even in infinite-dimensional feature spaces (such as with a Gaussian RBF kernel) without necessarily overfitting, **provided** the margin is kept large (and hyperparameters $C, \gamma$ are properly selected).
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Citazione del bound di Vapnik sugli iperpiani canonici con margine: $VC \\le \\min(D^2/\\rho^2, m_0) + 1$ (o $R^2\\|\\mathbf{w}\\|^2 + 1$).",
                    "Spiegazione chiave: massimizzare il margine $\\rho$ controlla la capacità (VC-dim) in modo **indipendente dalla dimensione $m_0$** dello spazio delle feature (anche infinito con RBF), purché $C$ e il kernel siano ben regolati."
                ]
            }
        ]
    }
]
