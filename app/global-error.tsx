"use client";

import { useEffect, type CSSProperties } from "react";
import Link from "next/link";
import "./globals.css";

const CANVAS = "#F5F5F1";
const SURFACE = "#FFFFFF";
const INK = "#131512";
const MUTED = "#5E6560";
const LINE = "#E2E4DF";
const SYSTEM_FONT =
  'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

const primaryActionStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "2.75rem",
  padding: "0 1rem",
  borderRadius: "0.5rem",
  border: "1px solid transparent",
  backgroundColor: INK,
  color: SURFACE,
  font: "inherit",
  fontSize: "0.875rem",
  fontWeight: 500,
  lineHeight: 1.2,
  textDecoration: "none",
  cursor: "pointer",
};

const secondaryActionStyle: CSSProperties = {
  ...primaryActionStyle,
  border: `1px solid ${LINE}`,
  backgroundColor: SURFACE,
  color: INK,
};

export default function GlobalError({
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
    <html lang="en">
      <head>
        <title>Something went wrong | Edwin Ng</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: CANVAS,
          color: INK,
          fontFamily: SYSTEM_FONT,
          fontSize: "16px",
          lineHeight: 1.65,
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <div
          style={{
            display: "flex",
            minHeight: "100vh",
            alignItems: "center",
            justifyContent: "center",
            padding: "4rem 1rem",
            boxSizing: "border-box",
          }}
        >
          <main
            id="main-content"
            style={{
              width: "100%",
              maxWidth: "36rem",
              boxSizing: "border-box",
              padding: "2.5rem 1.5rem",
              borderRadius: "0.75rem",
              border: `1px solid ${LINE}`,
              backgroundColor: SURFACE,
              textAlign: "center",
            }}
          >
            <p
              style={{
                margin: "0 0 1rem",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              Application error
            </p>
            <h1
              style={{
                margin: "0 0 1rem",
                fontSize: "2rem",
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: INK,
              }}
            >
              Something went wrong
            </h1>
            <p
              style={{
                margin: "0 0 2rem",
                fontSize: "1rem",
                lineHeight: 1.65,
                color: MUTED,
              }}
            >
              A critical error occurred while loading the site. Please try
              again, or return to the homepage.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "0.75rem",
              }}
            >
              <button
                type="button"
                onClick={() => reset()}
                style={primaryActionStyle}
              >
                Try again
              </button>
              <Link href="/" style={secondaryActionStyle}>
                Back to home
              </Link>
              <Link href="/#contact" style={secondaryActionStyle}>
                Contact Edwin
              </Link>
            </div>
            {error.digest && (
              <p
                style={{
                  margin: "1.5rem 0 0",
                  fontSize: "0.75rem",
                  color: MUTED,
                }}
              >
                Error reference: {error.digest}
              </p>
            )}
          </main>
        </div>
      </body>
    </html>
  );
}
