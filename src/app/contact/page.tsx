import type { Metadata } from "next";
import { Article } from "../components/article";

export const metadata: Metadata = {
  title: "Contact · Vela",
  description: "Lorem ipsum dolor sit amet.",
};

const channels = [
  {
    name: "Discord",
    href: "https://example.com/discord",
    note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    name: "Twitter",
    href: "https://example.com/x",
    note: "Ut enim ad minim veniam, quis nostrud exercitation.",
  },
];

export default function ContactPage() {
  return (
    <Article index="Contact" title="Lorem ipsum" backHref="/#contact">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="space-y-8 pt-4">
        {channels.map((c) => (
          <div key={c.name}>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mondwest group inline-flex items-baseline gap-3 text-3xl transition-colors hover:text-foreground [text-shadow:3px_3px_0_var(--background)]"
            >
              {c.name}
              <span
                aria-hidden
                className="text-xl text-muted transition-all group-hover:-translate-y-1 group-hover:text-foreground"
              >
                ↗
              </span>
            </a>
            <p className="mt-1 text-muted">{c.note}</p>
          </div>
        ))}
      </div>
    </Article>
  );
}
