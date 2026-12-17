import Link from "next/link";
import { formatDate, stripHtml } from "@/lib/format";
import type { PostListItem } from "@/types/wordpress";
import type { PageContent } from "@/types/wordpress";
import { VideoShowcase } from "./VideoShowcase";
import { WordPressImage } from "./WordPressImage";

interface LatestNewsProps {
  /** Posts mais recentes em ordem decrescente. Os três primeiros aparecem em destaque. */
  posts: PostListItem[];
  videoPage: PageContent | null;
}

function buildPostHref(post: PostListItem): string {
  const category = post.categories?.nodes[0]?.slug ?? "sem-categoria";
  return `/${category}/${post.slug}`;
}

function PostMeta({ post }: { post: PostListItem }) {
  const category = post.categories?.nodes[0]?.name;

  return (
    <p className="text-xs font-semibold text-[#555]">
      {category ? `${category} · ` : ""}
      <time dateTime={post.date}>{formatDate(post.date)}</time>
    </p>
  );
}

function LeadStory({ post }: { post: PostListItem }) {
  const href = buildPostHref(post);
  const image = post.featuredImage?.node;
  const excerpt = stripHtml(post.excerpt);

  return (
    <article className="min-w-0">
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
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-contain transition-opacity duration-300 ease-out motion-reduce:transition-none group-hover:opacity-90"
            priority
            width={image.mediaDetails?.width}
            height={image.mediaDetails?.height}
          />
        )}
      </Link>
      <PostMeta post={post} />
      <h3 className="mt-2 max-w-[34ch] font-display text-xl font-bold leading-tight tracking-[-0.025em] text-[#0d0d0d] sm:text-[1.7rem]">
        <Link
          href={href}
          className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
        >
          {post.title}
        </Link>
      </h3>
      {excerpt && (
        <p className="mt-2 max-w-[68ch] text-sm leading-6 text-[#555]">
          {excerpt}
        </p>
      )}
    </article>
  );
}

function SupportingStory({ post }: { post: PostListItem }) {
  const href = buildPostHref(post);
  const image = post.featuredImage?.node;
  const excerpt = stripHtml(post.excerpt);

  return (
    <article className="min-w-0 border-t border-[#d9d9d9] py-4 first:border-t-0 first:pt-0 last:pb-0 md:py-4 md:first:pt-0">
      <Link
        href={href}
        aria-label={`Ler artigo: ${post.title}`}
        className="group relative mb-3 block aspect-[5/3] overflow-hidden bg-[#f1f1f1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
      >
        {image?.sourceUrl && (
          <WordPressImage
            src={image.sourceUrl}
            srcSet={image.srcSet}
            alt={image.altText ?? post.title}
            fill
            sizes="(min-width: 1024px) 32vw, 100vw"
            className="object-contain transition-opacity duration-300 ease-out motion-reduce:transition-none group-hover:opacity-90"
            width={image.mediaDetails?.width}
            height={image.mediaDetails?.height}
          />
        )}
      </Link>
      <div className="flex min-w-0 flex-col items-start">
        <PostMeta post={post} />
        <h3 className="mt-1.5 font-display text-base font-bold leading-snug tracking-[-0.015em] text-[#0d0d0d] sm:text-lg">
          <Link
            href={href}
            className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
          >
            {post.title}
          </Link>
        </h3>
        {excerpt && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-[#555]">
            {excerpt}
          </p>
        )}
      </div>
    </article>
  );
}

export function LatestNews({ posts, videoPage }: LatestNewsProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="featured-stories-heading" className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4 border-b border-[#0d0d0d] pb-2.5">
        <h2
          id="featured-stories-heading"
          className="font-display text-2xl font-bold tracking-[-0.025em] text-[#0d0d0d] sm:text-3xl"
        >
          Em destaque
        </h2>
      </div>

      <div className="grid items-start gap-7 md:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.9fr)] md:grid-rows-[auto_auto] md:gap-x-8 md:gap-y-5 lg:gap-x-9">
        <div className="min-w-0 md:col-start-1 md:row-start-1">
          <LeadStory post={posts[0]} />
        </div>
        {posts.length > 1 && (
          <div className="grid content-start md:col-start-2 md:row-span-2 md:row-start-1 md:divide-y md:divide-[#d9d9d9]">
            {posts.slice(1, 3).map((post) => (
              <SupportingStory key={post.databaseId} post={post} />
            ))}
          </div>
        )}
        <div className="md:col-start-1 md:row-start-2">
          <VideoShowcase page={videoPage} />
        </div>
      </div>
    </section>
  );
}
