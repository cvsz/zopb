import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface ComputerUsePort {
  computerUse: ZopbDesktopApi["computerUse"];
  remoteDesktop: Pick<ZopbDesktopApi["remoteDesktop"], "checkSetup">;
  update: Pick<ZopbDesktopApi["update"], "getStatus" | "restartWhenIdle">;
}

export function computerUsePort(): ComputerUsePort {
  return window.zopb;
}
