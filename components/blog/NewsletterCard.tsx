"use client";

import { useEffect, useRef, useState } from "react";

const EMAIL_REGEX = /@.*\.[A-Za-z]/;

type Status = "idle" | "submitting" | "ok" | "error";

interface NewsletterCardProps {
  /** URL da política de privacidade exibida no rodapé do card. */
  privacyUrl?: string;
  /** Composição editorial horizontal usada apenas na página inicial. */
  variant?: "sidebar" | "home";
}

/**
 * Card de inscrição na newsletter usado na sidebar do post.
 *
 * Compartilha o endpoint `/api/newsletter` com o formulário do Footer —
 * por ora a integração de destino vive em `lib/uappi.ts` e pode ser
 * substituída por um endpoint dedicado do WordPress no futuro.
 */
export function NewsletterCard({
  privacyUrl = "#",
  variant = "sidebar",
}: NewsletterCardProps = {}) {
  const isHome = variant === "home";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  function scheduleReset() {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus("idle"), 5000);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const value = email.trim();
    if (!EMAIL_REGEX.test(value)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setStatus("submitting");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        sucesso?: boolean;
      };
      if (response.ok && data.sucesso) {
        setStatus("ok");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      scheduleReset();
    }
  }

  return (
    <section
      aria-labelledby={isHome ? "home-newsletter-heading" : undefined}
      className={
        isHome
          ? "grid gap-5 border-y border-[#d9d9d9] py-6 sm:grid-cols-[minmax(0,1fr)_minmax(22rem,0.85fr)] sm:items-center sm:gap-8 sm:py-7"
          : "flex flex-col gap-4 rounded-[8px] bg-[#5e5e5e] px-2.5 py-[17px]"
      }
    >
      <div className={isHome ? "flex flex-col gap-2" : "flex flex-col gap-3"}>
        {isHome ? (
          <h2
            id="home-newsletter-heading"
            className="font-display text-xl font-normal leading-[1.25] tracking-[-0.015em] text-[#0d0d0d] sm:text-[1.4rem]"
          >
            Receba novos guias da Mobility
          </h2>
        ) : (
          <p className="font-display text-[20px] font-medium tracking-[2px] text-white">
            Newsletter
          </p>
        )}
        {!isHome && <div className="h-px w-full bg-white/40" />}
        <p
          className={
            isHome
              ? "max-w-[58ch] text-sm leading-6 text-[#555]"
              : "text-[12px] leading-[1.4] tracking-[0.6px] text-white"
          }
        >
          Cadastre-se e receba artigos, orientações e novidades direto no seu e-mail.
        </p>
      </div>

      <div className={isHome ? "flex flex-col gap-2" : "flex flex-col gap-2.5"}>
        <form
          onSubmit={handleSubmit}
          aria-label="Inscrever-se na newsletter"
            className={`flex items-center justify-between gap-2 bg-white px-3 py-2.5 transition-colors ${isHome ? "min-h-12 rounded-md border px-2 py-1.5 sm:px-3" : "rounded-[4px] border-b"} ${
            invalid
              ? "border-red-500 shadow-[0_0_5px_rgba(255,0,0,0.3)]"
              : isHome
                ? "border-[#8a8a8a]"
                : "border-[#e7e7e7]"
          }`}
        >
          <label htmlFor={isHome ? "home-newsletter-email" : "sidebar-newsletter-email"} className="sr-only">
            E-mail
          </label>
          <input
            id={isHome ? "home-newsletter-email" : "sidebar-newsletter-email"}
            type="email"
            placeholder="E-mail"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (invalid) setInvalid(false);
              if (status !== "idle" && status !== "submitting") {
                setStatus("idle");
                if (resetTimer.current) clearTimeout(resetTimer.current);
              }
            }}
            disabled={status === "submitting"}
            className="min-w-0 flex-1 bg-transparent text-[14px] tracking-[0.28px] text-black placeholder:text-[#555] focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "submitting" || status === "ok"}
            className={`shrink-0 text-[14px] font-semibold tracking-[0.1px] disabled:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2] ${isHome ? "min-h-10 rounded-md bg-[#7c05f2] px-3 text-white transition-colors hover:bg-[#6300c7] sm:px-4" : "text-black underline"}`}
          >
            {status === "idle" && "Inscrever-se"}
            {status === "submitting" && "Enviando..."}
            {status === "ok" && "Inscrito ✓"}
            {status === "error" && "Tentar de novo"}
          </button>
        </form>

        <p
          className={
            isHome
              ? "text-xs leading-5 text-[#555]"
              : "text-[12px] leading-[1.4] tracking-[0.6px] text-white"
          }
        >
          Ao inscrever-se, você concorda com a nossa{" "}
          <a href={privacyUrl} className="underline">
            política de privacidade.
          </a>
        </p>
      </div>
    </section>
  );
}
