import { Button as AstryxButton } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import type { ComponentProps } from "react";

type AstryxButtonProps = ComponentProps<typeof AstryxButton>;

// ATOM-01 — guideline's primary/secondary/tertiary mapped onto Astryx's real
// variant enum (primary | secondary | ghost | destructive). "tertiary" (text +
// arrow, no fill/border) maps to Astryx's `ghost` with a trailing chevron.
export type ButtonVariant = "primary" | "secondary" | "tertiary";

export interface ButtonProps
  extends Omit<AstryxButtonProps, "variant" | "endContent"> {
  variant?: ButtonVariant;
}

export function Button({ variant = "secondary", size = "lg", ...rest }: ButtonProps) {
  if (variant === "tertiary") {
    return (
      <AstryxButton
        {...rest}
        size={size}
        variant="ghost"
        endContent={<Icon icon="chevronRight" />}
      />
    );
  }
  return <AstryxButton {...rest} size={size} variant={variant} />;
}
