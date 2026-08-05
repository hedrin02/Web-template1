import type { Metadata } from "next";
import { Article } from "../components/article";

export const metadata: Metadata = {
  title: "Manifesto · Vela",
  description: "Lorem ipsum dolor sit amet.",
};

export default function ManifestoPage() {
  return (
    <Article
      index="Manifesto"
      title="Lorem ipsum dolor sit."
      backHref="/#manifesto"
    >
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
      <p>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem
        accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
        ab illo inventore veritatis.
      </p>
      <p>
        Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
        fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem
        sequi nesciunt.
      </p>
      <p className="font-mondwest pt-6 text-2xl leading-snug [text-shadow:3px_3px_0_var(--background)]">
        Lorem ipsum.
        <br />
        Dolor sit amet.
        <br />
        Consectetur.
      </p>
    </Article>
  );
}
