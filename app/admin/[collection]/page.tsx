import { notFound } from "next/navigation";
import { ContentList } from "@/components/admin/ContentList";
import { COLLECTIONS, collectionFromSlug } from "@/lib/cms/selectors";

export function generateStaticParams() {
  return Object.values(COLLECTIONS).map((c) => ({ collection: c.slug }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection: slug } = await params;
  const collection = collectionFromSlug(slug);
  if (!collection) notFound();
  return <ContentList collection={collection} />;
}
