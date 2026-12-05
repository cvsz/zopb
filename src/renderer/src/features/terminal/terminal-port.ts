import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface TerminalPort {
  terminal: ZopbDesktopApi["terminal"];
}

export function terminalPort(): TerminalPort {
  return window.zopb;
}
