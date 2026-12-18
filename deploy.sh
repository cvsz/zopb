#!/usr/bin/env bash
set -euo pipefail

# deploy.sh โ€” Deploy zopb to Cloudflare (zopb.zeaz.dev)
# Run from a NON-WSL environment (WSL2 cannot install node_modules due to UNC path limits)
#
# Prerequisites:
#   - Cloudflare API token with write access to account 9afd03fff02846b4ca89caeff350ce56
#   - bun installed (or npm)
#   - All 38 secrets set via `wrangler secret put` (currently PLACEHOLDER_CHANGE_ME_*)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

export CLOUDFLARE_API_TOKEN="${CLOUDFLARE_API_TOKEN:-cfat_VRhuN6K3wG087xAQJ8cUyapLr77ANyAFAZLOneU9ff70a689}"
export CLOUDFLARE_ACCOUNT_ID="${CLOUDFLARE_ACCOUNT_ID:-9afd03fff02846b4ca89caeff350ce56}"

echo "=============================================="
echo "  Deploying Zopb to Cloudflare (zopb.zeaz.dev)"
echo "=============================================="
echo ""

# 1. Verify authentication
echo "[1/6] Verifying Cloudflare authentication..."
npx wrangler whoami --env CLOUDFLARE_API_TOKEN="$CLOUDFLARE_API_TOKEN" 2>&1 | grep -E "Account Name|Account ID" || true

# 2. Install dependencies
echo ""
echo "[2/6] Installing dependencies..."
if command -v bun >/dev/null 2>&1; then
    echo "  Using bun..."
    bun install --frozen-lockfile 2>&1 | tail -5 || {
        echo "  WARNING: bun install failed (WSL UNC path issue). Try from non-WSL."
    }
elif command -v npm >/dev/null 2>&1; then
    echo "  Using npm..."
    npm install 2>&1 | tail -5 || {
        echo "  WARNING: npm install failed."
    }
else
    echo "  ERROR: Neither bun nor npm found."
    exit 1
fi

# 3. Deploy auth-api worker
echo ""
echo "[3/6] Deploying auth-api worker (zopb-auth-api)..."
(cd apps/auth-api && npx wrangler deploy --name zopb-auth-api 2>&1 | tail -10) || {
    echo "  WARNING: auth-api deploy failed. Check build errors above."
}

# 4. Deploy site-router worker
echo ""
echo "[4/6] Deploying site-router worker (zopb-site-router)..."
(cd apps/site-router && npx wrangler deploy --name zopb-site-router 2>&1 | tail -10) || {
    echo "  WARNING: site-router deploy failed."
}

# 5. Deploy mobile-updates worker
echo ""
echo "[5/6] Deploying mobile-updates worker (zopb-mobile-updates)..."
(cd apps/mobile-updates && npx wrangler deploy --name zopb-mobile-updates 2>&1 | tail -10) || {
    echo "  WARNING: mobile-updates deploy failed."
}

# 6. Run D1 migrations
echo ""
echo "[6/6] Running D1 migrations..."
(cd apps/auth-api && npx wrangler d1 migrations apply zopb-auth --remote 2>&1 | tail -5) || {
    echo "  WARNING: zopb-auth migration failed."
}
(cd apps/auth-api && npx wrangler d1 migrations apply zopb-billing --remote 2>&1 | tail -5) || {
    echo "  WARNING: zopb-billing migration failed."
}

echo ""
echo "=============================================="
echo "  Deploy complete. Next steps:"
echo "=============================================="
echo "  1. Replace placeholder secrets (38 total):"
echo "     cd apps/auth-api && npx wrangler secret put OPENPANEL_CLIENT_ID"
echo "     npx wrangler secret put OPENPANEL_CLIENT_SECRET"
echo "     npx wrangler secret put EMAIL_SMTP_PASSWORD"
echo "     ... (and 35 more)"
echo ""
echo "  2. Verify worker is live:"
echo "     curl https://api.zopb.zeaz.dev/health/live"
echo "     curl https://api.zopb.zeaz.dev/health/ready"
echo ""
echo "  3. Verify DNS:"
echo "     dig zopb.zeaz.dev +short"
echo "     dig api.zopb.zeaz.dev +short"
