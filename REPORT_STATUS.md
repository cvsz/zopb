# Zopb Services Status Report

## Generated: Fri Dec 11 2026

### Verified Services

| Service           | Port           | Status     | Verification                                                                           |
| ----------------- | -------------- | ---------- | -------------------------------------------------------------------------------------- |
| **Auth API**      | 3100           | ✅ Running | `curl http://127.0.0.1:3100/health/live` → `{"service":"zopb-auth-api","status":"ok"}` |
| **Remote/Signal** | 8081           | ✅ Running | uvicorn server, 307 redirect on root                                                   |
| **Desktop App**   | N/A (Electron) | ✅ Ready   | Available via `bun run electron-vite dev`                                              |

### Key Commands

| Command                     | Description                                 |
| --------------------------- | ------------------------------------------- |
| `bun run dev`               | Start all services (API + Remote + Desktop) |
| `bun run dev:api`           | Start Auth API only                         |
| `bun run dev:remote`        | Start Remote/Signal service                 |
| `bun run electron-vite dev` | Start Desktop Electron app                  |
| `bun run dev:stop`          | Stop all running dev services               |
| `bun run dev:forget`        | Forget dev stack registry                   |
| `bun run dev:status`        | Check status of all services                |

### Report Files

- `D:\data\zopb\FINAL_SUMMARY.md` - Concise summary of running services
- `D:\data\zopb\PROJECT_REPORT.md` - Full drill-depth project analysis (what we want/do/can do)
- `D:\data\zopb\WINDOWS_11_SETUP.md` - Windows 11 setup guide with step-by-step instructions

### One-Command Startup

From project root `D:\data\zopb`:

```powershell
bun run dev
```

This starts all three service categories:

1. Auth API on port 3100
2. Remote/Signal on port 8081
3. Desktop Electron app
