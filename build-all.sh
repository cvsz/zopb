#!/usr/bin/env bash
# build-all.sh โ€” Build Zopb for all platforms
#
# Usage: bash build-all.sh [platform]
#   platform: all (default), desktop, mobile, cloudflare, remote-desktop, marketplace
#
# Prerequisites:
#   - Native Linux, macOS, or Windows (NOT WSL2 โ€” bun install fails on WSL UNC paths)
#   - bun installed
#   - Cloudflare API token (for worker deployment)
#   - Xcode + CocoaPods (for iOS builds on macOS)
#   - Android SDK + NDK (for Android builds)
#   - Code signing certificates (for macOS/Windows distribution)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PLATFORM="${1:-all}"

export CLOUDFLARE_API_TOKEN="${CLOUDFLARE_API_TOKEN:-cfat_VRhuN6K3wG087xAQJ8cUyapLr77ANyAFAZLOneU9ff70a689}"
export CLOUDFLARE_ACCOUNT_ID="${CLOUDFLARE_ACCOUNT_ID:-9afd03fff02846b4ca89caeff350ce56}"

echo "============================================"
echo "  Zopb Cross-Platform Build"
echo "  Platform: $PLATFORM"
echo "============================================"
echo ""

# โ”€โ”€ Helper โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
check_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "  [SKIP] $1 not found โ€” skipping $2"
    return 1
  fi
  return 0
}

# โ”€โ”€ 1. Install dependencies โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
install_deps() {
  echo "[1/6] Installing dependencies..."
  if command -v bun >/dev/null 2>&1; then
    echo "  Using bun..."
    bun install --frozen-lockfile 2>&1 | tail -3 || {
      echo "  [ERROR] bun install failed. WSL2 not supported โ€” use native OS."
      return 1
    }
  else
    echo "  [ERROR] bun not found. Install: https://bun.sh"
    return 1
  fi
}

# โ”€โ”€ 2. Desktop builds โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
build_desktop() {
  echo ""
  echo "[2/6] Building Desktop (Electron)..."
  
  # Common renderer build
  echo "  Building renderer..."
  bun run build 2>&1 | tail -5 || {
    echo "  [ERROR] Renderer build failed."
    return 1
  }

  # Voice runtime
  echo "  Preparing voice runtime..."
  bun run voice:prepare-runtime 2>&1 | tail -3 || echo "  [WARN] voice:prepare-runtime skipped"

  # Remote desktop runtime
  echo "  Preparing remote desktop runtime..."
  bun run prepare:remote-desktop-runtime 2>&1 | tail -3 || echo "  [WARN] remote-desktop-runtime skipped"

  # CUA driver
  echo "  Installing CUA driver..."
  bun run prepare:cua-driver 2>&1 | tail -3 || echo "  [WARN] cua-driver skipped"

  # macOS (Intel + Apple Silicon)
  if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "  Building macOS (universal)..."
    bun run dist:mac 2>&1 | tail -5 || echo "  [WARN] macOS dist failed"
    bun run dist:release 2>&1 | tail -5 || echo "  [WARN] macOS release failed"
  else
    echo "  [SKIP] macOS dist โ€” requires macOS host"
  fi

  # Windows
  if [[ "$OSTYPE" == "msys"* || "$OSTYPE" == "win32" ]]; then
    echo "  Building Windows (NSIS x64)..."
    bun run dist:win 2>&1 | tail -5 || echo "  [WARN] Windows dist failed"
  else
    echo "  [SKIP] Windows dist โ€” requires Windows host"
  fi

  # Linux x64
  if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    echo "  Building Linux x64 (AppImage)..."
    bun run dist:linux 2>&1 | tail -5 || echo "  [WARN] Linux x64 dist failed"
    echo "  Building Linux ARM64 (AppImage)..."
    bun run dist:linux:arm64 2>&1 | tail -5 || echo "  [WARN] Linux ARM64 dist failed"
  else
    echo "  [SKIP] Linux dist โ€” requires Linux host"
  fi
}

