import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface TeamPort {
  servers: Pick<ZopbDesktopApi["servers"], "onPresence" | "setTyping">;
}

export function teamPort(): TeamPort {
  return window.zopb;
}
