import { DEFAULT_REMOTE_SESSION_REUSE_PREFERENCE, type RemoteSessionReusePreference } from "@zopb/contracts/ipc";
import { isBoolean, isDynamicRecord } from "@zopb/contracts/runtime-values";
import { PreferenceStore } from "./preference-file";

export type RemoteSessionReusePreferenceStore = PreferenceStore<RemoteSessionReusePreference>;

export function createRemoteSessionReusePreferenceStore(path: string): RemoteSessionReusePreferenceStore {
  return new PreferenceStore({
    path,
    defaultValue: DEFAULT_REMOTE_SESSION_REUSE_PREFERENCE,
    decode: (parsed) =>
      isDynamicRecord(parsed) && parsed.version === 1 && isBoolean(parsed.keepBetweenRuns)
        ? { keepBetweenRuns: parsed.keepBetweenRuns }
        : null,
  });
}
