import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface FilesPort {
  agent: Pick<ZopbDesktopApi["agent"], "listAgents">;
  storage: Pick<ZopbDesktopApi["storage"], "clear" | "deleteFile" | "getUsage" | "openFile"> &
    Partial<
      Pick<
        ZopbDesktopApi["storage"],
        | "getRemovableRuntimes"
        | "removeRemovableRuntimes"
        | "getMachineMetrics"
        | "getDisk"
        | "getLibraryFolders"
        | "changeLibraryFolders"
      >
    >;
  hostAdmin?: Pick<ZopbDesktopApi["hostAdmin"], "getMachineAlerts" | "setMachineAlerts">;
  backgroundProcesses?: Pick<ZopbDesktopApi["backgroundProcesses"], "list" | "stop">;
  onLibraryFoldersChanged?: (serverId: string, listener: () => void) => () => void;
}

export function filesPort(): FilesPort {
  const api = window.zopb;
  return {
    agent: api.agent,
    storage: api.storage,
    hostAdmin: api.hostAdmin,
    backgroundProcesses: api.backgroundProcesses,
    onLibraryFoldersChanged: (serverId, listener) =>
      api.agent.onScopedEvent((scoped) => {
        if (scoped.serverId === serverId && scoped.event.type === "library-folders-changed") listener();
      }),
  };
}
