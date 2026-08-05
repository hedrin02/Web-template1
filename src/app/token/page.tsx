import type { Metadata } from "next";
import { Article } from "../components/article";

export const metadata: Metadata = {
  title: "$VELA · Token",
  description: "Lorem ipsum dolor sit amet.",
};

export default function TokenPage() {
  return (
    <Article index="$VELA" title="$VELA" backHref="/#token">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris.
      </p>
      <h2 className="font-mondwest pt-4 text-2xl [text-shadow:3px_3px_0_var(--background)]">
        Lorem
      </h2>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
        dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
        proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </p>
      <h2 className="font-mondwest pt-4 text-2xl [text-shadow:3px_3px_0_var(--background)]">
        Ipsum
      </h2>
      <p>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem
        accusantium doloremque laudantium, totam rem aperiam.
      </p>
    </Article>
  );
}
