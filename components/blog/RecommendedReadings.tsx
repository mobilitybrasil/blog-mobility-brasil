import Link from "next/link";
import { formatDate, stripHtml } from "@/lib/format";
import type { PostListItem } from "@/types/wordpress";
import { WordPressImage } from "./WordPressImage";

interface RecommendedReadingsProps {
  posts: PostListItem[];
}

function postHref(post: PostListItem): string {
  const category = post.categories?.nodes[0]?.slug ?? "sem-categoria";
  return `/${category}/${post.slug}`;
}

function ReadingMeta({ post }: { post: PostListItem }) {
  const category = post.categories?.nodes[0]?.name;

  return (
    <p className="text-[11px] leading-4 text-[#5a5758] sm:text-xs">
      {category ? <span>{category}</span> : null}
      {category ? <span aria-hidden="true"> · </span> : null}
      <time dateTime={post.date}>{formatDate(post.date)}</time>
    </p>
  );
}

export function RecommendedReadings({ posts }: RecommendedReadingsProps) {
  if (posts.length === 0) return null;

  const [lead, ...list] = posts;
  const leadImage = lead.featuredImage?.node;
  const leadExcerpt = stripHtml(lead.excerpt);
  const leadHref = postHref(lead);

  return (
    <section aria-labelledby="recommended-readings-heading" className="border-t border-[#d9d9d9] pt-6 sm:pt-8">
      <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
        <h2
          id="recommended-readings-heading"
          className="font-display text-[1.55rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0d0d0d] sm:text-[1.8rem]"
        >
          Leituras recomendadas
        </h2>
        <Link
          href="/buscar"
          className="mb-1 shrink-0 text-sm text-[#373435] underline decoration-[#a6a6a6] underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
        >
          Todos os artigos
        </Link>
      </div>

      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-9">
        <article className="group min-w-0">
          <Link
            href={leadHref}
            aria-label={`Ler artigo: ${lead.title}`}
            className="relative block aspect-[5/3] overflow-hidden rounded-xl bg-[#f1f0ef] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7c05f2]"
          >
            {leadImage?.sourceUrl ? (
              <WordPressImage
                src={leadImage.sourceUrl}
                srcSet={leadImage.srcSet}
                alt={leadImage.altText ?? lead.title}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none"
                width={leadImage.mediaDetails?.width}
                height={leadImage.mediaDetails?.height}
              />
            ) : null}
          </Link>

          <div className="mt-4">
            <ReadingMeta post={lead} />
            <h3 className="mt-1.5 max-w-[26ch] font-display text-[1.35rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#171416] sm:text-[1.6rem]">
              <Link
                href={leadHref}
                className="decoration-1 underline decoration-transparent underline-offset-4 transition-colors group-hover:text-[#6b08ce] group-hover:decoration-[#6b08ce] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7c05f2]"
              >
                {lead.title}
              </Link>
            </h3>
            {leadExcerpt ? (
              <p className="mt-2 line-clamp-3 max-w-[62ch] text-sm leading-[1.55] text-[#555] sm:text-[15px]">
                {leadExcerpt}
              </p>
            ) : null}
          </div>
        </article>

        {list.length > 0 ? (
          <ol className="divide-y divide-[#dedede] border-y border-[#dedede]">
            {list.map((post) => {
              const image = post.featuredImage?.node;
              const excerpt = stripHtml(post.excerpt);
              const href = postHref(post);

              return (
                <li key={post.databaseId} className="group py-3 first:pt-3 last:pb-3 sm:py-3.5">
                  <article className="grid grid-cols-[minmax(5.25rem,0.32fr)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(6.5rem,0.32fr)_minmax(0,1fr)] sm:gap-4">
                    <Link
                      href={href}
                      aria-label={`Ler artigo: ${post.title}`}
                      className="relative block aspect-[5/3] overflow-hidden rounded-lg bg-[#f1f0ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                    >
                      {image?.sourceUrl ? (
                        <WordPressImage
                          src={image.sourceUrl}
                          srcSet={image.srcSet}
                          alt={image.altText ?? post.title}
                          fill
                          sizes="(min-width: 1024px) 12vw, 30vw"
                          className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                          width={image.mediaDetails?.width}
                          height={image.mediaDetails?.height}
                        />
                      ) : null}
                    </Link>

                    <div className="min-w-0">
                      <ReadingMeta post={post} />
                      <h3 className="mt-1 font-display text-sm font-medium leading-[1.3] tracking-[-0.01em] text-[#171416] sm:text-[15px]">
                        <Link
                          href={href}
                          className="decoration-1 underline decoration-transparent underline-offset-4 transition-colors group-hover:text-[#6b08ce] group-hover:decoration-[#6b08ce] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7c05f2]"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      {excerpt ? (
                        <p className="mt-1 hidden line-clamp-2 text-xs leading-[1.45] text-[#555] sm:block">
                          {excerpt}
                        </p>
                      ) : null}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
