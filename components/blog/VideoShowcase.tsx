import { MOCK_VIDEO_SHOWCASE } from "@/lib/mocks/componentsHome";
import { parseVideoShowcaseFromContent } from "@/lib/parseVideoShowcase";
import type { PageContent } from "@/types/wordpress";
import { VideoShowcaseFeature } from "./VideoShowcaseFeature";

interface VideoShowcaseProps {
  page: PageContent | null;
}

export function VideoShowcase({ page }: VideoShowcaseProps) {
  const parsed = parseVideoShowcaseFromContent(page?.content);
  const sourceItems = parsed.length > 0 ? parsed : MOCK_VIDEO_SHOWCASE;
  const items = Array.from(
    new Map(sourceItems.map((item) => [item.src.trim(), item])).values(),
  ).slice(0, 3);

  if (items.length === 0) return null;

  return <VideoShowcaseFeature items={items} />;
}
