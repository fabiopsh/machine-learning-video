# -*- coding: utf-8 -*-
"""Crisp, compact vector SVG plots & diagrams for the 12 ML exam model solutions."""

# Keyed by (exam_id, question_num)
DIAGRAMS_SVG = {
    # Test 01 Q2: Hold-out TR / VL / TS split
    (1, 2): """
<svg viewBox="0 0 280 86" width="245" height="75" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <rect x="8" y="8" width="150" height="24" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>
  <text x="83" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">TR (fit weights w)</text>
  <rect x="158" y="8" width="58" height="24" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
  <text x="187" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">VL</text>
  <rect x="216" y="8" width="56" height="24" fill="#dcfce7" stroke="#166534" stroke-width="1.2"/>
  <text x="244" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">TS</text>
  <path d="M 10 38 L 10 45 L 214 45 L 214 38" fill="none" stroke="#1e3a8a" stroke-width="1.1"/>
  <text x="112" y="57" text-anchor="middle" font-size="9.5" fill="#1e3a8a" font-weight="bold">Model Selection (choose m*)</text>
  <path d="M 218 38 L 218 45 L 270 45 L 270 38" fill="none" stroke="#166534" stroke-width="1.1"/>
  <text x="244" y="57" text-anchor="middle" font-size="9.5" fill="#166534" font-weight="bold">Assessment</text>
  <text x="140" y="75" text-anchor="middle" font-size="8.8" fill="#334155">Retrain m* on TR∪VL (optional) → evaluate ONCE on TS</text>
</svg>
""",

    # Test 02 Q1: tanh(net) plot
    (2, 1): """
<svg viewBox="0 0 210 125" width="180" height="107" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- Axes -->
  <line x1="16" y1="64" x2="196" y2="64" stroke="#334155" stroke-width="1.1"/>
  <polygon points="196,64 190,61 190,67" fill="#334155"/>
  <line x1="105" y1="115" x2="105" y2="10" stroke="#334155" stroke-width="1.1"/>
  <polygon points="105,10 102,16 108,16" fill="#334155"/>
  <!-- Asymptotes -->
  <line x1="20" y1="24" x2="190" y2="24" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3,3"/>
  <line x1="20" y1="104" x2="190" y2="104" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3,3"/>
  <!-- tanh curve -->
  <path d="M 22,103.5 C 55,103 78,100 92,84 C 99,76 102,70 105,64 C 108,58 111,52 118,44 C 132,28 155,25 188,24.5"
        fill="none" stroke="#1d4ed8" stroke-width="2"/>
  <circle cx="105" cy="64" r="2.5" fill="#dc2626"/>
  <!-- Labels -->
  <text x="193" y="76" font-size="10" font-style="italic" fill="#0f172a">net</text>
  <text x="111" y="16" font-size="10" font-style="italic" fill="#0f172a">o = tanh(net)</text>
  <text x="89" y="27" font-size="9.5" fill="#475569">+1</text>
  <text x="88" y="107" font-size="9.5" fill="#475569">−1</text>
  <text x="110" y="75" font-size="9" fill="#dc2626">(0,0), slope=1</text>
</svg>
""",

    # Test 03 Q2: Bias-Variance Trade-off Plot
    (3, 2): """
<svg viewBox="0 0 220 130" width="188" height="111" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <line x1="26" y1="110" x2="206" y2="110" stroke="#334155" stroke-width="1.1"/>
  <polygon points="206,110 200,107 200,113" fill="#334155"/>
  <line x1="26" y1="110" x2="26" y2="12" stroke="#334155" stroke-width="1.1"/>
  <polygon points="26,12 23,18 29,18" fill="#334155"/>
  <!-- Noise floor -->
  <line x1="26" y1="96" x2="198" y2="96" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="198" y="93" text-anchor="end" font-size="8.5" fill="#64748b">Noise σ²</text>
  <!-- Bias^2 decreasing -->
  <path d="M 32,30 Q 75,88 195,104" fill="none" stroke="#2563eb" stroke-width="1.7"/>
  <text x="36" y="42" font-size="9.5" fill="#2563eb" font-weight="bold">Bias²</text>
  <!-- Variance increasing -->
  <path d="M 32,106 Q 130,102 195,30" fill="none" stroke="#16a34a" stroke-width="1.7"/>
  <text x="158" y="66" font-size="9.5" fill="#16a34a" font-weight="bold">Variance</text>
  <!-- Total Error U-curve -->
  <path d="M 32,18 Q 108,108 195,20" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="115" y="25" font-size="9.5" fill="#dc2626" font-weight="bold">Total Error</text>
  <!-- Sweet spot -->
  <line x1="113" y1="64" x2="113" y2="110" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="2,2"/>
  <circle cx="113" cy="64" r="2.6" fill="#dc2626"/>
  <text x="113" y="122" text-anchor="middle" font-size="9" fill="#0f172a">Model Complexity →</text>
  <text x="14" y="62" text-anchor="middle" font-size="9" fill="#0f172a" transform="rotate(-90 14,62)">Error</text>
</svg>
""",

    # Test 04 Q2: Overfitting & Polynomial Degree M
    (4, 2): """
<svg viewBox="0 0 225 130" width="192" height="111" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <line x1="26" y1="108" x2="210" y2="108" stroke="#334155" stroke-width="1.1"/>
  <polygon points="210,108 204,105 204,111" fill="#334155"/>
  <line x1="26" y1="108" x2="26" y2="12" stroke="#334155" stroke-width="1.1"/>
  <polygon points="26,12 23,18 29,18" fill="#334155"/>
  <!-- Training Error -->
  <path d="M 34,36 Q 82,78 135,98 Q 168,105 198,107" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="155" y="99" font-size="9" fill="#2563eb" font-weight="bold">TR error → 0</text>
  <!-- Test Error -->
  <path d="M 34,28 Q 92,98 132,76 Q 168,54 198,18" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="148" y="34" font-size="9" fill="#dc2626" font-weight="bold">TS error</text>
  <!-- Zones -->
  <line x1="108" y1="20" x2="108" y2="108" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="66" y="21" text-anchor="middle" font-size="8.5" fill="#475569">Underfitting</text>
  <text x="164" y="21" text-anchor="middle" font-size="8.5" fill="#475569">Overfitting</text>
  <text x="108" y="120" text-anchor="middle" font-size="9" fill="#0f172a">Polynomial degree M →</text>
  <text x="13" y="60" text-anchor="middle" font-size="9" fill="#0f172a" transform="rotate(-90 13,60)">RMS Error</text>
</svg>
""",

    # Test 05 Q1: Linear Hyperplane in R^2
    (5, 1): """
<svg viewBox="0 0 215 135" width="184" height="115" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- Axes -->
  <line x1="25" y1="112" x2="200" y2="112" stroke="#64748b" stroke-width="1"/>
  <polygon points="200,112 195,109 195,115" fill="#64748b"/>
  <line x1="38" y1="122" x2="38" y2="12" stroke="#64748b" stroke-width="1"/>
  <polygon points="38,12 35,17 41,17" fill="#64748b"/>
  <text x="195" y="124" font-size="9.5" font-style="italic">x₁</text>
  <text x="24" y="19" font-size="9.5" font-style="italic">x₂</text>
  <!-- Hyperplane line -->
  <line x1="48" y1="122" x2="178" y2="20" stroke="#1e3a8a" stroke-width="2"/>
  <text x="130" y="18" font-size="9" font-weight="bold" fill="#1e3a8a">wᵀx + w₀ = 0</text>
  <!-- Normal vector w -->
  <line x1="113" y1="71" x2="141" y2="95" stroke="#dc2626" stroke-width="1.8"/>
  <polygon points="143,97 135,95 140,89" fill="#dc2626"/>
  <text x="145" y="98" font-size="10" font-weight="bold" fill="#dc2626">w ⊥</text>
  <!-- Regions -->
  <text x="164" y="74" font-size="9.5" fill="#166534" font-weight="bold">Region +1</text>
  <text x="164" y="84" font-size="8.2" fill="#166534">(wᵀx+w₀ &gt; 0)</text>
  <text x="48" y="42" font-size="9.5" fill="#991b1b" font-weight="bold">Region −1</text>
  <text x="48" y="52" font-size="8.2" fill="#991b1b">(wᵀx+w₀ &lt; 0)</text>
  <!-- Point x and distance r -->
  <circle cx="152" cy="54" r="2.8" fill="#0f172a"/>
  <line x1="152" y1="54" x2="136" y2="53" stroke="none"/>
  <line x1="152" y1="54" x2="135" y2="53" stroke="none"/>
  <line x1="145" y1="46" x2="164" y2="62" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="164" cy="62" r="2.6" fill="#0f172a"/>
  <text x="169" y="63" font-size="9.5" font-weight="bold">x</text>
  <text x="155" y="48" font-size="8.8" fill="#0f172a">r</text>
  <!-- Origin offset -->
  <circle cx="38" cy="112" r="2" fill="#334155"/>
  <text x="27" y="122" font-size="8.5" fill="#334155">O</text>
</svg>
""",

    # Test 05 Q3: Soft-Margin SVM slack variables
    (5, 3): """
<svg viewBox="0 0 220 128" width="188" height="110" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- Hyperplane & Margins -->
  <line x1="40" y1="118" x2="180" y2="14" stroke="#1e3a8a" stroke-width="2"/>
  <line x1="16" y1="98" x2="145" y2="4" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="68" y1="124" x2="202" y2="25" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="172" y="13" font-size="8.5" fill="#1e3a8a" font-weight="bold">0</text>
  <text x="142" y="12" font-size="8.2" fill="#475569">−1</text>
  <text x="197" y="24" font-size="8.2" fill="#475569">+1</text>
  <!-- Class +1 points (blue circles) -->
  <circle cx="155" cy="86" r="3.5" fill="#2563eb"/>
  <text x="162" y="90" font-size="8.5" fill="#1e3a8a">ξ=0 (ok)</text>
  <circle cx="132" cy="76" r="3.5" fill="#2563eb" stroke="#0f172a" stroke-width="1"/>
  <!-- Inside margin +1 point: 0 < xi < 1 -->
  <circle cx="118" cy="68" r="3.5" fill="#2563eb"/>
  <line x1="118" y1="68" x2="128" y2="80" stroke="#d97706" stroke-width="1.3"/>
  <text x="130" y="106" font-size="8.3" fill="#b45309">0&lt;ξ&lt;1</text>
  <line x1="123" y1="75" x2="132" y2="97" stroke="#b45309" stroke-width="0.7"/>
  <!-- Misclassified +1 point on -1 side: xi > 1 -->
  <circle cx="72" cy="52" r="3.8" fill="#2563eb" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="72" y1="52" x2="108" y2="94" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="2,2"/>
  <text x="20" y="45" font-size="8.5" fill="#dc2626" font-weight="bold">ξ &gt; 1 (error)</text>
  <!-- Class -1 points (red crosses) -->
  <text x="48" y="34" font-size="11" fill="#dc2626" font-weight="bold">×</text>
  <text x="78" y="28" font-size="11" fill="#dc2626" font-weight="bold">×</text>
  <text x="28" y="72" font-size="11" fill="#dc2626" font-weight="bold">×</text>
</svg>
""",

    # Test 06 Q1: VC-dim = 3 in R^2
    (6, 1): """
<svg viewBox="0 0 245 102" width="212" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- Left: 3 points shattered -->
  <rect x="4" y="4" width="110" height="94" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="59" y="17" text-anchor="middle" font-size="9" font-weight="bold" fill="#166534">m = 3: Shattered ✓</text>
  <circle cx="59" cy="34" r="4" fill="#2563eb"/>
  <circle cx="32" cy="76" r="4" fill="#dc2626"/>
  <circle cx="86" cy="76" r="4" fill="#dc2626"/>
  <line x1="20" y1="53" x2="98" y2="53" stroke="#166534" stroke-width="1.6"/>
  <text x="59" y="92" text-anchor="middle" font-size="8.2" fill="#475569">All 2³=8 labelings ok</text>
  <!-- Right: 4 points XOR not shattered -->
  <rect x="128" y="4" width="113" height="94" rx="4" fill="#fef2f2" stroke="#fecaca" stroke-width="1"/>
  <text x="184" y="17" text-anchor="middle" font-size="9" font-weight="bold" fill="#991b1b">m = 4: Not shattered ✗</text>
  <circle cx="154" cy="34" r="4" fill="#2563eb"/>
  <circle cx="214" cy="76" r="4" fill="#2563eb"/>
  <circle cx="214" cy="34" r="4" fill="#dc2626"/>
  <circle cx="154" cy="76" r="4" fill="#dc2626"/>
  <text x="184" y="59" text-anchor="middle" font-size="9" fill="#991b1b" font-weight="bold">XOR</text>
  <text x="184" y="92" text-anchor="middle" font-size="8.2" fill="#7f1d1d">No single line separates</text>
</svg>
""",

    # Test 06 Q3: Double (Nested) K-Fold CV
    (6, 3): r"""
<svg viewBox="0 0 265 104" width="230" height="90" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <text x="6" y="13" font-size="9" font-weight="bold" fill="#1e3a8a">Outer Loop (k = 1..K_out): Model Assessment</text>
  <rect x="6" y="19" width="204" height="20" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.1"/>
  <text x="108" y="33" text-anchor="middle" font-size="9.5" fill="#1e3a8a" font-weight="bold">D_k = D \ F_k (Dev set)</text>
  <rect x="210" y="19" width="49" height="20" fill="#dcfce7" stroke="#166534" stroke-width="1.1"/>
  <text x="234" y="33" text-anchor="middle" font-size="9.5" fill="#166534" font-weight="bold">TS_k</text>
  <!-- Zoom into inner loop -->
  <line x1="6" y1="39" x2="18" y2="54" stroke="#92400e" stroke-width="0.9" stroke-dasharray="2,2"/>
  <line x1="210" y1="39" x2="200" y2="54" stroke="#92400e" stroke-width="0.9" stroke-dasharray="2,2"/>
  <rect x="18" y="54" width="182" height="44" rx="3" fill="#fffbeb" stroke="#b45309" stroke-width="1.1"/>
  <text x="109" y="67" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#92400e">Inner K_in-Fold CV on D_k (Model Selection)</text>
  <rect x="28" y="73" width="122" height="16" fill="#e0f2fe" stroke="#0369a1" stroke-width="0.9"/>
  <text x="89" y="84" text-anchor="middle" font-size="8.5" fill="#0369a1">Inner TR</text>
  <rect x="150" y="73" width="40" height="16" fill="#fef3c7" stroke="#b45309" stroke-width="0.9"/>
  <text x="170" y="84" text-anchor="middle" font-size="8.5" fill="#92400e">VL</text>
  <text x="234" y="75" text-anchor="middle" font-size="8.2" fill="#166534">Eval m_k*</text>
  <text x="234" y="86" text-anchor="middle" font-size="8.2" fill="#166534">→ e_k</text>
</svg>
""",

    # Test 07 Q1: 1-NN Voronoi Tessellation
    (7, 1): """
<svg viewBox="0 0 210 120" width="178" height="102" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <rect x="10" y="8" width="190" height="96" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
  <!-- Voronoi cell edges -->
  <line x1="72" y1="8" x2="88" y2="52" stroke="#94a3b8" stroke-width="1"/>
  <line x1="10" y1="62" x2="88" y2="52" stroke="#94a3b8" stroke-width="1"/>
  <line x1="88" y1="52" x2="128" y2="66" stroke="#94a3b8" stroke-width="1"/>
  <line x1="128" y1="66" x2="142" y2="8" stroke="#94a3b8" stroke-width="1"/>
  <line x1="128" y1="66" x2="200" y2="58" stroke="#94a3b8" stroke-width="1"/>
  <line x1="88" y1="52" x2="82" y2="104" stroke="#94a3b8" stroke-width="1"/>
  <!-- Bold piecewise-linear decision boundary -->
  <polyline points="72,8 88,52 128,66 200,58" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <!-- Class + (blue) top-right, Class - (red) bottom-left -->
  <circle cx="44" cy="34" r="3.8" fill="#dc2626"/>
  <circle cx="48" cy="84" r="3.8" fill="#dc2626"/>
  <circle cx="118" cy="88" r="3.8" fill="#dc2626"/>
  <circle cx="112" cy="32" r="3.8" fill="#2563eb"/>
  <circle cx="170" cy="32" r="3.8" fill="#2563eb"/>
  <text x="105" y="116" text-anchor="middle" font-size="8.5" fill="#334155">1-NN Voronoi cells &amp; piecewise-linear boundary</text>
</svg>
""",

    # Test 07 Q3: Echo State Network Architecture
    (7, 3): """
<svg viewBox="0 0 265 92" width="230" height="80" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- Input -->
  <rect x="6" y="30" width="40" height="28" rx="4" fill="#f1f5f9" stroke="#334155" stroke-width="1.2"/>
  <text x="26" y="48" text-anchor="middle" font-size="10" font-weight="bold">u(t)</text>
  <!-- W_in arrow -->
  <line x1="46" y1="44" x2="82" y2="44" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3,2"/>
  <polygon points="84,44 78,41 78,47" fill="#64748b"/>
  <text x="64" y="37" text-anchor="middle" font-size="8.5" fill="#475569">W_in</text>
  <text x="64" y="56" text-anchor="middle" font-size="7.5" fill="#64748b">(fixed)</text>
  <!-- Reservoir -->
  <ellipse cx="132" cy="44" rx="46" ry="30" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.4"/>
  <text x="132" y="40" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">Reservoir x(t)</text>
  <text x="132" y="53" text-anchor="middle" font-size="8.2" fill="#1e3a8a">Ŵ random, fixed</text>
  <text x="132" y="64" text-anchor="middle" font-size="7.8" fill="#1e40af">ρ(Ŵ) &lt; 1 (ESP)</text>
  <!-- W_out arrow -->
  <line x1="178" y1="44" x2="214" y2="44" stroke="#dc2626" stroke-width="1.8"/>
  <polygon points="216,44 210,41 210,47" fill="#dc2626"/>
  <text x="196" y="36" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#dc2626">W_out</text>
  <text x="196" y="56" text-anchor="middle" font-size="7.5" fill="#dc2626">(trained)</text>
  <!-- Output -->
  <rect x="218" y="30" width="40" height="28" rx="4" fill="#fee2e2" stroke="#991b1b" stroke-width="1.2"/>
  <text x="238" y="48" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b">y(t)</text>
</svg>
""",

    # Test 08 Q1: ROC Curve
    (8, 1): """
<svg viewBox="0 0 185 130" width="162" height="114" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <rect x="34" y="14" width="120" height="92" fill="#f8fafc" stroke="#334155" stroke-width="1.1"/>
  <!-- Random diagonal -->
  <line x1="34" y1="106" x2="154" y2="14" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="86" y="78" font-size="8" fill="#64748b" transform="rotate(-37 86,78)">Random (AUC=0.5)</text>
  <!-- Good ROC curve -->
  <path d="M 34,106 Q 42,24 154,14" fill="none" stroke="#1d4ed8" stroke-width="2"/>
  <text x="78" y="46" font-size="8.6" fill="#1d4ed8" font-weight="bold">Classifier</text>
  <!-- Ideal point (0,1) -->
  <circle cx="34" cy="14" r="3.2" fill="#16a34a"/>
  <text x="41" y="12" font-size="8.5" fill="#166534" font-weight="bold">Ideal (0,1)</text>
  <!-- Axis labels -->
  <text x="28" y="18" text-anchor="end" font-size="8.5">1</text>
  <text x="28" y="109" text-anchor="end" font-size="8.5">0</text>
  <text x="154" y="117" text-anchor="middle" font-size="8.5">1</text>
  <text x="94" y="124" text-anchor="middle" font-size="9" font-weight="bold">FPR (1 − Spec.)</text>
  <text x="13" y="60" text-anchor="middle" font-size="9" font-weight="bold" transform="rotate(-90 13,60)">TPR (Recall)</text>
</svg>
""",

    # Test 08 Q2: Early Stopping TR & VL curves
    (8, 2): """
<svg viewBox="0 0 215 125" width="184" height="107" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <line x1="26" y1="104" x2="202" y2="104" stroke="#334155" stroke-width="1.1"/>
  <polygon points="202,104 196,101 196,107" fill="#334155"/>
  <line x1="26" y1="104" x2="26" y2="12" stroke="#334155" stroke-width="1.1"/>
  <polygon points="26,12 23,18 29,18" fill="#334155"/>
  <!-- TR curve -->
  <path d="M 32,26 Q 75,78 194,96" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="166" y="91" font-size="9" fill="#2563eb" font-weight="bold">TR</text>
  <!-- VL curve -->
  <path d="M 32,22 Q 86,88 122,68 Q 160,50 194,28" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="168" y="34" font-size="9" fill="#dc2626" font-weight="bold">VL</text>
  <!-- Optimal stop t* -->
  <line x1="108" y1="18" x2="108" y2="104" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/>
  <circle cx="108" cy="70" r="3" fill="#16a34a"/>
  <text x="108" y="116" text-anchor="middle" font-size="9" fill="#166534" font-weight="bold">t* (Stop)</text>
  <text x="172" y="116" text-anchor="middle" font-size="8.5" fill="#0f172a">Epochs →</text>
  <text x="13" y="58" text-anchor="middle" font-size="9" transform="rotate(-90 13,58)">Error</text>
</svg>
""",

    # Test 09 Q3: SRM Plot
    (9, 3): """
<svg viewBox="0 0 225 128" width="192" height="109" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <line x1="26" y1="106" x2="210" y2="106" stroke="#334155" stroke-width="1.1"/>
  <polygon points="210,106 204,103 204,109" fill="#334155"/>
  <line x1="26" y1="106" x2="26" y2="12" stroke="#334155" stroke-width="1.1"/>
  <polygon points="26,12 23,18 29,18" fill="#334155"/>
  <!-- R_emp decreasing -->
  <path d="M 34,34 Q 82,86 196,100" fill="none" stroke="#2563eb" stroke-width="1.7"/>
  <text x="40" y="54" font-size="9" fill="#2563eb" font-weight="bold">R_emp</text>
  <!-- Confidence term epsilon increasing -->
  <path d="M 34,101 Q 124,95 196,34" fill="none" stroke="#16a34a" stroke-width="1.7"/>
  <text x="158" y="75" font-size="9" fill="#16a34a" font-weight="bold">ε(VC)</text>
  <!-- Guaranteed Risk Bound -->
  <path d="M 34,24 Q 112,92 196,20" fill="none" stroke="#dc2626" stroke-width="2"/>
  <text x="116" y="22" font-size="9" fill="#dc2626" font-weight="bold">Bound R_emp + ε</text>
  <!-- Optimal H* -->
  <line x1="112" y1="56" x2="112" y2="106" stroke="#dc2626" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="112" cy="56" r="2.8" fill="#dc2626"/>
  <text x="112" y="118" text-anchor="middle" font-size="8.8" fill="#dc2626" font-weight="bold">H* (SRM)</text>
  <text x="180" y="118" text-anchor="middle" font-size="8.5">VC →</text>
  <text x="13" y="60" text-anchor="middle" font-size="9" transform="rotate(-90 13,60)">Risk</text>
</svg>
""",

    # Test 10 Q1: ReLU Plot
    (10, 1): """
<svg viewBox="0 0 195 115" width="166" height="98" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <line x1="18" y1="90" x2="182" y2="90" stroke="#334155" stroke-width="1.1"/>
  <polygon points="182,90 176,87 176,93" fill="#334155"/>
  <line x1="95" y1="106" x2="95" y2="10" stroke="#334155" stroke-width="1.1"/>
  <polygon points="95,10 92,16 98,16" fill="#334155"/>
  <!-- ReLU curve -->
  <polyline points="24,90 95,90 170,15" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>
  <circle cx="95" cy="90" r="2.6" fill="#dc2626"/>
  <text x="176" y="102" font-size="9.5" font-style="italic">x</text>
  <text x="102" y="18" font-size="9.5" font-style="italic">f(x) = max(0,x)</text>
  <text x="52" y="82" font-size="8.5" fill="#475569">f'(x)=0</text>
  <text x="138" y="60" font-size="8.5" fill="#1d4ed8" font-weight="bold">slope = 1</text>
</svg>
""",

    # Test 10 Q2: Simple RNN Unfolding (BPTT)
    (10, 2): """
<svg viewBox="0 0 265 92" width="230" height="80" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- 3 unfolded steps -->
  <rect x="18" y="34" width="44" height="24" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>
  <text x="40" y="50" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">x(t−1)</text>
  <rect x="108" y="34" width="44" height="24" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>
  <text x="130" y="50" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">x(t)</text>
  <rect x="198" y="34" width="44" height="24" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>
  <text x="220" y="50" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">x(t+1)</text>
  <!-- Horizontal recurrent shared weights -->
  <line x1="62" y1="46" x2="106" y2="46" stroke="#dc2626" stroke-width="1.5"/>
  <polygon points="108,46 102,43 102,49" fill="#dc2626"/>
  <text x="85" y="40" text-anchor="middle" font-size="8.5" fill="#dc2626" font-weight="bold">Ŵ</text>
  <line x1="152" y1="46" x2="196" y2="46" stroke="#dc2626" stroke-width="1.5"/>
  <polygon points="198,46 192,43 192,49" fill="#dc2626"/>
  <text x="175" y="40" text-anchor="middle" font-size="8.5" fill="#dc2626" font-weight="bold">Ŵ</text>
  <!-- Inputs below -->
  <line x1="40" y1="76" x2="40" y2="60" stroke="#334155" stroke-width="1.2"/>
  <polygon points="40,58 37,63 43,63" fill="#334155"/>
  <text x="40" y="87" text-anchor="middle" font-size="8.8">l(t−1)</text>
  <line x1="130" y1="76" x2="130" y2="60" stroke="#334155" stroke-width="1.2"/>
  <polygon points="130,58 127,63 133,63" fill="#334155"/>
  <text x="130" y="87" text-anchor="middle" font-size="8.8">l(t)</text>
  <line x1="220" y1="76" x2="220" y2="60" stroke="#334155" stroke-width="1.2"/>
  <polygon points="220,58 217,63 223,63" fill="#334155"/>
  <text x="220" y="87" text-anchor="middle" font-size="8.8">l(t+1)</text>
  <!-- Outputs above -->
  <line x1="40" y1="34" x2="40" y2="18" stroke="#166534" stroke-width="1.2"/>
  <polygon points="40,16 37,21 43,21" fill="#166534"/>
  <text x="40" y="12" text-anchor="middle" font-size="8.5" fill="#166534">y(t−1)</text>
  <line x1="130" y1="34" x2="130" y2="18" stroke="#166534" stroke-width="1.2"/>
  <polygon points="130,16 127,21 133,21" fill="#166534"/>
  <text x="130" y="12" text-anchor="middle" font-size="8.5" fill="#166534">y(t)</text>
  <line x1="220" y1="34" x2="220" y2="18" stroke="#166534" stroke-width="1.2"/>
  <polygon points="220,16 217,21 223,21" fill="#166534"/>
  <text x="220" y="12" text-anchor="middle" font-size="8.5" fill="#166534">y(t+1)</text>
</svg>
""",

    # Test 11 Q1: XOR -> Transformed Hidden Space
    (11, 1): """
<svg viewBox="0 0 250 102" width="215" height="88" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- Input space -->
  <text x="52" y="12" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#991b1b">Input (x₁,x₂): non-lin.</text>
  <line x1="22" y1="84" x2="92" y2="84" stroke="#64748b" stroke-width="1"/>
  <line x1="22" y1="84" x2="22" y2="20" stroke="#64748b" stroke-width="1"/>
  <circle cx="28" cy="78" r="4" fill="#dc2626"/>
  <circle cx="76" cy="30" r="4" fill="#dc2626"/>
  <circle cx="76" cy="78" r="4" fill="#2563eb"/>
  <circle cx="28" cy="30" r="4" fill="#2563eb"/>
  <text x="28" y="95" text-anchor="middle" font-size="7.8">(0,0)</text>
  <text x="76" y="95" text-anchor="middle" font-size="7.8">(1,0)</text>
  <!-- Mapping arrow -->
  <line x1="102" y1="54" x2="132" y2="54" stroke="#1e3a8a" stroke-width="1.5"/>
  <polygon points="134,54 128,51 128,57" fill="#1e3a8a"/>
  <text x="118" y="47" text-anchor="middle" font-size="8.5" fill="#1e3a8a" font-weight="bold">Φ(x)</text>
  <!-- Hidden space (h1=AND, h2=OR) -->
  <text x="192" y="12" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#166534">Hidden (h₁,h₂): linear ✓</text>
  <line x1="152" y1="84" x2="228" y2="84" stroke="#64748b" stroke-width="1"/>
  <line x1="152" y1="84" x2="152" y2="20" stroke="#64748b" stroke-width="1"/>
  <circle cx="158" cy="78" r="4" fill="#dc2626"/>
  <circle cx="212" cy="30" r="4" fill="#dc2626"/>
  <circle cx="158" cy="30" r="4.8" fill="#2563eb"/>
  <line x1="148" y1="54" x2="190" y2="20" stroke="#166534" stroke-width="1.8"/>
  <text x="180" y="95" text-anchor="middle" font-size="7.8">h₁=AND, h₂=OR</text>
</svg>
""",

    # Test 11 Q2: 1D Convolution diagram
    (11, 2): """
<svg viewBox="0 0 240 88" width="206" height="76" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- Input cells -->
  <rect x="12" y="56" width="42" height="22" fill="#f1f5f9" stroke="#475569"/>
  <text x="33" y="71" text-anchor="middle" font-size="9">x_(t−2)</text>
  <rect x="54" y="56" width="42" height="22" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.3"/>
  <text x="75" y="71" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e3a8a">x_(t−1)</text>
  <rect x="96" y="56" width="42" height="22" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.3"/>
  <text x="117" y="71" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e3a8a">x_t</text>
  <rect x="138" y="56" width="42" height="22" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.3"/>
  <text x="159" y="71" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e3a8a">x_(t+1)</text>
  <rect x="180" y="56" width="42" height="22" fill="#f1f5f9" stroke="#475569"/>
  <text x="201" y="71" text-anchor="middle" font-size="9">x_(t+2)</text>
  <!-- Output unit -->
  <rect x="92" y="6" width="50" height="22" rx="4" fill="#dcfce7" stroke="#166534" stroke-width="1.3"/>
  <text x="117" y="21" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">out_t</text>
  <!-- Shared weights -->
  <line x1="75" y1="56" x2="105" y2="28" stroke="#dc2626" stroke-width="1.3"/>
  <text x="80" y="42" font-size="8.5" fill="#dc2626" font-weight="bold">w₁</text>
  <line x1="117" y1="56" x2="117" y2="28" stroke="#dc2626" stroke-width="1.3"/>
  <text x="122" y="44" font-size="8.5" fill="#dc2626" font-weight="bold">w₂</text>
  <line x1="159" y1="56" x2="129" y2="28" stroke="#dc2626" stroke-width="1.3"/>
  <text x="148" y="42" font-size="8.5" fill="#dc2626" font-weight="bold">w₃</text>
</svg>
""",

    # Test 11 Q3: SVR epsilon-insensitive loss plot
    (11, 3): """
<svg viewBox="0 0 210 112" width="180" height="96" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <line x1="16" y1="88" x2="196" y2="88" stroke="#334155" stroke-width="1.1"/>
  <polygon points="196,88 190,85 190,91" fill="#334155"/>
  <line x1="105" y1="102" x2="105" y2="10" stroke="#334155" stroke-width="1.1"/>
  <polygon points="105,10 102,16 108,16" fill="#334155"/>
  <!-- Epsilon-insensitive loss curve -->
  <polyline points="25,22 78,88 132,88 185,22" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="78" cy="88" r="2.5" fill="#dc2626"/>
  <circle cx="132" cy="88" r="2.5" fill="#dc2626"/>
  <text x="78" y="100" text-anchor="middle" font-size="9" fill="#dc2626">−ε</text>
  <text x="132" y="100" text-anchor="middle" font-size="9" fill="#dc2626">+ε</text>
  <text x="105" y="81" text-anchor="middle" font-size="8.2" fill="#166534">0 loss (ε-tube)</text>
  <text x="190" y="100" font-size="9" font-style="italic">d−y</text>
  <text x="111" y="18" font-size="9.2" font-style="italic">L_ε(d,y)</text>
</svg>
""",

    # Test 12 Q3: L2 (Circle) vs L1 (Diamond) Geometry
    (12, 3): """
<svg viewBox="0 0 250 118" width="218" height="103" xmlns="http://www.w3.org/2000/svg" font-family="Calibri, Arial, sans-serif">
  <!-- LEFT: L2 Circle -->
  <text x="60" y="12" text-anchor="middle" font-size="9" font-weight="bold" fill="#1e3a8a">L₂ (Ridge): smooth</text>
  <line x1="12" y1="74" x2="112" y2="74" stroke="#94a3b8" stroke-width="0.9"/>
  <line x1="56" y1="112" x2="56" y2="18" stroke="#94a3b8" stroke-width="0.9"/>
  <circle cx="56" cy="74" r="26" fill="#dbeafe" fill-opacity="0.65" stroke="#1e3a8a" stroke-width="1.5"/>
  <ellipse cx="86" cy="36" rx="22" ry="11" transform="rotate(-28 86,36)" fill="none" stroke="#dc2626" stroke-width="1.1"/>
  <ellipse cx="86" cy="36" rx="34" ry="18" transform="rotate(-28 86,36)" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <circle cx="86" cy="36" r="2" fill="#dc2626"/>
  <circle cx="71" cy="52" r="3" fill="#16a34a"/>
  <text x="90" y="31" font-size="8" fill="#dc2626">ŵ</text>
  <text x="62" y="114" text-anchor="middle" font-size="7.8" fill="#334155">w₁,w₂ ≠ 0 (off axis)</text>

  <!-- RIGHT: L1 Diamond -->
  <text x="190" y="12" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">L₁ (Lasso): sparse ✓</text>
  <line x1="138" y1="74" x2="238" y2="74" stroke="#94a3b8" stroke-width="0.9"/>
  <line x1="184" y1="112" x2="184" y2="18" stroke="#94a3b8" stroke-width="0.9"/>
  <polygon points="184,46 212,74 184,102 156,74" fill="#fef3c7" fill-opacity="0.75" stroke="#b45309" stroke-width="1.5"/>
  <ellipse cx="212" cy="34" rx="18" ry="10" transform="rotate(-25 212,34)" fill="none" stroke="#dc2626" stroke-width="1.1"/>
  <ellipse cx="212" cy="34" rx="31" ry="17" transform="rotate(-25 212,34)" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <circle cx="212" cy="34" r="2" fill="#dc2626"/>
  <circle cx="184" cy="46" r="3.2" fill="#16a34a"/>
  <text x="216" y="29" font-size="8" fill="#dc2626">ŵ</text>
  <text x="190" y="114" text-anchor="middle" font-size="7.8" fill="#166534" font-weight="bold">Corner hit → w₁ = 0</text>
</svg>
""",
}
