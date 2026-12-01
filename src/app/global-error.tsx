"use client";

/**
 * Last-resort boundary: this replaces the root layout, so Tailwind and the
 * site fonts may not be available. Everything here is inline by design.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFFDF0",
          color: "#000",
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
          padding: 24,
        }}
      >
        <style>{`
          .ge-wrap { width: 100%; max-width: 560px; text-align: center; }
          .ge-code {
            margin: 0;
            font-family: "Arial Black", Impact, sans-serif;
            font-size: clamp(96px, 26vw, 168px);
            line-height: .85;
            letter-spacing: -6px;
          }
          .ge-card {
            margin-top: 24px;
            border: 3px solid #000;
            background: #fff;
            box-shadow: 8px 8px 0 #000;
            padding: 32px 24px;
          }
          .ge-kicker {
            margin: 0;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
          }
          .ge-copy {
            margin: 14px 0 0;
            font-size: 14px;
            line-height: 1.65;
          }
          .ge-actions { margin-top: 22px; }
          .ge-btn {
            display: inline-block;
            margin: 4px;
            border: 3px solid #000;
            background: #000;
            color: #fff;
            padding: 12px 20px;
            box-shadow: 5px 5px 0 #000;
            font: inherit;
            font-size: 13px;
            font-weight: 700;
            text-transform: uppercase;
            text-decoration: none;
            cursor: pointer;
          }
          .ge-btn--light { background: #FFDE59; color: #000; }
          .ge-btn:active { box-shadow: none; transform: translate(3px, 3px); }
          .ge-digest {
            margin: 18px 0 0;
            font-size: 11px;
            opacity: .5;
            word-break: break-all;
          }
        `}</style>

        <div className="ge-wrap">
          <h1 className="ge-code">500</h1>
          <div className="ge-card">
            <p className="ge-kicker">The root layout crashed</p>
            <p className="ge-copy">
              Even the page shell failed to render. This is the last-resort
              error screen — try again, or reload the site from the home page.
            </p>
            <div className="ge-actions">
              <button type="button" className="ge-btn" onClick={reset}>
                Try again
              </button>
              <a href="/" className="ge-btn ge-btn--light">
                Back home
              </a>
            </div>
            {error.digest ? (
              <p className="ge-digest">digest: {error.digest}</p>
            ) : null}
          </div>
        </div>
      </body>
    </html>
  );
}
