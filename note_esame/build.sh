#!/usr/bin/env bash
# Compila le note mirate per l'esame scritto.
# Uso (da questa cartella):
#   ./build.sh
# Il PDF prodotto si chiama Machine_Learning_Note_Esame_v<N>.pdf, con N letto da versione.tex.
set -euo pipefail
cd "$(dirname "$0")"

VERSIONE=$(sed -n 's/.*\\newcommand{\\versione}{\([0-9][0-9]*\)}.*/\1/p' versione.tex)
if [ -z "$VERSIONE" ]; then
  echo "Numero di versione non trovato in versione.tex" >&2
  exit 1
fi

tectonic -X compile main.tex
cp main.pdf "Machine_Learning_Note_Esame_v${VERSIONE}.pdf"
echo "PDF: $(pwd)/Machine_Learning_Note_Esame_v${VERSIONE}.pdf"
