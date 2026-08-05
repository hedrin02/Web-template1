import type { Metadata } from "next";
import Link from "next/link";
import { Article } from "../components/article";

export const metadata: Metadata = {
  title: "Projects · Vela",
  description: "Lorem ipsum dolor sit amet.",
};

const projects = [
  { slug: "harbor", name: "Lorem Unum", status: "Lorem" },
  { slug: "drift-field", name: "Lorem Duo", status: "Ipsum" },
  { slug: "pull-cabinet", name: "Lorem Tres", status: "Dolor" },
];

export default function ProjectsPage() {
  return (
    <Article index="Projects" title="Projects" backHref="/#projects">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="space-y-2 pt-4">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="group flex items-baseline justify-between gap-6 border-b border-foreground/10 py-4 transition-colors"
          >
            <span className="font-mondwest text-2xl transition-colors group-hover:text-foreground [text-shadow:2px_2px_0_var(--background)]">
              {p.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted">
              {p.status}
            </span>
          </Link>
        ))}
      </div>
      <p className="pt-6 text-muted">Ut enim ad minim veniam.</p>
    </Article>
  );
}
