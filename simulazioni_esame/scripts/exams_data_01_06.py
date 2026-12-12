# -*- coding: utf-8 -*-
"""Simulations 01 to 06: Questions (demo-faithful HTML) and concise model solutions (Markdown + LaTeX)."""

EXAMS_01_06 = [
    {
        "id": 1,
        "code": "01",
        "title": "TEST ML 2026 – Simulation #01",
        "topics_summary": "Linear Regression & Normal Eq., Model Selection vs Assessment, CNN Properties, VC-Dimension vs Parameters",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 2 – Linear Models",
                "archetype": "Equations + Derivation",
                "prompt_html": (
                    "Please, 1) Write the <b>equation</b> of a multivariate linear regression model "
                    "and its <b>squared-error loss function</b> <i>E</i>(<b>w</b>) for <i>l</i> examples "
                    "2) Write the <b>closed-form solution</b> (normal equations) in matrix form "
                    "3) Briefly state when this closed-form solution cannot be applied directly (and how it is handled)"
                ),
                "prompt_md": (
                    "Please, 1) Write the **equation** of a multivariate linear regression model "
                    "and its **squared-error loss function** $E(\\mathbf{w})$ for $l$ examples "
                    "2) Write the **closed-form solution** (normal equations) in matrix form "
                    "3) Briefly state when this closed-form solution cannot be applied directly (and how it is handled)"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione corretta di $h_{\\mathbf{w}}(\\mathbf{x})$ (incluso bias $w_0$ o notazione aumentata) e loss $E(\\mathbf{w})$.",
                    "Equazioni normali esatte $\\mathbf{w} = (\\mathbf{X}^T\\mathbf{X})^{-1}\\mathbf{X}^T\\mathbf{y}$.",
                    "Condizione di non invertibilità / mal condizionamento (collinearità o $l < n+1$) e almeno un rimedio (SVD, Ridge $\\lambda\\mathbf{I}$, o Gradient Descent)."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 5 – Validation",
                "archetype": "Definitions + Formal Scheme",
                "prompt_html": (
                    "Please, 1) Clearly explain the difference between <b>model selection</b> and "
                    "<b>model assessment</b> (risk estimation) "
                    "2) <b>Draw or write</b> the combined <b>Hold-out</b> scheme (TR / VL / TS), "
                    "explicitly specifying the role of each subset"
                ),
                "prompt_md": (
                    "Please, 1) Clearly explain the difference between **model selection** and "
                    "**model assessment** (risk estimation) "
                    "2) **Draw or write** the combined **Hold-out** scheme (TR / VL / TS), "
                    "explicitly specifying the role of each subset"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Distinzione netta tra selezione del modello/iperparametri e stima imparziale del rischio di generalizzazione.",
                    "Partizione disgiunta in 3 insiemi ($TR, VL, TS$) con schema corretto del flusso.",
                    "Ruolo esplicito di ciascun insieme e divieto di usare $TS$ nella fase di selezione."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 9 – CNN",
                "archetype": "Bullet-Point Synthesis",
                "prompt_html": (
                    "Please, <u>list by bullet points (·)</u> the <b>main architectural properties</b> "
                    "(inductive bias) of a <b>Convolutional Neural Network (CNN)</b>, highlighting why "
                    "they drastically reduce parameters compared to a fully connected MLP"
                ),
                "prompt_md": (
                    "Please, **list by bullet points (·)** the **main architectural properties** "
                    "(inductive bias) of a **Convolutional Neural Network (CNN)**, highlighting why "
                    "they drastically reduce parameters compared to a fully connected MLP"
                ),
                "solution_md": r"""
- **Local receptive fields (sparse connectivity)**: each neuron connects only to a small local spatial neighborhood (patch/kernel) of the previous layer rather than to all inputs, exploiting spatial locality of images/signals.
- **Weight sharing (tied weights)**: the same filter (kernel) weights are applied across all spatial positions to produce a *feature map*; a single detector finds the same local pattern anywhere in the input.
- **Drastic parameter reduction**: because of local connectivity + weight sharing, the number of weights per feature map depends only on the kernel size (e.g., $3 \times 3 + 1$) and **not** on the input resolution (unlike an MLP where weights scale with input pixels $\times$ hidden units), greatly reducing overfitting and computation.
- **Translation equivariance (convolution)**: shifting the input shifts the resulting feature map by the same amount.
- **Local translation invariance & subsampling (pooling)**: pooling layers (e.g., max/average pooling) aggregate local neighborhoods, reducing spatial dimensionality and making representations robust to small shifts/distortions.
- **Hierarchical feature extraction**: stacking conv + pooling layers automatically builds a hierarchy from low-level local features (edges/textures) to high-level semantic parts/objects, followed by a classifier (e.g., FC layers).
""",
                "rubric": [
                    "Formato per punti sintetico e preciso.",
                    "Presenti: local receptive fields (sparse connectivity), weight sharing, translation equivariance, pooling (invarianza locale/subsampling), gerarchia di feature.",
                    "Spiegazione chiara del perché i parametri crollano rispetto a un MLP (dipendono dalla dimensione del filtro, non dalla dimensione dell'immagine)."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 6 – SLT & VC-Dimension",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "The <b>VC-dimension</b> of a hypothesis space always equals the number of "
                    "free parameters of the model: <u>true or false</u>? Make comments "
                    "(<u>motivate your answer</u> with a concrete example)"
                ),
                "prompt_md": (
                    "The **VC-dimension** of a hypothesis space always equals the number of "
                    "free parameters of the model: **true or false**? Make comments "
                    "(**motivate your answer** with a concrete example)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation:**
- Although for some simple families (such as linear hyperplanes in $\mathbb{R}^n$) the VC-dimension happens to equal the number of free parameters ($VC = n + 1$), in general **VC-dimension is NOT equal to (and can be much larger or smaller than) the number of free parameters**.
- **Classic counterexample (1 parameter, infinite VC-dim)**: consider the 1-parameter family $h_\alpha(x) = \operatorname{sign}(\sin(\alpha x))$ with $\alpha \in \mathbb{R}$. It has **only 1 free parameter**, yet by choosing $\alpha$ sufficiently large (high oscillation frequency) it can **shatter arbitrarily many points** (for suitable point placements), so $VC(H) = \infty$.
- **Opposite case (many parameters, small VC-dim)**: a model with many redundant/constrained parameters (or a high-dimensional SVM with large margin $\rho$, where $VC \le \min(D^2/\rho^2, m_0) + 1$) can have a **much smaller** effective VC-dimension than its raw parameter count.
- **Takeaway**: VC-dimension measures the **combinatorial shattering capacity** of the functional family, not merely its parameter count.
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Controesempio canonico del corso: $h_\\alpha(x) = \\text{sign}(\\sin(\\alpha x))$ (1 parametro, $VC = \\infty$).",
                    "Spiegazione concettuale: la VC-dim misura la capacità di shattering, non il conteggio dei parametri (menzione opzionale del caso opposto: SVM con margine grande)."
                ]
            }
        ]
    },
    {
        "id": 2,
        "code": "02",
        "title": "TEST ML 2026 – Simulation #02",
        "topics_summary": "Tanh Unit & Delta Rule, Expected vs Empirical Risk (ERM), SVM Hard-Margin Dual, Unbiased Learner",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 3 – Neural Networks (Part 1)",
                "archetype": "Equation + Plot + Derivation",
                "prompt_html": (
                    "Please, 1) Write the <b>equation</b> of the <b>hyperbolic tangent</b> (tanh) "
                    "activation function and its <b>derivative</b> "
                    "2) Draw the <b>plot</b> "
                    "3) Write (develop) the <b>equation of the learning rule</b> (LMS / delta rule) "
                    "for 1 neural unit with this activation function"
                ),
                "prompt_md": (
                    "Please, 1) Write the **equation** of the **hyperbolic tangent** (tanh) "
                    "activation function and its **derivative** "
                    "2) Draw the **plot** "
                    "3) Write (develop) the **equation of the learning rule** (LMS / delta rule) "
                    "for 1 neural unit with this activation function"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione esatta di $\\tanh(net)$ e derivata $f'(net) = 1 - o^2$.",
                    "Grafico corretto con asintoti a $-1$ e $+1$, passaggio per $(0,0)$ e simmetria dispari.",
                    "Sviluppo completo della regola di aggiornamento tramite regola della catena con il fattore $(1 - o^2)$."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 6 – SLT & VC-Dimension",
                "archetype": "Equations + Conceptual Meaning",
                "prompt_html": (
                    "Please, 1) Write the <b>equations</b> of <b>Expected Risk</b> <i>R</i>(<i>h</i>) and "
                    "<b>Empirical Risk</b> <i>R</i><sub>emp</sub>(<i>h</i>) in <u>mathematical form</u> "
                    "2) Explain why minimizing <i>R</i><sub>emp</sub> alone (ERM principle) "
                    "is <b>not sufficient</b> to guarantee good generalization"
                ),
                "prompt_md": (
                    "Please, 1) Write the **equations** of **Expected Risk** $R(h)$ and "
                    "**Empirical Risk** $R_{emp}(h)$ in **mathematical form** "
                    "2) Explain why minimizing $R_{emp}$ alone (ERM principle) "
                    "is **not sufficient** to guarantee good generalization"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Integrale/valore atteso esatto per $R(h)$ con distribuzione ignota $P(\\mathbf{x}, d)$.",
                    "Media campionaria esatta su $l$ (o $N$) esempi per $R_{emp}(h)$.",
                    "Spiegazione chiara del problema dell'ERM: con spazio $H$ troppo ricco rispetto a $l$, $R_{emp} \\to 0$ porta a overfitting senza controllare $R(h)$."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 7 – SVM",
                "archetype": "Mathematical Formulation + Meaning",
                "prompt_html": (
                    "Please, 1) Write the <b>SVM hard-margin dual problem</b> in <u>mathematical form</u> "
                    "(<b>by equations</b>) "
                    "2) Define <b>Support Vectors</b> in terms of the Lagrange multipliers &alpha;<sub><i>i</i></sub> "
                    "and write the resulting <b>decision function</b>"
                ),
                "prompt_md": (
                    "Please, 1) Write the **SVM hard-margin dual problem** in **mathematical form** "
                    "(**by equations**) "
                    "2) Define **Support Vectors** in terms of the Lagrange multipliers $\\alpha_i$ "
                    "and write the resulting **decision function**"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Funzione obiettivo duale esatta da massimizzare con segno corretto e prodotti scalari $\\mathbf{x}_i^T\\mathbf{x}_j$.",
                    "Entrambi i vincoli presenti: $\\sum_i \\alpha_i d_i = 0$ e $\\alpha_i \\ge 0$.",
                    "Definizione di Support Vector ($\\alpha_i > 0$, punti sul margine) e funzione di decisione espressa tramite $\\alpha_{o,i}$ e $b_o$."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 1 – Foundations & Inductive Bias",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "An <b>unbiased learner</b> (whose hypothesis space <i>H</i> contains all possible "
                    "functions over the input domain) is the best learner because it makes no prior "
                    "assumptions: <u>true or false</u>? Make comments (<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "An **unbiased learner** (whose hypothesis space $H$ contains all possible "
                    "functions over the input domain) is the best learner because it makes no prior "
                    "assumptions: **true or false**? Make comments (**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation (Futility of bias-free learning):**
- Learning from finite data is an **ill-posed problem**: infinitely many (or $2^{2^n - l}$ for Boolean functions on $n$ variables) hypotheses are equally consistent with the $l$ observed training examples.
- An **unbiased learner** can only memorize the training set: for any unseen instance $\mathbf{x} \notin TR$, exactly half of the consistent hypotheses in $H$ predict $+1$ and half predict $-1$ (or all output values remain equally consistent). Therefore, **it cannot generalize beyond the observed training examples**.
- Generalization strictly requires an **inductive bias** — either a **language (restriction) bias** (restricting $H$, e.g., linear models, conjunctive rules) or a **search (preference) bias** (preferring simpler/smoother hypotheses via regularization or search order).
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Spiegazione chiara: su un nuovo esempio $\\mathbf{x} \\notin TR$ le ipotesi consistenti votano equamente per ogni output, quindi un unbiased learner può solo memorizzare il training set e non generalizza.",
                    "Riferimento al concetto di problema mal posto e alla necessità del bias induttivo (language/restriction bias e/o search/preference bias)."
                ]
            }
        ]
    },
    {
        "id": 3,
        "code": "03",
        "title": "TEST ML 2026 – Simulation #03",
        "topics_summary": "Ridge Regression (L2), Bias-Variance Decomposition, Self-Organizing Map (SOM), Zero Weight Initialization",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 2 – Linear Models & Regularization",
                "archetype": "Equations + Meaning",
                "prompt_html": (
                    "Please, 1) Write the regularized <b>objective function</b> of <b>Ridge Regression</b> "
                    "(Tikhonov / <i>L</i><sub>2</sub> regularization) "
                    "2) Write both its <b>closed-form solution</b> and its <b>gradient descent (weight decay) "
                    "update rule</b> "
                    "3) Explain the role of the hyperparameter &lambda;"
                ),
                "prompt_md": (
                    "Please, 1) Write the regularized **objective function** of **Ridge Regression** "
                    "(Tikhonov / $L_2$ regularization) "
                    "2) Write both its **closed-form solution** and its **gradient descent (weight decay) "
                    "update rule** "
                    "3) Explain the role of the hyperparameter $\\lambda$"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Funzione obiettivo corretta con termine sui dati + $\\lambda \\|\\mathbf{w}\\|^2$.",
                    "Entrambe le formule esatte: forma chiusa $(\\mathbf{X}^T\\mathbf{X} + \\lambda\\mathbf{I})^{-1}\\mathbf{X}^T\\mathbf{y}$ e weight decay $-2\\lambda\\mathbf{w}$.",
                    "Ruolo di $\\lambda$: controllo complessità/overfitting (compromesso bias-varianza) e miglioramento del condizionamento/invertibilità."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 8 – Bias-Variance Trade-off",
                "archetype": "Equation + Plot + Meaning",
                "prompt_html": (
                    "Please, 1) Write the <b>Bias–Variance decomposition</b> of the expected prediction error "
                    "(regression, squared error) in <u>mathematical form</u> "
                    "2) Briefly define each of the three components "
                    "3) <b>Draw the plot</b> of Bias<sup>2</sup>, Variance, and Total Error versus model complexity"
                ),
                "prompt_md": (
                    "Please, 1) Write the **Bias–Variance decomposition** of the expected prediction error "
                    "(regression, squared error) in **mathematical form** "
                    "2) Briefly define each of the three components "
                    "3) **Draw the plot** of $\\text{Bias}^2$, Variance, and Total Error versus model complexity"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Formula matematica esatta con i 3 termini (Variance + $\\text{Bias}^2$ + Noise$^2$) e definizione di $\\bar{h}(\\mathbf{x})$.",
                    "Definizione chiara di Bias (errore sistematico medio), Varianza (sensibilità al campione di training) e Rumore irriducibile.",
                    "Grafico corretto con $\\text{Bias}^2$ decrescente, Varianza crescente ed Errore totale a U (con soglia rumore)."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 12 – Unsupervised Learning (SOM)",
                "archetype": "Equations + Conceptual Explanation",
                "prompt_html": (
                    "Please, 1) Write the <b>competitive</b> and <b>cooperative update equations</b> "
                    "of a <b>Self-Organizing Map (SOM)</b> "
                    "2) Explain the role of the neighborhood function <i>h</i><sub><i>i</i>,<i>i</i>*</sub>(<i>t</i>) "
                    "and how &eta;(<i>t</i>) and &sigma;(<i>t</i>) must evolve during training"
                ),
                "prompt_md": (
                    "Please, 1) Write the **competitive** and **cooperative update equations** "
                    "of a **Self-Organizing Map (SOM)** "
                    "2) Explain the role of the neighborhood function $h_{i,i^*}(t)$ "
                    "and how $\\eta(t)$ and $\\sigma(t)$ must evolve during training"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione esatta della fase competitiva (BMU $i^*(\\mathbf{x})$).",
                    "Equazione esatta della fase cooperativa con $\\eta(t)$, $h_{i,i^*}(t)$ (es. gaussiana sulle coordinate della mappa $\\mathbf{r}_i$) e $(\\mathbf{x} - \\mathbf{w}_i)$.",
                    "Chiarezza sul fatto che la vicinanza è definita **sulla griglia/mappa** (preservazione topologica) e che $\\eta(t), \\sigma(t)$ decrescono nel tempo (ordinamento globale $\\to$ raffinamento locale)."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 4 – Neural Networks (Part 2)",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "When training a Multi-Layer Perceptron (MLP) with gradient descent, "
                    "<b>initializing all weights to zero</b> is a good neutral starting point: "
                    "<u>true or false</u>? Make comments (<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "When training a Multi-Layer Perceptron (MLP) with gradient descent, "
                    "**initializing all weights to zero** is a good neutral starting point: "
                    "**true or false**? Make comments (**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation (Symmetry Breaking):**
- If all weights in an MLP are initialized to zero (or to any identical constant), **every hidden unit in a layer computes the exact same net input, the exact same activation, and receives the exact same backpropagated error $\delta_j$ and weight update $\Delta w_{ji}$**.
- Consequently, the **symmetry is never broken**: all hidden units remain permanently identical throughout training, collapsing the hidden layer's effective capacity to that of a **single unit** (and for activations like $\tanh$ or ReLU, gradients can even vanish identically at zero).
- **Correct practice**: initialize weights to **small random values** centered around zero (e.g., uniform in $[-a, +a]$ or scaled by fan-in) — *random* to break symmetry, and *small* to keep units in the linear, non-saturated region of sigmoidal activations where derivatives are large.
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Motivazione chiave: problema della **simmetria** (tutte le unità nascoste calcolano lo stesso output e ricevono lo stesso gradiente/aggiornamento, restando identiche).",
                    "Pratica corretta: pesi inizializzati **casuali** (symmetry breaking) e **piccoli** (per evitare saturazione delle sigmoidi)."
                ]
            }
        ]
    },
    {
        "id": 4,
        "code": "04",
        "title": "TEST ML 2026 – Simulation #04",
        "topics_summary": "Backpropagation Derivation, Overfitting & Polynomial Fitting, Vanishing Gradient, K-Fold CV Pitfalls",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 3 – Neural Networks (Backpropagation)",
                "archetype": "Mathematical Derivation",
                "prompt_html": (
                    "Consider an MLP with squared error <i>E</i><sub><i>p</i></sub> = &frac12;&sum;<sub><i>k</i></sub>"
                    "(<i>d</i><sub><i>k</i></sub> &minus; <i>o</i><sub><i>k</i></sub>)<sup>2</sup>, "
                    "<i>net</i><sub><i>t</i></sub> = &sum;<sub><i>s</i></sub> <i>w</i><sub><i>ts</i></sub><i>o</i><sub><i>s</i></sub>, "
                    "<i>o</i><sub><i>t</i></sub> = <i>f</i><sub><i>t</i></sub>(<i>net</i><sub><i>t</i></sub>). "
                    "Please, <b>derive (develop)</b> via the chain rule the <b>Backpropagation equations</b> for "
                    "&Delta;<sub><i>p</i></sub><i>w</i><sub><i>tu</i></sub> = &minus;&part;<i>E</i><sub><i>p</i></sub>/&part;<i>w</i><sub><i>tu</i></sub> "
                    "for: 1) an <b>output unit</b> (<i>t</i> = <i>k</i>) 2) a <b>hidden unit</b> (<i>t</i> = <i>j</i>)"
                ),
                "prompt_md": (
                    "Consider an MLP with squared error $E_p = \\frac{1}{2}\\sum_k (d_k - o_k)^2$, "
                    "$net_t = \\sum_s w_{ts} o_s$, $o_t = f_t(net_t)$. "
                    "Please, **derive (develop)** via the chain rule the **Backpropagation equations** for "
                    "$\\Delta_p w_{tu} = -\\frac{\\partial E_p}{\\partial w_{tu}}$ "
                    "for: 1) an **output unit** ($t = k$) 2) a **hidden unit** ($t = j$)"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Scomposizione corretta con chain rule $\\Delta_p w_{tu} = \\delta_t o_u$ e definizione di $\\delta_t = -\\partial E_p / \\partial net_t$.",
                    "Derivazione esatta per unità di uscita: $\\delta_k = (d_k - o_k) f'_k(net_k)$.",
                    "Derivazione esatta per unità nascosta con somma sui nodi a valle: $\\delta_j = f'_j(net_j) \\sum_k \\delta_k w_{kj}$."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 1 – Generalization & Overfitting",
                "archetype": "Plot + Conceptual Explanation",
                "prompt_html": (
                    "Consider polynomial curve fitting of degree <i>M</i> on a dataset of size <i>l</i>. "
                    "Please, 1) <b>Draw the plot</b> of <b>training error</b> and <b>test error</b> versus "
                    "polynomial degree <i>M</i> "
                    "2) Clearly explain <b>underfitting</b>, <b>overfitting</b>, and the effect of "
                    "increasing the dataset size <i>l</i>"
                ),
                "prompt_md": (
                    "Consider polynomial curve fitting of degree $M$ on a dataset of size $l$. "
                    "Please, 1) **Draw the plot** of **training error** and **test error** versus "
                    "polynomial degree $M$ "
                    "2) Clearly explain **underfitting**, **overfitting**, and the effect of "
                    "increasing the dataset size $l$"
                ),
                "solution_md": r"""
**1) Plot of Training Error & Test Error vs Polynomial Degree $M$**
- Horizontal axis: polynomial degree $M$ (e.g., $0, 1, 3, \dots, 9$); vertical axis: RMS error.
- **Training error**: decreases monotonically as $M$ increases, reaching $0$ when $M \ge l - 1$ (exact interpolation of all $l$ training points).
- **Test error**: high for very small $M$, decreases to a minimum at an intermediate degree (e.g., $M \approx 3$), then **rises sharply** for large $M$.

**2) Underfitting, Overfitting & Effect of $l$**
- **Underfitting** (small $M$, left side): model is too rigid/simple to capture the underlying target function $\Rightarrow$ **both** training error and test error are high.
- **Overfitting** (large $M$, right side): model has excessive flexibility (large oscillating weights $w_j$) and fits the random noise in the training data $\Rightarrow$ training error is very low ($\approx 0$), but test error is very high (poor generalization).
- **Effect of increasing $l$**: with more training data (e.g., $l = 100$ instead of $l = 10$), even a high-degree polynomial ($M = 9$) is much more constrained, so **overfitting is strongly reduced** (less severe for a fixed complexity $M$).
""",
                "rubric": [
                    "Grafico corretto: training error decrescente fino a 0, test error a U che risale bruscamente ad alti $M$.",
                    "Definizione precisa di underfitting (alti entrambi gli errori) e overfitting (basso TR error, alto TS error; adattamento al rumore).",
                    "Effetto dell'aumento di $l$: riduce l'overfitting a parità di grado $M$."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 10 – Deep Learning",
                "archetype": "Mathematical Explanation + Bullet Points",
                "prompt_html": (
                    "Please, 1) Explain the <b>mathematical cause</b> of the <b>vanishing gradient problem</b> "
                    "in deep neural networks (using the chain rule across layers) "
                    "2) <u>List by bullet points (·)</u> the main techniques used to mitigate it"
                ),
                "prompt_md": (
                    "Please, 1) Explain the **mathematical cause** of the **vanishing gradient problem** "
                    "in deep neural networks (using the chain rule across layers) "
                    "2) **List by bullet points (·)** the main techniques used to mitigate it"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Formula/spiegazione con chain rule: prodotto di derivate/Jacobiani attraverso gli strati (con $f'(net) \\le 0.25$ per sigmoide $\\Rightarrow$ decadimento esponenziale nei layer iniziali).",
                    "Elenco per punti con almeno 3 tecniche chiave del corso (ReLU, Skip/Residual connections, Batch Normalization, inizializzazione adeguata; bonus: pre-training / LSTM)."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 5 – Validation Pitfalls",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "Using <b>K-Fold Cross-Validation</b> for model selection guarantees that the selected "
                    "model cannot overfit the validation score, and that its CV error is an <b>unbiased "
                    "estimate</b> of the generalization risk: <u>true or false</u>? Make comments "
                    "(<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "Using **K-Fold Cross-Validation** for model selection guarantees that the selected "
                    "model cannot overfit the validation score, and that its CV error is an **unbiased "
                    "estimate** of the generalization risk: **true or false**? Make comments "
                    "(**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation:**
- **Overfitting the validation / CV score**: when comparing many candidate models or hyperparameter combinations on the same K-fold CV splits, selecting the minimum CV error introduces **selection bias** — a model can win partly due to random favorable variance on those folds ("overfitting the validation set").
- **Optimistically biased risk estimate**: because the CV error was actively used to *choose* the hyperparameters (information leaked from the validation folds into the model choice), the resulting CV error of the winning model is **optimistically biased (underestimates the true risk)**.
- **Correct methodology**: to obtain an unbiased risk estimate (model assessment), the final selected model must be evaluated on a **strictly separate Test Set ($TS$)** (Hold-out TS or an outer loop in **Double / Nested K-Fold CV**).
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Spiegazione del selection bias / overfitting della CV quando si provano molti iperparametri.",
                    "Chiara distinzione tra stima ottimistica su $VL$/CV usata per selezione e necessità di $TS$ separato (o Double CV) per una stima imparziale del rischio."
                ]
            }
        ]
    },
    {
        "id": 5,
        "code": "05",
        "title": "TEST ML 2026 – Simulation #05",
        "topics_summary": "Linear Hyperplane Geometry, Vector Quantization & K-Means, Soft-Margin SVM, Linear Hidden Layers",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 2 – Linear Classification",
                "archetype": "Drawing + Geometric Formulas",
                "prompt_html": (
                    "Consider a linear binary classifier defined by the hyperplane "
                    "<b>w</b><sup>T</sup><b>x</b> + <i>w</i><sub>0</sub> = 0. "
                    "Please, 1) <b>Draw</b> the hyperplane in &Ropf;<sup>2</sup> showing the "
                    "<b>geometric meaning</b> of <b>w</b>, <i>w</i><sub>0</sub>, and the decision regions "
                    "2) Write the <b>formula</b> for the signed distance of a point <b>x</b> from the hyperplane"
                ),
                "prompt_md": (
                    "Consider a linear binary classifier defined by the hyperplane "
                    "$\\mathbf{w}^T\\mathbf{x} + w_0 = 0$. "
                    "Please, 1) **Draw** the hyperplane in $\\mathbb{R}^2$ showing the "
                    "**geometric meaning** of $\\mathbf{w}$, $w_0$, and the decision regions "
                    "2) Write the **formula** for the signed distance of a point $\\mathbf{x}$ from the hyperplane"
                ),
                "solution_md": r"""
**1) Drawing & Geometric Meaning in $\mathbb{R}^2$**
- The equation $g(\mathbf{x}) = \mathbf{w}^T\mathbf{x} + w_0 = 0$ defines a separating line (in general, a hyperplane in $\mathbb{R}^n$) dividing the space into two half-spaces (decision regions):
  - Positive region ($+1$): $\mathbf{w}^T\mathbf{x} + w_0 > 0$ (side pointed to by $\mathbf{w}$).
  - Negative region ($-1$): $\mathbf{w}^T\mathbf{x} + w_0 < 0$ (opposite side).
- **$\mathbf{w}$**: is **orthogonal (normal)** to the hyperplane (for any two points $\mathbf{x}_A, \mathbf{x}_B$ on the hyperplane, $\mathbf{w}^T(\mathbf{x}_A - \mathbf{x}_B) = 0$) and points toward the positive half-space.
- **$w_0$ (bias / threshold)**: determines the **offset from the origin**; the signed distance of the hyperplane from the origin $\mathbf{0}$ is $-\frac{w_0}{\|\mathbf{w}\|}$ (so $w_0 = 0 \iff$ hyperplane passes through the origin).

**2) Signed distance of a point $\mathbf{x}$ from the hyperplane**
Decomposing $\mathbf{x} = \mathbf{x}_p + r \frac{\mathbf{w}}{\|\mathbf{w}\|}$ where $\mathbf{x}_p$ is the orthogonal projection onto the hyperplane ($g(\mathbf{x}_p)=0$):
$$r = \frac{\mathbf{w}^T\mathbf{x} + w_0}{\|\mathbf{w}\|} = \frac{g(\mathbf{x})}{\|\mathbf{w}\|}$$
*(Euclidean distance is $|r| = \frac{|\mathbf{w}^T\mathbf{x} + w_0|}{\|\mathbf{w}\|}$).*
""",
                "rubric": [
                    "Disegno in $\\mathbb{R}^2$ con retta separatrice, regioni $+1$/$-1$ e vettore $\\mathbf{w}$ ortogonale rivolto verso la regione positiva.",
                    "Significato geometrico di $\\mathbf{w}$ (normale/orientamento) e $w_0$ (traslazione rispetto all'origine, distanza $-w_0/\\|\\mathbf{w}\\|$).",
                    "Formula esatta della distanza con segno $r = (\\mathbf{w}^T\\mathbf{x} + w_0)/\\|\\mathbf{w}\\|$."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 12 – Unsupervised Learning (VQ & K-Means)",
                "archetype": "Equations + Algorithm",
                "prompt_html": (
                    "Please, 1) Write the <b>Quantization Error (distortion)</b> equation for "
                    "Vector Quantization / K-Means over <i>l</i> patterns and <i>K</i> prototypes "
                    "2) Write the <b>on-line (WTA)</b> and <b>batch</b> K-Means update equations"
                ),
                "prompt_md": (
                    "Please, 1) Write the **Quantization Error (distortion)** equation for "
                    "Vector Quantization / K-Means over $l$ patterns and $K$ prototypes "
                    "2) Write the **on-line (WTA)** and **batch** K-Means update equations"
                ),
                "solution_md": r"""
**1) Quantization Error (Distortion)**
Given $l$ patterns $\{\mathbf{x}_1, \dots, \mathbf{x}_l\}$ and $K$ centroids (prototypes) $\{\mathbf{w}_1, \dots, \mathbf{w}_K\}$:
$$E = \sum_{i=1}^{l}\sum_{j=1}^{K} \|\mathbf{x}_i - \mathbf{w}_j\|^2\, \delta_{winner}(i, j)$$
where $\delta_{winner}(i, j) = 1$ if $j = i^*(\mathbf{x}_i) = \arg\min_k \|\mathbf{x}_i - \mathbf{w}_k\|^2$ and $0$ otherwise.

**2) On-line (WTA) vs Batch K-Means**
- **On-line (Competitive Learning / Winner-Take-All)**: for each extracted pattern $\mathbf{x}_i$, find the winning prototype $i^* = \arg\min_k \|\mathbf{x}_i - \mathbf{w}_k\|^2$ and update **only the winner** (by gradient descent on $E$):
$$\mathbf{w}_{i^*}^{new} = \mathbf{w}_{i^*} + \eta\,(\mathbf{x}_i - \mathbf{w}_{i^*})$$
- **Batch K-Means (Lloyd's algorithm)**: iterate until convergence:
  1. *Assignment step*: assign every $\mathbf{x}_i$ to its nearest centroid $i^*(\mathbf{x}_i) = \arg\min_k \|\mathbf{x}_i - \mathbf{w}_k\|^2$.
  2. *Update step*: recompute each centroid as the mean of its assigned cluster:
$$\mathbf{w}_k = \frac{1}{|\text{cluster}_k|} \sum_{\mathbf{x}_i \in \text{cluster}_k} \mathbf{x}_i$$
""",
                "rubric": [
                    "Equazione esatta dell'errore di quantizzazione $E$ con indicatore $\\delta_{winner}$ (o somma per cluster).",
                    "Regola on-line WTA corretta: $\\Delta\\mathbf{w}_{i^*} = \\eta(\\mathbf{x}_i - \\mathbf{w}_{i^*})$ applicata solo al vincitore.",
                    "Algoritmo batch completo: passo di assegnazione al centroide più vicino + ricalcolo come media del cluster."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 7 – SVM (Soft-Margin)",
                "archetype": "Equations + Geometric Interpretation",
                "prompt_html": (
                    "Please, 1) Write the <b>SVM soft-margin primal problem</b> in <u>mathematical form</u> "
                    "(<b>by equations</b>) "
                    "2) Explain (with a <b>drawing</b>) the geometric meaning of the slack variables "
                    "&xi;<sub><i>i</i></sub> and the role of the hyperparameter <i>C</i>"
                ),
                "prompt_md": (
                    "Please, 1) Write the **SVM soft-margin primal problem** in **mathematical form** "
                    "(**by equations**) "
                    "2) Explain (with a **drawing**) the geometric meaning of the slack variables "
                    "$\\xi_i$ and the role of the hyperparameter $C$"
                ),
                "solution_md": r"""
**1) Soft-Margin SVM Primal Problem**
Find $\mathbf{w}$, $b$, and slack variables $\boldsymbol{\xi} = (\xi_1, \dots, \xi_N)$ that **minimize**:
$$\Psi(\mathbf{w}, \boldsymbol{\xi}) = \frac{1}{2}\mathbf{w}^T\mathbf{w} + C\sum_{i=1}^{N}\xi_i$$
subject to:
$$d_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1 - \xi_i, \qquad \xi_i \ge 0 \qquad \forall i = 1,\dots,N$$

**2) Meaning of $\xi_i$ (with drawing) & Role of $C$**
In the drawing (separating hyperplane $\mathbf{w}^T\mathbf{x}+b = 0$ and margin boundaries $\pm 1$):
- **$\xi_i = 0$**: pattern is correctly classified and lies **on or outside** the margin.
- **$0 < \xi_i < 1$**: pattern is **inside the margin** (violates the margin), but still on the **correct side** of the decision boundary (at $\xi_i = 1$ it lies on the boundary).
- **$\xi_i > 1$**: pattern is **misclassified** (on the wrong side of the separating hyperplane).

**Role of $C > 0$**:
- Regularization hyperparameter controlling the trade-off between **maximizing the margin** ($\frac{1}{2}\|\mathbf{w}\|^2$) and **penalizing margin violations / training errors** ($\sum_i \xi_i$).
- **Small $C$**: wide margin, tolerates more violations $\Rightarrow$ stronger regularization (risk of **underfitting**).
- **Large $C$**: heavily penalizes errors, approaches hard-margin SVM $\Rightarrow$ narrower margin (risk of **overfitting** on noisy data). *(In the dual, $C$ imposes the box constraint $0 \le \alpha_i \le C$).*
""",
                "rubric": [
                    "Problema primale esatto: $\\min \\frac{1}{2}\\mathbf{w}^T\\mathbf{w} + C\\sum_i \\xi_i$ con entrambi i vincoli $d_i(\\mathbf{w}^T\\mathbf{x}_i + b) \\ge 1 - \\xi_i$ e $\\xi_i \\ge 0$.",
                    "Disegno chiaro con i 3 regimi di $\\xi_i$: $\\xi_i=0$ (fuori/sul margine), $0 < \\xi_i < 1$ (dentro il margine, corretto), $\\xi_i > 1$ (errato).",
                    "Ruolo di $C$: compromesso margine vs errori ($C$ basso $\\to$ underfitting, $C$ alto $\\to$ overfitting)."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 3 – Neural Networks (Part 1)",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "Stacking multiple hidden layers with <b>linear activation functions</b> increases "
                    "the representational power (expressivity) of a neural network compared to a single "
                    "linear layer: <u>true or false</u>? Make comments (<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "Stacking multiple hidden layers with **linear activation functions** increases "
                    "the representational power (expressivity) of a neural network compared to a single "
                    "linear layer: **true or false**? Make comments (**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation (Algebraic proof):**
- The composition of linear (or affine) transformations is still a **single linear (affine) transformation**.
- Consider a 2-layer network with linear activations $f(net) = net$:
$$\mathbf{h} = \mathbf{W}^{(1)}\mathbf{x}, \qquad \mathbf{o} = \mathbf{W}^{(2)}\mathbf{h} = \mathbf{W}^{(2)}\mathbf{W}^{(1)}\mathbf{x} = \mathbf{W}_{eq}\mathbf{x}$$
where $\mathbf{W}_{eq} = \mathbf{W}^{(2)}\mathbf{W}^{(1)}$ is an equivalent single-layer weight matrix *(same holds with bias terms: $\mathbf{W}^{(2)}(\mathbf{W}^{(1)}\mathbf{x} + \mathbf{b}^{(1)}) + \mathbf{b}^{(2)} = \mathbf{W}_{eq}\mathbf{x} + \mathbf{b}_{eq}$)*.
- Therefore, a deep network with purely linear activations can only represent **linear functions** (e.g., it still cannot solve XOR).
- **Non-linear activation functions** (e.g., sigmoid, $\tanh$, ReLU) in hidden layers are strictly essential to achieve non-linear decision boundaries and universal approximation.
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Dimostrazione algebrica concisa: la composizione di trasformazioni lineari è lineare ($\\mathbf{W}^{(2)}\\mathbf{W}^{(1)}\\mathbf{x} = \\mathbf{W}_{eq}\\mathbf{x}$).",
                    "Conclusione: le attivazioni non lineari negli strati nascosti sono indispensabili per rappresentare funzioni non lineari (es. XOR)."
                ]
            }
        ]
    },
    {
        "id": 6,
        "code": "06",
        "title": "TEST ML 2026 – Simulation #06",
        "topics_summary": "Shattering & VC-Dim of Hyperplanes, Momentum & Learning Rate Scaling, Double K-Fold CV, SVM Convexity Myth",
        "questions": [
            {
                "num": 1,
                "part": 1,
                "module": "Mod. 6 – SLT & VC-Dimension",
                "archetype": "Definition + Geometric Proof",
                "prompt_html": (
                    "Please, 1) Define <b>shattering</b> and the <b>VC-dimension</b> of a binary "
                    "hypothesis space <i>H</i> "
                    "2) Show (with a <b>drawing</b>) why <i>VC</i>(<i>H</i>) = 3 for linear separators "
                    "(lines) in &Ropf;<sup>2</sup>, and state the general value in &Ropf;<sup><i>n</i></sup>"
                ),
                "prompt_md": (
                    "Please, 1) Define **shattering** and the **VC-dimension** of a binary "
                    "hypothesis space $H$ "
                    "2) Show (with a **drawing**) why $VC(H) = 3$ for linear separators "
                    "(lines) in $\\mathbb{R}^2$, and state the general value in $\\mathbb{R}^n$"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Definizione formale di shattering (tutte le $2^m$ dicotomie) e di VC-dimension (esiste almeno una configurazione di $h$ punti, ma nessuna di $h+1$).",
                    "Disegno e verifica per $m=3$ punti non allineati in $\\mathbb{R}^2$ (tutte le 8 dicotomie separabili).",
                    "Dimostrazione che $m=4$ non è mai frantumabile (quadrilatero convesso $\\to$ XOR; punto interno al triangolo; punti allineati) e generalizzazione $VC = n+1$."
                ]
            },
            {
                "num": 2,
                "part": 1,
                "module": "Mod. 4 – Neural Networks (Part 2)",
                "archetype": "Equations + Optimization Role",
                "prompt_html": (
                    "Please, 1) Write the <b>gradient descent weight update equation with Momentum</b> (&alpha;) "
                    "2) Explain its effect on the optimization trajectory (e.g., narrow valleys / plateaus) "
                    "3) Explain why the learning rate &eta; is scaled by 1/<i>l</i> in batch LMS"
                ),
                "prompt_md": (
                    "Please, 1) Write the **gradient descent weight update equation with Momentum** ($\\alpha$) "
                    "2) Explain its effect on the optimization trajectory (e.g., narrow valleys / plateaus) "
                    "3) Explain why the learning rate $\\eta$ is scaled by $1/l$ in batch LMS"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Equazione esatta del momentum $\\Delta\\mathbf{w}_{new} = -\\eta\\nabla E(\\mathbf{w}) + \\alpha\\Delta\\mathbf{w}_{old}$ con $\\alpha \\in [0, 1)$.",
                    "Effetti: smorza oscillazioni nelle valli strette, accelera su direzioni coerenti/plateau, aiuta a superare piccoli minimi locali.",
                    "Motivazione dello scaling $1/l$: compensa la crescita lineare del gradiente batch con il numero di esempi $l$."
                ]
            },
            {
                "num": 3,
                "part": 2,
                "module": "Mod. 5 – Validation (Formal Schemes)",
                "archetype": "Formal Scheme + Motivation",
                "prompt_html": (
                    "Please, 1) <b>Draw or write</b> the formal scheme of <b>Double (Nested) K-Fold "
                    "Cross-Validation</b> "
                    "2) Explain <b>why</b> two nested loops are strictly necessary and what each loop estimates"
                ),
                "prompt_md": (
                    "Please, 1) **Draw or write** the formal scheme of **Double (Nested) K-Fold "
                    "Cross-Validation** "
                    "2) Explain **why** two nested loops are strictly necessary and what each loop estimates"
                ),
                "solution_md": r"""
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
""",
                "rubric": [
                    "Schema corretto con doppio ciclo annidato: partizione esterna ($TS_k$ e $D_k$) e CV interna esclusivamente su $D_k$.",
                    "Riaddestramento di $m_k^*$ su $D_k$, valutazione su $TS_k$ e media finale sugli outer fold.",
                    "Motivazione chiara: ciclo interno = model selection, ciclo esterno = model assessment imparziale senza data leakage."
                ]
            },
            {
                "num": 4,
                "part": 2,
                "module": "Mod. 7 – SVM (Critical View)",
                "archetype": "True/False + Motivation",
                "prompt_html": (
                    "Because Support Vector Machines solve a <b>convex quadratic optimization problem</b> "
                    "with a unique global minimum, they are immune to overfitting and hyperparameter tuning "
                    "is not critical: <u>true or false</u>? Make comments (<u>motivate your answer</u>)"
                ),
                "prompt_md": (
                    "Because Support Vector Machines solve a **convex quadratic optimization problem** "
                    "with a unique global minimum, they are immune to overfitting and hyperparameter tuning "
                    "is not critical: **true or false**? Make comments (**motivate your answer**)"
                ),
                "solution_md": r"""
**FALSE.**

**Motivation:**
- **Convexity guarantees global optimality of the training objective**, NOT optimal generalization! Finding the exact global minimum of a poorly configured objective still overfits or underfits.
- **Hyperparameters are critical** in practical (soft-margin, kernelized) SVMs:
  - **$C$** controls the trade-off between margin width and training error penalty: a very large $C$ forces the SVM to fit noisy points/outliers (overfitting), while a very small $C$ causes underfitting.
  - **Kernel parameters** (e.g., Gaussian RBF width $\sigma$ or $\gamma = 1/(2\sigma^2)$, or polynomial degree $p$): a very large $\gamma$ (tiny $\sigma$) creates sharp localized bumps around each training example $\Rightarrow$ almost every point becomes a Support Vector and the model severely **overfits** (memorization); a very small $\gamma$ makes the model nearly linear (**underfitting**).
- Therefore, **rigorous model selection** (e.g., grid search on $(C, \gamma)$ via CV) is strictly required for SVMs.
""",
                "rubric": [
                    "Risposta esplicita: **FALSE**.",
                    "Distinzione netta tra ottimo globale del problema di ottimizzazione (convessità) e buona generalizzazione.",
                    "Ruolo critico di $C$ e dei parametri del kernel (es. $\\gamma / \\sigma$ nel kernel RBF o grado del polinomio) con esempi concreti di overfitting/underfitting."
                ]
            }
        ]
    }
]
