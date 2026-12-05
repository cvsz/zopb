import type { ProviderAdminDesktopApi } from "@zopb/contracts/ipc";
import type { ProviderKeyApi } from "@zopb/ui/features/settings/OpenCodeKeyDialog";

export const providerKeyApi: ProviderKeyApi = {
  getProviderApiKeyState: (provider) => window.zopb.getProviderApiKeyState(provider),
  setProviderApiKey: (input) => window.zopb.setProviderApiKey(input),
  clearProviderApiKey: (provider) => window.zopb.clearProviderApiKey(provider),
  openExternal: (destination) => window.zopb.openExternal(destination),
};

export function hostProviderKeyApi(
  admin: () => ProviderAdminDesktopApi,
  serverId: string,
  openExternal: ProviderKeyApi["openExternal"] = (destination) => window.zopb.openExternal(destination),
): ProviderKeyApi {
  return {
    onHost: true,
    getProviderApiKeyState: (provider) => admin().getApiKeyState(provider, serverId),
    setProviderApiKey: (input) => admin().setApiKey(input, serverId),
    clearProviderApiKey: (provider) => admin().clearApiKey(provider, serverId),
    openExternal,
  };
}
