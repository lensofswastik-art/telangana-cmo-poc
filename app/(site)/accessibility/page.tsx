import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/Stack";
import { Link } from "@/components/atoms/Link";

export default function AccessibilityPage() {
  return (
    <VStack gap={4} className="stub-page py-12">
      <Heading level={1}>Accessibility on this portal</Heading>
      <Text type="body">
        This site is built to meet WCAG 2.1 AA standards — sufficient color
        contrast, visible keyboard focus, and minimum 44×44px touch targets
        on every interactive element.
      </Text>
      <Link href="/">Back to homepage</Link>
    </VStack>
  );
}
