"use client";

import { useEffect, useRef, useState } from "react";
import { ChainIcon, MailIcon, ShareIcon } from "@/components/icons";

// Share button with a small popover: copy link, email, and the device share sheet when available
export default function SharePopover({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const canNativeShare = typeof navigator !== "undefined" && "share" in navigator;

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const item = "uppercase flex w-full items-center gap-3 px-4 py-2.5 text-left text-[11px] transition-colors duration-300 hover:bg-card hover:text-accent";

  return (
    <div ref={ref} className="relative mt-6 inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className="uppercase -my-2 flex items-center gap-2 py-2 text-[11px] transition-colors duration-300 hover:text-accent"
      >
        <ShareIcon size={16} /> Share
      </button>
      {open && (
        <div className="absolute top-full left-0 z-20 mt-2 w-48 border border-neutral-200 bg-white py-1 shadow-lg">
          <button type="button" onClick={copy} className={item}>
            <ChainIcon size={15} /> {copied ? "Link copied!" : "Copy link"}
          </button>
          <a href={`mailto:?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`} className={item}>
            <MailIcon size={15} /> Email
          </a>
          {canNativeShare && (
            <button type="button" onClick={() => navigator.share({ title: name, url: window.location.href }).catch(() => {})} className={item}>
              <ShareIcon size={15} /> More options
            </button>
          )}
        </div>
      )}
    </div>
  );
}
