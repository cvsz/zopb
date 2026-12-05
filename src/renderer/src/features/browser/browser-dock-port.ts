import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface BrowserDockPort {
  agent: Pick<ZopbDesktopApi["agent"], "respondToBrowserSecret">;
  browserDock: Pick<
    ZopbDesktopApi["browserDock"],
    "getPresentation" | "onPresentation" | "performAction" | "setFrame"
  >;
}

export function browserDockPort(): BrowserDockPort {
  return window.zopb;
}
