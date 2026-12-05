interface ImportMetaEnv {
  readonly VITE_ZOPB_API_URL: string;
  readonly VITE_ZOPB_WEB_URL: string;
  readonly VITE_ZOPB_X_RULES_URL: string;
  readonly VITE_ZOPB_ANALYTICS_URL: string;
}

declare const __ZOPB_X_NOTES__: boolean;

declare var zopbRefs: Map<string, WeakRef<Element>> | undefined;
