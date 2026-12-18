"use client";

import { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, FileUp, FileText, ImagePlus, Info, Trash2, X } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Selector } from "@astryxdesign/core/Selector";
import { Switch } from "@astryxdesign/core/Switch";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useToast } from "@astryxdesign/core/Toast";
import { cms, createBlankItem, todayIso, useCmsState, useIsClient } from "@/lib/cms/store";
import {
  COLLECTIONS,
  DEPARTMENTS,
  LANGUAGES,
  NEWS_CATEGORIES,
  STATUS_LABEL,
  formatDate,
  formatDateTime,
  itemTitle,
} from "@/lib/cms/selectors";
import type { CollectionKey, ContentItem, ContentStatus } from "@/lib/cms/types";
import type { Locale } from "@/lib/i18n/translations";
import { ConfirmDialog, MediaPickerDialog, PageHeader, StatusBadge } from "./parts";
import { XPostPreview } from "./XPostPreview";

const X_LIMIT = 280;

function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : max)}…`;
}

export function ContentEditor({ collection, id }: { collection: CollectionKey; id: string }) {
  const state = useCmsState();
  const isClient = useIsClient();
  const meta = COLLECTIONS[collection];
  const [blank] = useState(() => createBlankItem(collection, state.settings));

  // Wait for browser storage before deciding an item doesn't exist.
  if (!isClient) {
    return (
      <div className="cms-page" aria-busy="true">
        <p className="cms-page-desc">Loading…</p>
      </div>
    );
  }

  const isNew = id === "new";
  const item = isNew ? blank : state.items.find((i) => i.id === id && i.collection === collection);

  if (!item) {
    return (
      <div className="cms-page">
        <div className="cms-panel cms-empty">
          <p className="cms-empty-title">This {meta.singular} doesn’t exist</p>
          <p>It may have been deleted, or the demo data was reset.</p>
          <NextLink href={`/admin/${meta.slug}`} className="cms-text-link">
            Back to {meta.label}
          </NextLink>
        </div>
      </div>
    );
  }

  return <EditorForm key={item.id} initial={item} isNew={isNew} />;
}

function EditorForm({ initial, isNew }: { initial: ContentItem; isNew: boolean }) {
  const router = useRouter();
  const showToast = useToast();
  const meta = COLLECTIONS[initial.collection];
  const basePath = `/admin/${meta.slug}`;
  const isSocial = initial.collection === "social";
  const isPress = initial.collection === "press";

  const [draft, setDraft] = useState<ContentItem>(initial);
  const [tagsText, setTagsText] = useState(initial.tags.join(", "));
  const [isDirty, setIsDirty] = useState(isNew);
  const [savedAt, setSavedAt] = useState<string | null>(isNew ? null : initial.updatedAt);
  const [showErrors, setShowErrors] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (patch: Partial<ContentItem>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setIsDirty(true);
  };

  const isRtl = draft.language === "ur";
  const textDir = isRtl ? "rtl" : "ltr";
  const today = todayIso();

  const errors = {
    title: !isSocial && !draft.title.trim() ? "Add a title" : null,
    body: isSocial
      ? !draft.body.trim()
        ? "Write the post text"
        : draft.body.length > X_LIMIT
          ? `Posts can be at most ${X_LIMIT} characters`
          : null
      : null,
    excerpt: !isSocial && draft.excerpt.length > 220 ? "Keep the summary under 220 characters" : null,
  };
  const hasErrors = Object.values(errors).some(Boolean);

  function commit(status: ContentStatus, message: string) {
    if (status !== "draft" && hasErrors) {
      setShowErrors(true);
      showToast({ body: "Fix the highlighted fields first", type: "error", uniqueID: "editor-error" });
      return;
    }
    if (status === "draft" && !isSocial && !draft.title.trim()) {
      setShowErrors(true);
      showToast({ body: "Add a title to save the draft", type: "error", uniqueID: "editor-error" });
      return;
    }
    const next: ContentItem = {
      ...draft,
      status,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    if (!cms.saveItem(next)) {
      showToast({ body: "Couldn’t save — browser storage is full", type: "error" });
      return;
    }
    setDraft(next);
    setIsDirty(false);
    setShowErrors(false);
    setSavedAt(new Date().toISOString());
    showToast({ body: message, uniqueID: "editor-save" });
    if (isNew) router.replace(`${basePath}/${next.id}`);
  }

  const publishStatus: ContentStatus = draft.publishAt > today ? "scheduled" : "published";
  const isLiveish = draft.status === "published" || draft.status === "scheduled";

  const saveRef = useRef<() => void>(() => {});
  useEffect(() => {
    saveRef.current = () => commit(draft.status, "Changes saved");
  });

  // Ctrl/Cmd+S saves; warn before closing the tab with unsaved edits.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        saveRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  const heading = isNew ? `New ${meta.singular}` : isSocial ? "Edit social post" : `Edit ${meta.singular}`;

  return (
    <div className="cms-page">
      <PageHeader
        eyebrow={
          <NextLink href={basePath} className="cms-back-link">
            <ArrowLeft size={16} aria-hidden /> {meta.label}
          </NextLink>
        }
        title={heading}
        description={
          isNew
            ? undefined
            : isSocial
              ? truncate(itemTitle(initial), 110)
              : `${STATUS_LABEL[initial.status]} · ${formatDate(initial.publishAt)}`
        }
      />

      <div className="cms-editor">
        <div className="cms-stack">
          {isSocial ? (
            <section className="cms-panel" aria-labelledby="post-heading">
              <div className="cms-panel-header">
                <h2 id="post-heading" className="cms-panel-title">
                  Post
                </h2>
              </div>
              <div className="cms-panel-body">
                <div lang={draft.language} dir={textDir}>
                  <TextArea
                    label="Post text"
                    value={draft.body}
                    onChange={(v) => set({ body: v })}
                    rows={6}
                    maxLength={X_LIMIT}
                    isRequired
                    description="Shown in the portal’s social feed exactly as written."
                    status={showErrors && errors.body ? { type: "error", message: errors.body } : undefined}
                    statusVariant="detached"
                    width="100%"
                  />
                </div>
                <div className="cms-field-grid">
                  <TextInput
                    label="Link to post on X"
                    value={draft.postUrl}
                    onChange={(v) => set({ postUrl: v })}
                    placeholder="https://x.com/TelanganaCMO/status/…"
                    isOptional
                    width="100%"
                  />
                  <TextInput
                    label="Account handle"
                    value={draft.handle}
                    onChange={(v) => set({ handle: v })}
                    width="100%"
                  />
                </div>
                {draft.source === "x" && (
                  <p className="cms-note">
                    <Info size={16} aria-hidden />
                    <span>
                      Imported from X. Engagement counts are read-only and would refresh from the X API
                      in a live build.
                    </span>
                  </p>
                )}
              </div>
            </section>
          ) : (
            <section className="cms-panel" aria-labelledby="content-heading">
              <div className="cms-panel-header">
                <h2 id="content-heading" className="cms-panel-title">
                  Content
                </h2>
                <span className="cms-panel-sub">
                  Writing in {LANGUAGES.find((l) => l.value === draft.language)?.label}
                </span>
              </div>
              <div className="cms-panel-body">
                <div lang={draft.language} dir={textDir}>
                  <TextInput
                    label="Title"
                    value={draft.title}
                    onChange={(v) => set({ title: v })}
                    isRequired
                    size="lg"
                    status={showErrors && errors.title ? { type: "error", message: errors.title } : undefined}
                    statusVariant="detached"
                    width="100%"
                  />
                </div>
                <div lang={draft.language} dir={textDir}>
                  <TextArea
                    label="Summary"
                    description="Shown on the homepage card under the title."
                    value={draft.excerpt}
                    onChange={(v) => set({ excerpt: v })}
                    rows={3}
                    maxLength={220}
                    status={showErrors && errors.excerpt ? { type: "error", message: errors.excerpt } : undefined}
                    statusVariant="detached"
                    width="100%"
                  />
                </div>
                <div lang={draft.language} dir={textDir}>
                  <TextArea
                    label="Body"
                    value={draft.body}
                    onChange={(v) => set({ body: v })}
                    rows={12}
                    description="Full article text. Separate paragraphs with a blank line."
                    width="100%"
                  />
                </div>
              </div>
            </section>
          )}

          {isPress && (
            <section className="cms-panel" aria-labelledby="release-heading">
              <div className="cms-panel-header">
                <h2 id="release-heading" className="cms-panel-title">
                  Release details
                </h2>
              </div>
              <div className="cms-panel-body">
                <div className="cms-field-grid">
                  <TextInput
                    label="Reference number"
                    value={draft.referenceNo}
                    onChange={(v) => set({ referenceNo: v })}
                    placeholder="CMO/PR/2026/0000"
                    width="100%"
                  />
                  <Selector
                    label="Issuing department"
                    value={draft.department || undefined}
                    onChange={(v) => set({ department: v ?? "" })}
                    options={DEPARTMENTS}
                    placeholder="Choose a department"
                    hasSearch
                    width="100%"
                  />
                </div>
                <TextInput
                  label="Media contact"
                  value={draft.mediaContact}
                  onChange={(v) => set({ mediaContact: v })}
                  width="100%"
                />
                <div className="cms-native-field">
                  <span className="cms-native-label">Official PDF</span>
                  <span className="cms-native-desc">The signed release, linked from the press release page.</span>
                  {draft.attachmentName ? (
                    <div className="cms-attachment">
                      <FileText size={20} aria-hidden />
                      <span className="cms-attachment-name">{draft.attachmentName}</span>
                      <IconButton
                        label="Remove PDF"
                        tooltip="Remove"
                        variant="ghost"
                        size="sm"
                        icon={<X size={16} />}
                        onClick={() => set({ attachmentName: "" })}
                      />
                    </div>
                  ) : (
                    <label className="cms-dropzone">
                      <FileUp size={22} aria-hidden />
                      <span>
                        <strong>Choose a PDF</strong> to attach
                      </span>
                      <span>Only the file name is kept in this demo</span>
                      <input
                        ref={fileRef}
                        type="file"
                        accept="application/pdf"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) set({ attachmentName: file.name });
                          e.target.value = "";
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>
            </section>
          )}

          {initial.collection === "news" && (
            <section className="cms-panel" aria-labelledby="classify-heading">
              <div className="cms-panel-header">
                <h2 id="classify-heading" className="cms-panel-title">
                  Classification
                </h2>
              </div>
              <div className="cms-panel-body">
                <div className="cms-field-grid">
                  <Selector
                    label="Category"
                    value={draft.category || undefined}
                    onChange={(v) => set({ category: v ?? "" })}
                    options={NEWS_CATEGORIES}
                    placeholder="Choose a category"
                    width="100%"
                  />
                  <TextInput
                    label="Tags"
                    description="Separate with commas"
                    value={tagsText}
                    onChange={(v) => {
                      setTagsText(v);
                      setIsDirty(true);
                    }}
                    placeholder="e.g. Hyderabad, Investment"
                    width="100%"
                  />
                </div>
                <Switch
                  label="Feature on homepage"
                  description="Featured stories are highlighted for editors; homepage order still follows the publish date."
                  value={draft.isFeatured}
                  onChange={(v) => set({ isFeatured: v })}
                />
              </div>
            </section>
          )}
        </div>

        <aside className="cms-editor-side" aria-label="Publishing">
          <section className="cms-panel" aria-labelledby="publish-heading">
            <div className="cms-panel-header">
              <h2 id="publish-heading" className="cms-panel-title">
                Publish
              </h2>
              <StatusBadge status={draft.status} />
            </div>
            <div className="cms-panel-body">
              <Selector
                label="Language"
                value={draft.language}
                onChange={(v) => v && set({ language: v as Locale })}
                options={LANGUAGES.map((l) => ({ value: l.value, label: l.label }))}
                width="100%"
              />
              <label className="cms-native-field">
                <span className="cms-native-label">{isSocial ? "Posted on" : "Publish date"}</span>
                <input
                  type="date"
                  className="cms-native-input"
                  value={draft.publishAt}
                  onChange={(e) => e.target.value && set({ publishAt: e.target.value })}
                />
                {!isSocial && draft.publishAt > today && (
                  <span className="cms-native-desc">Future date — publishing will schedule it.</span>
                )}
              </label>
              <dl className="cms-publish-meta">
                <div>
                  <dt>Author</dt>
                  <dd>{draft.author}</dd>
                </div>
                <div>
                  <dt>Last saved</dt>
                  <dd>{savedAt ? formatDateTime(savedAt) : "Not saved yet"}</dd>
                </div>
                {isDirty && (
                  <div>
                    <dt>Changes</dt>
                    <dd>Unsaved</dd>
                  </div>
                )}
              </dl>
              <div className="cms-btn-stack">
                <Button
                  label={
                    isLiveish
                      ? "Update"
                      : publishStatus === "scheduled"
                        ? `Schedule for ${formatDate(draft.publishAt)}`
                        : "Publish now"
                  }
                  variant="primary"
                  width="100%"
                  onClick={() =>
                    commit(
                      publishStatus,
                      publishStatus === "scheduled"
                        ? `Scheduled for ${formatDate(draft.publishAt)}`
                        : isSocial
                          ? "Published to the social feed"
                          : "Published — live on the homepage",
                    )
                  }
                />
                <Button
                  label={isLiveish ? "Unpublish to draft" : "Save draft"}
                  variant="secondary"
                  width="100%"
                  onClick={() => commit("draft", isLiveish ? "Moved back to drafts" : "Draft saved")}
                />
              </div>
              {!isNew && (
                <div className="cms-btn-row">
                  {draft.status !== "archived" && (
                    <Button
                      label="Archive"
                      variant="ghost"
                      size="sm"
                      onClick={() => commit("archived", "Archived — hidden from the site")}
                    />
                  )}
                  <button type="button" className="cms-danger-link" onClick={() => setIsDeleteOpen(true)}>
                    <Trash2 size={15} aria-hidden /> Delete
                  </button>
                </div>
              )}
            </div>
          </section>

          <section className="cms-panel" aria-labelledby="cover-heading">
            <div className="cms-panel-header">
              <h2 id="cover-heading" className="cms-panel-title">
                {isSocial ? "Attached image" : "Cover image"}
              </h2>
              {draft.coverImage && (
                <button type="button" className="cms-danger-link" onClick={() => set({ coverImage: "" })}>
                  Remove
                </button>
              )}
            </div>
            <div className="cms-panel-body">
              <div className="cms-cover">
                {draft.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element -- may be a data URL
                  <img src={draft.coverImage} alt="Selected cover" />
                ) : (
                  <button type="button" className="cms-cover-empty" onClick={() => setIsPickerOpen(true)}>
                    <ImagePlus size={24} aria-hidden />
                    Choose from media library
                  </button>
                )}
              </div>
              {draft.coverImage && (
                <Button label="Change image" variant="secondary" size="sm" onClick={() => setIsPickerOpen(true)} />
              )}
            </div>
          </section>

          <section aria-labelledby="preview-heading">
            <p id="preview-heading" className="cms-preview-label">
              {isSocial ? "Social feed preview" : "Homepage card preview"}
            </p>
            {isSocial ? (
              <XPostPreview post={draft} />
            ) : (
              <article className="cms-preview-card" lang={draft.language} dir={textDir}>
                <div className="cms-preview-media">
                  {/* eslint-disable-next-line @next/next/no-img-element -- may be a data URL */}
                  <img src={draft.coverImage || "/figma-assets/news-photo-1.png"} alt="" />
                </div>
                <div className="cms-preview-body">
                  <p className="cms-preview-title">{draft.title || "Your title appears here"}</p>
                  <p className="cms-preview-desc">{draft.excerpt || "The summary appears under the title."}</p>
                  <div className="cms-preview-footer">
                    <span>{formatDate(draft.publishAt)}</span>
                    <strong>Read More →</strong>
                  </div>
                </div>
              </article>
            )}
            {isSocial && draft.postUrl && (
              <p className="cms-panel-sub">
                <a href={draft.postUrl} target="_blank" rel="noreferrer" className="cms-text-link">
                  Open on X <ExternalLink size={13} aria-hidden />
                </a>
              </p>
            )}
          </section>
        </aside>
      </div>

      {isPickerOpen && (
        <MediaPickerDialog
          isOpen
          onOpenChange={setIsPickerOpen}
          value={draft.coverImage}
          onSelect={(src) => set({ coverImage: src })}
        />
      )}

      <ConfirmDialog
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title={`Delete this ${meta.singular}?`}
        message="It will be removed from the CMS and the site. This can’t be undone from the editor."
        confirmLabel="Delete"
        onConfirm={() => {
          cms.deleteItem(initial.id);
          setIsDirty(false);
          showToast({ body: "Deleted" });
          router.push(basePath);
        }}
      />
    </div>
  );
}
