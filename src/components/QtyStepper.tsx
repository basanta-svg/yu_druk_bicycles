"use client";

type Props = {
  value: number;
  onChange: (qty: number) => void;
  label?: string; // accessible name, e.g. "Quantity for Marlin 6 Gen 3"
  className?: string;
};

// "− 1 +" pill with a thin grey border; the number can also be typed
export default function QtyStepper({ value, onChange, label = "Quantity", className = "h-[50px] w-[150px]" }: Props) {
  return (
    <div className={`flex items-center justify-between rounded-full border border-neutral-300 px-2 text-[14px] ${className}`}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} aria-label={`Decrease ${label.toLowerCase()}`} className="h-full w-9 hover:text-accent disabled:opacity-30">
        −
      </button>
      <input
        type="number"
        min={1}
        value={value}
        onChange={(e) => onChange(Math.max(1, Math.floor(Number(e.target.value)) || 1))}
        aria-label={label}
        className="w-10 [appearance:textfield] bg-transparent text-center focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" onClick={() => onChange(value + 1)} aria-label={`Increase ${label.toLowerCase()}`} className="h-full w-9 hover:text-accent">
        +
      </button>
    </div>
  );
}
