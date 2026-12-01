import type { Metadata } from "next";
import Link from "next/link";
import { ErrorScreen } from "@/components/error-screen";

export const metadata: Metadata = {
  title: "404 — Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      label="Not Found"
      tone="lost"
      title="This page took a wrong turn."
      message="The URL doesn't match anything on the site — it may have moved, or it never existed. Let's get you back on the road."
      actions={
        <>
          <Link
            href="/"
            className="nb-btn inline-flex items-center gap-2 bg-black px-6 py-3 text-sm uppercase text-white"
          >
            ← Back to home
          </Link>
          <Link
            href="/#terminal"
            className="nb-btn inline-flex items-center gap-2 bg-nbyellow px-6 py-3 text-sm uppercase"
          >
            Open the terminal
          </Link>
        </>
      }
    />
  );
}
