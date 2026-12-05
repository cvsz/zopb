import { version } from "../../../../package.json";
import channelScreenshot from "../content/guides/media/zopb-101/a-channel.webp";
import { ZOPB_SITE_URL, zopbSoftwareApplication } from "./site-metadata";

export const ZOPB_SOFTWARE_APPLICATION = zopbSoftwareApplication({
  version,
  screenshot: new URL(channelScreenshot, ZOPB_SITE_URL).toString(),
});
