"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { homeNav } from "@/data/home";
import { useShop } from "./ShopContext";
import Logo from "@/components/Logo";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import SearchOverlay from "@/components/search/SearchOverlay";
import NavDropdown from "./NavDropdown";

type SiteHeaderProps = {
  // "overlay": fixed + transparent over a hero, turns white on scroll (homepage)
  // "solid": white and sticky from the start, shrinks to a compact bar on scroll (inner pages)
  variant?: "overlay" | "solid";
  active?: string; // label of the current nav item
};

export default function SiteHeader({ variant = "overlay", active = "Home" }: SiteHeaderProps) {
  const { cartCount, openCart } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null); // side-menu item whose sub-links are open (one at a time)
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  // Keyboard shortcut: "/" or Ctrl/Cmd+K opens search (ignored while typing in a field)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable]");
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // Hysteresis (on after 120px, off below 40px) so the compact header's height
    // change can't make the scroll position bounce across a single threshold.
    const onScroll = () => setScrolled((prev) => (prev ? window.scrollY > 40 : window.scrollY > 120));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the off-canvas menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isSolidVariant = variant === "solid";
  const solid = isSolidVariant || scrolled;
  const compact = isSolidVariant && scrolled;

  return (
    <>
      <header
        className={`${isSolidVariant ? "sticky" : "fixed inset-x-0"} top-0 z-50 border-b transition-all duration-300 ${
          solid ? "border-black/10 bg-white text-black" : "border-white/20 bg-transparent text-white"
        } ${compact ? "shadow-[0_4px_20px_rgba(0,0,0,0.06)]" : ""}`}
      >
        <div
          className={`container-x flex items-center justify-between gap-4 transition-[height] duration-300 ${
            compact ? "h-[60px]" : "h-[76px]"
          }`}
        >
          {/* Left: hamburger + wordmark */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="offcanvas-menu"
              className="-m-2.5 p-2.5 transition-colors duration-300 hover:text-accent"
            >
              <MenuIcon size={24} />
            </button>
            <Link href="/" aria-label="YuDruk Bicycle — home">
              <Logo tone={solid ? "black" : "white"} className={`transition-[height] duration-300 ${compact ? "h-8 sm:h-9" : "h-8 sm:h-11"}`} />
            </Link>
          </div>

          {/* Center: main nav (desktop) */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {homeNav.filter((item) => !item.menuOnly).map((item) =>
                item.children || !item.href ? (
                  <NavDropdown key={item.label} item={{ ...item, children: item.children ?? [] }} active={item.label === active} />
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={item.label === active ? "page" : undefined}
                      className={`btn px-[18px] py-[11px] ${
                        item.label === active ? "btn-outline" : "border-[1.5px] border-transparent hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          {/* Right: utility icons */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the site"
              aria-haspopup="dialog"
              title="Search (press / )"
              className="-m-3 p-3 transition-colors duration-300 hover:text-accent"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              onClick={openCart}
              data-cart-target
              aria-haspopup="dialog"
              aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              className="btn btn-outline px-4 py-[10px]"
            >
              <BagIcon size={16} />
              <span>{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />

      {/* Off-canvas menu (all screen sizes) */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="offcanvas-menu"
        aria-label="Menu"
        inert={!menuOpen}
        className={`fixed inset-y-0 left-0 z-[70] flex w-[86%] max-w-sm flex-col bg-black p-7 text-white transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/" onClick={() => setMenuOpen(false)} aria-label="YuDruk Bicycle — home">
            <Logo className="h-14" />
          </Link>
          <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="-m-2 p-2 hover:text-accent">
            <CloseIcon size={24} />
          </button>
        </div>
        {/* Hovering an item with sub-links opens it (and closes the other); leaving the list closes it.
            Closing only when the pointer leaves the whole list stops the menu jumping when one submenu
            collapses and moves the next item out from under the cursor. */}
        <ul className="mt-12 space-y-2" onPointerLeave={(e) => e.pointerType === "mouse" && setSubOpen(null)}>
          {homeNav.map((item) => {
            if (!item.children && item.href) {
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`t-h4 block py-2 transition-colors duration-300 hover:text-accent ${item.label === active ? "text-accent" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }
            // Item with a submenu (About, Bikes): opens on mouse hover, or by tapping the arrow
            const open = subOpen === item.label;
            const subId = `menu-sub-${item.label.toLowerCase()}`;
            return (
              <li key={item.label} onPointerEnter={(e) => e.pointerType === "mouse" && setSubOpen(item.label)}>
                <div className="flex items-center justify-between gap-4">
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`t-h4 block py-2 transition-colors duration-300 hover:text-accent ${item.label === active ? "text-accent" : ""}`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    // No page of its own (Bikes): the label just opens the sub-links
                    <button
                      type="button"
                      onClick={() => setSubOpen((o) => (o === item.label ? null : item.label))}
                      aria-expanded={open}
                      aria-controls={subId}
                      className={`t-h4 block py-2 text-left transition-colors duration-300 hover:text-accent ${item.label === active ? "text-accent" : ""}`}
                    >
                      {item.label}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubOpen((o) => (o === item.label ? null : item.label))}
                    aria-expanded={open}
                    aria-controls={subId}
                    aria-label={`${open ? "Hide" : "Show"} ${item.label} pages`}
                    className={`flex h-10 w-10 items-center justify-center rounded-[12px] border-[1.5px] transition-colors duration-300 ${
                      open ? "border-accent text-accent" : "border-white/20 hover:border-accent hover:text-accent"
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>
                {/* Sub-links slide open (grid-rows trick animates the height) */}
                <div id={subId} className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div inert={!open} className="overflow-hidden">
                    <ul className="mt-1 mb-2 ml-1 space-y-1 border-l border-white/20 pl-4">
                      {(item.children ?? [])
                        .filter((c) => c.href !== item.href)
                        .map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              onClick={() => setMenuOpen(false)}
                              className="uppercase block py-1.5 text-[12px] font-medium text-white/70 transition-colors duration-300 hover:text-accent"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="eyebrow mt-auto">Bikes · Parts · Gear — Thimphu, Bhutan</p>
      </aside>
    </>
  );
}
