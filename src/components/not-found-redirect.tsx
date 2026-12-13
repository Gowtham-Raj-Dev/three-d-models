"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function NotFoundRedirect({
  href = "/",
  label = "Go to Home now",
  seconds = 3,
}: {
  href?: string;
  label?: string;
  seconds?: number;
}) {
  const router = useRouter();
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    const tick = window.setInterval(() => {
      setLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    const timer = window.setTimeout(() => {
      router.replace(href);
    }, seconds * 1000);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(timer);
    };
  }, [href, router, seconds]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginTop: 8 }}>
      <p style={{ fontSize: 13, opacity: 0.75 }} aria-live="polite">
        Redirecting to homepage in {left}s…
      </p>
      <Link
        href={href}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "10px 22px",
          borderRadius: 9999,
          background: "#5b5bd6",
          color: "#ffffff",
          fontSize: 14,
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        {label}
      </Link>
    </div>
  );
}
