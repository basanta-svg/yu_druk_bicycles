"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

type Props = { name: string; label: string };

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
// Same day in another month, clamped to that month's length (31 Jan + 1 month → 28 Feb)
const addMonths = (d: Date, n: number) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime();
const format = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

// Date field with a calendar styled like FormSelect (the native date popup can't be styled).
// Past days are disabled. Submits through a hidden input, e.g. "Mon, 14 Dec 2026".
// Keyboard: arrows move by day/week, PageUp/PageDown by month, Enter selects, Esc closes.
export default function FormDate({ name, label }: Props) {
  const [value, setValue] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);
  // "today" and the focused day are only set when the calendar opens, so server and client render the same
  const [today, setToday] = useState(() => new Date(0));
  const [focused, setFocused] = useState(() => new Date(0));
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !rootRef.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Move keyboard focus to the focused day after opening or using the arrow keys
  useEffect(() => {
    if (!open || !moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  }, [open, focused]);

  const openCalendar = () => {
    const now = startOfDay(new Date());
    setToday(now);
    setFocused(value && value >= now ? value : now);
    moveFocus.current = true;
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  const choose = (d: Date | null) => {
    setValue(d);
    close();
  };

  const clamp = (d: Date) => (d < today ? today : d);

  const onGridKey = (e: React.KeyboardEvent) => {
    const next = {
      ArrowLeft: addDays(focused, -1),
      ArrowRight: addDays(focused, 1),
      ArrowUp: addDays(focused, -7),
      ArrowDown: addDays(focused, 7),
      PageUp: addMonths(focused, -1),
      PageDown: addMonths(focused, 1),
    }[e.key];
    if (!next) return;
    e.preventDefault();
    moveFocus.current = true;
    setFocused(clamp(next));
  };

  const year = focused.getFullYear();
  const month = focused.getMonth();
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7; // weeks start on Monday
  const days = Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, i) => new Date(year, month, i + 1));
  const atFirstMonth = year === today.getFullYear() && month === today.getMonth();
  const arrow =
    "flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 transition-colors duration-300 hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30";
  const link = "uppercase py-1 text-[10px] font-semibold transition-colors duration-300 hover:text-accent";

  return (
    <div
      ref={rootRef}
      className="relative block"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") close();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <span id={`${id}-label`} className="uppercase text-[10px] font-semibold">
        {label}
      </span>
      <input type="hidden" name={name} value={value ? format(value) : ""} />
      <button
        ref={buttonRef}
        type="button"
        id={`${id}-button`}
        onClick={() => (open ? setOpen(false) : openCalendar())}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}-button`}
        className={`mt-2 flex w-full items-center justify-between gap-3 rounded-[17px] border bg-white px-5 py-3.5 text-left font-sans text-[14px] transition-colors duration-300 focus:outline-none ${
          open ? "border-accent" : "border-neutral-300 hover:border-accent focus-visible:border-accent"
        }`}
      >
        <span className={`truncate ${value ? "" : "text-muted"}`}>{value ? format(value) : "Choose a date"}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`shrink-0 ${open ? "text-accent" : "text-muted"}`}
        >
          <rect x="3" y="4.5" width="18" height="17" rx="3" />
          <path d="M8 2.5v4M16 2.5v4M3 10h18" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-labelledby={`${id}-label`}
          className="absolute top-full right-0 z-30 mt-2 w-full max-w-[320px] rounded-[17px] border border-neutral-200 bg-white p-4 shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
        >
          <div className="flex items-center justify-between">
            <button type="button" className={arrow} aria-label="Previous month" disabled={atFirstMonth} onClick={() => setFocused(clamp(addMonths(focused, -1)))}>
              <ChevronLeftIcon size={16} />
            </button>
            <p aria-live="polite" className="uppercase text-[12px] font-semibold">
              {focused.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
            </p>
            <button type="button" className={arrow} aria-label="Next month" onClick={() => setFocused(addMonths(focused, 1))}>
              <ChevronRightIcon size={16} />
            </button>
          </div>

          <div aria-hidden="true" className="mt-4 grid grid-cols-7 text-center">
            {WEEKDAYS.map((d) => (
              <span key={d} className="uppercase text-[10px] text-muted">
                {d}
              </span>
            ))}
          </div>

          <div ref={gridRef} onKeyDown={onGridKey} className="mt-2 grid grid-cols-7 gap-y-1">
            {Array.from({ length: blanks }, (_, i) => (
              <span key={`blank-${i}`} />
            ))}
            {days.map((d) => {
              const selected = !!value && sameDay(d, value);
              const isToday = sameDay(d, today);
              return (
                <button
                  key={d.getDate()}
                  type="button"
                  disabled={d < today}
                  tabIndex={sameDay(d, focused) ? 0 : -1}
                  onClick={() => choose(d)}
                  aria-label={format(d)}
                  aria-pressed={selected}
                  aria-current={isToday ? "date" : undefined}
                  className={`mx-auto flex aspect-square w-full max-w-9 items-center justify-center rounded-full font-sans text-[13px] transition-colors duration-150 disabled:pointer-events-none disabled:text-neutral-300 ${
                    selected ? "bg-accent font-semibold text-white" : `hover:bg-card hover:text-accent ${isToday ? "border border-accent font-semibold text-accent" : ""}`
                  }`}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex justify-between border-t border-neutral-200 pt-3">
            <button type="button" className={`${link} text-muted`} onClick={() => choose(null)}>
              Clear
            </button>
            <button type="button" className={`${link} text-accent`} onClick={() => choose(today)}>
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
