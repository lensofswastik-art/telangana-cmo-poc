import { notFound } from "next/navigation";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { collectionFromSlug } from "@/lib/cms/selectors";

export default async function EditItemPage({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}) {
  const { collection: slug, id } = await params;
  const collection = collectionFromSlug(slug);
  if (!collection) notFound();
  // Items live in this browser's storage, so the editor resolves `id` client-side.
  return <ContentEditor collection={collection} id={id} />;
}
