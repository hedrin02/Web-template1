"use client";

import { useEffect } from "react";

/** On home load / client nav with a hash, jump to that section. */
export function ScrollToHash() {
  useEffect(() => {
    const jump = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, y);
    };

    // Layout may not be ready on the first paint
    jump();
    const t = window.setTimeout(jump, 50);
    return () => window.clearTimeout(t);
  }, []);

  return null;
}
