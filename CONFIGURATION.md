# Zopb Services Full Configuration - Windows 11

## Complete project build setup for starting all services

## 📋 Overview

This document provides the complete configuration for running all Zopb services on Windows 11.

## 🛠️ Services Configuration

### 1. Auth API Service (port 3100)

**Entry point**: `bun run --cwd apps/auth-api dev`
**Entry point (Makefile)**: `make api`
**Health check**: `http://127.0.0.1:3100/health/live`

**Environment Files**:

- `apps/auth-api/.env.dev` - Development credentials (decrypt with `DOTENV_PRIVATE_KEY_DEV`)
- `apps/auth-api/.env.example` - Example configuration
- `apps/auth-api/.env.production` - Production configuration

**Key Environment Variables** (from `.env.dev`):

- `DOTENV_PUBLIC_KEY_DEV` - Public key for development
- `STRIPE_SECRET_KEY` - Stripe secret key (encrypted)
- `BOAT_API_KEY` - Boat API key (encrypted)
- `HOSTED_SERVERS_DEVELOPER_KEY` - Hosted servers developer key (encrypted)
- `INCEPTION_API_KEY` - Inception Labs API key (encrypted)
- `DEV_TEST_GMAIL_ADDRESS` - Test Gmail address (encrypted)
- `NEAR_INTENTS_PARTNER_KEY` - Near Intents partner key (encrypted)
- `NEAR_TEST_WALLET_OWNER_KEY` - Near test wallet owner key (encrypted)
- `NEAR_TEST_WALLET_ACCOUNT` - Near test wallet account
- `NEAR_TEST_RECIPIENT_ACCOUNT` - Near test recipient account

**Verification**:

```bash
curl http://127.0.0.1:3100/health/live
# Expected: {"service":"zopb-auth-api","status":"ok"}
```

### 2. Remote/Signal Service (port 8081)

**Entry point**: `bun scripts/run-development.ts remote`
**Entry point (Makefile)**: `make remote`
**Description**: Signal protocol, coturn STUN/TLS integration

**Configuration**:

- Runs locally on Windows 11 (no Docker required)
- Default signal port: 8081
- Default health port: 3102 (auto-allocated when 3101 is busy)

**Verification**:

```bash
# Service should respond on port 8081
```

### 3. Desktop Electron Application

**Entry point**: `bun run electron-vite dev`
**Entry point (Makefile)**: `make dev`
**Renderer port**: 5173 (default, auto-allocated)

**Description**: Main Zopb desktop workspace application (SolidJS-based)

**Verification**:

- Electron window opens successfully
- Access at `http://localhost:5173`

## 📦 Makefile Configuration

### Full Start Command

```bash
make full-start
```

This starts all services in sequence:

1. Auth API (port 3100)
2. Remote/Signal service (port 8081)
3. Desktop Electron application

### Individual Service Commands

```bash
make api          # Start Auth API only
make remote       # Start Remote/Signal service only
make dev          # Start desktop app only
make stop         # Stop all running services
make help         # Show help message
```

## 🔑 Environment Configuration

### Auth API `.env.dev` Key Structure

The development environment uses encrypted secrets. To decrypt:

```bash
# Using the development private key
DOTENV_PRIVATE_KEY_DEV=<key> bun run --cwd apps/auth-api dev
```

**Key categories** (from `.env.dev`):

- **Stripe**: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
- **Boat**: `BOAT_API_KEY`, `BOAT_WEBHOOK_SECRET`
- **Hosted Servers**: `HOSTED_SERVERS_DEVELOPER_KEY`, `HOSTED_SERVERS_TEST_ALLOW_LIST`
- **Slack**: `SLACK_STATE_SECRET`, `SLACK_CLIENT_ID`, `SLACK_CLIENT_SECRET`
- **Telegram**: `TELEGRAM_BOT_ID`, `TELEGRAM_BOT_USERNAME`
- **OpenPanel**: `OPENPANEL_MCP_TOKEN`, `OPENPANEL_CLICKHOUSE_USER`, `OPENPANEL_CLICKHOUSE_PASSWORD`
- **Inception**: `INCEPTION_API_KEY`
- **Test Google**: `DEV_TEST_GMAIL_ADDRESS`, `DEV_TEST_GMAIL_PASSWORD`
- **Near Intents**: `NEAR_INTENTS_PARTNER_KEY`, `NEAR_TEST_WALLET_OWNER_KEY`, `NEAR_TEST_WALLET_ACCOUNT`, `NEAR_TEST_RECIPIENT_ACCOUNT`

### Port Allocation

- **Auth API**: Default 3100, auto-increment if busy
- **Remote Signal**: Default 8081, auto-increment if busy
- **Renderer**: Default 5173, auto-increment if busy
- **Debug ports**: 9333 (app), 9334 (test-client)

## 🚀 Quick Start Commands

### Full Start (recommended)

```bash
make full-start
```

### Manual Start

```bash
# 1. Start Auth API
bun run --cwd apps/auth-api dev

# 2. Start Remote/Signal
bun scripts/run-development.ts remote

# 3. Start Desktop
bun run electron-vite dev
```

### Verification

```bash
# Check Auth API
curl http://127.0.0.1:3100/health/live
# Expected: {"service":"zopb-auth-api","status":"ok"}

# Check Makefile help
make help
```

## 📁 Project Structure

```
D:\data\zopb\
├── Makefile              # Service startup commands
├── CONFIGURATION.md      # This file
├── apps/
│   └── auth-api/         # Auth API service
│       ├── .env.dev      # Development env (encrypted)
│       ├── .env.example  # Example config
│       └── .env.prod     # Production env
├── remote/
│   └── api/              # Remote/Signal service
├── scripts/              # Service scripts
└── package.json          # Project configuration
```

## 🛡️ Security Notes

### Environment File Protection

- `.env.dev` and `.env.production` contain encrypted secrets
- Never commit real keys to version control
- Use `.env.example` for reference only
- Decrypt with `DOTENV_PRIVATE_KEY_DEV` for development

### Service Boundaries

- Auth API (3100): Handles accounts, avatars, sessions
- Remote/Signal (8081): Signal protocol, coturn integration
- Desktop App (5173): SolidJS workspace interface

### Port Conflicts

- Services auto-increment ports if defaults are busy
- Use `make stop` before restarting
- Check status with `bun scripts/dev-stack.ts status`

## 🆘 Troubleshooting

### Common Issues

**Port already in use**:

```bash
make stop     # Stop existing services
make full-start  # Fresh start
```

**Auth API not responding**:

```bash
curl http://127.0.0.1:3100/health/live
# If error, check: bun scripts/dev-stack.ts status
```

**Remote service not starting**:

```bash
bun scripts/run-development.ts remote
# Check: no Docker required on Windows 11
```

**Desktop app not launching**:

```bash
bun run electron-vite dev
# Check: Electron window should open
```

## 📞 Support

For additional configuration help:

- Check `CONTRIBUTING.md` for development guidelines
- Review `AGENTS.md` files in each directory
- Use `make help` for available commands
- Run `bun scripts/dev-stack.ts status` for status

---

_Configuration generated for Zopb project on Windows 11_
_Last updated: 2026-12-11_
