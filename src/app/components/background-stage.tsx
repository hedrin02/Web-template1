"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "projects", src: "/ascii-dither-fine.png", side: "right" as const },
  { id: "team", src: "/team-dither-fine.png", side: "right" as const },
  { id: "manifesto", src: "/manifesto-dither-fine.png", side: "left" as const },
  { id: "token", src: "/token-dither-fine.png", side: "left" as const },
  { id: "contact", src: "/contact-dither-fine.png", side: "right" as const },
];

type SectionId = (typeof sections)[number]["id"];

/**
 * Desktop: Caesar hero field + side figures opposite the text.
 * Mobile: soft blurred Caesar field only.
 */
export function BackgroundStage() {
  const [pastHero, setPastHero] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const els = sections
      .map((s) => ({ ...s, el: document.getElementById(s.id) }))
      .filter((s) => s.el);

    if (!els.length) return;

    const update = () => {
      const mid = window.innerHeight * 0.45;
      const first = els[0].el!;
      setPastHero(first.getBoundingClientRect().top < window.innerHeight * 0.55);

      let current: SectionId | null = null;
      for (const s of els) {
        if (s.el!.getBoundingClientRect().top < mid) current = s.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      {/* Always-on blue field */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-[1] bg-background"
      />

      {/* Mobile: soft blurred Caesar */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-0 overflow-hidden lg:hidden"
      >
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center [filter:blur(14px)]"
          style={{ backgroundImage: 'url("/BG-nous-mobile.png")' }}
        />
        <div className="absolute inset-0 bg-background/35" />
      </div>

      {/* Desktop stage */}
      <div className="pointer-events-none fixed inset-0 -z-0 hidden lg:block">
        <div
          aria-hidden
          className={`bg-layer transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            pastHero
              ? "scale-[1.03] opacity-0"
              : "scale-100 opacity-100"
          }`}
        />

        {sections.map((s) => {
          const on = active === s.id;
          const sideRight = s.side === "right";
          return (
            <div
              key={s.id}
              aria-hidden
              className={`absolute inset-y-0 flex w-[52%] items-center transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                sideRight
                  ? "right-0 justify-end pr-36 xl:pr-48"
                  : "left-0 justify-start pl-36 xl:pl-48"
              } ${
                on
                  ? "translate-x-0 opacity-100"
                  : sideRight
                    ? "translate-x-8 opacity-0"
                    : "-translate-x-8 opacity-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.src}
                alt=""
                className={`h-[85vh] w-auto max-w-none object-contain [image-rendering:pixelated] ${
                  sideRight ? "object-right" : "object-left"
                }`}
              />
            </div>
          );
        })}

        <div aria-hidden className="absolute inset-0 bg-background/20" />
      </div>
    </>
  );
}
