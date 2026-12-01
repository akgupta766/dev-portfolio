import type { ReactNode } from "react";
import Link from "next/link";
import { CarIcon } from "@/components/icons";
import { ErrorPath } from "@/components/error-path";

type Tone = "lost" | "crash";

/**
 * Shared shell for the custom error pages. Presentational only: the caller
 * supplies the copy and the action buttons, so the same layout works for a
 * server-rendered 404 and a client error boundary.
 */
export function ErrorScreen({
  code,
  label,
  title,
  message,
  tone = "lost",
  details,
  actions,
}: {
  code: string;
  label: string;
  title: string;
  message: string;
  tone?: Tone;
  details?: ReactNode;
  actions: ReactNode;
}) {
  return (
    <main className="nb-grid-bg flex min-h-svh flex-col">
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-5">
        <Link href="/" className="group flex items-center gap-3">
          <span className="nb-chip flex size-9 rotate-2 items-center justify-center bg-nbyellow font-display text-sm">
            AG
          </span>
          <span className="hidden font-display text-sm uppercase tracking-wide sm:block">
            Abhishek Gupta
          </span>
        </Link>
        <span className="nb-chip bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase">
          HTTP {code} — {label}
        </span>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
        <h1
          data-text={code}
          data-tone={tone}
          className="err-glitch font-display text-[clamp(6rem,26vw,12rem)] leading-[0.85] tracking-tight"
        >
          {code}
        </h1>

        <div className="mt-7">
          <ErrorPath code={code} />
        </div>

        <h2 className="mt-8 max-w-xl font-display text-2xl uppercase leading-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-black/70">
          {message}
        </p>
        {details}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          {actions}
        </div>
      </div>

      {tone === "lost" ? <WrongTurnStrip /> : <FaultTape />}
    </main>
  );
}

/** 404 — a car driving down a dashed road, past a wrong-turn sign. */
function WrongTurnStrip() {
  return (
    <div
      aria-hidden
      className="relative h-24 overflow-hidden border-t-[3px] border-black bg-white"
    >
      <span className="absolute left-4 top-3 z-10 border-2 border-black bg-nbpink px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
        wrong turn
      </span>
      <span className="absolute right-4 top-3 z-10 border-2 border-black bg-nbyellow px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
        dead end
      </span>
      <div className="err-road absolute inset-x-0 top-1/2 h-[3px]" />
      <div className="err-car absolute top-1/2 -translate-y-[78%] text-black">
        <CarIcon width={44} height={44} />
      </div>
    </div>
  );
}

/** 500 — a warning tape that never stops scrolling. */
function FaultTape() {
  const items = [
    "system fault",
    "http 500",
    "try again",
    "server tripped over a cable",
  ];

  return (
    <div
      aria-hidden
      className="overflow-hidden border-t-[3px] border-black bg-nborange py-3"
    >
      <div className="nb-marquee-track err-tape flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {Array.from({ length: 4 }).flatMap((_, repeat) =>
              items.map((item) => (
                <span
                  key={`${copy}-${repeat}-${item}`}
                  className="flex items-center font-display text-sm uppercase"
                >
                  <span className="px-3">{item}</span>
                  <span className="text-xs">✦</span>
                </span>
              )),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
