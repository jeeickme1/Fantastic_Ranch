#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p builds
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
(cd src && zip -qrX "$out/web.zip" .)
web=builds/Fantastic-Ranch-0.10.0-web.zip
mv "$out/web.zip" "$web"
sha256sum "$web" > "$web.sha256"
