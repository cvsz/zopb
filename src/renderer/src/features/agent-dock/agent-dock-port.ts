import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface AgentDockPort {
  agentDock: ZopbDesktopApi["agentDock"];
  agent: Pick<ZopbDesktopApi["agent"], "respondToBrowserSecret">;
}

export function agentDockPort(): AgentDockPort {
  return window.zopb;
}
