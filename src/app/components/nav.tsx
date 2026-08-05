"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const links = [
  { label: "Projects", target: "projects" },
  { label: "Team", target: "team" },
  { label: "Manifesto", target: "manifesto" },
  { label: "$VELA", target: "token" },
  { label: "Contact", target: "contact" },
];

const easeInOutExpo = (t: number) =>
  t === 0
    ? 0
    : t === 1
      ? 1
      : t < 0.5
        ? Math.pow(2, 20 * t - 10) / 2
        : (2 - Math.pow(2, -20 * t + 10)) / 2;

let activeRaf = 0;

function animateScroll(target: number, duration = 1400) {
  cancelAnimationFrame(activeRaf); // interrupt any in-flight glide
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) duration = 350;
  const start = window.scrollY;
  const distance = target - start;
  if (distance === 0) return;
  const t0 = performance.now();
  const ease = reduced ? (t: number) => t : easeInOutExpo;
  const tick = (now: number) => {
    const t = Math.min((now - t0) / duration, 1);
    window.scrollTo(0, start + distance * ease(t));
    if (t < 1) activeRaf = requestAnimationFrame(tick);
  };
  activeRaf = requestAnimationFrame(tick);
}

export function NavMenu() {
  const [active, setActive] = useState<string | null>(null);
  const [sectionIdx, setSectionIdx] = useState(-1);
  const [mounted, setMounted] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const y = window.scrollY;
        let idx = -1;
        links.forEach((l, i) => {
          const el = document.getElementById(l.target);
          if (el && el.offsetTop - window.innerHeight * 0.4 <= y) idx = i;
        });
        setSectionIdx(idx);
        setActive(idx >= 0 ? links[idx].target : null);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) animateScroll(el.getBoundingClientRect().top + window.scrollY);
  };

  const goTop = () => {
    animateScroll(0, 1200);
  };

  const inSection = sectionIdx >= 0;

  const overlay = (
    <>
      {/* wordmark: click to go home */}
      <button
        type="button"
        onClick={goTop}
        className="font-mondwest group fixed left-6 top-6 z-[100] cursor-pointer text-2xl leading-none text-foreground/90 transition-colors hover:text-foreground sm:left-10 lg:left-14 [text-shadow:3px_3px_0_var(--background)]"
      >
        <span
          aria-hidden
          className="absolute -inset-x-4 -inset-y-3 -z-10 rounded-full bg-background/40 backdrop-blur-md [mask-image:radial-gradient(closest-side,black_40%,transparent)]"
        />
        VELA
      </button>

      {/* section navigator */}
      <div
        className={`fixed right-6 top-5 z-[100] flex items-center gap-2 transition-all duration-500 sm:right-10 lg:right-14 ${
          inSection
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <span
          aria-hidden
          className="absolute -inset-x-5 -inset-y-3 -z-10 rounded-full bg-background/40 backdrop-blur-md [mask-image:radial-gradient(closest-side,black_40%,transparent)]"
        />
        <button
          type="button"
          aria-label="Previous section"
          onClick={() => sectionIdx > 0 && go(links[sectionIdx - 1].target)}
          className={`font-mondwest cursor-pointer px-3 text-5xl leading-none transition-all hover:-translate-x-1 [text-shadow:3px_3px_0_var(--background)] ${
            sectionIdx <= 0
              ? "pointer-events-none opacity-20"
              : "text-foreground/80 hover:text-foreground"
          }`}
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next section"
          onClick={() =>
            sectionIdx < links.length - 1 && go(links[sectionIdx + 1].target)
          }
          className={`font-mondwest cursor-pointer px-3 text-5xl leading-none transition-all hover:translate-x-1 [text-shadow:3px_3px_0_var(--background)] ${
            sectionIdx >= links.length - 1
              ? "pointer-events-none opacity-20"
              : "text-foreground/80 hover:text-foreground"
          }`}
        >
          ›
        </button>
        <button
          type="button"
          aria-label="Back to top"
          onClick={goTop}
          className="font-mondwest cursor-pointer px-3 text-5xl leading-none text-foreground/80 transition-all hover:-translate-y-1 hover:text-foreground [text-shadow:3px_3px_0_var(--background)]"
        >
          ×
        </button>
      </div>
    </>
  );

  return (
    <>
      {mounted ? createPortal(overlay, document.body) : null}

      <nav className="flex flex-col items-center gap-6 lg:items-end lg:text-right">
        {links.map((link) => (
          <button
            key={link.label}
            type="button"
            onClick={() => go(link.target)}
            className={`group relative flex cursor-pointer items-baseline justify-center gap-4 transition-colors duration-300 lg:justify-end ${
              active === link.target
                ? "text-foreground"
                : "text-foreground/70 hover:text-foreground"
            }`}
          >
            <span className="font-mondwest text-2xl [text-shadow:3px_3px_0_var(--background)] sm:text-3xl">
              {link.label}
            </span>
            <span
              aria-hidden
              className="font-mondwest absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 text-2xl opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
            >
              ›
            </span>
          </button>
        ))}
      </nav>
    </>
  );
}
