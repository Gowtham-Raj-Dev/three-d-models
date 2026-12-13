import type { Metadata } from "next";
import { NotFoundRedirect } from "@/components/not-found-redirect";

export const metadata: Metadata = {
  title: "404 — Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-xl place-items-center gap-4 px-4 py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">This model wandered off.</h1>
      <p className="text-muted">The page you are looking for doesn&apos;t exist or may have moved.</p>
      <NotFoundRedirect href="/" label="Back to 3D Models Home" />
    </div>
  );
}
