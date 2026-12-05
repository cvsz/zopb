import type { JSX } from "@solidjs/web";
import { KeyboardShortcutsSettings } from "@zopb/ui/features/settings/KeyboardShortcutsSettings";
import {
  resetShortcuts,
  setShortcut,
  shortcutEnvironment,
  useShortcutOverrides,
} from "../../keyboard-shortcut-preference";

export function SettingsKeyboardTab(): JSX.Element {
  const overrides = useShortcutOverrides();
  return (
    <KeyboardShortcutsSettings
      environment={shortcutEnvironment()}
      overrides={overrides()}
      onChange={setShortcut}
      onResetAll={resetShortcuts}
    />
  );
}
