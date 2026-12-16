# Zopb Services Makefile for Windows 11
# Usage: make full-start   - Start all Zopb services
#        make dev          - Start desktop app only
#        make api          - Start Auth API only
#        make remote       - Start Remote/Signal service only
#        make stop         - Stop all running services
#        make help         - Show this help message

.PHONY: full-start dev api remote stop help

full-start:
	@echo "=== Starting all Zopb services ==="
	bun run dev:all

dev:
	@echo "Starting desktop app only..."
	bun run electron-vite dev

api:
	@echo "Starting Auth API only..."
	bun scripts/run-development.ts api

remote:
	@echo "Starting Remote/Signal service..."
	bun scripts/run-development.ts remote

stop:
	@echo "Stopping all Zopb services..."
	bun run dev:stop
	@echo "All services stopped."

help:
	@echo "Usage: make <target>"
	@echo ""
	@echo "Targets:"
	@echo "  full-start  Start all Zopb services (API, Remote, Desktop)"
	@echo "  dev         Start desktop app only"
	@echo "  api         Start Auth API only"
	@echo "  remote      Start Remote/Signal service only"
	@echo "  stop        Stop all running services"
	@echo "  help        Show this help message"
