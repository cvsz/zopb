#!/bin/bash
set -euo pipefail
ALLOWED_REPOSITORY=cvsz/zopb

refuse() {
  echo "zopb-ci refuses this job: $1" >&2
  exit 1
}

[ "${GITHUB_REPOSITORY:-}" = "$ALLOWED_REPOSITORY" ] || refuse "repository ${GITHUB_REPOSITORY:-unknown}"
[ "${GITHUB_REF:-}" = "refs/heads/main" ] || refuse "ref ${GITHUB_REF:-unknown}"
case "${GITHUB_EVENT_NAME:-}" in
  push | workflow_dispatch) ;;
  *) refuse "event ${GITHUB_EVENT_NAME:-unknown}" ;;
esac
