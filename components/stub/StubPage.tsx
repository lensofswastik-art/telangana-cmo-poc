import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/Stack";
import { Link } from "@/components/atoms/Link";

// Minimal one-screen "coming soon" stub — every nav destination this phase
// links to that isn't a real landing page resolves here, not a 404, so a live
// pitch demo never breaks. REQUIREMENTS.md's explicit, scoped exception to
// "no subpages beyond the homepage."
export function StubPage({ title }: { title: string }) {
  return (
    <VStack gap={4} className="stub-page py-12">
      <Heading level={1}>{title} — coming soon</Heading>
      <Text type="body">
        This section is being built as part of the Telangana State Portal
        redesign. In the meantime, use Search above to find a specific
        service.
      </Text>
      <Link href="/">Back to homepage</Link>
    </VStack>
  );
}
