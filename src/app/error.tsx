"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ErrorScreen } from "@/components/error-screen";

/**
 * Route-level error boundary. Next.js renders this instead of the page when a
 * server component throws, and hands us a `reset` function to retry the render.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorScreen
      code="500"
      label="Internal Server Error"
      tone="crash"
      title="Something broke on my end."
      message="An unexpected error stopped this page from rendering. It has been logged — try again, or head back home."
      details={
        error.digest ? (
          <p className="mt-4 font-mono text-[11px] font-bold text-black/45">
            digest: {error.digest}
          </p>
        ) : null
      }
      actions={
        <>
          <button
            type="button"
            onClick={reset}
            className="nb-btn inline-flex items-center gap-2 bg-black px-6 py-3 text-sm uppercase text-white"
          >
            ↻ Try again
          </button>
          <Link
            href="/"
            className="nb-btn inline-flex items-center gap-2 bg-white px-6 py-3 text-sm uppercase"
          >
            Back to home
          </Link>
        </>
      }
    />
  );
}
