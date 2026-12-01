"use client";

import { useEffect, useState } from "react";

/**
 * Shows the URL that produced the error, like a real shell request line.
 *
 * The 404 page is prerendered at build time, so the server does not know which
 * path the visitor asked for. We render a placeholder on the server and fill in
 * the real URL after mount — same markup on both sides, no hydration mismatch.
 */
export function ErrorPath({ code }: { code: string }) {
  const [path, setPath] = useState<string | null>(null);

  useEffect(() => {
    setPath(window.location.pathname + window.location.search);
  }, []);

  return (
    <p className="flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs font-bold sm:text-sm">
      <span className="text-black/50">GET</span>
      <span className="max-w-[62vw] truncate border-b-2 border-black/20">
        {path ?? "/…"}
      </span>
      <span className="text-black/50">→</span>
      <span className="border-2 border-black bg-black px-1.5 py-0.5 text-white">
        {code}
      </span>
      <span aria-hidden className="nb-cursor" />
    </p>
  );
}
