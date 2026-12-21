import Image from "next/image";
import Link from "next/link";
import { getFooter } from "@/lib/uappi/footer";
import { STORE_URL } from "@/lib/site";
import type { FooterSocialNetwork } from "@/types/wordpress";
import { FooterAccordion } from "./FooterAccordion";
import { FooterNewsletterForm } from "./FooterNewsletterForm";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "./icons";

const PAYMENT_MARKS = [
  { label: "American Express", src: "/img/geral/rodape/formas-pag/04.svg" },
  { label: "Visa", src: "/img/geral/rodape/formas-pag/01.svg" },
  { label: "Hipercard", src: "/img/geral/rodape/formas-pag/05.svg" },
  { label: "Mastercard", src: "/img/geral/rodape/formas-pag/02.svg" },
  { label: "Diners Club", src: "/img/geral/rodape/formas-pag/03.svg" },
  { label: "Elo", src: "/img/geral/rodape/formas-pag/elo.jpg" },
  { label: "Aura", src: "/img/geral/rodape/formas-pag/06.svg" },
  { label: "Pagaleve", src: "https://marketing-lojista.pagaleve.com.br/assets/pagaleve-logotype-Dmqf3nCq.png" },
  { label: "Pix", src: "/img/geral/PIX.svg" },
];

const SOCIAL_ICON_BY_NETWORK: Record<
  FooterSocialNetwork,
  {
    Icon: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
    label: string;
  }
> = {
  instagram: { Icon: InstagramIcon, label: "Instagram" },
  facebook: { Icon: FacebookIcon, label: "Facebook" },
  tiktok: { Icon: TiktokIcon, label: "TikTok" },
  youtube: { Icon: YoutubeIcon, label: "YouTube" },
  linkedin: { Icon: LinkedinIcon, label: "LinkedIn" },
  whatsapp: { Icon: WhatsappIcon, label: "WhatsApp" },
};

/**
 * Footer global do blog. O conteúdo comercial/legal vem dos menus da Uappi;
 * a renderização replica a faixa inferior do rodapé da loja.
 */
