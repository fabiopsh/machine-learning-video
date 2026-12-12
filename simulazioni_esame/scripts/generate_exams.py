# -*- coding: utf-8 -*-
"""
Generate 12 demo-faithful ML written exam simulation PDFs (A4, 2 pages front & back, 4 questions each),
plus 12 matching 2-page A4 Solution PDFs (same exam layout with KaTeX math, SVG plots, and grading checklist),
plus Markdown solution sheets and a coverage README.
"""

import html as html_lib
import os
import re
import sys
import subprocess
import tempfile
import urllib.parse
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
BASE_DIR = SCRIPT_DIR.parent
COMPITI_DIR = BASE_DIR / "compiti"
SOLUZIONI_DIR = BASE_DIR / "soluzioni"

sys.path.insert(0, str(SCRIPT_DIR))
from exams_data_01_06 import EXAMS_01_06
from exams_data_07_12 import EXAMS_07_12
from solution_diagrams import DIAGRAMS_SVG

ALL_EXAMS = EXAMS_01_06 + EXAMS_07_12


def find_browser() -> str:
    candidates = [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ]
    for path in candidates:
        if os.path.exists(path):
            return path
    raise FileNotFoundError("Neither Chrome nor Edge was found for headless PDF generation.")


def build_grid_svg_data_uri(stroke: str = "#9e9e9e", width: str = "0.75") -> str:
    """Fine dotted/dashed light-gray square grid (3.6mm spacing) matching the demo PDF."""
    svg = (
        "<svg xmlns='http://www.w3.org/2000/svg' width='13.6' height='13.6'>"
        f"<path d='M 13.6 0 L 0 0 0 13.6' fill='none' stroke='{stroke}' "
        f"stroke-width='{width}' stroke-dasharray='1.3,1.4'/>"
        "</svg>"
    )
    return "data:image/svg+xml," + urllib.parse.quote(svg)


def md_to_html_with_math(md_text: str) -> str:
    """Lightweight Markdown -> HTML converter preserving $$...$$ and $...$ for KaTeX."""
    math_tokens = []

    def stash_math(match):
        idx = len(math_tokens)
        math_tokens.append(match.group(0))
        return f"@@MATH_{idx}@@"

    # Stash display math first, then inline math
    text = re.sub(r"\$\$(.*?)\$\$", stash_math, md_text.strip(), flags=re.S)
    text = re.sub(r"(?<!\$)\$(?!\$)(.+?)(?<!\$)\$(?!\$)", stash_math, text, flags=re.S)

    def fmt_inline(s: str) -> str:
        s = html_lib.escape(s)
        s = s.replace(r"\*", "*")
        s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
        s = re.sub(r"\*(.+?)\*", r"<i>\1</i>", s)
        return s

    lines = text.splitlines()
    out = []
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        # Markdown table
        if stripped.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s\-:|]+\|$", lines[i + 1].strip()):
            headers = [c.strip() for c in stripped.strip("|").split("|")]
            out.append("<table class='sol-table'><thead><tr>" + "".join(f"<th>{fmt_inline(h)}</th>" for h in headers) + "</tr></thead><tbody>")
            i += 2
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                out.append("<tr>" + "".join(f"<td>{fmt_inline(c)}</td>" for c in cells) + "</tr>")
                i += 1
            out.append("</tbody></table>")
            continue

        # Unordered list (supports 1 level of nesting)
        if re.match(r"^\s*-\s+", line):
            out.append("<ul class='sol-ul'>")
            while i < len(lines) and re.match(r"^\s*-\s+", lines[i]):
                indent = len(lines[i]) - len(lines[i].lstrip())
                item = re.sub(r"^\s*-\s+", "", lines[i])
                cls = " class='sub-li'" if indent >= 2 else ""
                out.append(f"<li{cls}>{fmt_inline(item)}</li>")
                i += 1
            out.append("</ul>")
            continue

        # Ordered list
        if re.match(r"^\s*\d+\.\s+", line):
            out.append("<ol class='sol-ol'>")
            while i < len(lines) and re.match(r"^\s*\d+\.\s+", lines[i]):
                indent = len(lines[i]) - len(lines[i].lstrip())
                item = re.sub(r"^\s*\d+\.\s+", "", lines[i])
                cls = " class='sub-li'" if indent >= 2 else ""
                out.append(f"<li{cls}>{fmt_inline(item)}</li>")
                i += 1
            out.append("</ol>")
            continue

        # Standalone display math paragraph
        if re.fullmatch(r"@@MATH_\d+@@", stripped):
            out.append(f"<div class='math-block'>{stripped}</div>")
            i += 1
            continue

        # Normal paragraph (merge consecutive plain lines)
        para_lines = [stripped]
        i += 1
        while i < len(lines):
            nxt = lines[i].strip()
            if (not nxt or nxt.startswith("|") or re.match(r"^\s*-\s+", lines[i])
                    or re.match(r"^\s*\d+\.\s+", lines[i]) or re.fullmatch(r"@@MATH_\d+@@", nxt)):
                break
            para_lines.append(nxt)
            i += 1
        out.append("<p class='sol-p'>" + fmt_inline(" ".join(para_lines)) + "</p>")

    html_out = "\n".join(out)

    # Restore math tokens (escape <, >, & inside LaTeX safely for HTML parser while keeping TeX intact)
    for idx, tok in enumerate(math_tokens):
        safe_tok = tok.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        html_out = html_out.replace(f"@@MATH_{idx}@@", safe_tok)

    return html_out


