/**
 * Extrai os vídeos da seção "Conteúdo em vídeo para ir além da leitura"
 * do HTML renderizado de uma página Gutenberg (`/components-home/`).
 *
 * O bloco `wp:video` do Gutenberg sai como:
 *
 *   <figure class="wp-block-video">
 *     <video controls src="https://.../arquivo.mp4"></video>
 *   </figure>
 *
 * Mantemos a varredura via regex — não precisamos de DOM completo.
 */
export interface VideoShowcaseItem {
  src: string;
  poster: string | null;
  title?: string;
}

const VIDEO_FIGURE_RE =
  /<figure[^>]*class="[^"]*wp-block-video[^"]*"[^>]*>([\s\S]*?)<\/figure>/gi;
const VIDEO_SRC_RE = /<video[^>]*\bsrc=["']([^"']+)["']/i;
const VIDEO_POSTER_RE = /<video[^>]*\bposter=["']([^"']+)["']/i;
const VIDEO_TITLE_RE = /<video[^>]*\b(?:aria-label|title)=["']([^"']+)["']/i;
const FIGCAPTION_RE = /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i;
// Fallback: src dentro de <source ...>
const SOURCE_SRC_RE = /<source[^>]*\bsrc=["']([^"']+)["']/i;
const POWER_STAND_POSTER =
  "https://cms.mobilitybrasil.com.br/wp-content/uploads/2026/11/POWER-LITE-POWER-STAND-300x300.jpg";

function getVideoTitle(markup: string, src: string): string {
  const caption = markup.match(FIGCAPTION_RE)?.[1];
  const explicitTitle = markup.match(VIDEO_TITLE_RE)?.[1];
  const supplied = (caption ?? explicitTitle ?? "").replace(/<[^>]+>/g, " ").trim();
  if (supplied) return supplied;

  let filename = src.split("?")[0].split("/").pop() ?? "";
  try {
    filename = decodeURIComponent(filename);
  } catch {
    // Keep the original filename if an encoded URL segment is malformed.
  }
  filename = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+(\d+)$/, " · $1")
    .replace(/\bCecilia\b/gi, "Cecília")
    .replace(/\bexperiencia\b/gi, "experiência")
    .replace(/\breal\b/gi, "real")
    .replace(/\bpower stand\b/gi, "Power Stand");

  return filename
    ? filename.charAt(0).toLocaleUpperCase("pt-BR") + filename.slice(1)
    : "Vídeo Mobility";
}

export function parseVideoShowcaseFromContent(
  html: string | null | undefined,
): VideoShowcaseItem[] {
  if (!html) return [];
  const items: VideoShowcaseItem[] = [];
  for (const match of html.matchAll(VIDEO_FIGURE_RE)) {
    const inner = match[1];
    const src =
      inner.match(VIDEO_SRC_RE)?.[1] ?? inner.match(SOURCE_SRC_RE)?.[1];
    if (!src) continue;
    const suppliedPoster = inner.match(VIDEO_POSTER_RE)?.[1] ?? null;
    items.push({
      src,
      poster:
        suppliedPoster ??
        (/power[-_ ]stand/i.test(src) ? POWER_STAND_POSTER : null),
      title: getVideoTitle(inner, src),
    });
  }
  return items;
}
