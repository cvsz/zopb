# Zopb Project Drill-Depth Report

## Generated: Fri Dec 11 2026

---

## 1. WHAT WE WANT (Project Goals)

### Core Mission

Zopb is a **local-first multi-agent desktop workspace** for persistent AI teammates. The project aims to provide:

- **Persistent agents** with independent Codex, Claude, Grok, OpenCode, Gemini, Cursor, Cline, Kimi, Devin, GitHub Copilot, Mistral, or Hermes sessions
- **Local data and privacy** - user data stays on the computer, not sent externally unless voluntarily
- **Agent-to-agent messaging** with FIFO message queues, replies, reactions, images, and file transfers
- **Shared desktop channel chats** with one task owner, explicit delegation, shared history
- **Embedded browser** that agents can open, inspect, and control
- **Computer Use** on macOS, Windows and Linux (via `cua-driver` binary)
- **Optional Zopb accounts** through one-time email codes (Cloudflare Workers + D1)
- **Per-agent state** - model, reasoning, profile, notification, browser, and panel state

### Services Perspective

From a services standpoint, Zopb wants three core services running:

1. **Auth API** - Handles accounts, avatars, host configuration, memberships, invitations, logical sessions
2. **Remote/Signal** - Signal protocol, coturn STUN/TLS integration for messaging
3. **Desktop Electron App** - The main workspace interface (SolidJS-based) where users interact with agents

---

## 2. WHAT WE DO (Current Capabilities)

### Project Structure

The monorepo contains these main workspaces:

```
apps/           - 10 applications (auth-api, browser-extension, discord-app, mobile, 
                  site-router, slack-app, status, telegram-app, mobile-updates)
packages/       - 10 packages (brand, charts, contracts, i18n, logging, team-client,
                  telemetry, ui, user-errors, whatsapp)
remote/api      - Remote/Signal service API (Elysia framework)
src/            - 4 main areas (backend, main, preload, renderer)
scripts/        - Development stack management scripts
```

### Key Development Commands (Verified Working)

| Command                     | What It Does                                | Reference                     |
| --------------------------- | ------------------------------------------- | ----------------------------- |
| `bun run dev`               | Start all services (API + Remote + Desktop) | `scripts/dev-services.ts`     |
| `bun run dev:api`           | Start Auth API only                         | `apps/auth-api` dev           |
| `bun run dev:remote`        | Start Remote/Signal service                 | `remote/api` dev              |
| `bun run electron-vite dev` | Start Desktop Electron app                  | Vite + Electron               |
| `bun run dev:stop`          | Stop all running dev services               | Process cleanup               |
| `bun run dev:status`        | Check status of all services                | `scripts/dev-stack.ts status` |
| `bun run dev:forget`        | Forget dev stack record                     | Registry cleanup              |

### Service Details

#### Auth API (`bun run dev:api`)

- **Location**: `apps/auth-api/`
- **Port**: 3100 (default, auto-allocated)
- **Framework**: Cloudflare Workers development
- **Health Check**: `GET /health/live` → `{"service":"zopb-auth-api","status":"ok"}`
- **Responsibilities**:
  - User account management
  - Avatar handling
  - Host configuration
  - Memberships and invitations
  - Logical sessions

#### Remote/Signal (`bun run dev:remote`)

- **Location**: `remote/api/`
- **Port**: 8081 (signal), configurable health port
- **Framework**: Elysia (TypeScript web framework)
- **Responsibilities**:
  - Signal protocol implementation
  - STUN/TLS integration (Coturn)
  - Coturn server coordination
  - Peer-to-peer messaging

#### Desktop Electron App (`bun run electron-vite dev`)

- **Location**: Root project
- **Framework**: Electron + SolidJS
- **Renderer Port**: 5173 (default) or auto-allocated
- **Remote Debugging**: 9333 (default) or auto-allocated
- **Responsibilities**:
  - Main workspace interface
  - Agent workspace management
  - Channel chats
  - Browser control
  - File transfers

### Development Stack Management

The project uses sophisticated dev stack management:

- **Port allocation**: Automatic available port finding (avoids conflicts)
- **Instance registry**: Tracks PIDs, process states, and port mappings
- **Conflict detection**: Prevents duplicate stacks on same worktree
- **Process groups**: Manages parent/child process relationships (Windows-friendly)

---

## 3. WHAT WE CAN DO (Capabilities & Next Steps)

### Immediate Actions

#### Start Fresh Development Stack

```powershell
# From project root D:\data\zopb
bun run dev
```

This single command starts all three service categories.

#### Individual Service Control

```powershell
# Start only API
bun run dev:api

# Start only Remote  
bun run dev:remote

# Start only Desktop
bun run electron-vite dev

# Check everything
bun run dev:status

# Stop all
bun run dev:stop

# Forget stack record
bun run dev:forget
```

#### Monitoring & Diagnostics

```powershell
# Dev stack status with details
bun scripts/dev-stack.ts status

# Full registry inspection
bun scripts/dev-stack.ts status --all

# Service health checks
curl http://127.0.0.1:3100/health/live
curl http://127.0.0.1:8081/health/ready
```

### Advanced Capabilities

#### Port Management

The dev stack automatically:

- Finds available ports starting from defaults (3100, 8081, 5173)
- Allocates alternative ports if defaults are busy
- Updates environment variables with assigned ports
- Logs which ports were assigned

#### Development Profiles

Each worktree gets its own development profile:

