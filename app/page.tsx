import { BlogHero } from "@/components/blog/BlogHero";
import { EditorialCarousel } from "@/components/blog/EditorialCarousel";
import { NewsletterCard } from "@/components/blog/NewsletterCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCategories } from "@/lib/graphql/queries/categories";
import { getPosts } from "@/lib/graphql/queries/posts";
import { buildBlogHomeJsonLd } from "@/lib/structuredData";

export const revalidate = 3600;

export default async function HomePage() {
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPosts({ first: 12 }),
  ]);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-6 sm:gap-12 sm:py-8">
      <JsonLd data={buildBlogHomeJsonLd(posts)} />
      <BlogHero categories={categories} />

      <EditorialCarousel posts={posts} />

      <NewsletterCard
        variant="home"
        privacyUrl="/politica-de-privacidade"
      />
    </div>
  );
}
