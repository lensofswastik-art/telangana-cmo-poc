import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import "./admin.css";

export const metadata: Metadata = {
  title: "Content Studio — Telangana State Portal (POC)",
  description: "Dummy CMS for News, Press Releases and Social Media — proof of concept.",
  robots: { index: false, follow: false },
};

// Outside the (site) route group on purpose: the CMS gets its own app chrome
// (sidebar + top bar) instead of the public site's navbar and footer.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
