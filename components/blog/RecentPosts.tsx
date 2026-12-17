import Link from "next/link";
import { formatDate, stripHtml } from "@/lib/format";
import type { PostListItem } from "@/types/wordpress";
import { WordPressImage } from "./WordPressImage";

interface RecentPostsProps {
  /** Posts já ordenados por data DESC. Serão consumidos até no máximo 9. */
  posts: PostListItem[];
}

const MAX_RECENT_POSTS = 6;

function buildPostHref(post: PostListItem): string {
  const category = post.categories?.nodes[0]?.slug ?? "sem-categoria";
  return `/${category}/${post.slug}`;
}

export function RecentPosts({ posts }: RecentPostsProps) {
  const recentPosts = posts.slice(0, MAX_RECENT_POSTS);

  if (recentPosts.length === 0) return null;

  return (
    <section aria-labelledby="recent-posts-heading" className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4 border-b border-[#0d0d0d] pb-3">
        <h2
          id="recent-posts-heading"
          className="font-display text-2xl font-bold tracking-[-0.025em] text-[#0d0d0d] sm:text-3xl"
        >
          Mais recentes
        </h2>
        <Link
          href="/buscar"
          className="shrink-0 pb-1 text-sm font-semibold text-[#0d0d0d] underline decoration-[#a6a6a6] underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
        >
          Buscar outros artigos
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-11">
        {recentPosts.map((post) => {
          const href = buildPostHref(post);
          const image = post.featuredImage?.node;
          const category = post.categories?.nodes[0]?.name;
          const excerpt = stripHtml(post.excerpt);

          return (
            <article key={post.databaseId} className="min-w-0">
              <Link
                href={href}
                aria-label={`Ler artigo: ${post.title}`}
                className="group relative mb-4 block aspect-[5/3] overflow-hidden bg-[#f1f1f1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
              >
                {image?.sourceUrl && (
                  <WordPressImage
                    src={image.sourceUrl}
                    srcSet={image.srcSet}
                    alt={image.altText ?? post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain transition-opacity duration-300 ease-out motion-reduce:transition-none group-hover:opacity-90"
                    width={image.mediaDetails?.width}
                    height={image.mediaDetails?.height}
                  />
                )}
              </Link>
              <p className="text-xs font-semibold text-[#555]">
                {category ? `${category} · ` : ""}
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-[#0d0d0d]">
                <Link
                  href={href}
                  className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
                >
                  {post.title}
                </Link>
              </h3>
              {excerpt && (
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#555]">
                  {excerpt}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
