import { Link as AstryxLink } from "@astryxdesign/core/Link";
import type { ComponentProps } from "react";

type AstryxLinkProps = ComponentProps<typeof AstryxLink>;

// ATOM-06 — in-body (default, wraps naturally in running text) and nav
// (`isStandalone`, base font sizing outside running text) variants. Visible
// text is the accessible name; never set `label` on a text link (guideline
// best practice, enforced by omitting it from this wrapper's surface).
export interface LinkProps extends AstryxLinkProps {
  variant?: "in-body" | "nav";
}

export function Link({ variant = "in-body", isStandalone, ...rest }: LinkProps) {
  return <AstryxLink {...rest} isStandalone={isStandalone ?? variant === "nav"} />;
}
