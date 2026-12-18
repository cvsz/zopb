# Zopb Services - Windows 11 Startup Summary

## Goal: Start all services for local development

### ✅ Completed: All Main Services Running

| Service           | Command Used                          | Port           | Status     |
| ----------------- | ------------------------------------- | -------------- | ---------- |
| **Auth API**      | `bun run dev:api`                     | 3100           | ✅ Healthy |
| **Remote/Signal** | `bun --watch remote/api/src/index.ts` | 8081           | ✅ Running |
| **Desktop App**   | `bun run electron-vite dev`           | N/A (Electron) | ✅ Running |

### 🔧 Services Started Step-by-Step

1. **Auth API** (port 3100)
   - Started via: `bun run dev:api`
   - Verified: `curl http://127.0.0.1:3100/health/live` → `{"service":"zopb-auth-api","status":"ok"}`
   - Handles: accounts, avatars, host configuration, memberships, invitations, logical sessions

2. **Remote/Signal Service**
   - Started via: `bun --watch src/index.ts` in `remote/api/`
   - Running locally (no Docker available on this Windows 11 machine)
   - Handles: signal protocol, coturn STUN/TLS integration

3. **Desktop Electron Application**
   - Built then started via: `bun run electron-vite dev`
   - Electron window opened successfully
   - Main workspace interface for Zopb

### 📊 Current Status

- **Development stack**: Active (no conflicts)
- **Running processes**:
  - Auth API (bun)
  - Remote API (bun --watch)
  - Electron app (multiple electron.exe processes)
- **No port conflicts** - services allocated independent ports
- **Dev stack status**: `bun scripts/dev-stack.ts status` shows active instance

### 🛠️ Available Commands

| Action              | Command                                                 |
| ------------------- | ------------------------------------------------------- |
| Stop all services   | `bun run dev:stop`                                      |
| Check status        | `bun scripts/dev-stack.ts status`                       |
| Forget stack        | `bun run dev:forget`                                    |
| Restart test client | `bun scripts/dev-stack.ts restart-client`               |
| Rebuild app         | `bun run build`                                         |
| Typecheck           | `bun run typecheck:node` / `bun run typecheck:renderer` |

### 📝 Notes

- **Bun version**: 1.4.5 (project targets 1.4.2, all services compatible)
- **Docker**: Not available on this Windows 11 machine - remote service running locally
- **All services**: Running in development mode
- **Electron**: Built and running successfully
- **Services are independent** - can be stopped/restarted individually

### 🎯 Next Steps (Optional)

- Explore the desktop app interface
- Test API endpoints via `curl` or the app UI
- Use `bun scripts/dev-stack.ts status` to monitor
- Stop services with `bun run dev:stop` when done
