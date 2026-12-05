import { createLazyFileRoute } from "@tanstack/solid-router";
import { DEFAULT_APP_LANGUAGE } from "@zopb/contracts/app-language";
import { loadLocale, resolveLocale } from "@zopb/i18n";
import { createSignal, lazy, onSettled, Show } from "solid-js";

const ZopbPlayground = lazy(() =>
  Promise.all([
    import("@zopb/renderer-preview"),
    loadLocale(resolveLocale(DEFAULT_APP_LANGUAGE, navigator.language)).catch(() => undefined),
  ]).then(([module]) => ({ default: module.ZopbPlayground })),
);

export const Route = createLazyFileRoute("/app-preview")({ component: AppPreviewPage });

export function AppPreviewPage() {
  const [mounted, setMounted] = createSignal(false);
  onSettled(() => {
    setMounted(true);
  });

  return (
    <div id="root" class="zopb-playground-root" data-preview-variant="landing">
      <Show
        when={mounted()}
        fallback={<div class="zopb-playground-loading" role="status" aria-label="Loading Zopb preview" />}
      >
        <ZopbPlayground variant="landing" />
      </Show>
    </div>
  );
}
