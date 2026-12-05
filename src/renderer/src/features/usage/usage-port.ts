import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface UsagePort {
  agent: Pick<ZopbDesktopApi["agent"], "getHostAnalytics" | "listAgents" | "onScopedEvent">;
  servers: Pick<ZopbDesktopApi["servers"], "onEvent">;
}

export function usagePort(): UsagePort {
  return window.zopb;
}
