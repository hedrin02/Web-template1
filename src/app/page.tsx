import Link from "next/link";
import { BackgroundStage } from "./components/background-stage";
import { NavMenu } from "./components/nav";
import { PixelArrow } from "./components/pixel-arrow";
import { Reveal } from "./components/reveal";
import { ScrollToHash } from "./components/scroll-to-hash";

function ReadMore({ href, className = "" }: { href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`font-mondwest group mt-10 inline-flex items-center gap-2 text-xl text-foreground/70 transition-colors hover:text-foreground [text-shadow:3px_3px_0_var(--background)] ${className}`}
    >
      Read more
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        ›
      </span>
    </Link>
  );
}

const labelClass =
  "text-xs uppercase tracking-[0.35em] text-muted [text-shadow:2px_2px_0_var(--background)]";
const bodyClass =
  "text-sm leading-relaxed text-foreground/80 [text-shadow:2px_2px_0_var(--background)]";

const team = ["Lorem", "Ipsum", "Dolor"];

const projects = [
  {
    name: "Lorem Unum",
    href: "https://example.com",
    external: true,
    blurb:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    more: "/projects/harbor",
  },
  {
    name: "Lorem Duo",
    blurb:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    more: "/projects/drift-field",
  },
  {
    name: "Lorem Tres",
    blurb:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    more: "/projects/pull-cabinet",
  },
];

export default function Home() {
  return (
    <div className="relative isolate">
      <ScrollToHash />
      <BackgroundStage />

      <div className="relative z-10 flex min-h-screen flex-col">
        <main className="flex w-full flex-1 flex-col items-center justify-center gap-14 px-6 py-16 text-center sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:text-left">
          <div className="max-w-2xl">
            <p className={labelClass}>Lorem ipsum dolor</p>
            <h1 className="font-mondwest mt-4 text-7xl leading-[0.9] [text-shadow:6px_6px_0_var(--background)] sm:text-8xl lg:text-9xl">
              VELA
            </h1>
            <p className="font-mondwest mt-8 text-2xl [text-shadow:3px_3px_0_var(--background)] sm:text-3xl">
              Consectetur adipiscing elit
            </p>
            <p className={`mx-auto mt-6 max-w-md lg:mx-0 ${bodyClass}`}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <NavMenu />
        </main>

        <div className="flex justify-center pb-10">
          <PixelArrow direction="down" className="w-4 animate-drift text-muted" />
        </div>
      </div>

      <section
        id="projects"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center sm:px-10 lg:items-start lg:px-14 lg:py-0 lg:text-left"
      >
        <div className="max-w-2xl">
          <Reveal>
            <p className={labelClass}>Projects</p>
          </Reveal>

          {projects.map((p, i) => (
            <div key={p.name}>
              <Reveal delay={120 + i * 240}>
                <h2
                  className={`font-mondwest text-5xl [text-shadow:5px_5px_0_var(--background)] sm:text-6xl lg:text-7xl ${
                    i === 0 ? "mt-6" : "mt-16"
                  }`}
                >
                  {p.external ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-baseline gap-3 transition-colors hover:text-foreground/80"
                    >
                      {p.name}
                      <span
                        aria-hidden
                        className="text-2xl text-muted transition-all group-hover:-translate-y-1 group-hover:text-foreground sm:text-3xl"
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    p.name
                  )}
                </h2>
              </Reveal>
              <Reveal delay={200 + i * 240}>
                <p className={`mx-auto mt-6 max-w-lg lg:mx-0 ${bodyClass}`}>
                  {p.blurb}
                </p>
              </Reveal>
              <Reveal delay={280 + i * 240}>
                <ReadMore href={p.more} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section
        id="team"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center sm:px-10 lg:items-start lg:px-14 lg:py-0 lg:text-left"
      >
        <Reveal>
          <p className={labelClass}>Team</p>
        </Reveal>
        <div className="mt-6">
          {team.map((name, i) => (
            <Reveal key={name} delay={120 + i * 140}>
              <p className="font-mondwest text-5xl leading-[1.05] [text-shadow:5px_5px_0_var(--background)] sm:text-6xl lg:text-7xl">
                {name}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={560}>
          <p className={`mt-8 ${bodyClass}`}>
            Ut enim ad minim veniam, quis nostrud.
          </p>
        </Reveal>
        <Reveal delay={680}>
          <ReadMore href="/team" />
        </Reveal>
      </section>

      <section
        id="manifesto"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center sm:px-10 lg:items-end lg:px-14 lg:py-0 lg:text-left"
      >
        <div className="max-w-xl lg:ml-auto">
          <Reveal>
            <p className={labelClass}>Manifesto</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-mondwest mt-6 text-4xl leading-tight [text-shadow:5px_5px_0_var(--background)] sm:text-5xl lg:text-6xl">
              Lorem ipsum dolor sit.
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className={`mt-8 ${bodyClass}`}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco.
            </p>
          </Reveal>
          <div className="mt-10">
            {["Lorem ipsum.", "Dolor sit amet.", "Consectetur."].map(
              (line, i) => (
                <Reveal key={line} delay={360 + i * 140}>
                  <p className="font-mondwest text-xl leading-[1.3] [text-shadow:3px_3px_0_var(--background)] sm:text-2xl">
                    {line}
                  </p>
                </Reveal>
              ),
            )}
          </div>
          <Reveal delay={820}>
            <ReadMore href="/manifesto" />
          </Reveal>
        </div>
      </section>

      <section
        id="token"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center sm:px-10 lg:items-end lg:px-14 lg:py-0 lg:text-right"
      >
        <div className="max-w-2xl">
          <Reveal>
            <p className={labelClass}>$VELA</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-mondwest mt-6 text-5xl [text-shadow:5px_5px_0_var(--background)] sm:text-6xl lg:text-7xl">
              $VELA
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className={`mx-auto mt-8 max-w-lg lg:ml-auto lg:mr-0 ${bodyClass}`}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <ReadMore href="/token" className="lg:flex-row-reverse" />
          </Reveal>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center sm:px-10 lg:items-start lg:px-14 lg:py-0 lg:text-left"
      >
        <div className="max-w-2xl">
          <Reveal>
            <p className={labelClass}>Contact</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-mondwest mt-6 text-5xl [text-shadow:5px_5px_0_var(--background)] sm:text-6xl lg:text-7xl">
              Lorem ipsum
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-col items-center gap-4 lg:items-start">
              <a
                href="https://example.com/discord"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mondwest group inline-flex items-baseline gap-3 text-2xl text-foreground/80 transition-colors hover:text-foreground [text-shadow:3px_3px_0_var(--background)] sm:text-3xl"
              >
                Discord
                <span aria-hidden className="text-lg text-muted transition-all group-hover:-translate-y-1 group-hover:text-foreground">↗</span>
              </a>
              <a
                href="https://example.com/x"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mondwest group inline-flex items-baseline gap-3 text-2xl text-foreground/80 transition-colors hover:text-foreground [text-shadow:3px_3px_0_var(--background)] sm:text-3xl"
              >
                Twitter
                <span aria-hidden className="text-lg text-muted transition-all group-hover:-translate-y-1 group-hover:text-foreground">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative z-10 flex w-full items-center justify-between px-6 pb-6 text-[10px] uppercase tracking-[0.25em] text-muted [text-shadow:1px_1px_0_var(--background)] sm:px-10 lg:px-14">
        <span>vela © 2026</span>
        <span>lorem ipsum dolor</span>
      </footer>
    </div>
  );
}
