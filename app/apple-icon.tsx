import { brandIcon } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icon used when someone saves the site to a phone's home screen. */
export default function AppleIcon() {
  return brandIcon(180);
}
