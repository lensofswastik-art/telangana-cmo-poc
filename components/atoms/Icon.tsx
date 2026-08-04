import { Icon as AstryxIcon } from "@astryxdesign/core/Icon";
import type { ComponentProps } from "react";

type AstryxIconProps = ComponentProps<typeof AstryxIcon>;

// ATOM-04 — wrapper over Astryx's 26-name semantic registry. For any icon
// outside that list, pass a component (e.g. from lucide-react) directly to
// `icon` — Astryx renders it with the same size/color styling, no separate
// registration step needed (registerIcons() is only for swapping the *entire*
// built-in registry, not for adding one-off icons — not needed here).
export type IconProps = AstryxIconProps;

export function Icon(props: IconProps) {
  return <AstryxIcon {...props} />;
}
