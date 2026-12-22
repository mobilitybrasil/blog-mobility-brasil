import type { PostListItem } from "@/types/wordpress";

function isoWeek(date: Date): number {
  const thursday = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
  const weekday = thursday.getUTCDay() || 7;
  thursday.setUTCDate(thursday.getUTCDate() + 4 - weekday);
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  return Math.ceil(((thursday.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

/**
 * Rotates recommendations weekly while preferring different categories.
 * This is editorial rotation, not a popularity ranking.
 */
export function selectRecommendedPosts(
  posts: PostListItem[],
  excludedPosts: PostListItem[],
  now = new Date(),
  limit = 8,
): PostListItem[] {
  const excluded = new Set(excludedPosts.map((post) => post.databaseId));
  const candidates = posts.filter((post) => !excluded.has(post.databaseId));
  if (candidates.length === 0) return [];

  const week = isoWeek(now);
  const rotation = (now.getUTCFullYear() * 53 + week) % candidates.length;
  const ordered = [...candidates.slice(rotation), ...candidates.slice(0, rotation)];
  const selected: PostListItem[] = [];
  const seenCategories = new Set<string>();

  for (const post of ordered) {
    const category = post.categories?.nodes[0]?.slug ?? `uncategorized-${post.databaseId}`;
    if (seenCategories.has(category)) continue;
    seenCategories.add(category);
    selected.push(post);
    if (selected.length === limit) return selected;
  }

  for (const post of ordered) {
    if (selected.some((item) => item.databaseId === post.databaseId)) continue;
    selected.push(post);
    if (selected.length === limit) break;
  }

  return selected;
}
