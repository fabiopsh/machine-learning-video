# Machine Learning — Note mirate per l'esame scritto

Appunti LaTeX costruiti con lo stesso stile grafico e redazionale di `note_migliorate/`, ma tagliati in modo lineare e mirato per comprendere e risolvere al 100% tutte le **48 domande delle 12 simulazioni** in `simulazioni_esame/` più le **4 domande della demo ufficiale** del corso (Prof. Alessio Micheli, Università di Pisa).

## Criteri di costruzione
- **Zero materiale marginale**: omessi cenni storici, aneddoti, metodi non richiesti nelle simulazioni e cataloghi di nomi senza spiegazione.
- **Ordine lineare di studio**: ogni concetto è definito una sola volta prima di essere usato, con rimandi diretti alle simulazioni (`[T01 Q1]`, …, `[T12 Q4]`, `[Demo]`).
- **Notazione coerente + varianti d'esame**: notazione unificata come in `note_migliorate` v2, con segnalazione esplicita delle varianti usate nei testi d'esame (es. $y_p$ vs $d_p$, $N$ vs $l$, $\mathbf{x}(t)$ vs $\mathbf{h}(t)$ nelle RNN, $\mathbf{L}_v$ vs $\mathbf{x}_v$ nei grafi).
- **Grafici vettoriali in LaTeX**: tutti i grafici e gli schemi richiesti dagli esercizi sono disegnati in TikZ / pgfplots.

## Compilazione

Richiede [tectonic](https://tectonic-typesetting.github.io):

```bash
./build.sh
```

Output atteso: `Machine_Learning_Note_Esame_v1.pdf` (numero letto da `versione.tex`).

## Mappa dei capitoli e copertura delle simulazioni

| Cap. | Titolo | Domande coperte |
|---|---|---|
| 0 | Notazione e mappa delle simulazioni | Simboli, varianti d'esame e mappa T01–T12 + demo |
| 1 | Apprendimento, bias induttivo, loss e metriche | `T02 Q4`, `T04 Q2`, `T08 Q1`, `T12 Q1` |
| 2 | Modelli lineari, regolarizzazione $L_2$/$L_1$ e limiti lineari | `T01 Q1`, `T03 Q1`, `T05 Q1`, `T11 Q1`, `T12 Q3` |
| 3 | K-Nearest Neighbors | `T07 Q1`, `T07 Q4` (parte $K$) |
| 4 | Statistical Learning Theory e VC-Dimension | `T01 Q4`, `T02 Q2`, `T06 Q1`, `T09 Q3` |
| 5 | Bias–Varianza ed Ensemble | `T03 Q2`, `T07 Q4`, `T10 Q3` |
| 6 | Validazione: Selection, Assessment e Double CV | `T01 Q2`, `T04 Q4`, `T06 Q3` |
| 7 | Dal neurone al Perceptron e alle attivazioni sigmoidali | `Demo` (sigmoide), `T02 Q1`, `T07 Q2` |
| 8 | Multi-Layer Perceptron e Backpropagation | `T04 Q1`, `T05 Q4`, `T09 Q1` |
| 9 | Addestramento pratico delle reti neurali | `T03 Q4`, `T06 Q2`, `T08 Q2`, `T12 Q2` |
| 10 | Support Vector Machines, Kernel e SVR | `Demo` (primale), `T02 Q3`, `T05 Q3`, `T06 Q4`, `T08 Q3`, `T11 Q3`, `T12 Q4` |
| 11 | CNN, Deep Learning e Reti Randomizzate | `T01 Q3`, `T11 Q2`, `T04 Q3`, `T09 Q4`, `T10 Q1`, `Demo` (deep/shallow), `T09 Q2` |
| 12 | Apprendimento non supervisionato: VQ, K-Means e SOM | `T03 Q3`, `T05 Q2`, `T10 Q4` |
| 13 | Reti ricorrenti (RNN, ESN) e Grafi (DGN / GNN) | `Demo` (RNN), `T10 Q2`, `T07 Q3`, `T08 Q4`, `T11 Q4` |
