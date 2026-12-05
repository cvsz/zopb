import { useCSSVariable } from "uniwind";

export function useSignInColors() {
  const surface = useCSSVariable("--zopb-bg-control-active");
  const brand = useCSSVariable("--zopb-logo-production");
  const onBrand = useCSSVariable("--zopb-logo-eye");
  const text = useCSSVariable("--zopb-text-primary");
  const muted = useCSSVariable("--zopb-text-muted");
  const danger = useCSSVariable("--zopb-danger");
  const success = useCSSVariable("--zopb-success");
  const radius = useCSSVariable("--zopb-radius-lg");
  return {
    surface: String(surface ?? "#2a2a2a"),
    brand: String(brand ?? "#d6adf2"),
    onBrand: String(onBrand ?? "#040007"),
    text: String(text ?? "#ffffff"),
    muted: String(muted ?? "#979797"),
    danger: String(danger ?? "#fd2f3b"),
    success: String(success ?? "#31cf76"),
    radius: Number.parseFloat(String(radius ?? "12")),
  };
}

export type SignInColors = ReturnType<typeof useSignInColors>;

export const SIGN_IN_CONTROL_HEIGHT = 52;
