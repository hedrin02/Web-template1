import Link from "next/link";
import type { ReactNode } from "react";

export function Article({
  index,
  title,
  children,
  backHref = "/",
}: {
  index: string;
  title: string;
  children: ReactNode;
  /** Home section to restore, e.g. `/#projects` */
  backHref?: string;
}) {
  return (
    <div className="relative isolate min-h-screen">
      <div aria-hidden className="bg-layer bg-layer-blurred" />

      <Link
        href={backHref}
        scroll={false}
        className="font-mondwest fixed left-6 top-6 z-[100] text-2xl leading-none text-foreground/90 transition-colors hover:text-foreground sm:left-10 lg:left-14 [text-shadow:3px_3px_0_var(--background)]"
      >
        VELA
      </Link>

      <article className="relative z-10 mx-auto max-w-2xl px-6 pb-32 pt-32 sm:px-10">
        <p className="text-xs uppercase tracking-[0.35em] text-muted [text-shadow:2px_2px_0_var(--background)]">
          {index}
        </p>
        <h1 className="font-mondwest mt-6 text-5xl leading-[0.95] [text-shadow:5px_5px_0_var(--background)] sm:text-6xl">
          {title}
        </h1>
        <div className="mt-10 space-y-6 text-sm leading-relaxed text-foreground/85 [text-shadow:2px_2px_0_var(--background)]">
          {children}
        </div>

        <Link
          href={backHref}
          scroll={false}
          className="font-mondwest mt-16 inline-block text-xl text-foreground/70 transition-colors hover:text-foreground [text-shadow:3px_3px_0_var(--background)]"
        >
          ‹ Back home
        </Link>
      </article>
    </div>
  );
}
