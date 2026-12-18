"use client";

import { useMemo, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import {
  Archive,
  Copy,
  Eye,
  EyeOff,
  Heart,
  Link2,
  Pencil,
  Plus,
  Repeat2,
  Search,
  Trash2,
} from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Selector } from "@astryxdesign/core/Selector";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Table, pixel, proportional, type TableColumn } from "@astryxdesign/core/Table";
import { useToast } from "@astryxdesign/core/Toast";
import { cms, todayIso, useCmsState } from "@/lib/cms/store";
import {
  COLLECTIONS,
  LANGUAGES,
  STATUS_LABEL,
  formatCount,
  formatDate,
  formatDateTime,
  itemTitle,
} from "@/lib/cms/selectors";
import type { CollectionKey, ContentItem, ContentStatus } from "@/lib/cms/types";
import { ImportFromXDialog } from "./ImportFromXDialog";
import { ConfirmDialog, LangTag, PageHeader, StatusBadge, Thumb, XMark } from "./parts";

type Row = ContentItem & Record<string, unknown>;
type StatusFilter = "all" | ContentStatus;
type SortKey = "date-desc" | "date-asc" | "updated";

const STATUS_FILTERS: StatusFilter[] = ["all", "published", "scheduled", "draft", "archived"];

export function ContentList({ collection }: { collection: CollectionKey }) {
  const router = useRouter();
  const showToast = useToast();
  const state = useCmsState();
  const meta = COLLECTIONS[collection];
  const basePath = `/admin/${meta.slug}`;

  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [sort, setSort] = useState<SortKey>("date-desc");
  const [pendingDelete, setPendingDelete] = useState<ContentItem | null>(null);
  const [isImportOpen, setIsImportOpen] = useState(false);

  const all = useMemo(
    () => state.items.filter((i) => i.collection === collection),
    [state.items, collection],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = all.filter((i) => {
      if (status !== "all" && i.status !== status) return false;
      if (language !== "all" && i.language !== language) return false;
      if (!q) return true;
      return [i.title, i.excerpt, i.body, i.category, i.department, i.referenceNo, ...i.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    const sorted = [...filtered].sort((a, b) => {
      if (sort === "updated") return b.updatedAt.localeCompare(a.updatedAt);
      const cmp = a.publishAt.localeCompare(b.publishAt);
      return sort === "date-asc" ? cmp : -cmp;
    });
    return sorted as Row[];
  }, [all, status, language, query, sort]);

  function togglePublish(item: ContentItem) {
    const next: ContentStatus =
      item.status === "published" || item.status === "scheduled" ? "draft" : "published";
    if (item.collection !== "social" && next === "published" && !item.title.trim()) {
      showToast({ body: "Add a title before publishing", type: "error" });
      return;
    }
    cms.setStatus(item.id, next);
    showToast({
      body: next === "published" ? "Published — live on the site" : "Unpublished — moved to drafts",
      uniqueID: `status-${item.id}`,
    });
  }

  function duplicate(item: ContentItem) {
    const copy = cms.duplicateItem(item.id);
    if (copy) showToast({ body: "Duplicated as a draft" });
  }

  function remove(item: ContentItem) {
    cms.deleteItem(item.id);
    showToast({
      body: "Deleted",
      uniqueID: `delete-${item.id}`,
      endContent: (
        <Button
          label="Undo"
          variant="ghost"
          size="sm"
          onClick={() => {
            cms.restoreItem(item);
          }}
        />
      ),
    });
  }

  const titleColumn: TableColumn<Row> = {
    key: "title",
    header: collection === "social" ? "Post" : "Title",
    width: proportional(4),
    renderCell: (item) => (
      <div className="cms-cell-title">
        <Thumb src={item.coverImage} />
        <div className="cms-cell-title-text">
          <NextLink
            href={`${basePath}/${item.id}`}
            className="cms-cell-link"
            lang={item.language}
            dir="auto"
          >
            {itemTitle(item)}
          </NextLink>
          <span className="cms-cell-sub">
            {collection === "news" && (item.category || "Uncategorised")}
            {collection === "press" &&
              [item.referenceNo, item.department].filter(Boolean).join(" · ")}
            {collection === "social" && (
              <span className="cms-source-tag">
                {item.source === "x" ? (
                  <>
                    <XMark /> Imported from X
                  </>
                ) : (
                  "Written in the CMS"
                )}
              </span>
            )}
          </span>
        </div>
      </div>
    ),
  };

  const columns: TableColumn<Row>[] = [
    titleColumn,
    {
      key: "language",
      header: "Lang",
      width: pixel(72),
      renderCell: (item) => <LangTag language={item.language} />,
    },
    ...(collection === "social"
      ? [
          {
            key: "engagement",
            header: "Engagement",
            width: pixel(140),
            renderCell: (item: Row) =>
              item.source === "x" ? (
                <span className="cms-engagement">
                  <span>
                    <Heart size={13} aria-hidden /> {formatCount(item.likes)}
                    <span className="sr-only"> likes</span>
                  </span>
                  <span>
                    <Repeat2 size={13} aria-hidden /> {formatCount(item.reposts)}
                    <span className="sr-only"> reposts</span>
                  </span>
                </span>
              ) : (
                <span className="cms-cell-muted">—</span>
              ),
          } satisfies TableColumn<Row>,
        ]
      : []),
    {
      key: "status",
      header: "Status",
      width: pixel(120),
      renderCell: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: "publishAt",
      header: collection === "social" ? "Posted" : "Publish date",
      width: pixel(124),
      renderCell: (item) => <span className="cms-cell-muted">{formatDate(item.publishAt)}</span>,
    },
    {
      key: "updatedAt",
      header: "Last edited",
      width: pixel(132),
      renderCell: (item) => <span className="cms-cell-muted">{formatDateTime(item.updatedAt)}</span>,
    },
    {
      key: "actions",
      header: <span className="sr-only">Actions</span>,
      width: pixel(160),
      align: "end",
      renderCell: (item) => {
        const isLiveish = item.status === "published" || item.status === "scheduled";
        const name = itemTitle(item).slice(0, 60);
        return (
          <div className="cms-row-actions">
            <IconButton
              label={`Edit “${name}”`}
              tooltip="Edit"
              variant="ghost"
              size="sm"
              icon={<Pencil size={16} />}
              onClick={() => router.push(`${basePath}/${item.id}`)}
            />
            <IconButton
              label={`${isLiveish ? "Unpublish" : "Publish"} “${name}”`}
              tooltip={isLiveish ? "Unpublish" : "Publish now"}
              variant="ghost"
              size="sm"
              icon={isLiveish ? <EyeOff size={16} /> : <Eye size={16} />}
              onClick={() => togglePublish(item)}
            />
            <IconButton
              label={`Duplicate “${name}”`}
              tooltip="Duplicate"
              variant="ghost"
              size="sm"
              icon={<Copy size={16} />}
              onClick={() => duplicate(item)}
            />
            <IconButton
              label={`Delete “${name}”`}
              tooltip="Delete"
              variant="ghost"
              size="sm"
              icon={<Trash2 size={16} />}
              onClick={() => setPendingDelete(item)}
            />
          </div>
        );
      },
    },
  ];

  const countFor = (s: StatusFilter) => (s === "all" ? all.length : all.filter((i) => i.status === s).length);
  const archivedCount = countFor("archived");
  const today = todayIso();
  const dueScheduled = all.filter((i) => i.status === "scheduled" && i.publishAt <= today).length;

  return (
    <div className="cms-page">
      <PageHeader
        title={meta.label}
        description={meta.description}
        actions={
          <>
            {collection === "social" && (
              <Button
                label="Import from X"
                variant="secondary"
                icon={<Link2 size={16} />}
                onClick={() => setIsImportOpen(true)}
              />
            )}
            <Button
              label={`New ${meta.singular}`}
              variant="primary"
              icon={<Plus size={16} />}
              onClick={() => router.push(`${basePath}/new`)}
            />
          </>
        }
      />

      <section className="cms-panel" aria-label={`${meta.label} list`}>
        <div className="cms-filter-tabs" role="group" aria-label="Filter by status">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              className="cms-filter-pill"
              aria-pressed={status === s}
              onClick={() => setStatus(s)}
            >
              {s === "all" ? "All" : STATUS_LABEL[s]}
              <span className="cms-filter-count">{countFor(s)}</span>
            </button>
          ))}
        </div>

        <div className="cms-toolbar">
          <div className="cms-toolbar-search">
            <TextInput
              label={`Search ${meta.label.toLowerCase()}`}
              isLabelHidden
              value={query}
              onChange={setQuery}
              placeholder={
                collection === "press"
                  ? "Search title, reference no. or department"
                  : collection === "social"
                    ? "Search post text"
                    : "Search title, category or tag"
              }
              startIcon={Search}
              hasClear
              width="100%"
            />
          </div>
          <Selector
            label="Language"
            isLabelHidden
            value={language}
            onChange={(v) => setLanguage(v ?? "all")}
            options={[
              { value: "all", label: "All languages" },
              ...LANGUAGES.map((l) => ({ value: l.value, label: l.label })),
            ]}
            width={200}
          />
          <Selector
            label="Sort"
            isLabelHidden
            value={sort}
            onChange={(v) => setSort((v as SortKey) ?? "date-desc")}
            options={[
              { value: "date-desc", label: "Newest first" },
              { value: "date-asc", label: "Oldest first" },
              { value: "updated", label: "Recently edited" },
            ]}
            width={180}
          />
        </div>

        {rows.length > 0 ? (
          <div className="cms-table-wrap">
            <Table<Row> data={rows} columns={columns} idKey="id" hasHover verticalAlign="middle" />
          </div>
        ) : (
          <div className="cms-empty">
            {all.length === 0 ? <Plus size={28} aria-hidden /> : <Archive size={28} aria-hidden />}
            <p className="cms-empty-title">
              {all.length === 0 ? `No ${meta.label.toLowerCase()} yet` : "Nothing matches these filters"}
            </p>
            <p>
              {all.length === 0
                ? `Create your first ${meta.singular} to get started.`
                : "Try another status, language or search term."}
            </p>
          </div>
        )}

        <p className="cms-list-footer">
          Showing {rows.length} of {all.length}
          {archivedCount > 0 && ` · ${archivedCount} archived`}
          {dueScheduled > 0 && ` · ${dueScheduled} scheduled item${dueScheduled === 1 ? " is" : "s are"} now live`}
        </p>
      </section>

      <ConfirmDialog
        isOpen={pendingDelete !== null}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title={`Delete this ${meta.singular}?`}
        message={
          pendingDelete
            ? `“${itemTitle(pendingDelete).slice(0, 90)}” will be removed from the CMS and the site. You can undo right after.`
            : ""
        }
        confirmLabel="Delete"
        onConfirm={() => pendingDelete && remove(pendingDelete)}
      />

      {isImportOpen && <ImportFromXDialog onClose={() => setIsImportOpen(false)} />}
    </div>
  );
}
