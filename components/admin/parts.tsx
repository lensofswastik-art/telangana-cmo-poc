"use client";

import { useState } from "react";
import { Check, ImageIcon } from "lucide-react";
import { Badge } from "@astryxdesign/core/Badge";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Button } from "@astryxdesign/core/Button";
import { Text } from "@astryxdesign/core/Text";
import { useCmsState } from "@/lib/cms/store";
import { LANGUAGES, STATUS_LABEL } from "@/lib/cms/selectors";
import type { ContentStatus } from "@/lib/cms/types";
import type { Locale } from "@/lib/i18n/translations";

const STATUS_VARIANT: Record<ContentStatus, "green" | "yellow" | "neutral" | "red"> = {
  published: "green",
  scheduled: "yellow",
  draft: "neutral",
  archived: "red",
};

export function StatusBadge({ status }: { status: ContentStatus }) {
  return <Badge variant={STATUS_VARIANT[status]} label={STATUS_LABEL[status]} />;
}

export function LangTag({ language }: { language: Locale }) {
  const lang = LANGUAGES.find((l) => l.value === language);
  return (
    <span className="cms-lang-tag" title={lang?.label}>
      {lang?.short ?? language.toUpperCase()}
    </span>
  );
}

export function XMark() {
  return (
    <span className="cms-x-mark" aria-hidden>
      X
    </span>
  );
}

export function Thumb({ src }: { src: string }) {
  if (!src) {
    return (
      <span className="cms-thumb cms-thumb-empty" aria-hidden>
        <ImageIcon size={16} />
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element -- localStorage data URLs + tiny thumbnails; next/image adds nothing here
  return <img src={src} alt="" className="cms-thumb" />;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="cms-page-header">
      <div>
        {eyebrow}
        <h1 className="cms-page-title">{title}</h1>
        {description && <p className="cms-page-desc">{description}</p>}
      </div>
      {actions && <div className="cms-page-actions">{actions}</div>}
    </div>
  );
}

export function ConfirmDialog({
  isOpen,
  onOpenChange,
  title,
  message,
  confirmLabel,
  onConfirm,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
}) {
  return (
    <Dialog isOpen={isOpen} onOpenChange={onOpenChange} purpose="required" width={440}>
      <DialogHeader title={title} onOpenChange={onOpenChange} />
      <div className="cms-dialog-body">
        <Text type="body">{message}</Text>
      </div>
      <div className="cms-dialog-footer">
        <Button label="Cancel" variant="secondary" onClick={() => onOpenChange(false)} />
        <Button
          label={confirmLabel}
          variant="destructive"
          onClick={() => {
            onConfirm();
            onOpenChange(false);
          }}
        />
      </div>
    </Dialog>
  );
}

/**
 * Choose an image from the media library (Media page manages uploads).
 * Mount it only while open so the selection resets to `value` each time.
 */
export function MediaPickerDialog({
  isOpen,
  onOpenChange,
  value,
  onSelect,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  value: string;
  onSelect: (src: string) => void;
}) {
  const { media } = useCmsState();
  const [selected, setSelected] = useState(value);

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      width={760}
      maxHeight="85vh"
    >
      <DialogHeader
        title="Choose cover image"
        subtitle={`${media.length} images in the media library`}
        onOpenChange={onOpenChange}
      />
      <div className="cms-dialog-body">
        <div className="cms-picker-grid">
          {media.map((asset) => {
            const isSelected = asset.src === selected;
            return (
              <button
                key={asset.id}
                type="button"
                className="cms-picker-tile"
                aria-pressed={isSelected}
                aria-label={asset.name}
                onClick={() => setSelected(asset.src)}
                onDoubleClick={() => {
                  onSelect(asset.src);
                  onOpenChange(false);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- may be a data URL */}
                <img src={asset.src} alt="" />
                {isSelected && (
                  <span className="cms-picker-check" aria-hidden>
                    <Check size={14} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="cms-dialog-footer">
        <Button label="Cancel" variant="secondary" onClick={() => onOpenChange(false)} />
        <Button
          label="Use image"
          variant="primary"
          isDisabled={!selected}
          onClick={() => {
            onSelect(selected);
            onOpenChange(false);
          }}
        />
      </div>
    </Dialog>
  );
}
