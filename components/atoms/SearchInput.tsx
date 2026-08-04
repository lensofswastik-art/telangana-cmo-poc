import { TextInput } from "@astryxdesign/core/TextInput";
import type { ComponentProps } from "react";

type TextInputProps = ComponentProps<typeof TextInput>;

// ATOM-02 — the site search field. Label/placeholder copy is locked in the
// UI-SPEC's Copywriting Contract; label is visually hidden since the search
// icon + placeholder already communicate purpose (guideline pattern).
export interface SearchInputProps
  extends Partial<Omit<TextInputProps, "type">> {
  value: string;
  onChange: (value: string, e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function SearchInput({
  value,
  onChange,
  size = "lg",
  ...rest
}: SearchInputProps) {
  return (
    <TextInput
      type="text"
      label="Search"
      isLabelHidden
      startIcon="search"
      hasClear
      placeholder="Find a service, department, or scheme"
      size={size}
      value={value}
      onChange={onChange}
      {...rest}
    />
  );
}
