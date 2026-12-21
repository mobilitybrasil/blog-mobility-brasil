import { BlogSearchForm } from "./BlogSearchForm";

export function BlogHero() {
  return (
    <section aria-label="Apresentação do blog" className="grid gap-5 border-b border-[#d9d9d9] pb-6 sm:gap-6 sm:pb-7 md:grid-cols-[minmax(0,1.1fr)_minmax(19rem,0.9fr)] md:items-end md:gap-x-12">
      <div>
        <p className="mb-2 font-display text-xs leading-5 tracking-[0.06em] text-[#555] sm:mb-2.5 sm:text-sm">
            Blog da Mobility Brasil
        </p>
        <h1 className="max-w-[27ch] font-display text-[2rem] font-normal leading-[1.14] tracking-[-0.02em] text-[#0d0d0d] sm:text-[2.5rem] lg:text-[2.85rem]">
          Tudo sobre Cadeiras de rodas, acessibilidade e tecnologia assistiva
        </h1>
      </div>

      <div className="grid gap-4 md:gap-5">
        <p className="max-w-[62ch] text-sm leading-6 text-[#373435] sm:text-base sm:leading-7">
          Guias e informações especializadas para pessoas com deficiência,
          familiares e profissionais. Conheça recursos de mobilidade, encontre
          orientações para o dia a dia e explore temas de autonomia, inclusão e
          estilo de vida.
        </p>

        <div className="flex min-w-0 flex-col gap-2">
          <label
            htmlFor="blog-search"
            className="font-display text-xs font-normal text-[#373435]"
          >
            Buscar no blog
          </label>
          <BlogSearchForm homepage />
        </div>
      </div>
    </section>
  );
}
