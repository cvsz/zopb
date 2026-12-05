// window.zopb belongs in the application adapter.
export const documentation = "window.zopb";
export const viewport = () => window.innerWidth;
export const platformAction = (props: { zopb: () => void }) => props.zopb();
