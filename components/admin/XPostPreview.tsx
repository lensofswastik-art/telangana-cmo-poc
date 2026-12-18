import { Eye, Heart, MessageCircle, Repeat2 } from "lucide-react";
import { formatCount, formatDate } from "@/lib/cms/selectors";
import type { ContentItem } from "@/lib/cms/types";

type PreviewFields = Pick<
  ContentItem,
  "body" | "coverImage" | "handle" | "publishAt" | "language" | "likes" | "reposts" | "replies" | "views"
>;

// How a curated post renders in the portal's social feed — a neutral card,
// not a copy of X's own UI.
export function XPostPreview({ post }: { post: PreviewFields }) {
  const isRtl = post.language === "ur";
  return (
    <article className="cms-x-card">
      <div className="cms-x-head">
        {/* eslint-disable-next-line @next/next/no-img-element -- fixed brand asset */}
        <img src="/logos/image 11-1.png" alt="" className="cms-x-avatar" />
        <div>
          <p className="cms-x-name">Telangana CMO</p>
          <p className="cms-x-handle">
            {post.handle || "@TelanganaCMO"} · {formatDate(post.publishAt)}
          </p>
        </div>
      </div>
      <p className="cms-x-text" lang={post.language} dir={isRtl ? "rtl" : "ltr"}>
        {post.body || "Post text will appear here…"}
      </p>
      {post.coverImage && (
        <div className="cms-x-media">
          {/* eslint-disable-next-line @next/next/no-img-element -- may be a data URL */}
          <img src={post.coverImage} alt="" />
        </div>
      )}
      <div className="cms-x-stats">
        <span>
          <MessageCircle size={14} aria-hidden /> {formatCount(post.replies)}
          <span className="sr-only"> replies</span>
        </span>
        <span>
          <Repeat2 size={14} aria-hidden /> {formatCount(post.reposts)}
          <span className="sr-only"> reposts</span>
        </span>
        <span>
          <Heart size={14} aria-hidden /> {formatCount(post.likes)}
          <span className="sr-only"> likes</span>
        </span>
        <span>
          <Eye size={14} aria-hidden /> {formatCount(post.views)}
          <span className="sr-only"> views</span>
        </span>
      </div>
    </article>
  );
}