def render_exam_html(exam: dict) -> str:
    grid_uri = build_grid_svg_data_uri(stroke="#9e9e9e", width="0.75")
    q1, q2, q3, q4 = exam["questions"]
    code = exam["code"]
    title = exam["title"]

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>{title}</title>
<style>
  @page {{
    size: A4 portrait;
    margin: 0;
  }}

  * {{
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}

  html, body {{
    margin: 0;
    padding: 0;
    font-family: Calibri, 'Segoe UI', Arial, sans-serif;
    color: #000;
    background: #fff;
  }}

  .page {{
    width: 210mm;
    height: 297mm;
    padding: 11mm 16mm 10mm 16mm;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }}

  .page:last-child {{
    page-break-after: auto;
    break-after: auto;
  }}

  .top-header {{
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    margin-bottom: 1mm;
  }}

  .arrow-wrap {{
    margin-right: 2.5mm;
    margin-top: 2mm;
    flex-shrink: 0;
  }}

  .student-box {{
    width: 103mm;
    border: 1px solid #000;
    padding: 2mm 3mm 2.5mm 3mm;
    font-size: 10.5pt;
    line-height: 1.7;
    background: #fff;
  }}

  .student-box div {{
    white-space: nowrap;
  }}

  .exam-title {{
    font-size: 11.5pt;
    font-weight: 700;
    margin: -5.5mm 0 2mm 0;
    letter-spacing: 0.1px;
  }}

  .instructions {{
    margin: 0 0 4.5mm 0;
    padding-left: 7mm;
    font-size: 10.2pt;
    line-height: 1.38;
  }}

  .instructions li {{
    margin-bottom: 0.8mm;
  }}

  .questions-col {{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 5.5mm;
    min-height: 0;
  }}

  .page-2 .questions-col {{
    padding-top: 2mm;
    gap: 6mm;
  }}

  .question-block {{
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }}

  .question-text {{
    font-size: 10.6pt;
    line-height: 1.32;
    margin-bottom: 2.2mm;
    color: #000;
  }}

  .question-text u {{
    text-underline-offset: 2px;
    text-decoration-thickness: 0.9px;
  }}

  .answer-box {{
    flex: 1;
    width: 100%;
    border: 1px solid #222;
    background-image: url("{grid_uri}");
    background-repeat: repeat;
    background-position: 0 0;
    min-height: 60mm;
  }}

  .page-footer {{
    margin-top: 2.5mm;
    display: flex;
    justify-content: space-between;
    font-size: 7.5pt;
    color: #777;
  }}
</style>
</head>
<body>

  <section class="page page-1">
    <div class="top-header">
      <div class="arrow-wrap">
        <svg width="24mm" height="12mm" viewBox="0 0 96 48" xmlns="http://www.w3.org/2000/svg">
          <polygon points="2,13 64,13 64,3 93,24 64,45 64,35 2,35"
                   fill="#ffffff" stroke="#000000" stroke-width="1.6" stroke-linejoin="miter"/>
          <text x="38" y="28.5" text-anchor="middle"
                font-family="Calibri, Segoe UI, Arial, sans-serif"
                font-size="13.5" font-style="italic" fill="#000000">Fill it</text>
        </svg>
      </div>
      <div class="student-box">
        <div>Name:</div>
        <div>Surname:</div>
        <div>Matricola (student) number (6 digits):</div>
      </div>
    </div>

    <div class="exam-title">{title}</div>
    <ul class="instructions">
      <li>Use <b>only this page(s)</b> (front &amp; back) and write only in the allowed spaces under the questions</li>
      <li>Please, <b>write clearly</b>, concisely, in block letters, and not too small (<b>LARGE font</b>)</li>
    </ul>

    <div class="questions-col">
      <div class="question-block">
        <div class="question-text">{q1["prompt_html"]}</div>
        <div class="answer-box"></div>
      </div>

      <div class="question-block">
        <div class="question-text">{q2["prompt_html"]}</div>
        <div class="answer-box"></div>
      </div>
    </div>

    <div class="page-footer">
      <span>Simulation #{code} &middot; Suggested time: 30 min</span>
      <span>Page 1/2 &mdash; Part 1 (Basic Knowledge)</span>
    </div>
  </section>

  <section class="page page-2">
    <div class="questions-col">
      <div class="question-block">
        <div class="question-text">{q3["prompt_html"]}</div>
        <div class="answer-box"></div>
      </div>

      <div class="question-block">
        <div class="question-text">{q4["prompt_html"]}</div>
        <div class="answer-box"></div>
      </div>
    </div>

    <div class="page-footer">
      <span>Simulation #{code} &middot; Suggested time: 30 min</span>
      <span>Page 2/2 &mdash; Part 2 (In-Depth / Advanced)</span>
    </div>
  </section>

</body>
</html>
"""


def render_solution_question_block(exam_id: int, q: dict) -> str:
    sol_html = md_to_html_with_math(q["solution_md"])
    svg = DIAGRAMS_SVG.get((exam_id, q["num"]), "").strip()
    rubric_items = " &nbsp;|&nbsp; ".join(
        md_to_html_with_math(r).replace("<p class='sol-p'>", "").replace("</p>", "")
        for r in q["rubric"]
    )

    if svg:
        body_inner = f"""
        <div class="sol-split">
          <div class="sol-text">{sol_html}</div>
          <div class="sol-fig">{svg}</div>
        </div>
        """
    else:
        body_inner = f"""<div class="sol-text">{sol_html}</div>"""

    return f"""
      <div class="question-block">
        <div class="question-text">
          <span class="q-tag">Q{q["num"]} &middot; {html_lib.escape(q["module"])}</span>
          {q["prompt_html"]}
        </div>
        <div class="answer-box">
          <div class="answer-content">
            {body_inner}
          </div>
          <div class="rubric-bar"><b>Autovalutazione:</b> {rubric_items}</div>
        </div>
      </div>
    """


def render_solution_html(exam: dict) -> str:
    # Subtle grid so filled-in model answers & equations are effortlessly readable
    grid_uri = build_grid_svg_data_uri(stroke="#dcdcdc", width="0.65")
    q1, q2, q3, q4 = exam["questions"]
    code = exam["code"]
    exam_id = exam["id"]

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>SOLUTION ML 2026 – Simulation #{code}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
<style>
  @page {{
    size: A4 portrait;
    margin: 0;
  }}

  * {{
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}

  html, body {{
    margin: 0;
    padding: 0;
    font-family: Calibri, 'Segoe UI', Arial, sans-serif;
    color: #000;
    background: #fff;
  }}

  .page {{
    width: 210mm;
    height: 297mm;
    padding: 10mm 15mm 9mm 15mm;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }}

  .page:last-child {{
    page-break-after: auto;
    break-after: auto;
  }}

  .top-header {{
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    margin-bottom: 1mm;
  }}

  .arrow-wrap {{
    margin-right: 2.5mm;
    margin-top: 1.5mm;
    flex-shrink: 0;
  }}

  .student-box {{
    width: 104mm;
    border: 1.2px solid #12355b;
    background: #f0f5fa;
    padding: 1.6mm 3mm 1.8mm 3mm;
    font-size: 9.2pt;
    line-height: 1.48;
    color: #12355b;
  }}

  .exam-title {{
    font-size: 11.5pt;
    font-weight: 700;
    color: #12355b;
    margin: -6mm 0 1.4mm 0;
  }}

  .instructions {{
    margin: 0 0 3.2mm 0;
    padding-left: 6.5mm;
    font-size: 9.3pt;
    line-height: 1.3;
    color: #1e293b;
  }}

  .instructions li {{
    margin-bottom: 0.5mm;
  }}

  .questions-col {{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4.5mm;
    min-height: 0;
  }}

  .page-2 .questions-col {{
    padding-top: 1mm;
    gap: 5mm;
  }}

  .question-block {{
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }}

  .question-text {{
    font-size: 9.8pt;
    line-height: 1.26;
    margin-bottom: 1.6mm;
    color: #000;
  }}

  .q-tag {{
    display: inline-block;
    background: #12355b;
    color: #fff;
    font-size: 7.5pt;
    font-weight: 700;
    padding: 0.4mm 1.8mm;
    border-radius: 2px;
    margin-right: 1.5mm;
    vertical-align: 0.5px;
  }}

  .question-text u {{
    text-underline-offset: 2px;
    text-decoration-thickness: 0.9px;
  }}

  .answer-box {{
    flex: 1;
    width: 100%;
    border: 1px solid #1e3a5f;
    background-color: #ffffff;
    background-image: url("{grid_uri}");
    background-repeat: repeat;
    background-position: 0 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    min-height: 0;
  }}

  .answer-content {{
    flex: 1;
    padding: 2.2mm 3mm 1.5mm 3mm;
    color: #0f294a;
    font-size: 8.65pt;
    line-height: 1.28;
    overflow: hidden;
  }}

  .sol-split {{
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 3mm;
  }}

  .sol-text {{
    flex: 1;
    min-width: 0;
  }}

  .sol-fig {{
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.94);
    border: 0.8px solid #cbd5e1;
    border-radius: 3px;
    padding: 1.2mm;
    margin-top: 0.5mm;
  }}

  .sol-fig svg {{
    display: block;
    max-width: 58mm;
    height: auto;
  }}

  .sol-p {{
    margin: 0 0 1.2mm 0;
  }}

  .sol-ul, .sol-ol {{
    margin: 0.4mm 0 1.2mm 0;
    padding-left: 4.5mm;
  }}

  .sol-ul li, .sol-ol li {{
    margin-bottom: 0.65mm;
  }}

  .sol-ul li.sub-li, .sol-ol li.sub-li {{
    margin-left: 3.5mm;
    list-style-type: circle;
  }}

  .math-block {{
    margin: 0.8mm 0 1.1mm 0;
    text-align: center;
  }}

  .katex-display {{
    margin: 0.25em 0 !important;
  }}

  .katex {{
    font-size: 1.0em !important;
    color: #0b2240;
  }}

  .sol-table {{
    border-collapse: collapse;
    margin: 0.8mm 0 1.2mm 0;
    font-size: 8.2pt;
    background: rgba(255,255,255,0.92);
  }}

  .sol-table th, .sol-table td {{
    border: 0.8px solid #64748b;
    padding: 0.8mm 2.2mm;
    text-align: center;
  }}

  .sol-table th {{
    background: #e2e8f0;
    color: #0f172a;
  }}

  .rubric-bar {{
    background: rgba(239, 246, 255, 0.95);
    border-top: 0.8px solid #93c5fd;
    padding: 1.2mm 2.8mm;
    font-size: 7.4pt;
    line-height: 1.24;
    color: #1e3a8a;
    flex-shrink: 0;
  }}

  .page-footer {{
    margin-top: 2mm;
    display: flex;
    justify-content: space-between;
    font-size: 7.4pt;
    color: #64748b;
  }}
</style>
</head>
<body>

  <section class="page page-1">
    <div class="top-header">
      <div class="arrow-wrap">
        <svg width="26mm" height="11.5mm" viewBox="0 0 104 46" xmlns="http://www.w3.org/2000/svg">
          <polygon points="2,12 72,12 72,3 101,23 72,43 72,34 2,34"
                   fill="#e8f0fe" stroke="#12355b" stroke-width="1.5" stroke-linejoin="miter"/>
          <text x="41" y="27" text-anchor="middle"
                font-family="Calibri, Segoe UI, Arial, sans-serif"
                font-size="11.5" font-weight="bold" fill="#12355b">SOLUTIONS</text>
        </svg>
      </div>
      <div class="student-box">
        <div><b>Model Answers &amp; Self-Assessment</b> (Course Notation)</div>
        <div><b>Part 1 (Q1–Q2):</b> Required to achieve a passing grade</div>
        <div><b>Part 2 (Q3–Q4):</b> Higher grade (does not compensate Part 1)</div>
      </div>
    </div>

    <div class="exam-title">SOLUTION ML 2026 – Simulation #{code}</div>
    <ul class="instructions">
      <li>Concise reference answers designed to fit inside the exact allowed exam grid boxes (30 min simulation)</li>
      <li>Compare your formulas, plots, and motivations against the blue <b>Autovalutazione</b> checkpoints below each box</li>
    </ul>

    <div class="questions-col">
      {render_solution_question_block(exam_id, q1)}
      {render_solution_question_block(exam_id, q2)}
    </div>

    <div class="page-footer">
      <span>Solution #{code} &middot; Ref. TEST_ML_{code}.pdf</span>
      <span>Page 1/2 &mdash; Part 1 (Basic Knowledge)</span>
    </div>
  </section>

  <section class="page page-2">
    <div class="questions-col">
      {render_solution_question_block(exam_id, q3)}
      {render_solution_question_block(exam_id, q4)}
    </div>

    <div class="page-footer">
      <span>Solution #{code} &middot; Ref. TEST_ML_{code}.pdf</span>
      <span>Page 2/2 &mdash; Part 2 (In-Depth / Advanced)</span>
    </div>
  </section>

  <script>
    document.addEventListener("DOMContentLoaded", function() {{
      renderMathInElement(document.body, {{
        delimiters: [
          {{left: "$$", right: "$$", display: true}},
          {{left: "$", right: "$", display: false}}
        ],
        throwOnError: false
      }});

      // Auto-fit each answer box gently so zero text is ever clipped
      document.querySelectorAll(".answer-content").forEach(function(el) {{
        var fs = parseFloat(getComputedStyle(el).fontSize);
        var minFs = 9.2; // ~6.9pt safety floor
        var guard = 0;
        while (el.scrollHeight > el.clientHeight + 1 && fs > minFs && guard < 18) {{
          fs -= 0.45;
          el.style.fontSize = fs + "px";
          el.style.lineHeight = "1.22";
          guard++;
        }}
        // If SVG is still making box overflow vertically, slightly shrink SVG width
        var figSvg = el.querySelector(".sol-fig svg");
        var w = 58;
        while (figSvg && el.scrollHeight > el.clientHeight + 1 && w > 38) {{
          w -= 4;
          figSvg.style.maxWidth = w + "mm";
        }}
      }});
    }});
  </script>
</body>
</html>
"""


def render_solution_md(exam: dict) -> str:
    code = exam["code"]
    lines = [
        f"# Soluzioni e Griglia di Autovalutazione — Simulation #{code}",
        "",
        f"> **Compito associato**: [`TEST_ML_{code}.pdf`](../compiti/TEST_ML_{code}.pdf)  ",
        f"> **Soluzione in formato PDF**: [`Soluzione_Test_{code}.pdf`](Soluzione_Test_{code}.pdf)  ",
        f"> **Tempo consigliato**: 30 minuti (solo foglio stampato fronte/retro, senza brutta copia)  ",
        f"> **Argomenti coperti**: {exam['topics_summary']}",
        "",
        "### Regola di autovalutazione (come da indicazioni del docente)",
        "- **Parte 1 (Domande 1–2 — Base)**: rispondere adeguatamente a entrambe è **condizione necessaria** per la sufficienza.",
        "- **Parte 2 (Domande 3–4 — Approfondimento)**: consente di raggiungere i voti alti, ma **non compensa** lacune nella Parte 1.",
        "- Verifica di aver usato la **notazione del corso**, di essere rimasto **nello spazio quadrettato** e di aver risposto **solo ed esattamente** a ciò che è chiesto.",
        "",
        "---",
        "",
    ]

    for q in exam["questions"]:
        part_label = "Parte 1 — Base (Soglia sufficienza)" if q["part"] == 1 else "Parte 2 — Approfondimento (Voto alto)"
        lines.extend([
            f"## Domanda {q['num']} · {part_label}",
            f"**Modulo**: {q['module']} | **Tipologia**: {q['archetype']}",
            "",
            f"> {q['prompt_md']}",
            "",
            "### Risposta modello concisa",
            q["solution_md"].strip(),
            "",
            "### Checklist di autovalutazione",
        ])
        for item in q["rubric"]:
            lines.append(f"- [ ] {item}")
        lines.extend(["", "---", ""])

    return "\n".join(lines)


def render_readme_md() -> str:
    lines = [
        "# Simulazioni Esame Scritto — Machine Learning (UNIPI)",
        "",
        "Questa cartella contiene **12 simulazioni d'esame** modellate fedelmente sulla struttura, "
        "la grafica e la filosofia del compito demo rilasciato dal Prof. Alessio Micheli.",
        "",
        "## Struttura della cartella",
        "- [`compiti/`](compiti/): 12 PDF pronti per la stampa **fronte/retro** (`1 foglio A4 = 2 pagine = 4 domande`, durata consigliata **30 minuti** ciascuno).",
        "- [`soluzioni/`](soluzioni/): 12 **PDF delle soluzioni nello stesso identico formato 2 pagine fronte/retro dei compiti** (con formule rese in KaTeX, grafici/schemi vettoriali nei riquadri quadrettati e barra di autovalutazione) + le corrispondenti versioni Markdown.",
        "- [`scripts/`](scripts/): script Python e sorgenti dati usati per generare compiti e soluzioni.",
        "",
        "## Come svolgere le simulazioni",
        "1. **Stampa il PDF in fronte/retro** (1 singolo foglio A4) oppure svolgilo su tablet senza cambiare scala.",
        "2. Imposta un timer di **30 minuti** e lavora **senza appunti e senza fogli di brutta**.",
        "3. Scrivi **solo all'interno dei riquadri quadrettati**, in modo leggibile, conciso e usando la **notazione del corso**.",
        "4. Confronta il tuo foglio direttamente con il corrispondente **`Soluzione_Test_XX.pdf`** in `soluzioni/`: ricorda che **Q1–Q2 (Pagina 1)** testano la conoscenza di base necessaria per la sufficienza, mentre **Q3–Q4 (Pagina 2)** valutano gli aspetti approfonditi/critici e **non compensano** eventuali lacune nella Parte 1.",
        "",
        "## Mappa delle 12 Simulazioni (48 domande uniche, 14 moduli coperti al 100%)",
        "",
        "| # | Compito PDF | Soluzione PDF | Soluzione MD | Pag. 1 — Parte 1 (Base: Q1, Q2) | Pag. 2 — Parte 2 (Avanzate: Q3, Q4) |",
        "|---|---|---|---|---|---|",
    ]

    for exam in ALL_EXAMS:
        c = exam["code"]
        q1, q2, q3, q4 = exam["questions"]
        p1 = f"**Q1**: {q1['module']}<br>**Q2**: {q2['module']}"
        p2 = f"**Q3**: {q3['module']}<br>**Q4**: {q4['module']}"
        lines.append(
            f"| **{c}** | [`TEST_ML_{c}.pdf`](compiti/TEST_ML_{c}.pdf) | "
            f"[`Soluzione_Test_{c}.pdf`](soluzioni/Soluzione_Test_{c}.pdf) | "
            f"[`.md`](soluzioni/Soluzione_Test_{c}.md) | {p1} | {p2} |"
        )

    lines.extend([
        "",
        "## Dettaglio di copertura per modulo",
        "",
        "| Modulo | Simulazioni & Domande |",
        "|---|---|",
        "| 1. Fondamenti, Bias Induttivo, Overfitting & Metriche | `T02 Q4` (Unbiased learner), `T04 Q2` (Overfitting $M, l$), `T08 Q1` (Confusion Matrix & ROC), `T12 Q1` (Loss 0–1 vs MSE) |",
        "| 2. Modelli Lineari, Regolarizzazione & K-NN | `T01 Q1` (Normal Eq.), `T03 Q1` (Ridge $L_2$), `T05 Q1` (Iperpiano & distanza), `T07 Q1` (K-NN & Voronoi), `T11 Q1` (XOR & Basis Functions), `T12 Q3` ($L_2$ vs $L_1$ Lasso) |",
        "| 3. Reti Neurali I (Perceptron, MLP, Backprop) | `T02 Q1` (Tanh & Delta rule), `T04 Q1` (Derivazione Backprop), `T05 Q4` (T/F strati lineari), `T07 Q2` (Perceptron vs LMS), `T09 Q1` (MLP & UAT) |",
        "| 4. Reti Neurali II (Addestramento in pratica) | `T03 Q4` (T/F init a zero), `T06 Q2` (Momentum & $1/l$), `T08 Q2` (Early Stopping & Weight Decay), `T12 Q2` (Batch vs SGD vs Mini-batch) |",
        "| 5. Validazione (Selection, Assessment, Pitfalls) | `T01 Q2` (Selection vs Assessment / Hold-out), `T04 Q4` (T/F overfitting CV), `T06 Q3` (Double/Nested K-Fold CV) |",
        "| 6. Statistical Learning Theory & VC-Dimension | `T01 Q4` (T/F VC-dim vs n° parametri), `T02 Q2` ($R(h)$ vs $R_{emp}$), `T06 Q1` (Shattering & $VC=3$ in $\\mathbb{R}^2$), `T09 Q3` (Bound Vapnik & SRM) |",
        "| 7. SVM & Metodi Kernel | `T02 Q3` (Duale hard-margin & SV), `T05 Q3` (Soft-margin $\\xi_i, C$), `T06 Q4` (T/F convessità/overfitting), `T08 Q3` (Kernel Trick & Mercer), `T11 Q3` (SVR $\\varepsilon$-insensitive), `T12 Q4` (T/F margine & Vapnik bound) |",
        "| 8. Bias-Varianza & Ensemble | `T03 Q2` (Decomposizione MSE & plot), `T07 Q4` (T/F effetto $\\lambda, K$), `T10 Q3` (Bagging vs Boosting) |",
        "| 9. Reti Convoluzionali (CNN) | `T01 Q3` (Proprietà architetturali CNN), `T11 Q2` (Convoluzione 1D/2D, stride & Pooling) |",
        "| 10. Deep Learning | `T04 Q3` (Vanishing gradient & mitigazione), `T09 Q4` (T/F rappresentazioni distribuite vs locali), `T10 Q1` (ReLU) |",
        "| 11. Reti Neurali Randomizzate | `T09 Q2` (RVFL/ELM equazioni & pro/contro) |",
        "| 12. Non Supervisionato (VQ, K-Means, SOM) | `T03 Q3` (SOM equazioni & vicinato), `T05 Q2` (VQ & K-Means online/batch), `T10 Q4` (T/F SOM vs soft-max K-Means) |",
        "| 13. Reti Ricorrenti (RNN) & ESN | `T07 Q3` (ESN & Echo State Property), `T10 Q2` (Simple RNN equazioni & BPTT unfolding) |",
        "| 14. Dati Strutturati & Grafi (GNN) | `T08 Q4` (T/F MLP su grafi), `T11 Q4` (Message Passing, NN4G vs GNN, over-smoothing & over-squashing) |",
        "",
        "*(Le 4 domande già presenti nella demo ufficiale del docente — sigmoide logistica, primale hard-margin SVM, proprietà Simple RNN per punti, T/F espressività Deep vs Shallow — non sono state duplicate per massimizzare la copertura).*",
        "",
    ])
    return "\n".join(lines)


def html_to_pdf(browser_exe: str, html_path: Path, pdf_path: Path, wait_js: bool = False) -> None:
    url = html_path.resolve().as_uri()
    cmd = [
        browser_exe,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
    ]
    if wait_js:
        cmd.append("--virtual-time-budget=8000")
    cmd.extend([f"--print-to-pdf={pdf_path.resolve()}", url])
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=45)
    if res.returncode != 0 or not pdf_path.exists():
        raise RuntimeError(f"Failed generating {pdf_path.name}: {res.stderr}")


