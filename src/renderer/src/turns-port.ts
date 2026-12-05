import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface TurnsPort {
  agent: Pick<
    ZopbDesktopApi["agent"],
    | "cancelQueuedMessage"
    | "cancelWait"
    | "clearContext"
    | "compactContext"
    | "compactTaskContext"
    | "deleteHistory"
    | "interrupt"
    | "listActiveQueues"
    | "listQueue"
    | "listRoutines"
    | "listWaits"
    | "readMediaApproval"
    | "readPendingApproval"
    | "reorderQueue"
    | "respondToApproval"
    | "respondToBrowserTakeover"
    | "respondToCreditsHold"
    | "respondToMediaApproval"
    | "respondToPrompt"
    | "setCreditsAskMuted"
    | "steerQueuedMessage"
    | "updateQueuedMessage"
  >;
}

export function turnsPort(): TurnsPort {
  return window.zopb;
}
