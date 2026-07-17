#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

printf '\n=== stare git ===\n'
git status --short

printf '\n=== diferențe invalide ===\n'
git diff --check

printf '\n=== teste ===\n'
pnpm test

printf '\n=== verificare TypeScript ===\n'
pnpm check

printf '\n=== build producție ===\n'
pnpm build
test -d dist

printf '\n=== directoare media ===\n'
media_directories="$(find client/public/images -mindepth 1 -maxdepth 1 -type d -printf '%f\n' | sort)"
expected_media_directories="$(printf '%s\n' about brand gallery hero services)"
printf '%s\n' "$media_directories"
test "$media_directories" = "$expected_media_directories"

printf '\n=== selector vechi în cod executabil ===\n'
if grep -Rni "VITE_SITE_PRESET" client/src vite.config.ts --include="*.ts" --include="*.tsx"; then
  printf 'Selectorul vechi este încă folosit în cod.\n' >&2
  exit 1
fi

printf '\n=== căi media vechi în cod executabil ===\n'
if grep -RniE "/images/(client|auto-service|medical|fitness|guesthouse|restaurant)/" client/src --include="*.ts" --include="*.tsx"; then
  printf 'Au fost găsite căi media vechi sau directoare de nișă.\n' >&2
  exit 1
fi

printf '\n=== variantă de servicii invalidă ===\n'
if grep -Rni "featured" client/src --include="*.ts" --include="*.tsx"; then
  printf 'Valoarea featured este încă prezentă în cod.\n' >&2
  exit 1
fi

printf '\n=== copyright formatat în preset ===\n'
if grep -RniE 'copyright:.*(©|20[0-9]{2})' client/src/presets --include="*.ts"; then
  printf 'Copyrightul din preset include simbolul sau anul generat de componentă.\n' >&2
  exit 1
fi

printf '\n=== tip any în contractul merge ===\n'
if grep -nE "(^|[^[:alnum:]_])any([^[:alnum:]_]|$)" client/src/config/site.merge.ts client/src/config/site.types.ts; then
  printf 'Tipul any este prezent în contractul de configurare.\n' >&2
  exit 1
fi

printf '\n=== artefacte server interzise ===\n'
server_artifacts="$(find . \
  -path './node_modules' -prune -o \
  -path './dist' -prune -o \
  -type f \( -name 'wrangler.toml' -o -name 'wrangler.json' -o -name 'wrangler.jsonc' \) -print)"

if [[ -n "$server_artifacts" ]]; then
  printf '%s\n' "$server_artifacts" >&2
  exit 1
fi

for directory in server functions; do
  if [[ -d "$directory" ]]; then
    printf 'Director server interzis: %s\n' "$directory" >&2
    exit 1
  fi
done

printf '\nAuditul automat s-a încheiat fără erori.\n'
