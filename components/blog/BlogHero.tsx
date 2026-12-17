import type { Category } from "@/types/wordpress";
import { BlogSearchForm } from "./BlogSearchForm";
import { HomeCategoryNavigation } from "./HomeCategoryNavigation";

interface BlogHeroProps {
  categories: Category[];
}

export function BlogHero({ categories }: BlogHeroProps) {
  return (
    <section aria-label="Apresentação do blog" className="flex flex-col gap-4 sm:gap-5">
      <div className="grid gap-x-10 gap-y-3 border-b border-[#d9d9d9] pb-5 sm:gap-y-4 sm:pb-6 md:grid-cols-[minmax(0,1.1fr)_minmax(19rem,0.9fr)] md:items-end md:gap-x-12">
        <div className="md:col-span-2">
          <p className="mb-2 font-display text-xs leading-5 tracking-[0.06em] text-[#555] sm:mb-2.5 sm:text-sm">
            Blog da Mobility Brasil
          </p>
          <h1 className="max-w-[27ch] font-display text-[2rem] font-normal leading-[1.14] tracking-[-0.02em] text-[#0d0d0d] sm:text-[2.5rem] lg:text-[2.85rem]">
            Cadeiras de rodas, acessibilidade<br className="hidden md:block" />{" "}
            e tecnologia assistiva
          </h1>
        </div>

        <p className="max-w-[62ch] text-sm leading-6 text-[#373435] sm:text-base sm:leading-7">
          Guias e informações especializadas para pessoas com deficiência,
          familiares e profissionais. Conheça recursos de mobilidade, encontre
          orientações para o dia a dia e explore temas de autonomia, inclusão e
          estilo de vida.
        </p>

        <div className="flex min-w-0 flex-col gap-2 md:pb-0.5">
          <label
            htmlFor="blog-search"
            className="font-display text-xs font-normal text-[#373435]"
          >
            Buscar no blog
          </label>
          <BlogSearchForm homepage />
        </div>
      </div>

      <HomeCategoryNavigation categories={categories} />
    </section>
  );
}
