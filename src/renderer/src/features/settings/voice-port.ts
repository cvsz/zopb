import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface VoicePort {
  voice: ZopbDesktopApi["voice"];
}

export function voicePort(): VoicePort {
  return window.zopb;
}
