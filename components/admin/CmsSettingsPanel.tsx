"use client";

import { useState } from "react";
import { Info, RotateCcw } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Selector } from "@astryxdesign/core/Selector";
import { Switch } from "@astryxdesign/core/Switch";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useToast } from "@astryxdesign/core/Toast";
import { cms, useCmsState, useIsClient } from "@/lib/cms/store";
import { LANGUAGES } from "@/lib/cms/selectors";
import type { CmsSettings } from "@/lib/cms/types";
import type { Locale } from "@/lib/i18n/translations";
import { ConfirmDialog, PageHeader } from "./parts";

export function CmsSettingsPanel() {
  const isClient = useIsClient();
  const { settings } = useCmsState();
  if (!isClient) {
    return (
      <div className="cms-page" aria-busy="true">
        <p className="cms-page-desc">Loading…</p>
      </div>
    );
  }
  // Re-mount the form when stored settings change (e.g. after a reset).
  return <SettingsForm key={JSON.stringify(settings)} initial={settings} />;
}

function SettingsForm({ initial }: { initial: CmsSettings }) {
  const showToast = useToast();
  const [form, setForm] = useState(initial);
  const [isResetOpen, setIsResetOpen] = useState(false);
  const isDirty = JSON.stringify(form) !== JSON.stringify(initial);
  const handleError = !/^@[A-Za-z0-9_]{1,15}$/.test(form.xHandle) ? "Use a handle like @TelanganaCMO" : null;

  const set = (patch: Partial<CmsSettings>) => setForm((f) => ({ ...f, ...patch }));

  function save() {
    if (handleError) return;
    if (cms.updateSettings(form)) showToast({ body: "Settings saved", uniqueID: "settings" });
  }

  return (
    <div className="cms-page">
      <PageHeader
        title="Settings"
        description="How CMS content flows to the public site."
        actions={<Button label="Save settings" variant="primary" isDisabled={!isDirty || !!handleError} onClick={save} />}
      />

      <div className="cms-grid-main">
        <div className="cms-stack">
          <section className="cms-panel" aria-labelledby="homepage-settings">
            <div className="cms-panel-header">
              <div>
                <h2 id="homepage-settings" className="cms-panel-title">
                  Homepage “News &amp; Press Releases”
                </h2>
                <p className="cms-panel-sub">Controls the carousel on the public homepage</p>
              </div>
            </div>
            <div className="cms-panel-body">
              <Selector
                label="Number of cards"
                description="Newest published items fill the carousel in date order."
                value={String(form.homepageNewsCount)}
                onChange={(v) => v && set({ homepageNewsCount: Number(v) })}
                options={["3", "4", "5", "6", "7", "8", "9"]}
                width={360}
              />
              <Switch
                label="Include press releases"
                description="Mix published press releases into the carousel alongside news."
                value={form.includePressOnHomepage}
                onChange={(v) => set({ includePressOnHomepage: v })}
              />
              <Selector
                label="Default language for new content"
                value={form.defaultLanguage}
                onChange={(v) => v && set({ defaultLanguage: v as Locale })}
                options={LANGUAGES.map((l) => ({ value: l.value, label: l.label }))}
                width={280}
              />
            </div>
          </section>

          <section className="cms-panel" aria-labelledby="x-settings">
            <div className="cms-panel-header">
              <div>
                <h2 id="x-settings" className="cms-panel-title">
                  X (Twitter) account
                </h2>
                <p className="cms-panel-sub">Source for the Social Media collection</p>
              </div>
            </div>
            <div className="cms-panel-body">
              <TextInput
                label="Account handle"
                value={form.xHandle}
                onChange={(v) => set({ xHandle: v.trim() })}
                status={handleError ? { type: "error", message: handleError } : undefined}
                statusVariant="detached"
                width={320}
              />
              <Switch
                label="Auto-import new posts as drafts"
                description="New posts from this account land in Social Media as drafts for an editor to approve."
                value={form.isAutoImportEnabled}
                onChange={(v) => set({ isAutoImportEnabled: v })}
              />
              <p className="cms-note">
                <Info size={16} aria-hidden />
                <span>
                  Demo only: auto-import needs X API credentials, which this POC doesn’t have. Use
                  “Import from X” on the Social Media page to add posts by link.
                </span>
              </p>
            </div>
          </section>
        </div>

        <section className="cms-panel" aria-labelledby="demo-settings">
          <div className="cms-panel-header">
            <h2 id="demo-settings" className="cms-panel-title">
              Demo data
            </h2>
          </div>
          <div className="cms-panel-body">
            <p className="cms-page-desc">
              All CMS content is stored in this browser only. Resetting restores the original sample
              content and the homepage carousel to its default state.
            </p>
            <Button
              label="Reset demo data"
              variant="destructive"
              icon={<RotateCcw size={16} />}
              onClick={() => setIsResetOpen(true)}
            />
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={isResetOpen}
        onOpenChange={setIsResetOpen}
        title="Reset all demo data?"
        message="Every edit, upload and imported post in this browser will be discarded and the sample content restored."
        confirmLabel="Reset"
        onConfirm={() => {
          if (cms.resetDemo()) showToast({ body: "Demo data reset" });
        }}
      />
    </div>
  );
}
