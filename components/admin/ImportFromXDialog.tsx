"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Info } from "lucide-react";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useToast } from "@astryxdesign/core/Toast";
import { cms, createBlankItem, todayIso, useCmsState } from "@/lib/cms/store";
import type { ContentItem } from "@/lib/cms/types";
import { XPostPreview } from "./XPostPreview";

const STATUS_URL = /^https?:\/\/(www\.)?(x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})\/?(\?.*)?$/;

// Demo-only: the portal has no X API access, so "fetching" returns one of
// these sample texts. Swapping this for a real API call is the only change
// a production build needs here.
const SAMPLE_TEXTS = [
  "Hon’ble CM Sri A. Revanth Reddy reviewed progress on the Musi Riverfront Development project with officials today. #Hyderabad #Telangana",
  "The State Government has released funds for the construction of new Indiramma houses across districts. #TelanganaRising",
  "Hon’ble CM inaugurated a new Young India Integrated Residential School campus today. #Education #Telangana",
  "Officials have been directed to complete paddy procurement swiftly and ensure farmers are paid on time. #Farmers #Telangana",
];
const SAMPLE_IMAGES = [
  "/figma-assets/pathway-gallery-2.png",
  "",
  "/figma-assets/pathway-gallery-3.png",
  "/figma-assets/news-photo-2.png",
];

export function ImportFromXDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const showToast = useToast();
  const { settings } = useCmsState();
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<ContentItem | null>(null);

  async function fetchPost() {
    const match = url.trim().match(STATUS_URL);
    if (!match) {
      setError("Paste a post link like https://x.com/TelanganaCMO/status/1234567890");
      return;
    }
    setError(null);
    await new Promise((resolve) => setTimeout(resolve, 900));
    const statusId = match[4];
    const pick = Number(statusId.slice(-3)) % SAMPLE_TEXTS.length;
    const seed = Number(statusId.slice(-4));
    setPreview({
      ...createBlankItem("social", settings),
      body: SAMPLE_TEXTS[pick],
      coverImage: SAMPLE_IMAGES[pick],
      postUrl: url.trim(),
      handle: `@${match[3]}`,
      source: "x",
      publishAt: todayIso(),
      likes: 400 + (seed % 2600),
      reposts: 90 + (seed % 700),
      replies: 20 + (seed % 180),
      views: 12000 + seed * 9,
    });
  }

  function addAsDraft() {
    if (!preview) return;
    if (!cms.saveItem(preview)) {
      showToast({ body: "Couldn’t save — browser storage is full.", type: "error" });
      return;
    }
    showToast({ body: "Post imported as a draft" });
    onClose();
    router.push(`/admin/social/${preview.id}`);
  }

  return (
    <Dialog isOpen onOpenChange={(open) => !open && onClose()} purpose="form" width={560} maxHeight="90vh">
      <DialogHeader
        title="Import post from X"
        subtitle="Paste a link to a post from @TelanganaCMO"
        onOpenChange={(open) => !open && onClose()}
      />
      <div className="cms-dialog-body">
        <div className="cms-import-row">
          <div>
            <TextInput
              label="Post URL"
              value={url}
              onChange={(v) => {
                setUrl(v);
                setError(null);
              }}
              placeholder="https://x.com/TelanganaCMO/status/…"
              status={error ? { type: "error", message: error } : undefined}
              statusVariant="detached"
              hasAutoFocus
              width="100%"
            />
          </div>
          <Button label="Fetch post" variant="secondary" clickAction={fetchPost} isDisabled={!url.trim()} />
        </div>

        <p className="cms-note">
          <Info size={16} aria-hidden />
          <span>
            Demo mode: the POC has no X API access, so the preview uses sample text. A live build
            would pull the real post text, media and engagement counts.
          </span>
        </p>

        {preview && <XPostPreview post={preview} />}
      </div>
      <div className="cms-dialog-footer">
        <Button label="Cancel" variant="secondary" onClick={onClose} />
        <Button label="Add as draft" variant="primary" isDisabled={!preview} onClick={addAsDraft} />
      </div>
    </Dialog>
  );
}
