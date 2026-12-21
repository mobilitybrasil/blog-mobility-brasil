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

export function RecommendedReadings({ posts }: RecommendedReadingsProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="recommended-readings-heading" className="border-t border-[#d9d9d9] pt-6 sm:pt-8">
      <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
        <div>
          <p className="mb-1 text-xs leading-5 tracking-[0.06em] text-[#555]">Para continuar a leitura</p>
          <h2
            id="recommended-readings-heading"
            className="font-display text-[1.55rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0d0d0d] sm:text-[1.8rem]"
          >
            Leituras recomendadas
          </h2>
        </div>
        <Link
          href="/buscar"
          className="mb-1 shrink-0 text-sm text-[#373435] underline decoration-[#a6a6a6] underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
        >
          Todos os artigos
        </Link>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {posts.map((post) => {
          const image = post.featuredImage?.node;
          const category = post.categories?.nodes[0]?.name;
          const excerpt = stripHtml(post.excerpt);
          const href = postHref(post);

          return (
            <li key={post.databaseId}>
              <article className="group grid h-full grid-cols-1 gap-3 rounded-xl border border-[#dedede] bg-white p-3 transition-colors duration-200 hover:border-[#aaa] motion-reduce:transition-none min-[26rem]:grid-cols-[minmax(6.75rem,0.78fr)_minmax(0,1.22fr)] sm:gap-4 sm:p-3.5">
                <Link
                  href={href}
                  aria-label={`Ler artigo: ${post.title}`}
                  className="relative block aspect-[5/3] self-start overflow-hidden rounded-lg bg-[#f4f3f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                >
                  {image?.sourceUrl && (
                    <WordPressImage
                      src={image.sourceUrl}
                      srcSet={image.srcSet}
                      alt={image.altText ?? post.title}
                      fill
                      sizes="(min-width: 640px) 18vw, 38vw"
                      className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                      width={image.mediaDetails?.width}
                      height={image.mediaDetails?.height}
                    />
                  )}
                </Link>

                <div className="flex min-w-0 flex-col justify-center py-0.5">
                  <p className="text-[11px] leading-4 text-[#5a5758] sm:text-xs">
                    {category ? `${category} · ` : ""}
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </p>
                  <h3 className="mt-1 font-display text-[15px] font-medium leading-[1.3] tracking-[-0.01em] text-[#171416] sm:text-base">
                    <Link
                      href={href}
                      className="decoration-1 underline decoration-transparent underline-offset-4 transition-colors group-hover:text-[#6b08ce] group-hover:decoration-[#6b08ce] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  {excerpt && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-[1.5] text-[#555] sm:text-sm">
                      {excerpt}
                    </p>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
