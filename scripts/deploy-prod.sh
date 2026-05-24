#!/usr/bin/env bash
set -euo pipefail

PROD_HOST="${PROD_HOST:-root@146.190.134.108}"
PROD_PATH="${PROD_PATH:-/opt/wikigraphica}"
BRANCH="${BRANCH:-main}"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Local checkout has uncommitted changes. Commit or stash before deploy." >&2
  git status --short >&2
  exit 1
fi

git fetch origin "$BRANCH"
LOCAL_SHA="$(git rev-parse "origin/$BRANCH")"

echo "Deploying $LOCAL_SHA to $PROD_HOST:$PROD_PATH"
ssh "$PROD_HOST" "set -euo pipefail
  cd '$PROD_PATH'
  git fetch origin '$BRANCH'
  git reset --hard '$LOCAL_SHA'
  git clean -fd -e .env.production -e data -e 'data/**'
  bun install --production
  systemctl restart wikigraphica
  sleep 1
  systemctl is-active wikigraphica >/dev/null
  test \"\$(git rev-parse HEAD)\" = '$LOCAL_SHA'
  echo \"Production now at \$(git rev-parse --short HEAD)\"
"
