#!/usr/bin/env pwsh
# deploy.ps1 - Deploy Zopb to Cloudflare (zopb.zeaz.dev)
# Run from Windows PowerShell (not WSL2)
#
# Prerequisites:
#   - Cloudflare API token with write access to account 9afd03fff02846b4ca89caeff350ce56
#   - bun installed (https://bun.sh)
#   - wrangler installed (npm install -g wrangler)
#   - All 38 secrets set via `wrangler secret put` (currently PLACEHOLDER_CHANGE_ME_*)

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Push-Location $scriptDir

# Load Cloudflare credentials from .env.cloudflare if present
if (Test-Path ".env.cloudflare") {
    Get-Content .env.cloudflare | ForEach-Object {
        if ($_ -match "^([^=]+)=(.*)$") {
            $env:$matches[1] = $matches[2]
        }
    }
}

# Default environment variables
$env:CLOUDFLARE_API_TOKEN = $env:CLOUDFLARE_API_TOKEN
$env:CLOUDFLARE_ACCOUNT_ID = $env:CLOUDFLARE_ACCOUNT_ID

# -------------------------------------------------------
# Step 1: Verify authentication
# -------------------------------------------------------
Write-Host "[1/6] Verifying Cloudflare authentication..." -ForegroundColor Cyan
npx wrangler whoami 2>&1 | Select-String -Pattern "Account Name|Account ID" | ForEach-Object { Write-Host "  $_" -ForegroundColor Green }

# -------------------------------------------------------
# Step 2: Install dependencies
# -------------------------------------------------------
Write-Host ""
Write-Host "[2/6] Installing dependencies..." -ForegroundColor Cyan
if (Get-Command bun -ErrorAction SilentlyContinue) {
    Write-Host "  Using bun..." -ForegroundColor Green
    bun install --frozen-lockfile 2>&1 | Select-Object -Last 5
} else {
    Write-Host "  ERROR: bun not found. Install: https://bun.sh" -ForegroundColor Red
    exit 1
}

# -------------------------------------------------------
# Step 3: Deploy auth-api worker
# -------------------------------------------------------
Write-Host ""
Write-Host "[3/6] Deploying auth-api worker (zopb-auth-api)..." -ForegroundColor Cyan
Push-Location apps/auth-api
npx wrangler deploy --name zopb-auth-api 2>&1 | Select-Object -Last 10
Pop-Location

# -------------------------------------------------------
# Step 4: Deploy site-router worker
# -------------------------------------------------------
Write-Host ""
Write-Host "[4/6] Deploying site-router worker (zopb-site-router)..." -ForegroundColor Cyan
Push-Location apps/site-router
npx wrangler deploy --name zopb-site-router 2>&1 | Select-Object -Last 10
Pop-Location

# -------------------------------------------------------
# Step 5: Deploy mobile-updates worker
# -------------------------------------------------------
Write-Host ""
Write-Host "[5/6] Deploying mobile-updates worker (zopb-mobile-updates)..." -ForegroundColor Cyan
Push-Location apps/mobile-updates
npx wrangler deploy --name zopb-mobile-updates 2>&1 | Select-Object -Last 10
Pop-Location

# -------------------------------------------------------
# Step 6: Run D1 migrations
# -------------------------------------------------------
Write-Host ""
Write-Host "[6/6] Running D1 migrations..." -ForegroundColor Cyan
Push-Location apps/auth-api
npx wrangler d1 migrations apply zopb-auth --remote 2>&1 | Select-Object -Last 5
npx wrangler d1 migrations apply zopb-billing --remote 2>&1 | Select-Object -Last 5
Pop-Location

# -------------------------------------------------------
# Summary
# -------------------------------------------------------
Write-Host ""
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "  Deploy complete. Next steps:" -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  1. Replace placeholder secrets (38 total):"
Write-Host "     cd apps/auth-api"
Write-Host "     npx wrangler secret put OPENPANEL_CLIENT_ID"
Write-Host "     npx wrangler secret put OPENPANEL_CLIENT_SECRET"
Write-Host "     npx wrangler secret put EMAIL_SMTP_PASSWORD"
Write-Host "     ... (and 35 more)"
Write-Host ""
Write-Host "  2. Verify worker is live:"
Write-Host "     curl https://api.zopb.zeaz.dev/health/live"
Write-Host "     curl https://api.zopb.zeaz.dev/health/ready"
Write-Host ""
Write-Host "  3. Verify DNS:"
Write-Host "     dig zopb.zeaz.dev +short"
Write-Host "     dig api.zopb.zeaz.dev +short"
Pop-Location