def main() -> None:
    COMPITI_DIR.mkdir(parents=True, exist_ok=True)
    SOLUZIONI_DIR.mkdir(parents=True, exist_ok=True)
    browser_exe = find_browser()
    print(f"Using headless browser: {browser_exe}")

    import fitz  # PyMuPDF for page verification

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        for exam in ALL_EXAMS:
            code = exam["code"]
            # 1) Blank exam PDF
            exam_html = tmp / f"TEST_ML_{code}.html"
            exam_pdf = COMPITI_DIR / f"TEST_ML_{code}.pdf"
            exam_html.write_text(render_exam_html(exam), encoding="utf-8")
            html_to_pdf(browser_exe, exam_html, exam_pdf, wait_js=False)

            # 2) Matching 2-page Solution PDF
            sol_html = tmp / f"Soluzione_Test_{code}.html"
            sol_pdf = SOLUZIONI_DIR / f"Soluzione_Test_{code}.pdf"
            sol_html.write_text(render_solution_html(exam), encoding="utf-8")
            html_to_pdf(browser_exe, sol_html, sol_pdf, wait_js=True)

            # 3) Markdown solution sheet
            sol_md = SOLUZIONI_DIR / f"Soluzione_Test_{code}.md"
            sol_md.write_text(render_solution_md(exam), encoding="utf-8")

            p_exam = len(fitz.open(str(exam_pdf)))
            p_sol = len(fitz.open(str(sol_pdf)))
            ok = "OK" if (p_exam == 2 and p_sol == 2) else f"WARNING (exam={p_exam}, sol={p_sol})"
            print(f"  [Test {code}] Exam({p_exam}p) + SolPDF({p_sol}p) + SolMD -> {ok}")

    readme_file = BASE_DIR / "README.md"
    readme_file.write_text(render_readme_md(), encoding="utf-8")
    print(f"\nGenerated {len(ALL_EXAMS)} exams, {len(ALL_EXAMS)} solution PDFs, {len(ALL_EXAMS)} solution MDs, and README.md.")


if __name__ == "__main__":
    main()
