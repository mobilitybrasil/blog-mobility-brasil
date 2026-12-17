import { SearchIcon } from "@/components/layout/icons";

interface BlogSearchFormProps {
  initialQuery?: string;
  compact?: boolean;
  homepage?: boolean;
}

export function BlogSearchForm({
  initialQuery = "",
  compact = false,
  homepage = false,
}: BlogSearchFormProps) {
  return (
    <form
      action="/buscar"
      role="search"
      className={`flex w-full max-w-3xl items-stretch gap-2 border bg-white p-1.5 transition-colors focus-within:border-[#7c05f2] ${homepage ? "rounded-none border-[#0d0d0d] shadow-none focus-within:ring-2 focus-within:ring-[#7c05f2] focus-within:ring-offset-2" : "rounded-md border-[var(--color-brand-divider)] shadow-sm"} ${compact ? "max-w-none" : ""}`}
    >
      {!homepage && (
        <label className="sr-only" htmlFor="blog-search">
          Buscar artigos no blog
        </label>
      )}
      <div className="flex min-w-0 flex-1 items-center gap-3 px-2.5">
        <SearchIcon className="size-5 shrink-0 text-neutral-500" />
        <input
          id="blog-search"
          type="search"
          name="q"
          defaultValue={initialQuery}
          placeholder={
            homepage
              ? "Ex.: cadeira de banho, scooter, postura"
              : "Ex.: escolher uma cadeira de rodas"
          }
          maxLength={100}
          required
          className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 focus:ring-0"
        />
      </div>
      <button
        type="submit"
          className={`inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2] ${homepage ? "rounded-none bg-[#7c05f2] hover:bg-[#6300c7]" : "rounded-[4px] bg-[color:var(--color-brand-black)] hover:bg-neutral-800"}`}
      >
        Buscar
      </button>
    </form>
  );
}
