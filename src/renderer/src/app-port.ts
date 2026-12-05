import type { ZopbDesktopApi } from "@zopb/contracts/ipc";
import type { CompanySignInCalls } from "./features/servers/ServerCompanySignInSection";

export interface AppPort {
  getAppInfo: ZopbDesktopApi["getAppInfo"];
  getAppAppearancePreference: ZopbDesktopApi["getAppAppearancePreference"];
  getAppInterfaceSizePreference: ZopbDesktopApi["getAppInterfaceSizePreference"];
  getAppLanguagePreference: ZopbDesktopApi["getAppLanguagePreference"];
  getAppLogoColorPreference: ZopbDesktopApi["getAppLogoColorPreference"];
  listInstalledFonts: ZopbDesktopApi["listInstalledFonts"];
  onAppAppearancePreference: ZopbDesktopApi["onAppAppearancePreference"];
  onAppInterfaceSizePreference: ZopbDesktopApi["onAppInterfaceSizePreference"];
  onAppLanguagePreference: ZopbDesktopApi["onAppLanguagePreference"];
  onAppLogoColorPreference: ZopbDesktopApi["onAppLogoColorPreference"];
  openExternal: ZopbDesktopApi["openExternal"];
  getSentMessageStats: ZopbDesktopApi["getSentMessageStats"];
  reportRendererTiming: ZopbDesktopApi["reportRendererTiming"];
  openUrl: ZopbDesktopApi["openUrl"];
  openChatWindow: ZopbDesktopApi["openChatWindow"];
  openEmailWindow: ZopbDesktopApi["openEmailWindow"];
  openDashboardWindow: ZopbDesktopApi["openDashboardWindow"];
  getChatWindows: ZopbDesktopApi["getChatWindows"];
  onChatWindows: ZopbDesktopApi["onChatWindows"];
  onQuitShortcutHint: ZopbDesktopApi["onQuitShortcutHint"];
  setAppAppearancePreference: ZopbDesktopApi["setAppAppearancePreference"];
  setAppInterfaceSizePreference: ZopbDesktopApi["setAppInterfaceSizePreference"];
  setAppLanguagePreference: ZopbDesktopApi["setAppLanguagePreference"];
  setAppLogoColorPreference: ZopbDesktopApi["setAppLogoColorPreference"];
  agent: Pick<
    ZopbDesktopApi["agent"],
    | "readConversationPage"
    | "searchConversationMessages"
    | "searchConversationFiles"
    | "listRoutines"
    | "listAgents"
    | "onScopedEvent"
  >;
  agentTemplates: Pick<ZopbDesktopApi["agentTemplates"], "onOpenLink" | "takePendingLink">;
  acpRegistry: ZopbDesktopApi["acpRegistry"];
  hostedSites: ZopbDesktopApi["hostedSites"];
  billing: ZopbDesktopApi["billing"];
  credits: ZopbDesktopApi["credits"];
  referral: ZopbDesktopApi["referral"];
  license: ZopbDesktopApi["license"];
  auth: CompanySignInCalls &
    Pick<
      ZopbDesktopApi["auth"],
      | "listOwnerTransfers"
      | "acceptOwnerTransfer"
      | "declineOwnerTransfer"
      | "onOwnerTransfersChanged"
      | "listExtensionSignInRequests"
      | "answerExtensionSignInRequest"
      | "denyExtensionSignInRequest"
      | "unsnoozeExtensionSignIn"
      | "onExtensionSignInRequestsChanged"
    >;
  hostedServers: ZopbDesktopApi["hostedServers"];
  routineFeed: ZopbDesktopApi["routineFeed"];
  events: ZopbDesktopApi["events"];
  plugins: Pick<ZopbDesktopApi["plugins"], "onOpenListing" | "takePendingListing">;
  marketplace: Pick<ZopbDesktopApi["marketplace"], "onOpenListing" | "takePendingListing">;
  servers: Pick<
    ZopbDesktopApi["servers"],
    "onInvite" | "takePendingInvite" | "getOwnerTransfer" | "startOwnerTransfer" | "cancelOwnerTransfer"
  >;
}

export function appPort(): AppPort {
  return window.zopb;
}
