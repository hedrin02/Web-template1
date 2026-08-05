import type { Metadata } from "next";
import { Article } from "../components/article";

export const metadata: Metadata = {
  title: "Team · Vela",
  description: "Lorem ipsum dolor sit amet.",
};

export default function TeamPage() {
  return (
    <Article index="Team" title="Lorem ipsum" backHref="/#team">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>

      <div className="space-y-12 pt-4">
        {["Lorem", "Ipsum", "Dolor"].map((name) => (
          <div key={name}>
            <p className="font-mondwest text-3xl [text-shadow:3px_3px_0_var(--background)]">
              {name}
            </p>
            <div className="mt-4 space-y-4">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="pt-6">
        Ut enim ad minim veniam, quis nostrud{" "}
        <a
          href="https://example.com/discord"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-muted/50 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
        >
          Discord
        </a>{" "}
        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </Article>
  );
}
