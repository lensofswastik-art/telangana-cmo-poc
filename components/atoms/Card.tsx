import { Card as AstryxCard } from "@astryxdesign/core/Card";
import type { ComponentProps } from "react";

type AstryxCardProps = ComponentProps<typeof AstryxCard>;

// ATOM-03 — base shell only, no content variant yet (pathway/news/stat cards
// extend this in Phase 2/3). Flat, 1px border, no shadow — THEME-05's
// "restrained, government feel" (elevation="none" is Astryx's own default,
// stated explicitly here so it can't drift).
export type CardProps = AstryxCardProps;

export function Card({ padding = 4, variant = "default", elevation = "none", ...rest }: CardProps) {
  return <AstryxCard padding={padding} variant={variant} elevation={elevation} {...rest} />;
}