export async function Footer() {
  const data = await getFooter();
  const newsletter = data.newsletter;
  const bottom = data.bottom;

  return (
    <footer className="bg-[color:var(--color-brand-footer)] text-[color:var(--color-brand-text)]">
      <div className="border-t border-[color:var(--color-brand-divider)]" />

      <div className="grid border-b border-[color:var(--color-brand-divider)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex min-w-0 flex-col gap-4 px-[18px] py-8 lg:border-r lg:border-[color:var(--color-brand-divider)] lg:p-7 xl:p-8">
          {newsletter?.titulo && (
            <p className="font-display text-[16px] font-medium tracking-[0.2em] uppercase">
              {newsletter.titulo}
            </p>
          )}
          <div className="border-t border-[color:var(--color-brand-divider)]" />

          {(newsletter?.textoPrincipal || newsletter?.textoSecundario) && (
            <div className="flex flex-col gap-1 text-[12px] leading-[1.4] tracking-[0.05em] text-[color:var(--color-brand-gray)]">
              {newsletter.textoPrincipal && (
                <p className="opacity-70">{newsletter.textoPrincipal}</p>
              )}
              {newsletter.textoSecundario && (
                <p className="opacity-70">{newsletter.textoSecundario}</p>
              )}
            </div>
          )}

          <FooterNewsletterForm
            placeholder={newsletter?.placeholderEmail ?? "E-mail"}
            ctaLabel={newsletter?.ctaLabel ?? "Inscrever-se"}
          />

          {newsletter?.textoPrivacidade && (
            <p className="text-[12px] leading-[1.4] tracking-[0.05em] text-[color:var(--color-brand-gray)] opacity-70">
              {newsletter.urlPoliticaPrivacidade ? (
                <>
                  Ao inscrever-se, você concorda com a nossa{" "}
                  <Link href={newsletter.urlPoliticaPrivacidade} className="underline">
                    política de privacidade.
                  </Link>
                </>
              ) : (
                newsletter.textoPrivacidade
              )}
            </p>
          )}
        </div>

        <section aria-labelledby="footer-location-heading" className="flex min-w-0 flex-col gap-3 border-t border-[color:var(--color-brand-divider)] px-[18px] py-7 lg:border-t-0 lg:border-r lg:border-[color:var(--color-brand-divider)] lg:p-7 xl:p-8">
          <h2 id="footer-location-heading" className="font-display text-base font-medium text-[color:var(--color-brand-text)]">
            Como nos encontrar
          </h2>
          <address className="not-italic text-sm leading-6 text-[color:var(--color-brand-text)]">
            Rua Leonardo Nunes, 85<br />
            Vila Clementino · São Paulo/SP · CEP 04039-010
          </address>
          <Link
            href="https://maps.app.goo.gl/S2HuFb5WWZtXhkP79"
            target="_blank"
            rel="noreferrer"
            className="w-fit text-sm font-medium underline underline-offset-4 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
          >
            Abrir no Google Maps ↗
          </Link>
          <div className="flex flex-col gap-1 text-sm leading-6 text-[color:var(--color-brand-text)]">
            <a href="tel:+551155394000" className="w-fit hover:underline">Telefone: (11) 5539-4000</a>
            <a href="https://api.whatsapp.com/send/?phone=5511999096060" target="_blank" rel="noreferrer" className="w-fit hover:underline">WhatsApp: (11) 99909-6060</a>
            <a href="mailto:contato@mobilitybrasil.com.br" className="w-fit hover:underline">contato@mobilitybrasil.com.br</a>
          </div>
          {data.redesSociais.length > 0 && (
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[color:var(--color-brand-divider)] pt-3">
              <span className="mr-1 text-xs text-[color:var(--color-brand-gray)]">Siga a Mobility</span>
              {data.redesSociais.map((social) => {
                const config = SOCIAL_ICON_BY_NETWORK[social.rede];
                if (!config) return null;
                const Icon = config.Icon;
                return (
                  <a
                    key={social.rede}
                    href={social.url}
                    target={social.abrirEmNovaAba ? "_blank" : undefined}
                    rel={social.abrirEmNovaAba ? "noreferrer" : undefined}
                    aria-label={social.label ?? config.label}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                  >
                    {social.icone ? (
                      <Image src={social.icone} alt="" width={32} height={32} className="size-8 rounded-full object-contain" />
                    ) : (
                      <Icon className="size-4" />
                    )}
                  </a>
                );
              })}
            </div>
          )}
        </section>

        {data.colunas.length > 0 && (
          <div className="border-t border-[color:var(--color-brand-divider)] px-3 py-4 lg:border-t-0 lg:px-5 lg:py-5 xl:px-6">
            <FooterAccordion columns={data.colunas} />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5 border-b border-[color:var(--color-brand-divider)] px-[18px] py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[color:var(--color-brand-gray)]">
          <a href="https://transparencyreport.google.com/safe-browsing/search?url=https%3A%2F%2Fwww.mobilitybrasil.com.br%2F" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-black">
            Google Safe Browsing · site seguro
          </a>
          <a href="https://www.google.com/maps/place/Mobility+Brasil/@-23.5980678,-46.6389633,17z/data=!3m1!4b1!4m6!3m5!1s0x94ce5a30253fb7a7:0x18aebf865f3b3e1c!8m2!3d-23.5980678!4d-46.6389633!16s%2Fg%2F1ptxn2l1v" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-black">
            Avaliações no Google
          </a>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <span className="text-[10px] uppercase tracking-[0.12em] text-[color:var(--color-brand-gray)]">Formas de pagamento</span>
          <ul aria-label="Formas de pagamento aceitas" className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {PAYMENT_MARKS.map((mark) => (
              <li key={mark.label}>
                <Image
                  src={`${STORE_URL}${mark.src}`}
                  alt={mark.label}
                  width={48}
                  height={25}
                  unoptimized
                  className="h-6 w-auto max-w-[54px] object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center gap-[18px] px-[18px] pb-5 pt-8 lg:gap-3">
        <Link href="/" aria-label="Mobility Brasil — Home" className="block">
          <Image
            src={bottom?.logoUrl ?? "/logo-mobility-white.svg"}
            alt={bottom?.logoAlt ?? "Mobility Brasil"}
            width={124}
            height={26}
            className={bottom?.logoUrl ? "h-[26px] w-auto object-contain" : "invert"}
          />
        </Link>

        {bottom && bottom.linksLegais.length > 0 && (
          <ul className="flex items-center divide-x divide-[color:var(--color-brand-gray)]">
            {bottom.linksLegais.map((link, index) => (
              <li key={link.label + "-" + index} className="px-3 first:pl-0 last:pr-0">
                <Link
                  href={link.url}
                  className="text-[12px] text-[color:var(--color-brand-text)] underline opacity-70 hover:opacity-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {bottom?.copyright && (
          <p className="text-center text-[12px] text-[color:var(--color-brand-text)] opacity-70">
            {bottom.copyright}
          </p>
        )}

        <div className="flex flex-col items-center gap-1 text-[12px] text-[color:var(--color-brand-text)]">
          {bottom?.textoTecnologia && (
            <div className="flex items-center gap-2">
              <span className="opacity-70">{bottom.textoTecnologia}</span>
              {bottom.urlTecnologia ? (
                <a href={bottom.urlTecnologia} target="_blank" rel="noreferrer" className="text-[10px] underline">
                  Uappi
                </a>
              ) : (
                <span className="text-[10px] underline">Uappi</span>
              )}
            </div>
          )}
          {bottom?.textoDesenvolvido && (
            <div className="flex items-center gap-1">
              <span>{bottom.textoDesenvolvido}</span>
              {bottom.urlDesenvolvedor ? (
                <a href={bottom.urlDesenvolvedor} target="_blank" rel="noreferrer" className="font-display font-bold tracking-wide">
                  TEC4U
                </a>
              ) : (
                <span className="font-display font-bold tracking-wide">TEC4U</span>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
