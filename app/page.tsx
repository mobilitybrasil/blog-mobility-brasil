import { BlogHero } from "@/components/blog/BlogHero";
import { EditorialCarousel } from "@/components/blog/EditorialCarousel";
import { HomeCategoryNavigation } from "@/components/blog/HomeCategoryNavigation";
import { NewsletterCard } from "@/components/blog/NewsletterCard";
import { RecommendedReadings } from "@/components/blog/RecommendedReadings";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCategories } from "@/lib/graphql/queries/categories";
import { getPosts } from "@/lib/graphql/queries/posts";
import { buildBlogHomeJsonLd } from "@/lib/structuredData";
import { selectRecommendedPosts } from "@/lib/homeRecommendations";

export const revalidate = 3600;

export default async function HomePage() {
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPosts({ first: 24 }),
  ]);
  const latestPosts = posts.slice(0, 3);
  const recommendedPosts = selectRecommendedPosts(posts, latestPosts);
  const structuredPosts = [...latestPosts, ...recommendedPosts];

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-6 sm:gap-10 sm:px-6 sm:py-8">
      <JsonLd data={buildBlogHomeJsonLd(structuredPosts)} />
      <BlogHero />

      <EditorialCarousel posts={latestPosts} />

      <HomeCategoryNavigation categories={categories} />

      <RecommendedReadings posts={recommendedPosts} />

      <NewsletterCard
        variant="home"
        privacyUrl="/politica-de-privacidade"
      />
    </div>
  );
}
