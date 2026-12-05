import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface ProvidersPort {
  cancelProviderCodeLogin: ZopbDesktopApi["cancelProviderCodeLogin"];
  connectProvider: ZopbDesktopApi["connectProvider"];
  connectProviderInMainlandChina: ZopbDesktopApi["connectProviderInMainlandChina"];
  cancelProviderSignIn: ZopbDesktopApi["cancelProviderSignIn"];
  refreshAgentProviders: ZopbDesktopApi["refreshAgentProviders"];
  setProviderOn: ZopbDesktopApi["setProviderOn"];
  restartProvider: ZopbDesktopApi["restartProvider"];
  cancelProviderRestart: ZopbDesktopApi["cancelProviderRestart"];
  chooseInstalledCli: ZopbDesktopApi["chooseInstalledCli"];
  startProviderCodeLogin: ZopbDesktopApi["startProviderCodeLogin"];
  providerRuntimes: ZopbDesktopApi["providerRuntimes"];
  connectProviderAccount: ZopbDesktopApi["connectProviderAccount"];
  connectProviderAccountKey: ZopbDesktopApi["connectProviderAccountKey"];
  cancelProviderAccountSignIn: ZopbDesktopApi["cancelProviderAccountSignIn"];
  renameProviderAccount: ZopbDesktopApi["renameProviderAccount"];
  removeProviderAccount: ZopbDesktopApi["removeProviderAccount"];
  setProviderAccountPool: ZopbDesktopApi["setProviderAccountPool"];
  setLiveVoiceAccount: ZopbDesktopApi["setLiveVoiceAccount"];
  signOutProvider: ZopbDesktopApi["signOutProvider"];
  providerUsageResets: ZopbDesktopApi["providerUsageResets"];
  resetProviderUsage: ZopbDesktopApi["resetProviderUsage"];
  providerAdmin: ZopbDesktopApi["providerAdmin"];
}

export function providersPort(): ProvidersPort {
  return window.zopb;
}