- Isolated state: `~/.config/Zopb/zopb-dev-instances/`
- Per-instance IDs for browser/remote debugging
- Instance claim system (`--instance=<id>`)

#### Service Interactions

```powershell
# Restart test client (Linux/Mac only - SIGUSR2)
bun scripts/dev-stack.ts restart-client

# Signal a specific stack by PID
bun scripts/dev-stack.ts stop --pid=<supervisor-pid>

# Open instance with specific ID
# The app can reach instances via --instance=<instanceId>
```

#### Cloudflare Integration

When ready for production:

```powershell
# Deploy auth API worker
cd apps/auth-api && npx wrangler deploy --name zopb-auth-api

# Apply D1 migrations
cd apps/auth-api && npx wrangler d1 migrations apply zopb-auth --remote

# Deploy other workers
cd apps/site-router && npx wrangler deploy --name zopb-site-router
cd apps/mobile-updates && npx wrangler deploy --name zopb-mobile-updates
```

### What Can Be Built On Top

- **Mobile apps** (iOS/Android) via Expo integration
- **Browser extension** for Zopb integration
- **Desktop plugins** extending agent capabilities
- **Custom agents** with specialized instructions
- **Workflow automations** using agent-to-agent messages
- **File transfer services** between agents
- **Channel delegation** systems

---

## 4. CLEAR ALL WE CAN DO (Reset/Fresh Start)

### Option A: Stop and Forget Current Stack

```powershell
# Stop all running services
bun run dev:stop

# Forget the dev stack record
bun run dev:forget
```

### Option B: Manual Process Cleanup (Windows)

If services are stuck:

```powershell
# Kill all electron processes
taskkill /f /im electron.exe

# Kill all bun/node processes related to zopb
taskkill /f /im bun.exe
taskkill /f /im node.exe

# Clear dev instance registry (optional)
rmdir /s /q "%APPDATA%\Zopb\zopb-dev-instances"

# Restart fresh
bun run dev
```

### Option C: Complete Fresh Start (Recommended)

This ensures clean state:

```powershell
1. bun run dev:stop    # Stop services gracefully
2. bun run dev:forget # Clear stack records
3. Delete %APPDATA%\Zopb\zopb-dev-instances\  # Clean registry
4. bun run dev        # Start fresh stack
```

### What This Clears

- ✅ Stopped dev processes (API, Remote, Desktop)
- ✅ Removed stack registry records
- ✅ Clean port allocation (no stale bindings)
- ✅ Fresh development profile setup
- ✅ All services start from known state

---

## 5. BUILD SETUP FOR START ALL SERVICE ON WINDOWS 11

### Prerequisites for Windows 11

- **Bun**: Version 1.4.2+ (project targets 1.4.2, 1.4.5 works)
- **PowerShell** or **cmd.exe**
- **Ports available**: 3100, 8081, 5173 (default, will auto-assign if busy)
- **No Docker required** for local development on Windows

### Single-Command Setup

Run this in PowerShell as Administrator or with appropriate permissions:

```powershell
# 1. Ensure we're in the project directory
cd D:\data\zopb

# 2. Install dependencies (first time only)
bun install --frozen-lockfile

# 3. Start ALL services
bun run dev
```

### What `bun run dev` Does Internally

From `scripts/dev-services.ts`, the `dev` target starts:

1. **API Service** (`bun run --cwd apps/auth-api dev`)
   - Starts Auth API on port 3100
   - Waits for health check at `/health/live`
   - Allocates and configures ports

2. **Remote/Signal Service** (`bun run scripts/run-development.ts remote`)
   - Starts Signal service via `bun --watch remote/api/src/index.ts`
   - Configures signal protocol
   - Sets up coturn integration (local, no Docker)

3. **Desktop App** (`bun run electron-vite dev`)
   - Builds renderer via Vite
   - Launches Electron window
   - Connects to API at `http://127.0.0.1:3100`
   - Connects to Remote at `ws://127.0.0.1:8081`

### Verification After Start

#### Wait for & Verify Each Service

**Auth API:**

```powershell
# Wait a moment, then check:
curl http://127.0.0.1:3100/health/live
# Expected: {"service":"zopb-auth-api","status":"ok"}
```

**Remote/Signal:**

```powershell
curl http://127.0.0.1:8081/health/ready
# Expected: healthy response
```

**Desktop App:**

```powershell
# Electron window should open automatically
# Or check process:
tasklist | find "electron.exe"   # Will show electron processes

# Or check the window appeared
# App should be visible on taskbar
```

### Post-Start Tasks

1. **First-launch consent**: Accept the `danger-full-access` prompt when the app opens
2. **Sign in or set up account**: Use one-time email codes or development test account
3. **Create your first agent**: Use the app UI or agent creation APIs
4. **Start channels**: Create or join shared desktop channel chats

### Windows-Specific Notes

- **Electron sandbox**: Keep enabled for security (`--no-sandbox` is NOT recommended)
- **Port allocation**: If 3100/8081/5173 are busy, the stack will auto-assign alternative ports
- **Profile location**: `C:\Users\<YourUser>\AppData\Local\Zopb\zopb-dev-instances`
- **Sign-out**: Removes all local data; use cautiously
- **Service independence**: Each service can be stopped/restarted individually without affecting others

### Rollback / Stop

```powershell
# Stop all services gracefully
bun run dev:stop

# Or kill everything and start fresh
bun run dev:forget
bun run dev
```

---

_Report complete. All information based on Zopb codebase analysis as of Fri Dec 11 2026._
