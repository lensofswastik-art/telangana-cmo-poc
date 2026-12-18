"use client";

import { useState } from "react";
import { ImageUp, Trash2 } from "lucide-react";
import { IconButton } from "@astryxdesign/core/IconButton";
import { useToast } from "@astryxdesign/core/Toast";
import { cms, useCmsState } from "@/lib/cms/store";
import type { MediaAsset } from "@/lib/cms/types";
import { ConfirmDialog, PageHeader } from "./parts";

const MAX_EDGE = 1600;

// Uploads are downscaled and stored as data URLs in localStorage (demo only),
// so keep them small enough not to blow the ~5MB storage quota.
async function toCompressedDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.8);
}

export function MediaLibrary() {
  const state = useCmsState();
  const showToast = useToast();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<MediaAsset | null>(null);

  const usage = (src: string) => state.items.filter((i) => i.coverImage === src).length;

  async function upload(files: FileList | null) {
    const images = Array.from(files ?? []).filter((f) => f.type.startsWith("image/"));
    if (images.length === 0) {
      showToast({ body: "Choose a JPG, PNG or WebP image", type: "error" });
      return;
    }
    setIsUploading(true);
    let added = 0;
    for (const file of images) {
      try {
        const dataUrl = await toCompressedDataUrl(file);
        if (cms.addMedia(file.name, dataUrl)) added += 1;
        else {
          showToast({ body: "Browser storage is full — delete some uploads first", type: "error" });
          break;
        }
      } catch {
        showToast({ body: `Couldn’t read ${file.name}`, type: "error" });
      }
    }
    setIsUploading(false);
    if (added > 0) showToast({ body: `${added} image${added === 1 ? "" : "s"} uploaded` });
  }

  return (
    <div className="cms-page">
      <PageHeader
        title="Media"
        description="Images available as covers for news, press releases and social posts. Built-in images ship with the portal; uploads are kept in this browser for the demo."
      />

      <label
        className={`cms-dropzone${isDragging ? " is-dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void upload(e.dataTransfer.files);
        }}
      >
        <ImageUp size={26} aria-hidden />
        <span>
          <strong>{isUploading ? "Uploading…" : "Choose images"}</strong> or drag them here
        </span>
        <span>JPG, PNG or WebP · large photos are resized to 1600px</span>
        <input
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(e) => {
            void upload(e.target.files);
            e.target.value = "";
          }}
        />
      </label>

      <section aria-label="Media library">
        <div className="cms-media-grid">
          {state.media.map((asset) => {
            const uses = usage(asset.src);
            return (
              <figure key={asset.id} className="cms-media-tile">
                {/* eslint-disable-next-line @next/next/no-img-element -- may be a data URL */}
                <img src={asset.src} alt={asset.name} className="cms-media-img" />
                <figcaption className="cms-media-info">
                  <span className="cms-media-name" title={asset.name}>
                    {asset.name}
                    <span className="cms-media-sub">
                      {asset.isBuiltIn ? "Built-in" : "Uploaded"} · used in {uses}
                    </span>
                  </span>
                  {!asset.isBuiltIn && (
                    <IconButton
                      label={`Delete ${asset.name}`}
                      tooltip="Delete"
                      variant="ghost"
                      size="sm"
                      icon={<Trash2 size={16} />}
                      onClick={() => setPendingDelete(asset)}
                    />
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <ConfirmDialog
        isOpen={pendingDelete !== null}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Delete this image?"
        message={
          pendingDelete && usage(pendingDelete.src) > 0
            ? `${pendingDelete.name} is used as a cover on ${usage(pendingDelete.src)} item(s); those items keep their current cover.`
            : "It will be removed from the media library."
        }
        confirmLabel="Delete"
        onConfirm={() => {
          if (!pendingDelete) return;
          cms.deleteMedia(pendingDelete.id);
          showToast({ body: "Image deleted" });
        }}
      />
    </div>
  );
}
