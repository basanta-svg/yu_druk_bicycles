"use client";

import { useEffect, useId, useRef, useState } from "react";

type Option = { value: string; label: string; hint?: string };

type Props = {
  name: string;
  label: string;
  options: readonly Option[];
  defaultValue?: string;
};

// Form dropdown: styled like the text fields, opening a card-style option list with a tick on the
// chosen item. Submits through a hidden input, so FormData works as with a native <select>.
// Keyboard: Enter/Space/↓ opens, ↑/↓ move, Enter selects, Esc closes.
export default function FormSelect({ name, label, options, defaultValue }: Props) {
  const [value, setValue] = useState(defaultValue ?? options[0].value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  const currentIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const current = options[currentIndex];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !rootRef.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  const openMenu = () => {
    setActive(currentIndex);
    setOpen(true);
  };

  const choose = (i: number) => {
    setValue(options[i].value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + options.length) % options.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
      if (e.key === "Escape") buttonRef.current?.focus();
    }
  };

  return (
    <div ref={rootRef} className="relative block">
      <span id={`${id}-label`} className="uppercase text-[10px] font-semibold">
        {label}
      </span>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openMenu();
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-button`}
        id={`${id}-button`}
        className={`mt-2 flex w-full items-center justify-between gap-3 rounded-[17px] border bg-white px-5 py-3.5 text-left font-sans text-[14px] transition-colors duration-300 focus:outline-none ${
          open ? "border-accent" : "border-neutral-300 hover:border-accent focus-visible:border-accent"
        }`}
      >
        <span className="truncate">{current.label}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-accent" : "text-muted"}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onListKey}
          className="absolute top-full right-0 left-0 z-30 mt-2 max-h-72 overflow-y-auto rounded-[17px] border border-neutral-200 bg-white py-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)] focus:outline-none"
        >
          {options.map((o, i) => {
            const selected = o.value === value;
            return (
              <li
                key={o.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onClick={() => choose(i)}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-center justify-between gap-3 px-5 py-3 font-sans text-[14px] transition-colors duration-150 ${
                  i === active ? "bg-card" : ""
                } ${selected ? "font-semibold text-accent" : "text-black"}`}
              >
                <span className="min-w-0">
                  {o.label}
                  {o.hint && <span className="ml-2 text-[14px] font-normal text-muted">{o.hint}</span>}
                </span>
                {selected && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="shrink-0">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
