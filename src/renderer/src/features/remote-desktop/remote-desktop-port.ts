import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface RemoteDesktopPort {
  remoteDesktop: Pick<
    ZopbDesktopApi["remoteDesktop"],
    "connect" | "disconnect" | "list" | "onEvent" | "selectDisplay"
  >;
}

export function remoteDesktopPort(): RemoteDesktopPort {
  return window.zopb;
}
