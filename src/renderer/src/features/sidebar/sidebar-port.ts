import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface SidebarPort {
  agent: Pick<
    ZopbDesktopApi["agent"],
    "getSidebarLayout" | "mutateSidebarLayout" | "getSidebarPins" | "setSidebarPins" | "seedSidebarPins"
  >;
  storage: Pick<ZopbDesktopApi["storage"], "getDisk" | "getMachineMetrics">;
  hostAdmin: Pick<ZopbDesktopApi["hostAdmin"], "getMachineAlerts">;
}

export type SidebarCardsPort = Pick<SidebarPort, "storage" | "hostAdmin">;

export function sidebarPort(): SidebarPort {
  return window.zopb;
}
