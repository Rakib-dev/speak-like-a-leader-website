import { brandIcon } from "@/lib/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser tab icon: the "SL" monogram on navy. */
export default function Icon() {
  return brandIcon(64);
}
