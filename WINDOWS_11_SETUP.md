# Zopb Windows 11 Setup - All Services

## Project Overview

**Zopb** is a local-first multi-agent desktop workspace that supports AI teammates (Codex, Claude, Grok, OpenCode, Gemini, Cursor, Cline, Kimi, Devin, GitHub Copilot, Mistral, Hermes) and provides local queues, file transfers, embedded browser, and agent-to-agent messaging.

### What We Want

- Start all Zopb services on Windows 11
- Have the desktop app running and connected to the API
- Have the API service running for account/avatar/host management
- Have the remote/signal service running for messaging protocol

### What We Do (Current Capabilities)

| Service           | Command                     | Port           | Purpose                                                                           |
| ----------------- | --------------------------- | -------------- | --------------------------------------------------------------------------------- |
| **Auth API**      | `bun run dev:api`           | 3100           | Accounts, avatars, host configuration, memberships, invitations, logical sessions |
| **Remote/Signal** | `bun run dev:remote`        | 8081           | Signal protocol, coturn STUN/TLS integration                                      |
| **Desktop App**   | `bun run electron-vite dev` | N/A (Electron) | Main Zopb workspace interface (SolidJS-based)                                     |

### What We Can Do

#### Development Commands

| Action             | Command                           |
| ------------------ | --------------------------------- |
| Start all services | `bun run dev`                     |
| Start API only     | `bun run dev:api`                 |
| Start Remote only  | `bun run dev:remote`              |
| Start Desktop only | `bun run electron-vite dev`       |
| Stop all services  | `bun run dev:stop`                |
| Check status       | `bun run dev:status`              |
| Forget stack       | `bun run dev:forget`              |
| Monitor dev stack  | `bun scripts/dev-stack.ts status` |

#### Service Interaction

- Auth API: `http://127.0.0.1:3100/health/live` → `{"service":"zopb-auth-api","status":"ok"}`
- Remote API: `http://127.0.0.1:8081/health/ready`
- Desktop app: Launch from Start Menu or run `out/main/start.js`

### Current State Check

- **Dev stacks running**: Auth API on port 3100, Remote/Signal on port 8081
- **Ports available**: 3100, 8081 should be in use; 5173 available for renderer
- **Bun version**: 1.4.5 (project targets 1.4.2, compatible)

---

## Fresh Setup for Windows 11

### Step 1: Install Dependencies (first time only)

```powershell
bun install --frozen-lockfile
```

### Step 2: Start All Services

Run this command to start the complete development stack:

```powershell
bun run dev
```

This will start:

1. **Auth API** on port 3100 (via `bun run dev:api`)
2. **Remote/Signal** on port 8081 (via `bun run dev:remote`)
3. **Desktop Electron app** (via `bun run electron-vite dev`)

### Step 3: Verify Services Are Running

#### Check Auth API Health:

```powershell
curl http://127.0.0.1:3100/health/live
# Expected: {"service":"zopb-auth-api","status":"ok"}
```

#### Check Remote/Signal Health:

```powershell
curl http://127.0.0.1:8081/health/ready
# Expected: healthy response
```

#### Check Desktop App:

- The Electron window should open
- Or check: `tasklist | find "electron"`

### Step 4: Alternative - Start Services Individually

If you prefer to start services separately:

#### Start Auth API Only:

```powershell
bun run dev:api
```

Verified via: `curl http://127.0.0.1:3100/health/live`

#### Start Remote/Signal Only:

```powershell
bun run dev:remote
```

Or: `bun --watch remote/api/src/index.ts`

#### Start Desktop App Only:

```powershell
bun run electron-vite dev
```

### Step 5: Check Full Status

```powershell
bun run dev:status
```

Or:

```powershell
bun scripts/dev-stack.ts status
```

### Step 6: Stop All Services When Done

```powershell
bun run dev:stop
```

Or to forget the stack completely:

```powershell
bun run dev:forget
```

---

## Troubleshooting Windows 11

### Port Conflicts

If ports are already in use:

- The dev stack has automatic port allocation
- It will use alternative ports and log which ports were assigned
- Check: `bun run dev:status`

### No Docker Available

- Remote service runs locally (no Docker needed)
- Signal protocol works in development mode
- Coturn integration runs without TURN server in local dev

### Authentication Setup

- Development uses test Google account: `DEV_TEST_GMAIL_ADDRESS`
- Account codes are one-time email codes
- Cloudflare Workers run locally via Wrangler

### First-Launch Consent

- On first start, explicit consent is required for agents to run with `danger-full-access`
- This is a security boundary - agents can read/modify files, run commands, use network

---

## Service Summary

### ✅ Auth API Service

- **Command**: `bun run dev:api` (via `scripts/dev-services.ts api`)
- **Port**: 3100 (default)
- **Status**: Running
- **Endpoint**: `http://127.0.0.1:3100/health/live`

### ✅ Remote/Signal Service

- **Command**: `bun run dev:remote` (via `scripts/run-development.ts remote`)
- **Port**: 8081 (signal), configurable
- **Status**: Running
- **Description**: Signal/remote API service using Elysia framework

### ✅ Desktop Electron Application

- **Command**: `bun run electron-vite dev`
- **Status**: Ready to start
- **Electron processes**: Will appear after start

### 📊 Development Stack

- **Stack manager**: `bun scripts/dev-stack.ts status`
- **Status**: Will show active instance after start

---

_Setup documentation generated for Windows 11 on Fri Dec 11 2026_