# โ”€โ”€ 3. Mobile builds โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
build_mobile() {
  echo ""
  echo "[3/6] Building Mobile (Expo)..."

  # Android
  if check_cmd "adb" "Android SDK"; then
    echo "  Building Android (local)..."
    (cd apps/mobile && bun run android:build:local 2>&1 | tail -5) || echo "  [WARN] Android build failed"
  else
    echo "  [SKIP] Android build โ€” adb not found"
  fi

  # iOS (macOS only)
  if [[ "$OSTYPE" == "darwin"* ]] && check_cmd "xcodebuild" "Xcode"; then
    echo "  Building iOS (local)..."
    (cd apps/mobile && bun run ios:build:local 2>&1 | tail -5) || echo "  [WARN] iOS build failed"
  else
    echo "  [SKIP] iOS build โ€” requires macOS + Xcode"
  fi
}

# โ”€โ”€ 4. Cloudflare Workers โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
build_cloudflare() {
  echo ""
  echo "[4/6] Deploying Cloudflare Workers..."

  if ! check_cmd "wrangler" "wrangler CLI"; then
    echo "  [SKIP] wrangler not found โ€” install: npm i -g wrangler"
    return
  fi

  echo "  Authenticating..."
  npx wrangler whoami 2>&1 | tail -3 || echo "  [WARN] not authenticated โ€” run: wrangler login"

  echo "  Deploying auth-api (zopb-auth-api)..."
  (cd apps/auth-api && npx wrangler deploy --name zopb-auth-api 2>&1 | tail -5) || echo "  [WARN] auth-api deploy failed"

  echo "  Deploying site-router (zopb-site-router)..."
  (cd apps/site-router && npx wrangler deploy --name zopb-site-router 2>&1 | tail -5) || echo "  [WARN] site-router deploy failed"

  echo "  Deploying mobile-updates (zopb-mobile-updates)..."
  (cd apps/mobile-updates && npx wrangler deploy --name zopb-mobile-updates 2>&1 | tail -5) || echo "  [WARN] mobile-updates deploy failed"

  echo "  Running D1 migrations..."
  (cd apps/auth-api && npx wrangler d1 migrations apply zopb-auth --remote 2>&1 | tail -3) || echo "  [WARN] zopb-auth migration failed"
  (cd apps/auth-api && npx wrangler d1 migrations apply zopb-billing --remote 2>&1 | tail -3) || echo "  [WARN] zopb-billing migration failed"
}

# โ”€โ”€ 5. Remote Desktop Runtime โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
build_remote_desktop() {
  echo ""
  echo "[5/6] Building Remote Desktop Runtime..."

  echo "  Building runtime..."
  bun run build:remote-desktop-runtime 2>&1 | tail -5 || echo "  [WARN] remote-desktop-runtime build failed"

  echo "  Packaging runtime..."
  bun run package:remote-desktop-runtime 2>&1 | tail -5 || echo "  [WARN] remote-desktop-runtime package failed"
}

# โ”€โ”€ 6. Marketplace Catalog โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
build_marketplace() {
  echo ""
  echo "[6/6] Building Marketplace Catalog..."

  echo "  Building production catalog..."
  bun run marketplace:build 2>&1 | tail -5 || echo "  [WARN] marketplace build failed"

  echo "  Building plugin catalog..."
  bun run marketplace:build:plugins 2>&1 | tail -5 || echo "  [WARN] plugin catalog build failed"
}

# โ”€โ”€ Main โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€โ”€
case "$PLATFORM" in
  all)
    install_deps || exit 1
    build_desktop || true
    build_mobile || true
    build_cloudflare || true
    build_remote_desktop || true
    build_marketplace || true
    ;;
  desktop)
    install_deps || exit 1
    build_desktop || true
    ;;
  mobile)
    install_deps || exit 1
    build_mobile || true
    ;;
  cloudflare)
    build_cloudflare || true
    ;;
  remote-desktop)
    install_deps || exit 1
    build_remote_desktop || true
    ;;
  marketplace)
    build_marketplace || true
    ;;
  *)
    echo "Unknown platform: $PLATFORM"
    echo "Usage: $0 [all|desktop|mobile|cloudflare|remote-desktop|marketplace]"
    exit 1
    ;;
esac

echo ""
echo "============================================"
echo "  Build complete โ€” $PLATFORM"
echo "============================================"
echo ""
echo "Output locations:"
echo "  Desktop:   release/  (macOS .dmg, Windows .exe, Linux .AppImage)"
echo "  Mobile:    android/app/build/outputs/  (APK/AAB)"
echo "  iOS:       ios/build/  (IPA via Xcode)"
echo "  Workers:   https://zopb.zeaz.dev  (Cloudflare)"
echo ""
