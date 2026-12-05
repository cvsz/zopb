import { isDynamicRecord } from "../runtime-values";

export const ZOPB_CREDITS_EVENTS_CAPABILITY = "zopb-credits-events-v1";

export type ZopbCreditsEvent = { type: "zopb-credits-changed" };

export function zopbCreditsEvent(value: unknown): ZopbCreditsEvent | null {
  if (!isDynamicRecord(value) || value.type !== "zopb-credits-changed") return null;
  return { type: "zopb-credits-changed" };
}
