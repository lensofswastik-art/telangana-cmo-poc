import { Badge as AstryxBadge } from "@astryxdesign/core/Badge";
import type { ComponentProps } from "react";

type AstryxBadgeProps = ComponentProps<typeof AstryxBadge>;

// ATOM-05 — tags/status labels. `variant="yellow"` is the gold-remapped slot
// (see lib/theme.ts) for promotional tags like "New"; `variant="neutral"` for
// plain category tags. Never applied to every row (Astryx's own guidance).
export type BadgeProps = AstryxBadgeProps;

export function Badge(props: BadgeProps) {
  return <AstryxBadge {...props} />;
}
