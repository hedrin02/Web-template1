import type { Metadata } from "next";
import { Article } from "../../components/article";

export const metadata: Metadata = {
  title: "Lorem Unum · Projects",
  description: "Lorem ipsum dolor sit amet.",
};

export default function HarborPage() {
  return (
    <Article index="Projects" title="Lorem Unum" backHref="/#projects">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
        dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
        proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <h2 className="font-mondwest pt-4 text-2xl [text-shadow:3px_3px_0_var(--background)]">
        Lorem
      </h2>
      <p>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem
        accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
        ab illo inventore veritatis et quasi architecto beatae vitae dicta
        sunt explicabo.
      </p>
      <h2 className="font-mondwest pt-4 text-2xl [text-shadow:3px_3px_0_var(--background)]">
        Ipsum
      </h2>
      <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur.</p>
      <h2 className="font-mondwest pt-4 text-2xl [text-shadow:3px_3px_0_var(--background)]">
        Dolor
      </h2>
      <p>
        Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
        consectetur, adipisci velit, sed quia non numquam eius modi tempora
        incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
      </p>
      <p>
        Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis
        suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.
      </p>
    </Article>
  );
}
