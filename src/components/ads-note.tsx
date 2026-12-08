"use client";

import { useEffect, useState } from "react";

const KEY = "cl_ads_note";
/** After it is closed, show it again only after this many days. */
const AGAIN_DAYS = 30;

/**
 * Small note in the bottom-left corner explaining why the site shows ads (AdMaven Pop, set in app/layout.tsx).
 * Not a modal: it never blocks the page. It shows a few seconds after the first visit and stays closed for
 * AGAIN_DAYS once dismissed.
 */
export function AdsNote() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = 0;
    try {
      last = Number(localStorage.getItem(KEY)) || 0;
    } catch {}
    if (Date.now() - last < AGAIN_DAYS * 864e5) return;
    const t = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {}
  };

  if (!open) return null;

  return (
    <aside
      role="status"
      aria-label="Why this site shows ads"
      className="fixed bottom-4 left-4 right-4 z-[60] max-w-sm rounded-2xl border border-line-strong bg-elevated/95 p-4 text-sm shadow-2xl backdrop-blur sm:right-auto"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute top-2.5 right-2.5 grid h-7 w-7 place-items-center rounded-full text-subtle hover:bg-white/5 hover:text-fg"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <p className="pr-6 font-semibold text-fg">Sorry for the ads</p>
      <p className="mt-1.5 leading-relaxed text-muted">
        Keeping this site running costs us money every month, so we&apos;ve had to add ads. Please ignore them and carry
        on. This one small help keeps every model free for you.
      </p>
      <button
        type="button"
        onClick={close}
        className="mt-3 inline-flex h-9 items-center rounded-full bg-fg px-4 text-[13px] font-medium text-bg hover:opacity-90"
      >
        Okay, happy to help
      </button>
    </aside>
  );
}
