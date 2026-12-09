"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/data/home";

type Props = {
  item: NavItem & { children: NonNullable<NavItem["children"]> };
  active: boolean; // this section is the current page
};

// Desktop nav item with a submenu: the label links to the section page (if it has one); hover or the arrow opens
// the submenu. Items without a page (Bikes) are a single button that only opens the submenu.
// Keyboard: Enter/Space/↓ opens, ↑/↓ move between links, Esc closes.
export default function NavDropdown({ item, active }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !rootRef.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const links = () => [...(rootRef.current?.querySelectorAll<HTMLAnchorElement>("[role=menu] a") ?? [])];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const items = links();
    const idx = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "Escape") {
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      requestAnimationFrame(() => links()[idx < 0 ? 0 : (idx + 1) % links().length]?.focus());
    } else if (e.key === "ArrowUp" && open) {
      e.preventDefault();
      items[idx <= 0 ? items.length - 1 : idx - 1]?.focus();
    }
  };

  return (
    <li
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={onKeyDown}
      onBlur={(e) => !rootRef.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <div className={`btn gap-0 px-0 py-0 ${active ? "btn-outline" : "border-[1.5px] border-transparent"}`}>
        {item.href && (
          <Link
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className={`py-[11px] pl-[18px] transition-colors duration-300 ${active ? "" : "hover:text-accent"}`}
          >
            {item.label}
          </Link>
        )}
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-controls={menuId}
          aria-label={item.href ? `${item.label} menu` : undefined}
          className={`flex items-center self-stretch pr-[13px] transition-colors duration-300 ${item.href ? "pl-1.5" : "gap-1.5 py-[11px] pl-[18px] uppercase"} ${
            active ? "" : "hover:text-accent"
          }`}
        >
          {!item.href && item.label}
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Invisible bridge (pt-3) keeps the menu open while the pointer moves down to it */}
      <div className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 transition-all duration-200 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
        <ul id={menuId} role="menu" aria-label={item.label} className="w-52 overflow-hidden rounded-[17px] border border-neutral-200 bg-white py-2 text-black shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
          {item.children.map((child) => {
            const current = pathname === child.href;
            return (
              <li key={child.href} role="none">
                <Link
                  href={child.href}
                  role="menuitem"
                  tabIndex={open ? 0 : -1}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`uppercase flex items-center justify-between px-5 py-3 text-[11px] font-medium transition-colors duration-150 hover:bg-card hover:text-accent focus:bg-card focus:text-accent focus:outline-none ${
                    current ? "text-accent" : ""
                  }`}
                >
                  {child.label}
                  {current && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
