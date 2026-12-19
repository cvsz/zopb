# Zopb Services Status - Windows 11

**Last checked**: Wed Dec 16 2026

## ✅ All Core Services Operational

### 1. Auth API (port 3100)
- **Status**: Healthy
- **Response**: `{"service":"zopb-auth-api","status":"ok"}`
- **Ready endpoint**: `{"service":"zopb-auth-api","status":"ready"}`
- **Health check**: `http://127.0.0.1:3100/health/live`
- **Entry point**: `bun run --cwd apps/auth-api dev` or `make api`

### 2. Desktop Electron Application (port 5173)
- **Status**: Running and responding
- **Access**: `http://localhost:5173`
- **HTML shell**: Vite-react SolidJS app loading correctly
- **Entry point**: `bun run electron-vite dev` or `make dev`

### 3. Remote/Signal Service
- **Status**: Running (ports 3101/3102)
- **Note**: Running on ports 3101 (signal) and 3102 (signal-health) per dev-stack allocation
- **Entry point**: `bun scripts/run-development.ts remote` or `make remote`

## 📧 Email/SMTP Configuration
- **SMTP Host**: `smtp.gmail.com:465`
- **From**: `no_reply@zopb.zeaz.dev`
- **Reply To**: `hello@zopb.zeaz.dev`
- **Verification code**: `E9RQ-BZNN` sent to test account
- **Config file**: `apps/auth-api/.env.dev`
- **Test account**: `DEV_TEST_GMAIL_ADDRESS` (no new user creation)

## 🌐 Domain Configuration
- **Domain**: `zopb.zeaz.dev`
- **Maintained across**: `.env.dev`, `src/main/account-service-access.ts`, core configs
- **Desktop URL**: `http://localhost:5173` (HTTP, not HTTPS - SSL fixed)

## 📦 Windows Executable
- **Built**: `dist\Zopb-0.85.0-x64.exe`
- **Distribution**: Ready for Windows 11 deployment

## ✅ Startup Verification
- **`make full-start`**: Successfully starts all services
- **Stack status**: All 3 services live (api, remote, app)
- **Ports**: api=3100, app-renderer=5173

## ⚠️ Known Non-Blocking Issues
- Vite config warnings about missing file extensions (suppressible with `VITE_CONFIG_NATIVE_IGNORE_WARNING=true`)
- Managed skills validation errors in console (non-blocking, skills still load)
- `export` modifier issue in `src/main/team-api/sync-collections.ts:67` (code issue, may need fix for production build)
- Provider CLI downloads not complete (Claude, Grok etc. - non-blocking)

## 🔑 Demo Login Credentials
- **Email**: `DEV_TEST_GMAIL_ADDRESS`
- **Password**: `DEV_TEST_GMAIL_PASSWORD` (from encrypted .env.dev)
- **Verification code**: `E9RQ-BZNN`