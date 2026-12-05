import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface SettingsPort {
  getAgentDefaults: ZopbDesktopApi["getAgentDefaults"];
  getAgentMemoryLimitPreference: ZopbDesktopApi["getAgentMemoryLimitPreference"];
  getAnalyticsPreference: ZopbDesktopApi["getAnalyticsPreference"];
  getAppBehaviorPreference: ZopbDesktopApi["getAppBehaviorPreference"];
  getApprovalAutomation: ZopbDesktopApi["getApprovalAutomation"];
  getBusyMessageModePreference: ZopbDesktopApi["getBusyMessageModePreference"];
  getExternalLinkPreference: ZopbDesktopApi["getExternalLinkPreference"];
  listExternalLinkBrowsers: ZopbDesktopApi["listExternalLinkBrowsers"];
  chooseExternalLinkApp: ZopbDesktopApi["chooseExternalLinkApp"];
  onExternalLinkFallback: ZopbDesktopApi["onExternalLinkFallback"];
  getRemoteNetworkRoute: ZopbDesktopApi["getRemoteNetworkRoute"];
  getRemoteSessionReusePreference: ZopbDesktopApi["getRemoteSessionReusePreference"];
  onAgentMemoryLimitPreference: ZopbDesktopApi["onAgentMemoryLimitPreference"];
  onAnalyticsPreference: ZopbDesktopApi["onAnalyticsPreference"];
  onApprovalAutomation: ZopbDesktopApi["onApprovalAutomation"];
  onOpenSettings: ZopbDesktopApi["onOpenSettings"];
  onOpenUpdateSettings: ZopbDesktopApi["onOpenUpdateSettings"];
  setAnalyticsPreference: ZopbDesktopApi["setAnalyticsPreference"];
  setAppBehaviorPreference: ZopbDesktopApi["setAppBehaviorPreference"];
  setExternalLinkPreference: ZopbDesktopApi["setExternalLinkPreference"];
  setRemoteNetworkRoute: ZopbDesktopApi["setRemoteNetworkRoute"];
  setRemoteSessionReusePreference: ZopbDesktopApi["setRemoteSessionReusePreference"];
  agent: Pick<
    ZopbDesktopApi["agent"],
    | "listAgents"
    | "listChannels"
    | "updateAgent"
    | "listAgentNotificationLevels"
    | "setAgentNotificationLevel"
    | "getNotificationRules"
    | "setNotificationDefaults"
    | "setNotificationException"
    | "removeNotificationException"
    | "onScopedEvent"
    | "onSyncChanged"
  >;
  dynamicIsland: Pick<
    ZopbDesktopApi["dynamicIsland"],
    "getBuiltInDisplayGeometry" | "getPreference" | "onPreference" | "setPreference" | "setXWayland"
  >;
  notifications: Pick<ZopbDesktopApi["notifications"], "getPreference" | "openSettings" | "setPreference" | "test">;
  update: Pick<ZopbDesktopApi["update"], "getPreference" | "onPreference" | "setPreference">;
}

export function settingsPort(): SettingsPort {
  return window.zopb;
}
