import type { ServerSummary, ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface ServersPort {
  agent: Pick<
    ZopbDesktopApi["agent"],
    | "getStatus"
    | "listAgents"
    | "listConversationReads"
    | "listHiddenAgents"
    | "listAgentNotificationLevels"
    | "listMcpServers"
    | "listModels"
    | "removeMcpServer"
    | "saveMcpServer"
    | "setMcpServerEnabled"
    | "testMcpServer"
    | "signInMcpServer"
    | "mcpSignInPage"
    | "mcpSignInRelay"
    | "openMcpSignInRelay"
    | "completeMcpSignInRelay"
    | "cancelMcpSignIn"
    | "signOutMcpServer"
    | "listMcpSignIns"
    | "mcpSignInApp"
    | "saveMcpSignInApp"
    | "removeMcpSignInApp"
  >;
  events: ZopbDesktopApi["events"];
  auth: Pick<ZopbDesktopApi["auth"], "onEvent">;
  browser: Pick<ZopbDesktopApi["browser"], "setVisible">;
  hostAdmin: Pick<
    ZopbDesktopApi["hostAdmin"],
    "cancelUpdate" | "getUpdateStatus" | "restartHost" | "rotateHostKey" | "startUpdate" | "updateIdentity"
  >;
  hostedServers: Pick<
    ZopbDesktopApi["hostedServers"],
    "list" | "openCheckout" | "openCustomCheckout" | "restart" | "wake"
  >;
  localServers: ZopbDesktopApi["localServers"];
  host: Pick<
    ZopbDesktopApi["host"],
    | "configure"
    | "getRemoteControlPolicy"
    | "getStatus"
    | "onEvent"
    | "recheckScreenRecording"
    | "rotateIdentityKey"
    | "setRemoteControlPolicy"
    | "start"
    | "stop"
    | "stopRemoteControl"
    | "updateIdentity"
  >;
  notifications: Pick<ZopbDesktopApi["notifications"], "onOpened" | "onWorkflowOpened">;
  remoteDesktop: Pick<
    ZopbDesktopApi["remoteDesktop"],
    "checkSetup" | "connect" | "disconnect" | "list" | "openSetup" | "test"
  >;
  servers: Pick<
    ZopbDesktopApi["servers"],
    | "getPresenceFor"
    | "join"
    | "list"
    | "onEvent"
    | "onPresence"
    | "refreshIdentity"
    | "remove"
    | "reorder"
    | "retryConnection"
    | "select"
    | "setHidden"
    | "setMuted"
    | "setNotificationLevel"
  >;
}

export function serversPort(): ServersPort {
  return window.zopb;
}

export type ServerAdminPort = Pick<
  ZopbDesktopApi["host"],
  "getPresence" | "listMembers" | "listInvites" | "createInvite" | "updateMember" | "removeMember" | "revokeInvite"
>;

export function serverAdminPort(server: Pick<ServerSummary, "id" | "kind">): ServerAdminPort {
  if (server.kind === "local") return window.zopb.host;
  const serverId = server.id;
  return {
    getPresence: () => window.zopb.servers.getPresenceFor(serverId),
    listMembers: () => window.zopb.servers.listMembers(serverId),
    listInvites: () => window.zopb.servers.listInvites(serverId),
    createInvite: (input) => window.zopb.servers.createInvite(input, serverId),
    updateMember: (input) => window.zopb.servers.updateMember(input, serverId),
    removeMember: (memberId) => window.zopb.servers.removeMember(memberId, serverId),
    revokeInvite: (inviteId) => window.zopb.servers.revokeInvite(inviteId, serverId),
  };
}

export async function activeServerId(): Promise<string> {
  if (!window.zopb) return "local";
  return (await window.zopb.servers.list()).find((item) => item.active)?.id ?? "local";
}
