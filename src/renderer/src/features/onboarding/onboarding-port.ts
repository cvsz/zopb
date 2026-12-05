import type { ZopbDesktopApi } from "@zopb/contracts/ipc";

export interface OnboardingPort {
  getSetupState: ZopbDesktopApi["getSetupState"];
  saveSetup: ZopbDesktopApi["saveSetup"];
  onSetupState: ZopbDesktopApi["onSetupState"];
  servers: Pick<ZopbDesktopApi["servers"], "previewInvite">;
  openUrl: ZopbDesktopApi["openUrl"];
  getAnalyticsDefault: ZopbDesktopApi["getAnalyticsDefault"];
}

export function onboardingPort(): OnboardingPort {
  return window.zopb;
}
