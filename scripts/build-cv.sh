#!/usr/bin/env bash
# Renders the CV pages (/cv/, /en/cv/) to PDFs in public/files/ with headless Chrome.
# Run after changing src/data/profile.ts, then commit the PDFs.
set -euo pipefail

cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${PORT:-4329}"
OUT=public/files

npx astro build >/dev/null
npx astro preview --background --port "$PORT" >/dev/null
trap 'npx astro preview stop >/dev/null 2>&1 || true' EXIT

for _ in $(seq 1 50); do
	curl -sf "http://localhost:$PORT/cv/" >/dev/null && break
	sleep 0.2
done
curl -sf "http://localhost:$PORT/cv/" >/dev/null || { echo "Preview server did not start on port $PORT" >&2; exit 1; }

mkdir -p "$OUT"
render() {
	"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
		--print-to-pdf="$OUT/$2" "http://localhost:$PORT$1" 2>/dev/null
	echo "Wrote $OUT/$2"
}
render /cv/ max-menzel-lebenslauf.pdf
render /en/cv/ max-menzel-cv-en.pdf
